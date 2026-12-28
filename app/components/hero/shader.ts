/**
 * A small path tracer in GLSL ES 1.0 (WebGL 1). The scene echoes the render
 * from the Rust ray tracer: a ground plane, a matte sphere, a metal sphere, a
 * glass sphere around a glowing core, and a field of small random spheres.
 * Each frame adds one sample per pixel; the page blends frames together, so
 * the image converges from noise to clean the way an offline render does.
 */
export const vertexSource = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

export const fragmentSource = `
precision highp float;

uniform vec2 uRes;
uniform float uSeed;
uniform vec3 uEye;
uniform vec3 uTarget;

const float PI = 3.14159265;
const float INF = 1e9;

float seed;
float rand() {
  seed += 1.0;
  return fract(sin(seed * 12.9898 + gl_FragCoord.x * 78.233 + gl_FragCoord.y * 37.719 + uSeed * 4.1414) * 43758.5453);
}

vec3 randUnit() {
  float z = rand() * 2.0 - 1.0;
  float a = rand() * 2.0 * PI;
  float r = sqrt(max(0.0, 1.0 - z * z));
  return vec3(r * cos(a), r * sin(a), z);
}

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }

// Material ids: 0 diffuse, 1 metal, 2 glass, 3 light
struct Hit { float t; vec3 n; vec3 col; float mat; float fuzz; };

void sphere(vec3 ro, vec3 rd, vec3 c, float r, vec3 col, float mat, float fuzz, inout Hit h) {
  vec3 oc = ro - c;
  float b = dot(oc, rd);
  float cc = dot(oc, oc) - r * r;
  float disc = b * b - cc;
  if (disc < 0.0) return;
  float s = sqrt(disc);
  float t = -b - s;
  if (t < 0.001) t = -b + s;
  if (t < 0.001 || t > h.t) return;
  h.t = t;
  h.n = (ro + rd * t - c) / r;
  h.col = col;
  h.mat = mat;
  h.fuzz = fuzz;
}

Hit trace(vec3 ro, vec3 rd) {
  Hit h;
  h.t = INF; h.n = vec3(0.0); h.col = vec3(0.0); h.mat = -1.0; h.fuzz = 0.0;

  // Ground
  if (rd.y < 0.0) {
    float t = -ro.y / rd.y;
    if (t > 0.001 && t < h.t) {
      h.t = t; h.n = vec3(0.0, 1.0, 0.0); h.col = vec3(0.30, 0.32, 0.38); h.mat = 0.0;
    }
  }

  sphere(ro, rd, vec3(-4.2, 1.0, 0.0), 1.0, vec3(0.55, 0.32, 0.2), 0.0, 0.0, h);
  sphere(ro, rd, vec3(-2.1, 1.0, 0.0), 1.0, vec3(0.85, 0.86, 0.9), 1.0, 0.02, h);
  sphere(ro, rd, vec3(0.0, 1.0, 0.0), 1.0, vec3(1.0), 2.0, 0.0, h);
  sphere(ro, rd, vec3(0.0, 1.0, 0.0), 0.42, vec3(1.0, 0.78, 0.42), 3.0, 0.0, h);

  // A grid of small spheres, one per cell, with a random colour and material.
  // Skip it for rays that start above the spheres and head upwards.
  if (ro.y > 0.4 && rd.y >= 0.0) return h;
  for (int i = 0; i < 12; i++) {
    for (int j = 0; j < 10; j++) {
      vec2 cell = vec2(float(i) - 6.0, float(j) - 4.0);
      // Cheap bound first: skip the cell unless the ray passes near it.
      vec3 cb = vec3(cell.x * 0.9 + 0.3, 0.2, cell.y * 0.9 + 0.9);
      vec3 oc = cb - ro;
      float along = dot(oc, rd);
      if (along < 0.0 || dot(oc, oc) - along * along > 0.42) continue;
      float hx = hash(cell);
      float hz = hash(cell + 17.3);
      vec3 c = vec3(cell.x * 0.9 + hx * 0.6, 0.2, cell.y * 0.9 + hz * 0.6 + 0.6);
      if (length(c.xz - vec2(0.0, 0.0)) < 1.3 || length(c.xz - vec2(-2.1, 0.0)) < 1.3 || length(c.xz - vec2(-4.2, 0.0)) < 1.3) continue;
      float pick = hash(cell + 5.1);
      vec3 col = 0.5 + 0.5 * cos(6.2831 * (hash(cell + 9.7) + vec3(0.0, 0.33, 0.67)));
      float mat = pick < 0.7 ? 0.0 : (pick < 0.9 ? 1.0 : 2.0);
      sphere(ro, rd, c, 0.2, col, mat, 0.15, h);
    }
  }
  return h;
}

vec3 sky(vec3 rd) {
  // Dark blue above, a soft cool glow near the horizon.
  float up = clamp(rd.y, 0.0, 1.0);
  vec3 zenith = vec3(0.02, 0.03, 0.06);
  vec3 horizon = vec3(0.16, 0.22, 0.38);
  return mix(horizon, zenith, pow(up, 0.45));
}

vec3 radiance(vec3 ro, vec3 rd) {
  vec3 throughput = vec3(1.0);
  vec3 acc = vec3(0.0);
  vec3 rd0 = rd;
  float fog = 0.0;
  for (int bounce = 0; bounce < 5; bounce++) {
    Hit h = trace(ro, rd);
    // Fade distant ground into the sky so there's no hard horizon line.
    if (bounce == 0 && h.mat >= 0.0) fog = 1.0 - exp(-max(h.t - 15.0, 0.0) * 0.05);
    if (h.mat < 0.0) { acc += throughput * sky(rd); break; }
    vec3 p = ro + rd * h.t;
    if (h.mat > 2.5) { acc += throughput * h.col * 3.0; break; }
    if (h.mat < 0.5) {
      rd = normalize(h.n + randUnit());
      throughput *= h.col;
    } else if (h.mat < 1.5) {
      rd = normalize(reflect(rd, h.n) + h.fuzz * randUnit());
      throughput *= h.col;
      if (dot(rd, h.n) <= 0.0) break;
    } else {
      bool outside = dot(rd, h.n) < 0.0;
      vec3 n = outside ? h.n : -h.n;
      float eta = outside ? 1.0 / 1.5 : 1.5;
      float cosi = min(dot(-rd, n), 1.0);
      float r0 = (1.0 - eta) / (1.0 + eta); r0 *= r0;
      float fres = r0 + (1.0 - r0) * pow(1.0 - cosi, 5.0);
      vec3 refr = refract(rd, n, eta);
      if (dot(refr, refr) < 0.0001 || rand() < fres) {
        rd = reflect(rd, n);
      } else {
        rd = normalize(refr);
      }
      h.n = n;
      p += rd * 0.002;
      ro = p;
      continue;
    }
    ro = p + h.n * 0.001;
  }
  return mix(acc, sky(rd0), fog);
}

void main() {
  seed = 0.0;
  vec2 jitter = vec2(rand(), rand()) - 0.5;
  vec2 uv = (gl_FragCoord.xy + jitter - 0.5 * uRes) / min(uRes.x, uRes.y);

  vec3 fwd = normalize(uTarget - uEye);
  vec3 right = normalize(cross(fwd, vec3(0.0, 1.0, 0.0)));
  vec3 up = cross(right, fwd);
  vec3 rd = normalize(fwd * 1.6 + uv.x * right + uv.y * up);

  // Clamp each sample so rare bright paths don't leave speckles.
  vec3 col = min(radiance(uEye, rd), vec3(2.5));
  col = col / (col + 1.0);
  col = pow(col, vec3(1.0 / 2.2));
  gl_FragColor = vec4(col, 1.0);
}
`;
