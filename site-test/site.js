/* Everything around the line: the gardens, the three minds, Dr. Z's story, the steps, the approaches, the menu, the questions and the message form.
   Shared by the homepage, /resources and /sms-privacy, so each part first checks that the page has it. */
{
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)], { trace, CALM, clamp, two } = LIVING, root = document.documentElement;
const phone = W => W <= 760, fail = () => root.classList.remove('gl');
/* where things are, measured from a canvas */
const from = c => { const o = c.getBoundingClientRect(); return e => { const r = e.getBoundingClientRect(); return { l: r.left - o.left, r: r.right - o.left, t: r.top - o.top, b: r.bottom - o.top, x: (r.left + r.right) / 2 - o.left, y: (r.top + r.bottom) / 2 - o.top }; }; };
const text = (c, e) => { const o = c.getBoundingClientRect(), g = document.createRange(); g.selectNodeContents(e); const r = g.getBoundingClientRect(); return { l: r.left - o.left, r: r.right - o.left, t: r.top - o.top, b: r.bottom - o.top }; };
/* flowers keep clear of words: how high one may grow at x, given what is above it */
const under = (boxes, gap = 16, side = 46) => x => { let y = 8; for (const b of boxes) if (x > b.l - side && x < b.r + side) y = Math.max(y, b.b + gap); return y; };
const make = (id, o) => {
  const c = $(id); if (!root.classList.contains('gl') || !c) return null;
  const l = new Living(c, { ...o, fail }); l.ready.catch(e => { console.warn('Live line off, showing the still paintings:', e.message); fail(); }); return l;
};

/* ---------- the line ---------- */
/* what grows where: the flower follows the kind of wave it grows from */
const GROW = { hum: ['delph1', 'delph2', 'spr1'], race: ['mim1', 'mim2', 'cos1', 'cos2'], leap: ['pop1', 'pop2', 'cup1', 'cup2'], wander: ['lav1', 'lav2', 'day1'] };
const pick = a => a[Math.random() * a.length | 0], region = f => f < .25 ? 'hum' : f < .5 ? 'race' : f < .74 ? 'leap' : 'wander';

/* pluck it like a string; tap it and something grows */
const touchable = (area, line, kindAt, size) => {
  if (!line) return;
  let px, py, pt, down;
  const at = e => { const r = line.c.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
  area.addEventListener('pointermove', e => {
    if (!line.W) return;
    const [x, y] = at(e), now = e.timeStamp;
    if (px !== undefined && now - pt < 120) {
      const ly = line.yAt(x), dt = Math.max(8, now - pt) / 1000, crossed = (py - ly) * (y - ly) <= 0, near = Math.abs(y - ly) < 46;
      if (crossed || near) line.pluck(x, y, ((y - py) / dt) * (crossed ? .1 : .03) + (near ? Math.abs(x - px) / dt * .01 : 0));
      for (const p of line.plants) { const d = line.P[2 * p.i] - x; if (Math.abs(d) < 70 && y < ly + 20 && y > ly - p.H - 20) p.push = clamp((p.push || 0) + (x - px) * .0009, -.07, .07); }
    }
    px = x; py = y; pt = now;
  }, { passive: true });
  area.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; }, { passive: true });
  area.addEventListener('click', e => {
    if (e.target.closest('a,button') || !line.W) return;
    if (down && Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 12) return;
    const [x, y] = at(e), ly = line.yAt(x), s = size(line.W);
    if (y < ly - s[1] * 1.5 || y > ly + 90) return;
    line.pluck(x, y, -120);
    line.plant(pick(GROW[kindAt(x / line.W)]), x, s[0] + Math.random() * (s[1] - s[0]), Math.random() < .5 ? 1 : -1);
  });
};

