/* living.js: one painted line, drawn live. WebGL2, no libraries, no network calls beyond two textures.
   Every line on the site is this one: it races, leaps, wanders or runs through a list of places on the page; it can be plucked like a string; flowers grow from it.
   Without WebGL2 the page shows the same scenes as still paintings (the .still images). */
(() => {
const SRC = new URL(document.currentScript.src), IMG = new URL('img/', SRC).href; /* the pictures sit next to this file, whatever page is using it */
const TAU = Math.PI * 2, clamp = (x, a, b) => x < a ? a : x > b ? b : x, lerp = (a, b, t) => a + (b - a) * t;
const ease = t => t * t * (3 - 2 * t), st = (a, b, x) => ease(clamp((x - a) / (b - a), 0, 1)), env = (x, c, s) => Math.exp(-(((x - c) / s) ** 2));
const back = t => 1 - (1 - t) ** 3; /* grow gently, no bounce */
const N = 1200, SEG = 240, RAMP = 96, MAXP = 46, CALM = matchMedia('(prefers-reduced-motion: reduce)').matches;
const K = hex => [1, 3, 5].map(i => -Math.log(clamp(parseInt(hex.slice(i, i + 2), 16) / 255, .02, 1)));

/* colours along the line, as [position, pigment] */
const INKS = {
  hum: ['#A9D3D2', '#3D8E92', '#1F6470', '#2F7D82', '#7CB59A'], race: ['#EBCB8B', '#DDA345', '#C97A3C', '#B9573F', '#DDA345', '#EBCB8B'],
  leap: ['#EDB99C', '#D07A58', '#9C4B62', '#C8674A', '#E0A24E', '#EFCB8F'], wander: ['#B7A6CB', '#6F5690', '#2F4377', '#2F7D82', '#9CCBCB'],
  master: [[0, '#A9D3D2'], [.11, '#3D8E92'], [.21, '#2F7D82'], [.262, '#7CB59A'], [.32, '#DDA345'], [.39, '#C97A3C'], [.475, '#E0A24E'], [.555, '#D07A58'], [.61, '#B9573F'], [.68, '#9C4B62'], [.745, '#8E5A8E'], [.83, '#6F5690'], [.93, '#2F4377'], [1, '#3D8E92']]
};
const ramp = list => { const s = list.map((e, i) => Array.isArray(e) ? [e[0], K(e[1])] : [i / (list.length - 1), K(e)]), out = new Float32Array(RAMP * 3); for (let i = 0; i < RAMP; i++) { const x = i / (RAMP - 1); let j = 0; while (j < s.length - 2 && x > s[j + 1][0]) j++; const f = clamp((x - s[j][0]) / (s[j + 1][0] - s[j][0]), 0, 1); for (let c = 0; c < 3; c++) out[i * 3 + c] = lerp(s[j][1][c], s[j + 1][1][c], f); } return out; };

/* the shapes. W,H in px, t in seconds, o = options; each fills P with N points and returns its half-width */
const REST = (Math.PI - 1) / .372; /* when the coil in 'master' is in the middle of its sway */
const two = (W, a, b) => lerp(a, b, clamp((W - 393) / 1047, 0, 1.25));
const SHAPES = {
  master(P, W, H, t, o) { t *= .62;
    const [a, b, c, d = 1e9] = o.cut.map(v => v * W), s = .03 * W, L = c - b, pad = 40, y0 = H - o.up, R = o.race, D = o.leap, X = o.wander, cr = (a + b) / 2, xw = c + W * (o.late || .078), end = pad + X[1] + 2 * o.hw; /* the last loop pulls the line back, so it has to run on further, or its end shows at the right edge */
    const s1 = .55 * Math.sin(t * .42), s2 = .8 * Math.sin(t * .6 + 1), s3 = 1 + .11 * Math.sin(t * .8), s4 = .32 * Math.sin(t * .5 + 2);
    for (let i = 0; i < N; i++) {
      const u = -pad + (W + pad + end) * i / (N - 1), z = st(d, d + 2.4 * s, u), eh = 1 - st(a - s, a + s, u) + z, er = st(a - s, a + s, u) * (1 - st(b - 1.2 * s, b + .6 * s, u)), el = st(b - .6 * s, b + s, u) * (1 - st(c - s, c + .8 * s, u)), ew = st(c - .6 * s, c + 1.6 * s, u) * (1 - z);
      const pr = TAU * (u - a) / R[0] - s2, th = Math.min(TAU * (u - xw) / X[0] - s4, d < 1e9 ? 3 * Math.PI : 1e9), am = R[1] + R[2] * env(u, cr, (b - a) * .27); /* th: with a calm end, the last loop stops at the bottom of its turn and runs on from there. am: small wiggles are plain waves, tall ones lean out like a coil */
      const yl = s3 * (-D[0] * env(u, b + L * .36, L * .125) + D[1] * env(u, b + L * .62, L * .115) - D[2] * env(u, b + L * .84, L * .10));
      P[2 * i] = u - er * R[0] * .107 * am / (R[1] + R[2]) * Math.sin(2 * pr) - ew * X[1] * Math.sin(th);
      P[2 * i + 1] = y0 + eh * o.hum[0] * Math.sin(TAU * (u + 30) / o.hum[1] - s1 + (u > c ? o.hum[2] || 0 : 0)) + er * am * Math.sin(pr) + el * yl - ew * X[2] * (Math.cos(th) - .25);
    } return o.hw;
  },
  hum(P, W, H, t, o) { const A = two(W, 25, 48), L = two(W, 310, 640), y = o.y || H * .58; for (let i = 0; i < N; i++) { const x = -60 + (W + 120) * i / (N - 1); P[2 * i] = x; P[2 * i + 1] = y + A * Math.sin(TAU * x / L + .4 - t * .4) + A * .16 * Math.sin(x / 190 - t * .22); } return two(W, 8, 17) * (o.thin || 1); },
  race(P, W, H, t, o) { const k = o.k || 1, p = two(W, 49, 118) * k, A0 = two(W, 13, 28) * k, A1 = two(W, 62, 112) * k, y = o.y || H * .57; for (let i = 0; i < N; i++) { const u = -80 + (W + 160) * i / (N - 1), q = TAU * u / p - t * 1.5; P[2 * i] = u - p * .107 * Math.sin(2 * q); P[2 * i + 1] = y + (A0 + A1 * env(u, W * .5, W * .22)) * Math.sin(q); } return two(W, 4.2, 9) * k; },
  leap(P, W, H, t, o) { const z0 = o.k || 1, k = two(W, 1.2, 4), v = two(W, 1.38, 3.1) * z0, y = o.y ? o.y + v * 12 : H * .68, span = Math.max(W * 1.2, 330 * k), go = (t * two(W, 18, 40)) % span; for (let i = 0; i < N; i++) { const x = -60 + (W + 120) * i / (N - 1); let d = 0; for (const o of [go - span, go, go + span]) { const z = x - o - W * .36; d += 46 * env(z, 0, 42 * k) - 26 * env(z, 80 * k, 36 * k) + 17 * env(z, 152 * k, 36 * k); } P[2 * i] = x; P[2 * i + 1] = y - v * d; } return two(W, 8, 17) * z0; },
  wander(P, W, H, t, o) { const k = o.k || 1, A = two(W, 43, 88) * k, y = o.y || H * .58, V = Math.max(W * 1.19, 440), n = 3 * V / Math.max(W * 1.19, 440), b = V * .108, ph = .35 - t * .24; for (let i = 0; i < N; i++) { const q = -.06 + 1.16 * i / (N - 1), th = TAU * n * q + ph; P[2 * i] = -W * .09 + V * q - b * Math.sin(th); P[2 * i + 1] = y - A * Math.cos(th) * .92; } return two(W, 6, 12) * k; },
  /* the edge between two colours: one slow swell */
  swell(P, W, H, t, o) { const y = H - o.up; for (let i = 0; i < N; i++) { const x = -60 + (W + 120) * i / (N - 1); P[2 * i] = x; P[2 * i + 1] = y + o.a * Math.sin(TAU * x / o.l + o.ph - t * .3) + o.a * .22 * Math.sin(TAU * x / (o.l * .37) - t * .17); } return o.hw; },
  /* through a list of places. Exact where it has to be (a bead), loose in between */
  thread(P, W, H, t, o) { const { at, side, free, len } = o.path; for (let i = 0; i < N; i++) { const s = len * i / (N - 1), a = free[i] * o.sway * (Math.sin(TAU * s / o.wave - t * .42) + .3 * Math.sin(TAU * s / (o.wave * .43) + t * .23)); P[2 * i] = at[2 * i] + side[2 * i] * a; P[2 * i + 1] = at[2 * i + 1] + side[2 * i + 1] * a; } return o.hw; }
};
/* one smooth path through a list of places, [x, y, hold]: hold = 1 where the line may not drift. Comes back as N even steps, with how far along each place is, and how far down the page the path has got by then */
const trace = pts => {
  const n = pts.length, p = i => pts[clamp(i, 0, n - 1)], S = [[...pts[0].slice(0, 2), 0]], marks = [0], gap = (a, b) => Math.sqrt(Math.hypot(b[0] - a[0], b[1] - a[1]));
  for (let i = 0; i < n - 1; i++) {
    const a = p(i - 1), b = p(i), c = p(i + 1), d = p(i + 2), d1 = gap(a, b), d2 = gap(b, c), d3 = gap(c, d);
    const u = [0, 1].map(k => d1 < .01 ? b[k] : (d1 * d1 * c[k] - d2 * d2 * a[k] + (2 * d1 * d1 + 3 * d1 * d2 + d2 * d2) * b[k]) / (3 * d1 * (d1 + d2)));
    const v = [0, 1].map(k => d3 < .01 ? c[k] : (d3 * d3 * b[k] - d2 * d2 * d[k] + (2 * d3 * d3 + 3 * d3 * d2 + d2 * d2) * c[k]) / (3 * d3 * (d3 + d2)));
    for (let j = 1; j <= 90; j++) { const t = j / 90, m = 1 - t, q = [0, 1].map(k => m * m * m * b[k] + 3 * m * m * t * u[k] + 3 * m * t * t * v[k] + t * t * t * c[k]), l = S.at(-1); S.push([q[0], q[1], l[2] + Math.hypot(q[0] - l[0], q[1] - l[1])]); }
    marks.push(S.at(-1)[2]);
  }
  const len = S.at(-1)[2], at = new Float32Array(N * 2), side = new Float32Array(N * 2), free = new Float32Array(N), low = new Float32Array(N), holds = marks.filter((m, i) => pts[i][2]);
  for (let i = 0, j = 0; i < N; i++) { const s = len * i / (N - 1); while (j < S.length - 2 && S[j + 1][2] < s) j++; const f = clamp((s - S[j][2]) / Math.max(1e-4, S[j + 1][2] - S[j][2]), 0, 1); at[2 * i] = lerp(S[j][0], S[j + 1][0], f); at[2 * i + 1] = lerp(S[j][1], S[j + 1][1], f); low[i] = Math.max(i ? low[i - 1] : -1e9, at[2 * i + 1]); free[i] = holds.length ? ease(clamp(Math.min(...holds.map(h => Math.abs(h - s))) / 110, 0, 1)) : 1; }
  for (let i = 0; i < N; i++) { const a = Math.max(0, i - 2), b = Math.min(N - 1, i + 2), x = at[2 * b] - at[2 * a], y = at[2 * b + 1] - at[2 * a + 1], l = Math.hypot(x, y) || 1; side[2 * i] = -y / l; side[2 * i + 1] = x / l; }
  return { at, side, free, low, len, marks: marks.map(m => m / len) };
};

const VS = `#version 300 es
in vec2 p; in vec3 q; uniform vec2 r; out vec3 w; void main(){ w=q; gl_Position=vec4(p.x/r.x*2.-1., 1.-p.y/r.y*2., 0., 1.); }`;
/* watercolour: light passes through pigment, so colour = exp(-pigment x thickness). lod is given, not guessed: on tight bends a guess leaves stray dots */
const FL = `#version 300 es
precision highp float; in vec3 w; uniform sampler2D brush, ink; uniform float head, dens, lod; out vec4 o;
void main(){ float d=textureLod(brush, w.xy, lod).r*2.2, hue=(textureLod(brush, vec2(w.x*.37+.21, .5), lod).r-.24)*.22;
  vec3 k=texture(ink, vec2(clamp(w.z+hue*.25, .005, .995), .5)).rgb*4.; vec3 T=exp(-k*d*dens*smoothstep(head, head-.02, w.z)); float m=min(T.r, min(T.g, T.b)); o=vec4(T-m, 1.-m); }`;
const FP = `#version 300 es
precision mediump float; in vec3 w; uniform sampler2D garden; out vec4 o; void main(){ o=texture(garden, w.xy)*w.z; }`;

const FG = `#version 300 es
precision mediump float; in vec3 w; uniform vec3 c; out vec4 o; void main(){ o=vec4(c, 1.); }`;

let assets; /* loaded once, shared */
const load = base => assets ||= Promise.all([...['brush.webp', 'garden.webp'].map(f => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = window.PAINT?.[f] || base + f + SRC.search; })), window.GARDEN]);

