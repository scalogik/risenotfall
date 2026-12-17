// Ray-marched 3D blood vessel with red blood cells. Writes raw RGB24 frames to stdout.
// Build: gcc -O3 -march=native -ffast-math -fopenmp vessel.c -lm -o vessel
// Run:   ./vessel W H FRAMES FPS [narrow]   (narrow=1 adds plaque that narrows the vessel over time)
#include <math.h>
#include <stdio.h>
#include <stdlib.h>
#include <stdint.h>

typedef struct { float x, y, z; } v3;
static inline v3 V(float x, float y, float z) { v3 r = {x, y, z}; return r; }
static inline v3 add(v3 a, v3 b) { return V(a.x + b.x, a.y + b.y, a.z + b.z); }
static inline v3 sub(v3 a, v3 b) { return V(a.x - b.x, a.y - b.y, a.z - b.z); }
static inline v3 mul(v3 a, float s) { return V(a.x * s, a.y * s, a.z * s); }
static inline v3 hadam(v3 a, v3 b) { return V(a.x * b.x, a.y * b.y, a.z * b.z); }
static inline float dot(v3 a, v3 b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
static inline float len(v3 a) { return sqrtf(dot(a, a)); }
static inline v3 norm(v3 a) { return mul(a, 1.0f / (len(a) + 1e-9f)); }
static inline float clampf(float x, float a, float b) { return x < a ? a : (x > b ? b : x); }
static inline float mixf(float a, float b, float t) { return a + (b - a) * t; }
static inline float smin(float a, float b, float k) { float h = clampf(0.5f + 0.5f * (b - a) / k, 0, 1); return mixf(b, a, h) - k * h * (1 - h); }
static inline float smax(float a, float b, float k) { return -smin(-a, -b, k); }
static inline float hash(float n) { float s = sinf(n) * 43758.5453f; return s - floorf(s); }

static float T = 0, NARROW = 0;   // time, plaque amount 0..1
static v3 CAM;                      // camera position: cells keep clear of it

// vessel axis runs along +z; gentle wiggle so it doesn't look like a pipe
static inline v3 axis_off(float z) { return V(0.35f * sinf(z * 0.18f), 0.25f * sinf(z * 0.13f + 1.0f), 0); }
#define R_VES 2.0f

// red blood cell: biconcave disc in local space (disc in xz, thin along y)
static float sd_rbc(v3 p) {   // biconcave disc, radius 1, axis = y (Evans-Fung profile)
    float r = sqrtf(p.x * p.x + p.z * p.z), y = fabsf(p.y);
    if (r >= 1.0f) { float dr = r - 1.0f; return sqrtf(dr * dr + y * y) - 0.06f; }
    float r2 = r * r, h = 0.5f * sqrtf(1.0f - r2) * (0.207f + 2.003f * r2 - 1.123f * r2 * r2) + 0.06f;
    return fmaxf(y - h, r - 1.0f - 0.06f) * 0.55f;   // conservative inside the profile
}

static inline v3 rot(v3 p, float a, float b) {   // yaw a, pitch b
    float ca = cosf(a), sa = sinf(a), cb = cosf(b), sb = sinf(b);
    v3 q = V(ca * p.x - sa * p.z, p.y, sa * p.x + ca * p.z);
    return V(q.x, cb * q.y - sb * q.z, sb * q.y + cb * q.z);
}

// cells live in cells along z (spacing 1.3), 3 per slot at random positions; flow with time
static float sd_cells(v3 p, int *id) {
    float best = 1e9f; *id = -1;
    float flow = T * 2.2f;
    float zc = (p.z + flow) / 1.3f;
    int k0 = (int)floorf(zc);
    for (int k = k0 - 1; k <= k0 + 1; k++) {
        for (int j = 0; j < 3; j++) {
            float s = k * 7.13f + j * 1.7f;
            float a = hash(s) * 6.283f, rr = sqrtf(hash(s + 1.3f)) * 1.25f;
            v3 c = V(cosf(a) * rr, sinf(a) * rr, k * 1.3f + hash(s + 2.1f) * 1.3f - flow);
            c = add(c, axis_off(c.z));
            if (len(sub(c, CAM)) < 0.8f) continue;
            v3 pc = sub(p, c); float bound = len(pc) - 0.27f;
            if (bound > best) continue;                       // can't beat the current nearest cell
            float d = bound;
            if (bound < 0.12f) {
                v3 q = rot(pc, hash(s + 3.7f) * 6.28f + T * (hash(s + 5.0f) - 0.5f) * 1.5f, hash(s + 4.4f) * 3.1f + T * 0.4f);
                d = sd_rbc(mul(q, 1.0f / 0.25f)) * 0.25f;   // cell radius 0.25
            }
            if (d < best) { best = d; *id = k * 3 + j; }
        }
    }
    return best;
}

static float sd_wall(v3 p) {
    v3 o = axis_off(p.z); float r = len(V(p.x - o.x, p.y - o.y, 0));
    float ripple = 0.04f * sinf(p.z * 3.0f + sinf(p.x * 2.0f)) * sinf(atan2f(p.y - o.y, p.x - o.x) * 6.0f);
    float rad = R_VES + ripple;
    if (NARROW > 0) {   // plaque bump on one side, ahead of the camera
        float bump = expf(-powf((p.z - 9.0f) / 3.2f, 2)) * (0.5f + 0.5f * cosf(atan2f(p.y - o.y, p.x - o.x) - 0.6f));
        rad -= NARROW * 1.35f * bump;
    }
    return rad - r;
}

static float map(v3 p, int *mat, int *id) {
    int cid; float dc = sd_cells(p, &cid); float dw = sd_wall(p);
    if (dc < dw) { *mat = 1; *id = cid; return dc; }
    *mat = 0; *id = -1; return dw;
}

static v3 normal(v3 p) {
    int m, i; const float e = 0.002f;
    float d = map(p, &m, &i);
    return norm(V(map(add(p, V(e, 0, 0)), &m, &i) - d, map(add(p, V(0, e, 0)), &m, &i) - d, map(add(p, V(0, 0, e)), &m, &i) - d));
}

static float ao(v3 p, v3 n) {
    float occ = 0, sca = 1; int m, i;
    for (int k = 1; k <= 3; k++) { float h = 0.06f * k; occ += (h - map(add(p, mul(n, h)), &m, &i)) * sca; sca *= 0.7f; }
    return clampf(1 - 2.2f * occ, 0, 1);
}

static v3 shade(v3 ro, v3 rd) {
    float t = 0.05f; int mat = -1, id = -1, hit = 0;
    for (int i = 0; i < 180 && t < 40; i++) {
        v3 p = add(ro, mul(rd, t)); float d = map(p, &mat, &id);
        if (d < 0.0015f * t) { hit = 1; break; }
        t += d * 0.75f;
    }
    v3 fogc = V(0.55f, 0.06f, 0.07f);
    if (!hit) return fogc;
    v3 p = add(ro, mul(rd, t)), n = normal(p);
    v3 lpos = add(ro, V(0.4f, 0.9f, 1.5f)); v3 l = norm(sub(lpos, p));
    float dif = clampf(dot(n, l) * 0.5f + 0.5f, 0, 1);              // wrapped diffuse (soft, tissue-like)
    float fres = powf(1 - clampf(dot(n, mul(rd, -1)), 0, 1), 3);
    v3 h = norm(sub(l, rd)); float spec = powf(clampf(dot(n, h), 0, 1), 60);
    float occ = ao(p, n);
    v3 base;
    if (mat == 1) { float v = 0.85f + 0.3f * hash((float)id * 3.3f); base = V(0.78f * v, 0.05f, 0.06f); }
    else {
        float vein = 0.5f + 0.5f * sinf(p.z * 1.7f + sinf(p.x * 3.0f) * 1.5f);
        base = V(mixf(0.62f, 0.85f, vein * 0.3f), mixf(0.12f, 0.2f, vein * 0.2f), 0.14f);
        if (NARROW > 0) { float pl = expf(-powf((p.z - 9.0f) / 3.2f, 2)) * NARROW; base = V(mixf(base.x, 0.95f, pl * 0.9f), mixf(base.y, 0.80f, pl * 0.9f), mixf(base.z, 0.40f, pl * 0.9f)); }
    }
    v3 sss = hadam(base, V(1.0f, 0.35f, 0.3f));
    v3 col = add(mul(base, dif * 1.15f), mul(sss, 0.35f * (1 - dif)));
    col = mul(col, 0.35f + 0.65f * occ);
    col = add(col, mul(V(1, 0.85f, 0.8f), spec * (mat == 1 ? 0.55f : 0.25f)));
    col = add(col, mul(V(1, 0.45f, 0.4f), fres * 0.35f));
    float fog = 1 - expf(-t * 0.06f);
    return add(mul(col, 1 - fog), mul(fogc, fog));
}

int main(int argc, char **argv) {
    int W = atoi(argv[1]), H = atoi(argv[2]), N = atoi(argv[3]); float fps = atof(argv[4]);
    int narrow = argc > 5 ? atoi(argv[5]) : 0; float t0 = argc > 6 ? atof(argv[6]) : 0;
    uint8_t *buf = malloc((size_t)W * H * 3);
    for (int f = 0; f < N; f++) {
        T = t0 + f / fps; NARROW = narrow ? clampf((T - 4.0f) / 4.0f, 0, 1) : 0;
        v3 ro = V(0, 0, -2.0f + T * 0.6f); ro = add(ro, axis_off(ro.z)); CAM = ro;
        v3 ta = add(V(0, 0, ro.z + 4.0f), axis_off(ro.z + 4.0f));
        v3 ww = norm(sub(ta, ro)), uu = norm(V(ww.z, 0, -ww.x)), vv = V(uu.y * ww.z - uu.z * ww.y, uu.z * ww.x - uu.x * ww.z, uu.x * ww.y - uu.y * ww.x);
        #pragma omp parallel for schedule(dynamic, 4)
        for (int y = 0; y < H; y++) for (int x = 0; x < W; x++) {
            float px = (2.0f * (x + 0.5f) - W) / H, py = (H - 2.0f * (y + 0.5f)) / H;
            v3 rd = norm(add(add(mul(uu, px), mul(vv, py)), mul(ww, 1.05f)));
            v3 c = shade(ro, rd);
            float vig = 1 - 0.35f * (px * px + py * py * 0.5f);
            c = mul(c, vig);
            c = V(c.x / (1 + c.x) * 1.45f, c.y / (1 + c.y) * 1.45f, c.z / (1 + c.z) * 1.45f);   // soft tone map
            uint8_t *o = buf + ((size_t)y * W + x) * 3;
            o[0] = (uint8_t)(255 * clampf(powf(c.x, 0.85f), 0, 1)); o[1] = (uint8_t)(255 * clampf(powf(c.y, 0.85f), 0, 1)); o[2] = (uint8_t)(255 * clampf(powf(c.z, 0.85f), 0, 1));
        }
        fwrite(buf, 1, (size_t)W * H * 3, stdout);
    }
    free(buf); return 0;
}