/* first screen: a clearing. One line under the words, low flowers in the middle and tall ones to either side */
const hero = $('.hero');
if (hero) {
  const c = $('#c-hero'), words = $$('.poem, h1, .who, .acts', hero);
  const fit = (W, H) => ({ ceil: under(words.map(e => text(c, e)), phone(W) ? 12 : 22), ...(phone(W)
    ? { hw: 3.1, up: H < 660 ? 134 : 142, hum: [7, 118], race: [22, 3.6, 13], leap: [28, 15, 10], wander: [W * .125, W * .034, 10], cut: [.25, .49, .745], late: .058 } /* loops spaced so the edge of the screen falls between two */
    : (k => ({ hw: 4.9 * k, up: H < 680 ? 142 : 164, hum: [14 * k, W * .22], race: [W * .032, 5.6 * k, 22 * k], leap: [45 * k, 25 * k, 16 * k], wander: [W * .1, W * .0265, 19 * k], cut: [.28, .48, .72] }))(clamp(W / 1440, .62, 1.15))) });
  const small = [['spr1', .03, 60], ['delph1', .085, 132], ['lav1', .155, 84], ['mim1', .31, 80], ['cos1', .415, 58], ['pop1', .6, 104], ['cup2', .69, 62], ['lav2', .79, 88], ['delph2', .885, 140], ['spr1', .955, 74]];
  const large = [['spr1', .01, 104], ['delph1', .04, 336], ['lav1', .084, 226], ['delph2', .128, 246], ['day1', .158, 104], ['spr1', .195, 76], ['cos2', .232, 84], ['mim1', .298, 124], ['cos1', .345, 84], ['mim2', .432, 116, -1], ['cup1', .507, 92], ['pop1', .558, 178], ['pop2', .614, 122], ['fern1', .666, 80],
    ['lav1', .744, 128], ['day1', .785, 88], ['delph1', .826, 250], ['lav2', .872, 178], ['delph2', .928, 330], ['cup2', .957, 116], ['lav1', .98, 226]];
  const garden = (W, H) => { const k = phone(W) ? clamp((H - 430) / 290, .56, .94) : clamp(H / 880, .6, 1) * clamp(W / 1440, .62, 1.1) * .84; return (phone(W) ? small : large).map(([n, x, h, f]) => [n, x, h * k, f]); };
  touchable(hero, make('#c-hero', { shape: 'master', ink: 'master', take: 3, fit, garden }), region, W => phone(W) ? [44, 80] : [70, 140]);
  /* the header button turns solid once the main one has scrolled away */
  new IntersectionObserver(es => $('#top').classList.toggle('past', !es.at(-1).isIntersecting && es.at(-1).boundingClientRect.top < 100), { rootMargin: '-68px 0px 0px' }).observe($('.btn', hero));
} else $('#top')?.classList.add('past');

/* three kinds of mind on one line: it races, leaps and wanders, each over its own words (on a phone the words are a list below) */
const minds = $('.minds .stage');
if (minds) {
  const small = [['cos1', .075, 50], ['mim1', .135, 66], ['spr1', .335, 34], ['pop1', .455, 74], ['pop2', .6, 58], ['lav1', .70, 62], ['lav2', .905, 78]];
  const large = [['spr1', .022, 48], ['delph1', .052, 132], ['lav1', .088, 92], ['mim1', .158, 82], ['cos1', .196, 58], ['mim2', .366, 84], ['pop1', .458, 112], ['cup2', .5, 62], ['pop2', .592, 88], ['lav1', .632, 96], ['day1', .838, 66], ['lav2', .902, 104], ['delph2', .94, 140], ['spr1', .974, 48]];
  const fit = (W, H) => {
    const m = clamp(W / 1440, .6, 1.12), at = from($('#c-minds')), [p, q, r] = $$('.kinds li').map(at), hw = phone(W) ? 3.5 : 5.6 * m, loop = W * (phone(W) ? .034 : .0262), LATE = phone(W) ? .066 : .063, turn = .0915;
    const cut = (phone(W) ? [.035, .355, .665] : [p.l / W, (p.r + q.l) / 2 / W, (q.r + r.l) / 2 / W, (q.r + r.l) / 2 / W + LATE + 1.5 * turn]), /* two loops, and calm again from the bottom of the second */ end = 40 + loop + 2 * hw, on = x => (x * W + 40) / (W + 40 + end), [a, b, c, d = 1.04] = cut, mid = (x, y) => (x + y) / 2;
    return { hw, cut, up: phone(W) ? 66 : 78 * m + 14, late: LATE, ceil: under([text($('#c-minds'), $('.minds h2'))], 12, 30), hum: [phone(W) ? 5 : 11 * m, W * .2],
      race: phone(W) ? [W * .049, 5, 24] : [W * .0295, 7 * m, 44 * m], leap: phone(W) ? [44, 21, 13] : [72 * m, 34 * m, 21 * m], wander: [W * (phone(W) ? .115 : turn), loop, phone(W) ? 15 : 27 * m],
      ink: [[0, '#A9D3D2'], [on(a) * .55, '#3D8E92'], [on(a), '#7CB59A'], [on(a) + .035, '#DDA345'], [on(mid(a, b)), '#C97A3C'], [on(b) - .02, '#E0A24E'], [on(b) + .05, '#D07A58'], [on(mid(b, c)), '#B9573F'], [on(c) - .035, '#9C4B62'], [on(c) + .02, '#8E5A8E'], [on(mid(c, d)), '#6F5690'], [on(d) - .03, '#2F4377'], ...(d < 1 ? [[on(d) + .04, '#2F7D82']] : []), [1, '#3D8E92']] };
  };
  touchable(minds, make('#c-minds', { shape: 'master', ink: 'master', take: 2.6, fit, garden: W => (phone(W) ? small : large).map(([n, x, h]) => [n, x, h * (phone(W) ? 1 : clamp(W / 1440, .6, 1.12))]) }), f => f < .36 ? 'race' : f < .65 ? 'leap' : 'wander', W => phone(W) ? [40, 70] : [60, 112]);
}