class Living {
  constructor(canvas, opt) {
    Object.assign(this, { c: canvas, o: opt, t: opt.t0 || 0, head: 0, on: false, m: 1, P: new Float32Array(N * 2), A: new Float32Array(N * 2), h: new Float32Array(SEG + 1), v: new Float32Array(SEG + 1), a: new Float32Array(SEG + 1), plants: [], painted: false });
    this.cur = ramp(INKS[opt.ink || opt.shape]); this.shape = opt.shape; this.speed = 1; this.ready = this.start();
  }
  async start() {
    await new Promise(ok => new IntersectionObserver((es, io) => { if (es.at(-1).isIntersecting) { io.disconnect(); ok(); } }, { rootMargin: '1000px' }).observe(this.c)); /* nothing is loaded or drawn for a part of the page nobody has come near */
    const gl = this.gl = this.c.getContext('webgl2', { antialias: false, alpha: true, premultipliedAlpha: true }); if (!gl) throw Error('no webgl2');
    const [brush, garden, map] = await load(IMG); this.map = map; this.grain = brush.height;
    const sh = (t, s) => { const x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(x)); return x; };
    const prog = f => { const p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(p, sh(gl.FRAGMENT_SHADER, f)); gl.bindAttribLocation(p, 0, 'p'); gl.bindAttribLocation(p, 1, 'q'); gl.linkProgram(p); return { p, u: n => gl.getUniformLocation(p, n) }; };
    this.line = prog(FL); this.leaf = prog(FP); this.earth = prog(FG); this.buf = gl.createBuffer(); this.LV = new Float32Array(N * 2 * 5); this.PV = new Float32Array(MAXP * 2 * 8 * 6 * 5);
    gl.bindBuffer(gl.ARRAY_BUFFER, this.buf); gl.enableVertexAttribArray(0); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 20, 0); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 20, 8);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
    const tex = (unit, img, wrap) => { const x = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, x); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); };
    tex(0, brush, gl.MIRRORED_REPEAT); tex(1, garden, gl.CLAMP_TO_EDGE); gl.activeTexture(gl.TEXTURE2); this.inkTex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, this.inkTex);
    for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    this.inks(); this.c.addEventListener('webglcontextlost', e => { e.preventDefault(); this.dead = true; this.o.fail?.(); });
    new ResizeObserver(() => this.size()).observe(this.c); this.size();
    new IntersectionObserver(es => { this.seen = es.at(-1).isIntersecting; if (this.seen) { if (!this.painted) this.paint(); wake(); } }, { rootMargin: '60px' }).observe(this.c);
    all.push(this); this.c.classList.add('live'); return this;
  }
  inks() { const gl = this.gl, d = new Uint8Array(RAMP * 4); for (let i = 0; i < RAMP; i++) for (let c = 0; c < 4; c++) d[i * 4 + c] = c < 3 ? clamp(this.cur[i * 3 + c] / 4 * 255, 0, 255) : 255; gl.activeTexture(gl.TEXTURE2); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, RAMP, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, d); }
  size() {
    const b = this.c.getBoundingClientRect(), W = Math.round(b.width), H = Math.round(b.height); if (!W || !H) return; const d = Math.min(devicePixelRatio || 1, W < 760 && H < 900 ? 3 : 2, 4096 / H), was = this.W, tall = this.H;
    this.d = d; this.c.width = W * d; this.c.height = H * d; this.W = W; this.H = H; this.gl.viewport(0, 0, this.c.width, this.c.height); this.so = this.o.fit ? this.o.fit(W, H) : this.o; if (this.so.ink) { this.cur = ramp(this.so.ink); this.inks(); }
    if (this.o.garden && (was !== W || (this.shape === 'thread' && tall !== H))) { this.shapeNow(); const keep = this.plants.length > 0; this.plants = this.o.garden(W, H).map(([n, x, h, f = 1, part, of], i) => ({ n, i: this.top(x * W, part), H: h, f, x, g: keep || CALM ? 1 : 0, ph: i * 1.7, of })); this.o.planted?.(this); }
    this.draw(0);
  }
  /* index of the uppermost point of the line near x; part = [from, to] looks only at that stretch of it */
  top(x, part = [0, 1]) { let best = 0, y = 1e9, near = 1e9, ni = 0; for (let i = part[0] * (N - 1) | 0; i < part[1] * N; i++) { const d = Math.abs(this.P[2 * i] - x); if (d < near) { near = d; ni = i; } if (d < 7 && this.P[2 * i + 1] < y) { y = this.P[2 * i + 1]; best = i; } } return y < 1e9 ? best : ni; }
  yAt(x) { return this.P[2 * this.top(x) + 1]; }
  paint() { this.painted = true; this.head = CALM ? 1.1 : 0; wake(); this.o.grown?.(this); }
  mind(name) { if (name === this.shape && this.m === 1) return; this.A.set(this.P); this.from = this.cur.slice(); this.hwA = this.hw; this.to = ramp(INKS[name]); this.shape = name; this.m = CALM ? 1 : 0; if (CALM) { this.cur = this.to; this.inks(); } this.t = CALM ? 0 : this.t; wake(); this.draw(0); }
  /* rest: choose the spot from the line at rest, halfway through its sway, so a flower on the coil starts at the top of a turn and stays near it */
  plant(n, x, h, f = 1, rest) { if (this.plants.length >= MAXP) { const k = this.plants.findIndex(p => p.tap); if (k < 0) return; this.plants.splice(k, 1); } const t = this.t; if (rest) { this.t = REST; this.shapeNow(); } const i = this.top(x); this.t = t; this.plants.push({ n, i, H: h, f, x: x / this.W, g: CALM ? 1 : 0, ph: Math.random() * 6, tap: 1 }); wake(); this.draw(0); }
  pluck(x, y, vy, size = 1) { if (CALM) return; const c = x / this.W * SEG, s = two(this.W, 44, 96) / this.W * SEG, V = two(this.W, 90, 170); for (let i = Math.max(1, c - 3 * s | 0); i < Math.min(SEG, c + 3 * s); i++) this.v[i] = clamp(this.v[i] + clamp(vy, -V, V) * size * env(i, c, s), -V, V); wake(); }
  reach() { const y = innerHeight * (this.o.eye || (innerHeight < 500 ? .94 : .8)) - this.c.getBoundingClientRect().top, low = this.so.path.low; let a = 0, b = N; while (a < b) { const m = (a + b) >> 1; low[m] <= y ? a = m + 1 : b = m; } return a >= N ? 1.1 : a / N; }
  shapeNow() { this.hw = SHAPES[this.shape](this.P, this.W, this.H, this.t, this.so); }
  step(dt) {
    this.t += dt * this.speed; if (this.head < 1.1) { const to = this.o.follow ? Math.max(this.head, this.reach()) : 1.1; this.head = Math.min(to, this.head + dt * Math.max(1 / (this.o.take || 2.6), this.o.follow ? (to - this.head) * 1.6 : 0)); }
    if (this.m < 1) { this.m = Math.min(1, this.m + dt / .95); const e = ease(this.m); for (let i = 0; i < this.cur.length; i++) this.cur[i] = lerp(this.from[i], this.to[i], e); this.inks(); }
    const { h, v, a } = this, sub = 4, d = Math.min(dt, .034) / sub, c2 = (300 / (this.W / SEG)) ** 2, lim = Math.min(c2, (.7 / d) ** 2), nu = Math.min(5200 / (this.W / SEG) ** 2, .2 / d); /* a ribbon in water: slow, damped, no sharp ripples */
    for (let s = 0; s < sub; s++) { for (let i = 1; i < SEG; i++) a[i] = lim * (h[i - 1] - 2 * h[i] + h[i + 1]) - 26 * h[i] - 5.2 * v[i] + nu * (v[i - 1] - 2 * v[i] + v[i + 1]); for (let i = 1; i < SEG; i++) { v[i] += d * a[i]; h[i] = clamp(h[i] + d * v[i], -30, 30); } }
    for (const p of this.plants) { if (p.g < 1 && (this.head >= p.i / N)) p.g = Math.min(1, p.g + dt / 2.1); if (p.to) { const k = 1 - Math.exp(-dt * 3.4); p.H += (p.to - p.H) * k; p.open += (p.wide - p.open) * k; } }
  }
  draw(dt) {
    if (!this.W || this.dead) return; const gl = this.gl, { P, h, W } = this; this.shapeNow();
    if (this.m < 1) { const e = ease(this.m); for (let i = 0; i < 2 * N; i++) P[i] = lerp(this.A[i], P[i], e); this.hw = lerp(this.hwA, this.hw, e); }
    for (let i = 0; i < N; i++) { const c = clamp(P[2 * i] / W * SEG, 0, SEG - 1), j = c | 0; P[2 * i + 1] += lerp(h[j], h[j + 1], c - j); }
    gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); if (this.o.below) this.ground(); this.drawPlants();
    const L = this.LV, half = this.hw * 1.25, tl = 1 / (half * 2 * 12.8 * 1.7), I = this.inner ||= [new Float32Array(N), new Float32Array(N)]; let arc = 0;
    /* on tight bends the inside edge may not reach past the centre of the curve, or the ribbon folds over itself. .8 and .45 leave no folds at any screen size */
    for (let i = 0; i < N; i++) { const a = Math.max(0, i - 1), b = Math.min(N - 1, i + 1), x1 = P[2 * i] - P[2 * a], y1 = P[2 * i + 1] - P[2 * a + 1], x2 = P[2 * b] - P[2 * i], y2 = P[2 * b + 1] - P[2 * i + 1], l = (Math.hypot(x1, y1) + Math.hypot(x2, y2)) / 2, turn = Math.atan2(x1 * y2 - y1 * x2, x1 * x2 + y1 * y2), R = Math.abs(turn) > 1e-4 ? .8 * l / Math.abs(turn) : 1e9; I[0][i] = turn < 0 ? Math.min(half, R) : half; I[1][i] = turn > 0 ? Math.min(half, R) : half; }
    const ease1 = i => Math.hypot(P[2 * i] - P[2 * i - 2], P[2 * i + 1] - P[2 * i - 1]) * .45;
    for (const e of I) { for (let i = 1; i < N; i++) e[i] = Math.min(e[i], e[i - 1] + ease1(i)); for (let i = N - 2; i >= 0; i--) e[i] = Math.min(e[i], e[i + 1] + ease1(i + 1)); }
    for (let i = 0; i < N; i++) { const a = Math.max(0, i - 1), b = Math.min(N - 1, i + 1), x = P[2 * i], y = P[2 * i + 1]; let tx = P[2 * b] - P[2 * a], ty = P[2 * b + 1] - P[2 * a + 1]; const l = Math.hypot(tx, ty) || 1, u = I[0][i], w = I[1][i]; tx /= l; ty /= l; if (i) arc += Math.hypot(x - P[2 * i - 2], y - P[2 * i - 1]); const s = i / (N - 1), o = i * 10; L[o] = x + ty * u; L[o + 1] = y - tx * u; L[o + 2] = arc * tl; L[o + 3] = 0; L[o + 4] = s; L[o + 5] = x - ty * w; L[o + 6] = y + tx * w; L[o + 7] = arc * tl; L[o + 8] = 1; L[o + 9] = s; }
    gl.useProgram(this.line.p); gl.uniform2f(this.line.u('r'), W, this.H); gl.uniform1i(this.line.u('brush'), 0); gl.uniform1i(this.line.u('ink'), 2); gl.uniform1f(this.line.u('head'), this.head); gl.uniform1f(this.line.u('dens'), this.o.dens || 1.35); gl.uniform1f(this.line.u('lod'), Math.max(0, Math.log2(this.grain / (2 * half * this.d))));
    gl.bufferData(gl.ARRAY_BUFFER, L, gl.DYNAMIC_DRAW); gl.drawArrays(gl.TRIANGLE_STRIP, 0, N * 2); this.o.frame?.(this);
  }
  /* everything under the line, in one flat colour: the line becomes the edge between two sections. The ground lies flat until the brush reaches it */
  ground() { const gl = this.gl, V = this.LV, P = this.P, c = this.o.below, flat = this.H - this.so.up; for (let i = 0; i < N; i++) V.set([P[2 * i], lerp(flat, P[2 * i + 1], st(-.012, .012, this.head - i / N)), 0, 0, 0, P[2 * i], this.H + 2, 0, 0, 0], i * 10); gl.useProgram(this.earth.p); gl.uniform2f(this.earth.u('r'), this.W, this.H); gl.uniform3f(this.earth.u('c'), ...[1, 3, 5].map(k => parseInt(c.slice(k, k + 2), 16) / 255)); gl.bufferData(gl.ARRAY_BUFFER, V, gl.DYNAMIC_DRAW); gl.drawArrays(gl.TRIANGLE_STRIP, 0, N * 2); }
  /* a flower lifted by the wave gets a little smaller, so its top never passes o.ceil (words sit above). ceil is a height, or gives one for each x */
  fits(h, y, x) { const c = this.so.ceil, room = Math.max(24, y - (c?.call ? c(x) : c ?? -1e9)), k = h / room; return k < .8 ? h : room * (1 - .2 * Math.exp((.8 - k) / .2)); }
  drawPlants() {
    const V = this.PV, G = this.map, [tw, th] = G.size; let n = 0;
    for (const p of this.plants) {
      if (p.g <= 0) continue; const d = G.p[p.n], a = Math.max(1, p.i - 3), b = Math.min(N - 2, p.i + 3), x0 = this.P[2 * p.i], y0 = this.P[2 * p.i + 1] - Math.max(0, this.hw - 12) * .8, H = p.h = this.fits(p.H, y0, x0), q = H / d.o[1], slope = clamp((this.P[2 * b + 1] - this.P[2 * a + 1]) / (Math.abs(this.P[2 * b] - this.P[2 * a]) + 6), -.7, .7);
      const g1 = CALM ? 1 : back(clamp(p.g / .72, 0, 1)), g2 = (CALM ? 1 : clamp(back(clamp((p.g - .38) / .62, 0, 1)), 0, 1.2)) * (p.open ?? 1), wind = CALM ? 0 : .024 * Math.sin(this.t * .6 + x0 * .006 + p.ph) + .008 * Math.sin(this.t * 1.3 + p.ph), lean = slope * .16, C = Math.cos(lean), S = Math.sin(lean), cx = (d.c[0] - d.o[0]) * q * p.f, cy = (d.c[1] - d.o[1]) * q * g1;
      const bend = wind + (p.push || 0); p.push = (p.push || 0) * .95;
      for (const k of ['s', 'b']) {
        const e = d[k]; if (!e || (k === 'b' && g2 <= .01)) continue; const [u, v, w, z, bx0, by0, bx1, by1] = e, rows = 8, pt = r => { const f = r / rows, Y0 = (lerp(by0, by1, f) - d.o[1]) * q; return [bx0, bx1].map((bx, side) => { let X = (bx - d.o[0]) * q * p.f, Y = Y0; if (k === 's') { X *= .5 + .5 * g1; Y *= g1; } else { X = cx + (X - cx) * g2; Y = cy + (Y0 - (d.c[1] - d.o[1]) * q) * g2; } const vv = clamp(-Y / H, 0, 1.15); X += bend * H * vv * vv; return [x0 + X * C - Y * S, y0 + X * S + Y * C, (u + side * w) / tw, (v + f * z) / th]; }); };
        let up = pt(0); for (let r = 1; r <= rows; r++) { const lo = pt(r), al = 1; for (const [x, y, s, t] of [up[0], up[1], lo[0], up[1], lo[1], lo[0]]) { V[n++] = x; V[n++] = y; V[n++] = s; V[n++] = t; V[n++] = al; } up = lo; }
      }
    }
    if (!n) return; const gl = this.gl; gl.useProgram(this.leaf.p); gl.uniform2f(this.leaf.u('r'), this.W, this.H); gl.uniform1i(this.leaf.u('garden'), 1); gl.bufferData(gl.ARRAY_BUFFER, V.subarray(0, n), gl.DYNAMIC_DRAW); gl.drawArrays(gl.TRIANGLES, 0, n / 5);
  }
}
const all = []; let raf = 0, last = 0;
const tick = now => { const dt = Math.min(.05, (now - last) / 1000 || .016); last = now; let busy = false; for (const l of all) if (l.seen && !l.dead) { if (!CALM) l.step(dt); l.draw(dt); busy = !CALM; } raf = busy && !document.hidden ? requestAnimationFrame(tick) : 0; };
const wake = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(); });
Object.assign(window, { Living, LIVING: { all, trace, CALM, clamp, lerp, two } });
})();
