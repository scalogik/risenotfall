// Amazon SES v2 SendEmail with AWS Signature Version 4, using only Web Crypto (no AWS SDK, no npm).

import { AWS_REGION, CONFIGURATION_SET, FROM, REPLY_TO } from "./config.js";

const enc = new TextEncoder();
const hex = (buf) => Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");
const sha256 = async (data) => hex(await crypto.subtle.digest("SHA-256", enc.encode(data)));

async function hmac(key, data) {
  const k = await crypto.subtle.importKey("raw", typeof key === "string" ? enc.encode(key) : key, { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return crypto.subtle.sign("HMAC", k, enc.encode(data));
}

/** Signs a JSON POST for an AWS service. Exported for tests. */
export async function signRequest({ accessKeyId, secretAccessKey, region, service, host, path, body, now = new Date() }) {
  const amzDate = now.toISOString().replace(/[:-]|\.\d{3}/g, ""); // 20261214T160400Z
  const dateStamp = amzDate.slice(0, 8);
  const payloadHash = await sha256(body);
  const signedHeaders = "content-type;host;x-amz-content-sha256;x-amz-date";
  const canonical = [
    "POST",
    path,
    "",
    `content-type:application/json\nhost:${host}\nx-amz-content-sha256:${payloadHash}\nx-amz-date:${amzDate}\n`,
    signedHeaders,
    payloadHash,
  ].join("\n");
  const scope = `${dateStamp}/${region}/${service}/aws4_request`;
  const toSign = `AWS4-HMAC-SHA256\n${amzDate}\n${scope}\n${await sha256(canonical)}`;
  let key = await hmac(`AWS4${secretAccessKey}`, dateStamp);
  key = await hmac(key, region);
  key = await hmac(key, service);
  key = await hmac(key, "aws4_request");
  const signature = hex(await hmac(key, toSign));
  return {
    "Content-Type": "application/json",
    "X-Amz-Date": amzDate,
    "X-Amz-Content-Sha256": payloadHash,
    Authorization: `AWS4-HMAC-SHA256 Credential=${accessKeyId}/${scope}, SignedHeaders=${signedHeaders}, Signature=${signature}`,
  };
}

export const sesConfigured = (env) => Boolean(env.AWS_ACCESS_KEY_ID && env.AWS_SECRET_ACCESS_KEY);

/**
 * Sends one email. Returns { ok: true } or { ok: false, retry, status, code }.
 * retry=true means "try again later" (throttling, outage); retry=false means this address/message failed for good.
 * Never logs the recipient address.
 */
export async function sendEmail(env, { to, subject, html, text, headers = [], tag }) {
  if (!sesConfigured(env)) return { ok: false, retry: true, code: "not_configured" };
  const region = AWS_REGION;
  const host = `email.${region}.amazonaws.com`;
  const path = "/v2/email/outbound-emails";
  const body = JSON.stringify({
    FromEmailAddress: FROM,
    ReplyToAddresses: [REPLY_TO],
    Destination: { ToAddresses: [to] },
    ConfigurationSetName: CONFIGURATION_SET,
    EmailTags: tag ? [{ Name: "type", Value: tag }] : undefined,
    Content: {
      Simple: {
        Subject: { Data: subject, Charset: "UTF-8" },
        Body: { Html: { Data: html, Charset: "UTF-8" }, Text: { Data: text, Charset: "UTF-8" } },
        Headers: headers.length ? headers : undefined,
      },
    },
  });
  // SES_ENDPOINT is only for local testing (.dev.vars) against a mock server.
  const endpoint = env.SES_ENDPOINT || `https://${host}`;
  let res;
  try {
    const signed = await signRequest({ accessKeyId: env.AWS_ACCESS_KEY_ID, secretAccessKey: env.AWS_SECRET_ACCESS_KEY, region, service: "ses", host, path, body });
    res = await fetch(endpoint + path, { method: "POST", headers: signed, body });
  } catch (e) {
    console.error("SES request failed", e.message);
    return { ok: false, retry: true, code: "network" };
  }
  if (res.ok) return { ok: true };
  // Only the error type is kept and logged: SES error messages can contain the recipient's address.
  let code = res.headers.get("x-amzn-ErrorType") || "";
  try { const j = await res.json(); code = j.__type || j.code || code; } catch {}
  // Forms: "MessageRejected:http://internal.amazon.com/..." (header) or "com.amazonaws...#MessageRejected" (body).
  code = String(code).split(":")[0].split("#").pop() || `HTTP${res.status}`;
  code = code.slice(0, 60);
  console.error("SES did not accept a send", res.status, code);
  // Only a malformed request for this one message counts as final. Everything else (throttling, outages,
  // bad keys, paused sending, and MessageRejected, which is what the SES sandbox returns for unverified
  // recipients) means "try again later", so a setup problem never costs us a subscriber.
  const retry = !(res.status === 400 && /^BadRequest/.test(code));
  return { ok: false, retry, status: res.status, code };
}