/* one line through a list of places: down Dr. Z's story and home under her photo; along the three steps; past each approach.
   It paints as far as the reader has got, and each bead opens when the line reaches it */
const follow = (id, places, o = {}) => {
  const c = $(id); let marks = [], stops = [], path;
  const l = make(id, { shape: 'thread', ink: 'master', follow: 1, eye: o.eye, take: o.take || 2.4, planted: o.ready, garden: (W, H) => o.garden?.(W, H, path, from(c)) || [],
    fit: (W, H) => { const p = places(W, H, from(c)); path = trace(p.pts); marks = p.beads.map(i => path.marks[i]); stops = [...p.stops]; return { hw: two(W, 3.9, 5.6), sway: 5, wave: 330, ...p, path, ink: p.ink(path.marks) }; },
    frame: l => { while (stops.length && l.head >= marks[0]) { stops.shift().classList.add('on'); marks.shift(); } o.frame?.(l); } });
  document.fonts.ready.then(() => { if (l?.W) l.size(); });
  return l;
};

const drz = $('.drz');
if (drz) {
  const beads = $$('.path .bead', drz), face = $('.face', drz), h2 = $('h2', drz); /* photo beside the words or above them: read from the page itself, because just after a sideways page loads, Safari on iPhone can give the wrong innerWidth */
  follow('#c-story', (W, H, at) => {
    const B = beads.map(b => at(b)), f = at(face), h = at(h2), holds = B.map(b => [b.x, b.y, 1]), a = B[0], z = B[2];
    if (f.r < h.l) { const y = h.t - 38, g = Math.max(f.b + 26, z.y + 58); return { stops: beads, beads: [4, 5, 6],
      pts: [[W + 60, y + 34], [W * .87, y - 4], [a.x + 170, y + 2], [a.x + Math.min(34, (h.l - a.x) * .35), y + 20], ...holds, [z.x - 10, z.y + (g - z.y) * .56], [z.x - Math.min(96, (g - z.y) * .9), g + 3], [f.x, g + 2], [f.l - 60, g + 6], [-60, g - 16]],
      ink: m => [[0, '#C3B3D8'], [m[2] * .7, '#8E5A8E'], [m[3], '#B9573F'], [m[4], '#C8674A'], [m[5], '#DDA345'], [m[6], '#6F5690'], [m[8], '#2F4377'], [m[8] + .06, '#2F7D82'], [m[9], '#3D8E92'], [m[10], '#1F6470'], [1, '#7CB59A']] }; }
    const g = f.b + 16; return { stops: beads, beads: [5, 6, 7],
      pts: [[W + 60, g - 8], [f.r - 6, g + 1], [f.x - 10, g], [f.l - 40, g + 5], [a.x + 34, g + 10], ...holds, [z.x - 3, z.y + 48], [-60, z.y + 88]],
      ink: m => [[0, '#7CB59A'], [m[1], '#2F7D82'], [m[2], '#1F6470'], [m[3], '#3D8E92'], [m[4], '#C97A3C'], [m[5], '#C8674A'], [m[6], '#DDA345'], [m[7], '#6F5690'], [1, '#B7A6CB']] };
  }, { take: 2.8, eye: .97, garden: (W, H, path, at) => { const f = at(face), m = path.marks, gap = at(beads[2]).x - f.r; /* room beside the photo: a poppy where there is space for one, or something slim */
    return f.r < at(h2).l ? [['delph1', (f.l - 24) / W, 112, 1, [m[8], 1]], ['spr1', (f.l - 56) / W, 44, 1, [m[8], 1]], ['lav1', (f.l - 84) / W, 76, 1, [m[8], 1]], ['lav2', (f.r + gap * .38) / W, 78, 1, [m[7], 1]]].filter(p => p[1] * W > 14)
      : [['lav1', (f.l - 14) / W, 64, 1, [m[2], m[4]]], ['spr1', (f.l - 32) / W, 32, 1, [m[2], m[4]]]]; } });
}

