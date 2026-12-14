// Verifies Amazon SNS messages (bounce and complaint notifications from SES) before acting on them.
// https://docs.aws.amazon.com/sns/latest/dg/sns-verify-signature-of-message.html

const CERT_URL = /^https:\/\/sns\.[a-z0-9-]+\.amazonaws\.com\/[A-Za-z0-9._/-]+\.pem$/;
const keyCache = new Map();

const FIELDS = {
  Notification: ["Message", "MessageId", "Subject", "Timestamp", "TopicArn", "Type"],
  SubscriptionConfirmation: ["Message", "MessageId", "SubscribeURL", "Timestamp", "Token", "TopicArn", "Type"],
  UnsubscribeConfirmation: ["Message", "MessageId", "SubscribeURL", "Timestamp", "Token", "TopicArn", "Type"],
};

export function stringToSign(msg) {
  const fields = FIELDS[msg.Type];
  if (!fields) return null;
  let s = "";
  for (const f of fields) {
    if (msg[f] === undefined || msg[f] === null) {
      if (f === "Subject") continue; // only optional field
      return null;
    }
    s += `${f}\n${msg[f]}\n`;
  }
  return s;
}

// Minimal DER reader: enough to pull subjectPublicKeyInfo out of an X.509 certificate.
function readTLV(buf, pos) {
  const tag = buf[pos];
  let len = buf[pos + 1];
  let hdr = 2;
  if (len & 0x80) {
    const n = len & 0x7f;
    len = 0;
    for (let i = 0; i < n; i++) len = len * 256 + buf[pos + 2 + i];
    hdr = 2 + n;
  }
  return { tag, start: pos, body: pos + hdr, end: pos + hdr + len };
}

export function spkiFromCert(der) {
  const cert = readTLV(der, 0);
  const tbs = readTLV(der, cert.body);
  let p = tbs.body;
  let el = readTLV(der, p);
  if (el.tag === 0xa0) { p = el.end; el = readTLV(der, p); } // explicit version
  // serialNumber, signature, issuer, validity, subject, then subjectPublicKeyInfo
  for (let i = 0; i < 5; i++) { p = el.end; el = readTLV(der, p); }
  if (el.tag !== 0x30) throw new Error("no public key in certificate");
  return der.slice(el.start, el.end);
}

function pemToDer(pem) {
  const b64 = pem.replace(/-----[^-]+-----/g, "").replace(/\s+/g, "");
  return Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
}

async function publicKey(url, hash, fetchImpl) {
  const id = `${hash} ${url}`;
  if (keyCache.has(id)) return keyCache.get(id);
  const res = await fetchImpl(url);
  if (!res.ok) throw new Error(`certificate fetch failed: ${res.status}`);
  const spki = spkiFromCert(pemToDer(await res.text()));
  const key = await crypto.subtle.importKey("spki", spki, { name: "RSASSA-PKCS1-v1_5", hash }, false, ["verify"]);
  keyCache.set(id, key);
  return key;
}

/**
 * True only if the message is genuinely signed by SNS.
 * certUrlPattern can be overridden in tests only.
 */
export async function verifySns(msg, { fetchImpl = fetch, certUrlPattern = CERT_URL } = {}) {
  if (!msg || typeof msg !== "object") return false;
  if (!certUrlPattern.test(msg.SigningCertURL || "")) return false;
  const hash = msg.SignatureVersion === "2" ? "SHA-256" : msg.SignatureVersion === "1" ? "SHA-1" : null;
  if (!hash) return false;
  const text = stringToSign(msg);
  if (!text || !msg.Signature) return false;
  try {
    const key = await publicKey(msg.SigningCertURL, hash, fetchImpl);
    const sig = Uint8Array.from(atob(msg.Signature), (c) => c.charCodeAt(0));
    return await crypto.subtle.verify("RSASSA-PKCS1-v1_5", key, sig, new TextEncoder().encode(text));
  } catch (e) {
    console.error("SNS verification error", e.message);
    return false;
  }
}

export const isSnsUrl = (u) => /^https:\/\/sns\.[a-z0-9-]+\.amazonaws\.com\//.test(u || "");