const steps = $('.steps');
if (steps) {
  const beads = $$('.bead', steps);
  follow('#c-steps', (W, H, at) => {
    const B = beads.map(b => at(b)), [a, b, z] = B, holds = B.map(p => [p.x, p.y, 1]);
    if (Math.abs(z.y - a.y) < 40) return { stops: beads, beads: [2, 4, 6],
      pts: [[-60, a.y + 14], [a.x * .52, a.y + 30], holds[0], [(a.x + b.x) / 2, a.y - 40], holds[1], [(b.x + z.x) / 2, a.y - 40], holds[2], [z.x + (W - z.x) * .5, a.y - 30], [W + 60, a.y + 18]],
      ink: m => [[0, '#A9D3D2'], [m[1], '#3D8E92'], [m[2], '#2F7D82'], [m[3], '#7CB59A'], [m[4], '#DDA345'], [m[5], '#C97A3C'], [m[6], '#C8674A'], [m[7], '#9C4B62'], [1, '#B7A6CB']] };
    return { stops: beads, beads: [2, 4, 6], sway: 4,
      pts: [[-60, a.y - 16], [-10, a.y - 8], holds[0], [a.x - 9, (a.y + b.y) / 2], holds[1], [b.x + 7, (b.y + z.y) / 2], holds[2], [z.x - 6, z.y + 62], [-60, z.y + 104]],
      ink: m => [[0, '#A9D3D2'], [m[2], '#2F7D82'], [m[4], '#DDA345'], [m[6], '#C8674A'], [1, '#EDB99C']] };
  }, { take: 2.8, garden: (W, H, path, at) => { const [a, b, z] = beads.map(e => at(e)), k = clamp(W / 1440, .7, 1.1) * .72; if (z.y - a.y > 40) return [];
    return [['lav1', a.x * .34 / W, 92 * k], ['spr1', a.x * .5 / W, 50 * k], ['cos1', (a.x + b.x) / 2 / W, 88 * k], ['cup1', (b.x + z.x) / 2 / W, 100 * k], ['pop1', (z.x + (W - z.x) * .52) / W, 150 * k], ['bud1', (z.x + (W - z.x) * .7) / W, 82 * k]]; } });
}

/* the approaches: one line runs past all of them and a flower stands at each. The one you point at (or, on a phone, the one you have scrolled to) grows tall and opens wide */
const grows = $('.grows');
if (grows) {
  const items = $$('li', grows), FLOWERS = [['pop1', 'pop2'], ['lav1', 'lav2'], ['delph1', 'spr1'], ['mim1', 'cos1'], ['cup1', 'cup2'], ['day1', 'day1']], INK = { leap: '#C8674A', wander: '#6F5690', hum: '#2F7D82', race: '#DDA345' };
  const mouse = matchMedia('(hover:hover)').matches; let cur = -1, l;
  const size = i => i === cur ? 1 : .7, wide = i => i === cur ? 1 : .8;
  const choose = i => {
    if (i === cur) return; cur = i; items.forEach((e, j) => e.classList.toggle('here', j === i)); if (!l?.W) return;
    for (const p of l.plants) { p.to = p.full * size(p.of); p.wide = wide(p.of); if (CALM) { p.H = p.to; p.open = p.wide; } }
    if (CALM) l.draw(0);
  };
  const ripple = (i, v) => { const p = l?.W && l.plants.find(p => p.of === i); if (p) l.pluck(l.P[2 * p.i], l.P[2 * p.i + 1], v); };
  /* the stretch of line that passes a spot */
  const near = (path, p) => { const n = path.at.length / 2; let b = 0, d = 1e9; for (let i = 0; i < n; i++) { const q = Math.hypot(path.at[2 * i] - p.x, path.at[2 * i + 1] - p.y); if (q < d) { d = q; b = i; } } return [Math.max(0, b / n - .03), Math.min(1, b / n + .03)]; };
  l = follow('#c-grows', (W, H, at) => {
    const S = items.map(e => at($('.spot', e))), pts = [], beads = [], rows = [];
    S.forEach((p, i) => { const r = rows.find(r => Math.abs(r[0].y - p.y) < 30); r ? r.push({ ...p, i }) : rows.push([{ ...p, i }]); });
    const one = rows.length === items.length, edge = one ? -30 : at(items[0]).l * .42;
    pts.push([-60, rows[0][0].y + 10]);
    rows.forEach((r, k) => { /* there and back: left to right, round the end, right to left */
      const back = k % 2, go = back ? -1 : 1, L = back ? [...r].reverse() : r, y = r[0].y, ny = rows[k + 1]?.[0].y, end = back ? edge : W - edge, dip = one ? 8 : 12;
      L.forEach((p, j) => { if (j) pts.push([(L[j - 1].x + p.x) / 2, y + dip]); beads[p.i] = pts.length; pts.push([p.x, p.y]); });
      if (one) pts.push([W * (back ? .3 : .7), y + dip]);
      if (ny) { const v = ny - y, b = go * Math.min(two(W, 34, 92), Math.abs(L.at(-1).x - end) * .5); pts.push([end - b, y + 6], [end, y + v * .24], [end, y + v * .74], [end - b, ny + 4]); } else pts.push([back ? -60 : W + 60, y + 16]);
    });
    return { stops: [], beads, sway: 4, hw: two(W, 3.6, 5), pts, ink: m => [[0, '#A9D3D2'], ...beads.map((b, i) => [m[b], INK[items[i].dataset.k]]).sort((a, b) => a[0] - b[0]), [1, '#B7A6CB']] };
  }, { take: 4.4, garden: (W, H, path, at) => items.flatMap((e, i) => {
    const p = at($('.spot', e)), tall = parseFloat(getComputedStyle(e).paddingTop) - 32, [a, b] = FLOWERS[i], twin = a === b, part = near(path, p), dir = p.x > W * .6 && phone(W) ? -1 : 1;
    return [[a, (p.x - (twin ? 14 : 4) * dir) / W, tall * (twin ? .74 : 1), dir, part, i], [b, (p.x + (twin ? 15 : 34) * dir) / W, tall * (twin ? .58 : i === 2 ? .4 : .6), -dir, part, i]];
  }), ready: l => l.plants.forEach(p => { p.full = p.H; p.H = p.to = p.full * size(p.of); p.open = p.wide = wide(p.of); }) });
  items.forEach((e, i) => {
    e.addEventListener('pointerenter', ev => { if (ev.pointerType === 'mouse') { choose(i); ripple(i, -90); } });
    e.addEventListener('click', () => { choose(i); ripple(i, -140); });
  });
  if (mouse) grows.addEventListener('pointerleave', () => choose(-1));
  else { const scan = () => { const y = innerHeight * .46; choose(items.findIndex(e => { const r = e.getBoundingClientRect(); return r.top <= y && r.bottom > y; })); }; addEventListener('scroll', scan, { passive: true }); scan(); }
}

/* top of /resources: one calm line, with a few flowers. They stay below the words, and stand taller where there are none */
const banner = $('.banner .stage');
if (banner) touchable(banner, make('#c-banner', { shape: 'hum', take: 2.2,
  fit: (W, H) => { const c = $('#c-banner').getBoundingClientRect(), t = $('.banner .lead').getBoundingClientRect(), up = banner.getBoundingClientRect().top - c.top; return { thin: .46, y: up + (H - up) * .58, ceil: x => x > t.right - c.left + 40 ? 8 : t.bottom - c.top + 8 }; },
  garden: W => (phone(W)
  ? [['spr1', .08, 50], ['delph1', .52, 78], ['lav1', .6, 62], ['day1', .69, 54], ['pop1', .8, 96], ['cos1', .91, 66]]
  : [['spr1', .07, 66], ['lav1', .4, 92], ['day1', .445, 74], ['mim1', .53, 104], ['cos1', .57, 84], ['delph1', .66, 140], ['spr1', .695, 62], ['lav2', .74, 112], ['pop1', .81, 154], ['pop2', .85, 112], ['cup2', .915, 88], ['spr1', .955, 58]]).map(([n, x, h]) => [n, x, h * (phone(W) ? .86 : clamp(W / 1440, .62, 1.1) * .76)]) }), region, W => phone(W) ? [44, 80] : [60, 110]);

/* footer garden */
const foot = $('.foot .stage');
if (foot) {
  const small = [['lav1', .05, 84], ['delph1', .13, 108], ['spr1', .2, 58], ['mim1', .32, 92], ['cos1', .43, 70], ['pop1', .57, 122], ['cup1', .67, 72], ['pop2', .75, 92], ['lav2', .865, 104], ['delph2', .94, 116]];
  const large = [['spr1', .015, 90], ['delph1', .05, 178], ['lav1', .085, 140], ['fern1', .12, 96], ['delph2', .165, 160], ['day1', .2, 100], ['mim1', .275, 150], ['cos1', .32, 118], ['mim2', .375, 172], ['cos2', .43, 126], ['mim1', .48, 146], ['cup1', .53, 120], ['pop1', .575, 206], ['bud1', .615, 112], ['pop2', .66, 176], ['cup2', .705, 122], ['lav2', .755, 168], ['delph1', .8, 200], ['day1', .835, 108], ['lav1', .875, 178], ['delph2', .92, 170], ['lav2', .958, 138], ['spr1', .985, 86]];
  const fit = W => phone(W)
    ? { hw: 2.9, up: 40, hum: [6, 118], race: [27, 4, 11], leap: [23, 12, 8], wander: [W * .125, W * .034, 8.5], cut: [.24, .5, .745], late: .058 }
    : (k => ({ hw: 4.2 * k, up: 52 * k, hum: [9 * k, W * .22], race: [W * .04, 7 * k, 18 * k], leap: [34 * k, 18 * k, 12 * k], wander: [W * .096, W * .027, 17 * k], cut: [.255, .5, .735] }))(clamp(W / 1440, .56, 1.1));
  touchable(foot, make('#c-foot', { shape: 'master', ink: 'master', take: 2.6, t0: 3, below: '#FCF8F1', fit, garden: W => phone(W) ? small.map(([n, x, h]) => [n, x, h * .88]) : large.map(([n, x, h]) => [n, x, h * .62 * clamp(W / 1440, .56, 1.1)]) }), region, W => phone(W) ? [44, 80] : [60, 112]);
}

/* ---------- menu, reading progress, current section ---------- */
const top = $('#top'), menu = $('.menu'), nav = $('#nav');
if (menu) {
  const open = on => { top.classList.toggle('open', on); menu.setAttribute('aria-expanded', on); };
  menu.addEventListener('click', () => open(!top.classList.contains('open')));
  $$('a', nav).forEach(a => a.addEventListener('click', () => open(false)));
  /* a touch outside only closes the menu; it doesn't also press what is underneath. (iPhones send no click for plain text, so this listens for the touch itself) */
  let shut = -1e4;
  document.addEventListener('pointerdown', e => { if (top.classList.contains('open') && !top.contains(e.target)) { open(false); shut = e.timeStamp; } else shut = -1e4; }, true);
  document.addEventListener('click', e => { if (e.timeStamp - shut < 700) { e.preventDefault(); e.stopPropagation(); } shut = -1e4; }, true);
  addEventListener('keydown', e => { if (e.key === 'Escape' && top.classList.contains('open')) { open(false); menu.focus(); } });
}
/* things settle in as they come into view; the plans and the ways to reach her arrive one after another */
const GATHER = 'main h2, .trio li, .expect, .letter, .money, .card, form, .intro, .grows li > :not(.spot), .way, .plans, .ways, .kinds';
$$(GATHER).forEach(e => { if (!e.matches('.way, .plans, .ways, .kinds')) e.classList.add('rise'); });
$$('.plans, .ways, .kinds').forEach(u => [...u.children].forEach((li, i) => li.style.setProperty('--n', i))); $('.creed')?.style.setProperty('--n', 3);
const arrive = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); arrive.unobserve(e.target); } }), { threshold: .15 });
$$(GATHER).forEach(e => arrive.observe(e));
const read = () => root.style.setProperty('--read', clamp(scrollY / Math.max(1, root.scrollHeight - innerHeight), 0, 1).toFixed(4));
addEventListener('scroll', read, { passive: true }); addEventListener('resize', read); read();
if (hero) {
  const links = new Map($$('a[href^="#"]', nav).map(a => [a.hash.slice(1), a]));
  const spy = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { links.forEach(a => a.removeAttribute('aria-current')); links.get(e.target.id)?.setAttribute('aria-current', 'true'); } }), { rootMargin: '-40% 0px -55%' });
  $$('main > section').forEach(s => spy.observe(s));
}

/* a link straight to a section lands at once, and again when the fonts have settled (unless the visitor has already moved). Gliding between sections starts after that */
const aim = location.hash.length > 1 && performance.getEntriesByType('navigation')[0]?.type === 'navigate' && document.getElementById(location.hash.slice(1)); let still = true;
for (const t of ['wheel', 'touchstart', 'pointerdown', 'keydown']) addEventListener(t, () => { still = false; }, { once: true, passive: true });
Promise.all([document.fonts.ready, new Promise(ok => document.readyState === 'complete' ? ok() : addEventListener('load', ok))]).then(() => { if (aim && still) aim.scrollIntoView(); root.classList.add('glide'); });

/* ---------- questions, one at a time ---------- */
$$('.ask details').forEach((d, i, all) => {
  const s = $('summary', d);
  d.addEventListener('toggle', () => { if (d.open) all.forEach(o => { if (o !== d) o.open = false; }); });
  /* when an answer above closes, keep the question you tapped where your finger is */
  s.addEventListener('click', () => { const y = s.getBoundingClientRect().top; requestAnimationFrame(() => scrollBy({ top: s.getBoundingClientRect().top - y, behavior: 'instant' })); });
});

/* ---------- email and phone stay out of the page source ---------- */
const direct = $('#direct');
direct?.querySelector('button').addEventListener('click', () => {
  const email = ['zainub', 'wavelengthpsychology.com'].join('@'), tel = ['747', '334', '0931'].join('-');
  $('button', direct).remove();
  direct.prepend(...[['mailto:' + email, email.replace('@', '@<wbr>')], ['tel:' + tel, tel]].map(([href, innerHTML]) => Object.assign(document.createElement('a'), { href, innerHTML, className: 'row' })));
  $('a', direct).focus();
});

/* ---------- message form ---------- */
const form = $('#contactForm');
if (form) {
  const HINT = 'Please don’t include health details here. This form is not for emergencies.';
  const KIND = {
    consultation: { label: 'How can we help?', placeholder: 'A sentence or two is plenty.', hint: HINT, button: 'Send message' },
    records: { label: 'How should we reach you?', placeholder: 'The best phone number or email, and a good time to reach you.', hint: 'Please don’t include a date of birth or health details here. Dr. Mallick will follow up to confirm the details.', button: 'Send records request',
      note: 'Records requests may require a signed authorization before records can be released. If records need to go to a third party, you can use the <a href="https://www.texasattorneygeneral.gov/sites/default/files/files/divisions/consumer-protection/hb300-Authorization-Disclose-Health-Info.pdf" target="_blank" rel="noopener">Texas standard authorization form</a>.' },
    general: { label: 'How can we help?', placeholder: 'Share your question, and we’ll follow up with the best next step.', hint: HINT, button: 'Send message' }
  };
  const type = $('#type'), msg = $('#message'), send = $('#send'), sent = $('#sent'), note = $('#recordsNote');
  const show = () => {
    const k = KIND[type.value] || KIND.consultation, must = k === KIND.records;
    $('#messageLabel').textContent = k.label + (must ? ' *' : ''); msg.placeholder = k.placeholder; msg.required = must;
    $('#messageHint').textContent = k.hint; send.textContent = k.button; note.hidden = !k.note; note.innerHTML = k.note || '';
  };
  const say = (text, bad) => { sent.classList.toggle('bad', !!bad); sent.textContent = text; };
  type.addEventListener('change', show); show();
  form.addEventListener('input', () => { if (!send.disabled) say(''); }); /* a new message: take down what was said about the last one */
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if ($('#company').value.trim()) { form.reset(); show(); say('Thank you.'); return; } /* a bot filled in the hidden field */
    send.disabled = true; send.textContent = 'Sending…'; say('');
    try {
      await new Promise(ok => setTimeout(ok, 500)); /* test page only: nothing is sent */
      form.reset(); say('This is a test page, so nothing was sent.');
    } catch (err) {
      say('Something went wrong while sending the form. Please try again, book through the online consultation page, or choose “Show email and phone” on this page.', true);
    } finally { send.disabled = false; show(); }
  });
}

const year = $('#year'); if (year) year.textContent = new Date().getFullYear();
}
