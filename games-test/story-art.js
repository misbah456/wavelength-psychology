/* Story Stage art library. Every picture is drawn here in code: no image files, no network calls.
   Pieces are drawn in a box 100 wide and 100 tall, with the feet at (0,0).
   Places are drawn 800 by 500. Privacy: nothing here stores or sends anything. */
(function () {
  var K = '#16253f', A = {};
  function at(x) { return x ? ' ' + x : ''; }
  function C(x, y, r, f, x2) { return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + f + '"' + at(x2) + '/>'; }
  function E(x, y, rx, ry, f, x2) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="' + rx + '" ry="' + ry + '" fill="' + f + '"' + at(x2) + '/>'; }
  function R(x, y, w, h, rx, f, x2) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + rx + '" fill="' + f + '"' + at(x2) + '/>'; }
  function Pt(d, f, x2) { return '<path d="' + d + '" fill="' + f + '"' + at(x2) + '/>'; }
  function L(d, s, w, x2) { return '<path d="' + d + '" fill="none" stroke="' + s + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + at(x2) + '/>'; }
  function G(inner, x2) { return '<g' + at(x2) + '>' + inner + '</g>'; }
  function rng(seed) { var s = seed; return function () { s = (s * 16807) % 2147483647; return (s % 10000) / 10000; }; }

  /* ================= people ================= */
  A.SKIN = ['#f6d7c0', '#f0cfa8', '#d9a273', '#c98f62', '#b9794f', '#a8683f', '#6b4226', '#4f2f1c'];
  A.HAIRC = ['#17100c', '#3b2314', '#6b4423', '#b5532a', '#d9a441', '#9a9aa2', '#f0f0ee', '#e56f8c', '#3f7f86'];
  A.CLOTH = ['#d9603f', '#e0a43a', '#3fa56b', '#2f8f8f', '#4f7fd0', '#7a63c9', '#e56f8c', '#8a8f9c', '#f4f1ea', '#2b3547'];
  A.HAIR = [['short', 'Short'], ['fade', 'Fade'], ['curly', 'Curly'], ['puffs', 'Puffs'], ['bob', 'Bob'], ['pony', 'Ponytail'], ['long', 'Long'], ['bun', 'Bun'], ['hijab', 'Hijab'], ['bald', 'Bald']];
  A.FEEL = [['happy', 'Happy'], ['calm', 'Calm'], ['sad', 'Sad'], ['crying', 'Crying'], ['angry', 'Angry'], ['scared', 'Scared'], ['surprised', 'Surprised'], ['determined','Determined']];
  A.WEAR = [['plain', 'Everyday'], ['dress', 'Dress'], ['coat', 'Doctor'], ['police', 'Police'], ['fire', 'Firefighter'], ['hero', 'Hero'], ['royal', 'Royal'], ['wizard', 'Wizard'], ['shadow', 'Shadow']];
  A.SIZE = [['grown', 'Grown-up'], ['teen','Teen'], ['kid', 'Kid'], ['little', 'Little one']];

  /* hair is drawn on a head of radius 28 centred at (50,56) */
  function hairBack(k, h) {
    if (k === 'pony') return C(84, 44, 13, h);
    if (k === 'puffs') return C(20, 30, 14, h) + C(80, 30, 14, h);
    if (k === 'bob') return Pt('M18 74V50q0-30 32-30t32 30v24q-6-2-6-10V52q-10-12-26-12T24 52v12q0 8-6 10Z', h);
    if (k === 'long') return Pt('M17 104V50q0-31 33-31t33 31v54q-9 5-15-1V52H32v51q-6 6-15 1Z', h);
    if (k === 'hijab') return Pt('M14 96q-2-74 36-76 38 2 36 76-10 9-36 9t-36-9Z', h);
    if (k === 'bun') return C(50, 20, 11, h);
    return '';
  }
  function hairFront(k, h) {
    if (k === 'short') return Pt('M21 54q-2-34 29-34t29 34q-8-16-29-16T21 54Z', h);
    if (k === 'fade') return Pt('M23 50q0-28 27-28t27 28q-8-12-27-12T23 50Z', h);
    if (k === 'curly') return C(28, 36, 10, h) + C(40, 26, 11, h) + C(54, 24, 11, h) + C(67, 29, 10, h) + C(75, 40, 9, h) + C(23, 47, 8, h);
    if (k === 'hijab') return Pt('M24 54q2-26 26-26t26 26q-8-12-26-12T24 54Z', h);
    if (k === 'bald') return '';
    return Pt('M22 54q2-30 28-30t28 30q-8-14-28-14T22 54Z', h);
  }
  function faceMarks(f,eye) {
    var dots = [39,61].map(function(x){return C(x,57,4.4,'#fffcf5')+C(x,57,3.75,eye||K)+C(x-1,55.5,1.14,'white')}).join(''), cheeks = C(31, 66, 5, '#f29a8e', 'opacity=".5"') + C(69, 66, 5, '#f29a8e', 'opacity=".5"');
    if (f === 'determined') return dots+L('M32 48l11 4M68 48l-11 4M43 69h14',K,2.7);
    if (f === 'calm') return cheeks + L('M34 56q5 5 10 0M56 56q5 5 10 0', K, 2.6) + L('M43 68q7 5 14 0', K, 2.6);
    if (f === 'sad') return dots + L('M32 51l10-4M68 51l-10-4', K, 2.4) + L('M42 72q8-7 16 0', K, 2.6);
    if (f === 'crying') return L('M34 56q5 5 10 0M56 56q5 5 10 0', K, 2.6) + L('M32 50l10-4M68 50l-10-4', K, 2.4) + E(37, 66, 2.4, 4, '#6fb7e8') + E(63, 66, 2.4, 4, '#6fb7e8') + Pt('M43 75q7-10 14 0Z', K);
    if (f === 'angry') return dots + L('M32 46l12 6M68 46l-12 6', K, 2.8) + L('M42 72q8-5 16 0', K, 2.6);
    if (f === 'scared') return C(39, 57, 6.5, '#fff') + C(61, 57, 6.5, '#fff') + C(39, 58, 2.8, K) + C(61, 58, 2.8, K) + L('M32 46q5-3 10-1M58 45q5-2 10 1', K, 2.4) + L('M41 71q3-4 6 0t6 0 6 0', K, 2.4);
    if (f === 'surprised') return C(39, 56, 6, '#fff') + C(61, 56, 6, '#fff') + C(39, 56, 3, K) + C(61, 56, 3, K) + L('M33 45q5-3 10-1M57 44q5-2 10 1', K, 2.4) + E(50, 71, 4, 5, K);
    return cheeks + dots + L('M40 66q10 10 20 0', K, 2.8);
  }
  /* just a head: used for the feeling and hair choices */
  A.head = function (o) {
    var sh = o.wear === 'shadow';
    return '<g transform="translate(-25 -106) scale(.5)">' + (sh ? '' : hairBack(o.hair, o.hc)) + C(50, 56, 28, sh ? '#3d4257' : o.skin) + (sh ? C(39, 57, 4, '#fff') + C(61, 57, 4, '#fff') : hairFront(o.hair, o.hc) + faceMarks(o.feel,o.eye) +
      (o.glasses ? '<g fill="none" stroke="' + K + '" stroke-width="2.2"><circle cx="39" cy="57" r="8"/><circle cx="61" cy="57" r="8"/><path d="M47 57h6"/></g>' : '')) + hat(o) + '</g>';
  };
  function hat(o) {
    var w = o.wear;
    if (w === 'police') return Pt('M22 40q0-22 28-22t28 22Z', '#27367a') + R(18, 38, 64, 7, 3.5, '#16253f') + C(50, 30, 4, '#f3bd4a');
    if (w === 'fire') return Pt('M20 42q0-26 30-26t30 26Z', '#d9482f') + R(14, 38, 72, 7, 3.5, '#b4432b') + R(46, 18, 8, 20, 3, '#f3bd4a');
    if (w === 'royal') return Pt('M26 34l-3-22 13 10 14-14 14 14 13-10-3 22Z', '#f3bd4a') + C(50, 27, 3.2, '#d9482f') + C(34, 29, 2.4, '#4f7fd0') + C(66, 29, 2.4, '#4f7fd0');
    if (w === 'wizard') return Pt('M20 40 54-12l26 52Z', o.cloth) + E(50, 40, 38, 7, o.cloth) + Pt('M50 12l2 5 5 .5-4 3.500 1.500 5-4.500-3-4.500 3 1.500-5-4-3.500 5-.500Z', '#f3bd4a');
    return '';
  }
  A.person = function (o) {
    var w = o.wear, sh = w === 'shadow', t = sh ? '#3d4257' : (w === 'coat' ? '#f7f7f4' : w === 'police' ? '#27367a' : w === 'fire' ? '#e8b23a' : o.cloth),
      skin = sh ? '#3d4257' : o.skin, pants = sh ? '#3d4257' : (w === 'police' ? '#1c2759' : w === 'fire' ? '#c9952a' : '#34425f'), shoe = sh ? '#2c3042' : '#22293a',
      sc = o.size === 'teen' ? .89 : o.size === 'kid' ? 0.74 : o.size === 'little' ? 0.54 : 1, hs = o.size === 'kid' ? 1.22 : o.size === 'little' ? 1.5 : 1, f = o.feel, s = '';
    /* things worn on the back */
    if (w === 'hero') s += Pt('M-12-60q-14 24-16 46 14 6 28-2 14 8 28 2-2-22-16-46Z', '#d9482f');
    if (w === 'royal') s += Pt('M-13-60q-12 26-13 54h52q-1-28-13-54Z', '#7a3fa0') + R(-27, -9, 54, 6, 3, '#f4f1ea');
    /* legs and feet */
    var l=o.pose==='walk'?18:o.pose==='cheer'?14:8;
    [-1,1].forEach(function(side){
     var x=side*l, y=(o.pose==='walk'&&side>0)?-7:-2;
     s+=G(L('M'+(7*side)+' -29L'+x+' '+y,w==='dress'?skin:pants,8)+E(x,y,7.5,3.6,shoe),'class="stage-leg"');
    });
    /* arms: the pose follows the feeling */
    var arm = f === 'scared' || f === 'surprised' ? ['M-13-56L-23-66', 'M13-56L23-66', -24, -69, 24, -69] :
      f === 'happy' ? ['M-13-56L-25-50', 'M13-56L24-70', -27, -49, 25, -73] :
      f === 'angry' ? ['M-13-56L-23-45L-14-38', 'M13-56L23-45L14-38', -13, -37, 13, -37] :
      f === 'crying' ? ['M-13-56L-20-44L-9-60', 'M13-56L20-44L9-60', -8, -62, 8, -62] :
      ['M-13-56L-19-36', 'M13-56L19-36', -19.500, -33, 19.500, -33];
    if(o.pose==='cheer')arm=['M-13-56L-29-76','M13-56L29-76',-30,-78,30,-78];
    if(o.pose==='rest')arm=['M-13-56L-19-36','M13-56L19-36',-19,-33,19,-33];
    if(o.pose==='wave')arm=['M-13-56L-19-36','M13-56L26-55L26-76',-19,-33,26,-77];
    if(o.pose==='walk')arm=['M-13-56L-28-40','M13-56L28-48',-30,-39,29,-47];
    if(o.pose==='hug')arm=['M-13-56L-27-52L-36-62','M13-56L27-52L36-62',-38,-63,38,-63];
    s += L(arm[0], t, 7) + L(arm[1], t, 7);
    /* body */
    if (w === 'wizard') s += Pt('M-14-56q0-8 14-8t14 8L20-3H-20Z', t) + R(-20, -8, 40, 6, 3, '#f3bd4a');
    else if (w === 'dress') s += Pt('M-14-56q0-8 14-8t14 8v20l8 22H-22l8-22Z', t);
    else s += Pt('M-14-56q0-8 14-8t14 8v26q0 4-4 4H-10q-4 0-4-4Z', t);
    if (w === 'coat') s += Pt('M-14-30h28v12q0 3-3 3h-8v-10h-6v10h-8q-3 0-3-3Z', '#f7f7f4') + Pt('M-5-64 0-52 5-64Z', o.cloth) + L('M-6-62q-3 14 3 20M6-62q3 12-2 18', '#2f8f8f', 1.8) + C(3, -42, 2.6, '#2f8f8f');
    if (w === 'police') s += C(-7, -52, 3, '#f3bd4a') + R(-14, -34, 28, 4, 2, '#16253f');
    if (w === 'fire') s += R(-14, -44, 28, 4, 0, '#f7f7f4') + R(-14, -34, 28, 4, 0, '#f7f7f4') + R(-1.500, -62, 3, 34, 0, '#c9952a');
    if (w === 'hero') s += Pt('M0-56l2.500 5 5.500.800-4 3.900.900 5.500L0-43.400l-4.900 2.600.900-5.500-4-3.900 5.500-.800Z', '#f3bd4a') + R(-14, -34, 28, 4, 2, '#f3bd4a');
    /* hands */
    s += C(arm[2], arm[3], 4.2, skin) + C(arm[4], arm[5], 4.2, skin);
    s += R(-3.500, -67, 7, 7, 2, skin);
    /* head, a little bigger on small bodies */
    s += '<g transform="translate(0 -64) scale(' + hs + ') translate(0 64)"><g transform="translate(0 0)">' + A.head(o) + '</g></g>';
    return '<g transform="scale(' + sc + ')">' + s + '</g>';
  };
  function per(skin, hair, hc, cloth, size, wear, feel, glasses) { return { skin: A.SKIN[skin], hair: hair, hc: A.HAIRC[hc], cloth: A.CLOTH[cloth], size: size || 'kid', wear: wear || 'plain', feel: feel || 'happy', glasses: !!glasses }; }

  /* ================= animals ================= */
  function quad(o) {
    var bw = o.bw || 26, bh = o.bh || 14, Lg = o.L || 20, lw = o.lw || 7, c = o.c, dk = o.d, cx = -6, by = -Lg - bh + 5, hr = o.hr || 12,
      hx = o.hx == null ? cx + bw - 1 : o.hx, hy = o.hy == null ? by - bh - 1 : o.hy, sn = o.sn == null ? 6 : o.sn, tx = cx - bw + 3, ty = by - 3, s = '', tl = o.tail;
    if (tl === 'thin') s += L('M' + tx + ' ' + ty + 'q-12-6-8-20', c, 4.5);
    if (tl === 'bushy') s += E(tx - 9, ty - 5, 14, 7, c, 'transform="rotate(28 ' + (tx - 9) + ' ' + (ty - 5) + ')"') + C(tx - 19, ty - 11, 5, o.tip || '#fff');
    if (tl === 'tuft') s += L('M' + tx + ' ' + ty + 'q-14 0-13-16', c, 4) + C(tx - 13, ty - 18, 5, dk);
    if (tl === 'short') s += C(tx - 2, ty + 1, 5.500, o.tip || c);
    if (tl === 'horse') s += Pt('M' + tx + ' ' + (ty - 3) + 'q-16 2-14 30 8-4 8-14t10-8Z', o.mane || dk);
    if (tl === 'curl') s += L('M' + tx + ' ' + ty + 'q-8-2-7-8t6-3-1 5', dk, 3);
    s += R(cx - bw + 9, by, lw, -by, 3, dk) + R(cx + bw - 19, by, lw, -by, 3, dk);
    if (o.neck) s += L('M' + (cx + bw - 9) + ' ' + (by - 3) + 'L' + hx + ' ' + (hy + 4), c, o.neck);
    if (o.wool) { for (var i = 0; i < 7; i++) s += C(cx - bw + 6 + i * (bw * 2 - 12) / 6, by - bh * 0.55, bh * 0.55, c) + C(cx - bw + 6 + i * (bw * 2 - 12) / 6, by + bh * 0.45, bh * 0.5, c); }
    s += E(cx, by, bw, bh, c);
    if (o.body) s += o.body(cx, by, bw, bh);
    s += R(cx - bw + 2, by, lw, -by, 3, c) + R(cx + bw - 11, by, lw, -by, 3, c);
    if (o.hoof) s += R(cx - bw + 2, -5, lw, 5, 2, o.hoof) + R(cx + bw - 11, -5, lw, 5, 2, o.hoof) + R(cx - bw + 9, -5, lw, 5, 2, o.hoof) + R(cx + bw - 19, -5, lw, 5, 2, o.hoof);
    if (o.behind) s += o.behind(hx, hy, hr);
    var hc = o.hc || c, er = o.ear;
    if (er === 'point') s += Pt('M' + (hx - hr * 0.9) + ' ' + (hy - hr * 0.3) + 'L' + (hx - hr * 0.7) + ' ' + (hy - hr * 1.7) + 'L' + (hx + hr * 0.1) + ' ' + (hy - hr * 0.8) + 'Z', hc) + Pt('M' + (hx + hr * 0.05) + ' ' + (hy - hr * 0.8) + 'L' + (hx + hr * 0.55) + ' ' + (hy - hr * 1.7) + 'L' + (hx + hr * 0.9) + ' ' + (hy - hr * 0.3) + 'Z', hc);
    if (er === 'round') s += C(hx - hr * 0.65, hy - hr * 0.75, hr * 0.45, hc) + C(hx + hr * 0.55, hy - hr * 0.8, hr * 0.45, hc);
    if (er === 'long') s += E(hx - hr * 0.45, hy - hr * 1.5, hr * 0.32, hr * 0.95, hc, 'transform="rotate(-12 ' + (hx - hr * 0.45) + ' ' + (hy - hr) + ')"') + E(hx + hr * 0.3, hy - hr * 1.5, hr * 0.32, hr * 0.95, hc, 'transform="rotate(10 ' + (hx + hr * 0.3) + ' ' + (hy - hr) + ')"');
    s += C(hx, hy, hr, hc);
    if (sn) s += E(hx + hr * 0.72, hy + hr * 0.32, sn, sn * 0.74, o.sc || hc) + C(hx + hr * 0.72 + sn * 0.62, hy + hr * 0.18, 1.9, o.nose || K);
    s += C(hx + hr * 0.18, hy - hr * 0.22, 2, K);
    if (er === 'flop') s += E(hx - hr * 0.55, hy + hr * 0.15, hr * 0.4, hr * 0.8, dk, 'transform="rotate(14 ' + (hx - hr * 0.55) + ' ' + hy + ')"');
    if (o.front) s += o.front(hx, hy, hr);
    return s;
  }
  var AN = {
    dog: function () { return quad({ c: '#b9794f', d: '#8f5a38', ear: 'flop', tail: 'thin', sc: '#e6c3a0' }); },
    cat: function () { return quad({ c: '#e9973f', d: '#c57a2a', ear: 'point', tail: 'thin', sn: 4, sc: '#f7dcb9', nose: '#d9603f', bw: 22, bh: 12, L: 16, hr: 11.500 }); },
    rabbit: function () { return quad({ c: '#efe9e1', d: '#d3cabf', ear: 'long', tail: 'short', tip: '#fff', sn: 4, nose: '#e56f8c', bw: 19, bh: 13, L: 10, hr: 11 }); },
    mouse: function () { return '<g transform="scale(.6)">' + quad({ c: '#a4a8b3', d: '#858a96', ear: 'round', tail: 'thin', sn: 5, nose: '#e56f8c', bw: 20, bh: 13, L: 8, hr: 11 }) + '</g>'; },
    fox: function () { return quad({ c: '#e2743a', d: '#b9562a', ear: 'point', tail: 'bushy', sc: '#fff', sn: 7 }); },
    wolf: function () { return quad({ c: '#8b93a3', d: '#6a7181', ear: 'point', tail: 'bushy', tip: '#c9ced8', sc: '#d5d9e0', sn: 8, bw: 29, bh: 15, L: 24, hr: 13 }); },
    horse: function () { return quad({ c: '#9a6238', d: '#7a4a28', ear: 'point', tail: 'horse', mane: '#3b2314', sn: 7, sc: '#7a4a28', bw: 28, bh: 14, L: 30, hr: 10, hx: 30, hy: -78, neck: 13, hoof: '#3b2314',
      behind: function (x, y) { return L('M' + (x - 6) + ' ' + (y - 6) + 'L16-52', '#3b2314', 7); } }); },
    cow: function () { return quad({ c: '#f6f3ee', d: '#d8d2c8', tail: 'tuft', sn: 7, sc: '#f2b0b6', nose: '#b9707a', bw: 29, bh: 16, L: 20, hr: 12, hoof: '#3a3530',
      body: function (cx, by) { return E(cx - 12, by - 3, 9, 7, '#3a3530') + E(cx + 10, by + 5, 7, 5, '#3a3530'); },
      behind: function (x, y, r) { return L('M' + (x - 7) + ' ' + (y - r + 2) + 'q-5-6-1-10M' + (x + 5) + ' ' + (y - r + 1) + 'q5-6 1-10', '#cbb89a', 3.500); },
      front: function (x, y, r) { return E(x - r * 0.9, y - 2, 5, 3, '#3a3530'); } }); },
    sheep: function () { return quad({ c: '#f4f1ea', d: '#4a4640', hc: '#4a4640', wool: 1, tail: 'short', sn: 5, bw: 24, bh: 14, L: 16, hr: 9, lw: 5,
      behind: function (x, y, r) { return C(x - 3, y - r + 2, 7, '#f4f1ea'); }, front: function (x, y) { return C(x + 2, y - 2, 2, '#fff'); } }); },
    pig: function () { return quad({ c: '#f2a9b4', d: '#d98794', ear: 'point', tail: 'curl', sn: 6.500, sc: '#e58d9c', nose: '#b9566a', bw: 26, bh: 16, L: 12, hr: 12 }); },
    lion: function () { return quad({ c: '#e3aa4a', d: '#c08a34', ear: 'round', tail: 'tuft', sn: 7, sc: '#f6e2b8', bw: 28, bh: 15, L: 20, hr: 12,
      behind: function (x, y, r) { return C(x - 2, y, r + 8, '#9a5a24'); } }); },
    tiger: function () { return quad({ c: '#ee8f33', d: '#c9701f', ear: 'round', tail: 'thin', sn: 7, sc: '#fbe9cf', bw: 28, bh: 15, L: 20, hr: 12,
      body: function (cx, by, bw, bh) { return L('M' + (cx - 14) + ' ' + (by - bh + 2) + 'l3 12M' + (cx - 3) + ' ' + (by - bh) + 'l3 13M' + (cx + 8) + ' ' + (by - bh + 2) + 'l3 12', '#2b2018', 3.500); },
      front: function (x, y, r) { return L('M' + (x - 5) + ' ' + (y - r + 2) + 'l2 5M' + (x + 1) + ' ' + (y - r + 1) + 'l1 5', '#2b2018', 2.4); } }); },
    bear: function () { return quad({ c: '#8a5a3a', d: '#6b4226', ear: 'round', tail: 'short', sn: 7, sc: '#d9b48a', bw: 30, bh: 19, L: 16, hr: 14, lw: 10 }); },
    elephant: function () { return quad({ c: '#9aa3b2', d: '#7b8494', tail: 'thin', sn: 0, bw: 31, bh: 21, L: 20, hr: 16, hx: 26, hy: -50, lw: 11,
      front: function (x, y) { return L('M' + (x + 12) + ' ' + (y + 2) + 'q10 6 8 24t10 14', '#9aa3b2', 8) + E(x - 9, y + 2, 10, 15, '#7b8494') + L('M' + (x + 6) + ' ' + (y + 12) + 'q8 8 14 2', '#f4f1ea', 3.500); } }); },
    monkey: function () { return L('M-16-16q-22-2-18-26t-10-18', '#8a5a3a', 5) + E(0, -24, 16, 20, '#8a5a3a') + E(0, -20, 9, 13, '#e6c3a0') + L('M-13-34q-14 6-12 22M13-34q14 6 12 22', '#8a5a3a', 7) + L('M-8-8l-6 8M8-8l6 8', '#8a5a3a', 7) +
      C(-17, -56, 7, '#8a5a3a') + C(17, -56, 7, '#8a5a3a') + C(-17, -56, 3.500, '#e6c3a0') + C(17, -56, 3.500, '#e6c3a0') + C(0, -54, 17, '#8a5a3a') + E(0, -50, 12, 11, '#e6c3a0') + C(-5, -55, 2.2, K) + C(5, -55, 2.2, K) + L('M-5-46q5 4 10 0', K, 2.2); },
    bird: function () { return L('M-4-2v-10M6-2v-10', '#e0a43a', 3) + E(0, -24, 18, 15, '#4f9fd8') + Pt('M-14-22q-22-6-28-22 20 2 30 12Z', '#3a7fb8') + C(13, -38, 11, '#4f9fd8') + Pt('M22-40l12 3-12 5Z', '#e0a43a') + C(16, -41, 2, K) + E(2, -20, 11, 7, '#8fc7ee', 'transform="rotate(-18 2 -20)"'); },
    owl: function () { return E(0, -30, 22, 28, '#8a6a4a') + E(0, -22, 13, 17, '#d9c2a0') + Pt('M-20-50l2-14 10 8ZM20-50l-2-14-10 8Z', '#8a6a4a') + C(-9, -42, 9, '#fff') + C(9, -42, 9, '#fff') + C(-9, -42, 4, K) + C(9, -42, 4, K) + Pt('M-4-36h8l-4 7Z', '#e0a43a') +
      L('M-6-20q3 3 6 0t6 0M-6-12q3 3 6 0t6 0', '#8a6a4a', 2) + L('M-8-3h6M2-3h6', '#e0a43a', 3.500); },
    butterfly: function () { return E(-15, -44, 15, 13, '#e56f8c', 'transform="rotate(-20 -15 -44)"') + E(15, -44, 15, 13, '#e56f8c', 'transform="rotate(20 15 -44)"') + E(-12, -24, 11, 10, '#f3bd4a', 'transform="rotate(20 -12 -24)"') + E(12, -24, 11, 10, '#f3bd4a', 'transform="rotate(-20 12 -24)"') +
      C(-16, -45, 4, '#fff', 'opacity=".7"') + C(16, -45, 4, '#fff', 'opacity=".7"') + R(-2.500, -50, 5, 34, 2.500, K) + L('M-1-50q-4-8-9-9M1-50q4-8 9-9', K, 1.8); },
    snake: function () { return L('M-38-6q8-16 18-6t18 0 14-10q4-10 4-22', '#4c9a5a', 10) + E(18, -48, 9, 7, '#4c9a5a') + C(21, -50, 1.8, K) + L('M26-46l8 2-3 3M34-44l2-3', '#d9482f', 1.6) + L('M-30-8q6-8 12-2M0-8q6-6 10 0', '#f3bd4a', 2.5); },
    spider: function () { return L('M-8-18q-16-14-26-4M-9-14q-18-2-24 12M8-18q16-14 26-4M9-14q18-2 24 12M-6-10q-10 6-12 10M6-10q10 6 12 10M-7-22q-10-14-22-16M7-22q10-14 22-16', '#2b2433', 3) + E(0, -16, 12, 10, '#3a3146') + C(0, -29, 8, '#3a3146') + C(-3, -30, 2, '#fff') + C(3, -30, 2, '#fff') + C(-3, -30, .9, K) + C(3, -30, .9, K); },
    frog: function () { return E(0, -16, 22, 15, '#5fb35a') + E(0, -11, 14, 9, '#bfe3a0') + E(-19, -6, 9, 5, '#4a9a48') + E(19, -6, 9, 5, '#4a9a48') + C(-10, -31, 8, '#5fb35a') + C(10, -31, 8, '#5fb35a') + C(-10, -32, 4.500, '#fff') + C(10, -32, 4.500, '#fff') + C(-10, -32, 2.2, K) + C(10, -32, 2.2, K) + L('M-9-19q9 6 18 0', K, 2.2); },
    turtle: function () { return E(-24, -6, 7, 5, '#6fae5c') + E(14, -6, 7, 5, '#6fae5c') + Pt('M-34-10q4-28 30-28t30 28Z', '#3f8a5a') + L('M-18-22l8 10M4-34v24M22-22l-8 10M-10-12h28', '#2c6b44', 2.5) + R(-36, -13, 64, 6, 3, '#6fae5c') + C(36, -18, 10, '#6fae5c') + C(39, -21, 2, K) + L('M38-14q3 2 6 0', K, 1.8); },
    croc: function () { return L('M-20-8v8M-6-8v8M14-8v8M26-8v8', '#3d7a43', 6) + Pt('M-50-10q14-2 22-10h34q14 0 20 4h18q6 0 6 6t-6 6H-22q-18 0-28-6Z', '#4f9a55') + Pt('M4-16l3-6 3 6 3-6 3 6-3 0ZM-22-20l4-7 4 7 4-7 4 7 4-7 4 7Z', '#3d7a43') + C(22, -17, 3.500, '#fff') + C(22.500, -17, 1.6, K) + L('M24-6h22', '#2c5a32', 1.6) + Pt('M28-6l2 4 2-4ZM36-6l2 4 2-4Z', '#fff'); },
    dino: function () { return L('M-12-18v16h8M6-18v16h8', '#3f8f58', 9) + Pt('M-50-34q18 2 28-10 8-12 26-10l4-16q2-12 16-12h12q10 0 10 10v6H26v4h16q0 8-10 8H22l-2 16q-4 22-26 22h-8q-22-2-36-18Z', '#55ad6a') + L('M12-34l10 4-3 5', '#3f8f58', 4) + C(28, -70, 2.6, K) + Pt('M30-56l2 4 2-4ZM37-56l2 4 2-4Z', '#fff') + L('M-30-36l4-6 5 5 4-7 5 5', '#3f8f58', 3); },
    fish: function () { return Pt('M-34-40l-14-12v28Z', '#e58a2e') + E(-4, -38, 32, 18, '#f3a43f') + Pt('M-8-54q8-12 20-6l-6 8Z', '#e58a2e') + L('M-12-50q4 12 0 24M2-54q4 16 0 32', '#fff', 4) + C(16, -42, 4, '#fff') + C(17, -42, 2, K) + L('M22-34q3 2 5 0', K, 1.8); },
    shark: function () { return Pt('M-28-34l-20-16 4 18-4 16Z', '#6f8196') + Pt('M-36-32q20-22 52-20 24 2 32 16-8 16-32 18-32 2-52-14Z', '#8496ab') + Pt('M-22-24q24 12 62 0-8 12-30 14-20 0-32-14Z', '#eef1f4') + Pt('M-4-50l6-20 12 20Z', '#6f8196') + Pt('M-6-22l-6 14 16-10Z', '#6f8196') + C(30, -40, 2.5, K) + L('M24-28q8 4 16-2', K, 1.8) + Pt('M27-27l2 4 2-4ZM33-28l2 4 2-4Z', '#fff'); },
    whale: function () { return Pt('M-34-30q-14-6-12-20 6 8 12 6 0-8 8-10-2 12-2 20Z', '#3f6fa8') + Pt('M-40-24q4-26 40-28 34-2 46 22-4 22-44 22-34 0-42-16Z', '#4f83c2') + Pt('M-30-12q30 14 70-6-8 16-40 16-22 0-30-10Z', '#dbe8f5') + C(30, -32, 2.5, K) + L('M6-52q-2-12-10-14M8-52q4-12 12-12', '#8fc7ee', 3); },
    octopus: function () { return L('M-16-24q-18 6-22 22M-8-20q-8 10-10 20M0-20v20M8-20q8 10 10 20M16-24q18 6 22 22', '#b06fc4', 6) + E(0, -40, 22, 24, '#c584d8') + C(-8, -40, 5, '#fff') + C(8, -40, 5, '#fff') + C(-8, -39, 2.4, K) + C(8, -39, 2.4, K) + L('M-5-28q5 4 10 0', K, 2); }
  };

  /* ================= pretend ================= */
  var PR = {
    dragon: function () { return Pt('M-10-44q-22-34-34-22 10 2 10 14-10-2-12 8 12-2 22 8Z', '#c7402f') + L('M-22-10q-22 2-24-14', '#3fa56b', 8) + Pt('M-48-28l-2-10 9 5Z', '#f3bd4a') + L('M-12-14v12M10-14v12', '#2f8a56', 9) + E(0, -26, 24, 18, '#3fa56b') + E(2, -20, 14, 10, '#bfe3a0') +
      L('M14-34q10-10 12-26', '#3fa56b', 13) + E(30, -66, 15, 11, '#3fa56b') + Pt('M20-74l-2-12 9 7ZM32-76l2-11 6 9Z', '#f3bd4a') + C(31, -69, 2.6, '#fff') + C(31.500, -69, 1.4, K) + C(42, -66, 1.2, K) + Pt('M44-62q10-2 16-10-2 10 4 14-10 0-12 6Z', '#f08a2e') +
      Pt('M-16-40l5-8 5 8 5-8 5 8Z', '#f3bd4a'); },
    unicorn: function () { return quad({ c: '#f8f6f3', d: '#dcd7e0', ear: 'point', tail: 'horse', mane: '#c584d8', sn: 7, sc: '#f2d4dc', nose: '#b9707a', bw: 28, bh: 14, L: 30, hr: 10, hx: 30, hy: -76, neck: 13, hoof: '#f3bd4a',
      behind: function (x, y) { return L('M' + (x - 6) + ' ' + (y - 6) + 'L16-52', '#e56f8c', 7) + L('M' + (x - 3) + ' ' + (y - 2) + 'L18-48', '#8496e6', 4); },
      front: function (x, y, r) { return Pt('M' + (x + 1) + ' ' + (y - r + 2) + 'l7-17 1 18Z', '#f3bd4a'); } }); },
    monster: function () { return L('M-12-10v8M12-10v8', '#6a4fb0', 10) + Pt('M-26-20q-4-50 26-50t26 50q0 14-26 14t-26-14Z', '#8468d6') + Pt('M-16-66l-6-14 12 8ZM16-66l6-14-12 8Z', '#f3bd4a') + L('M-26-36q-12 2-14 14M26-36q12 2 14 14', '#8468d6', 8) + C(0, -48, 10, '#fff') + C(1, -47, 4.500, K) +
      Pt('M-12-28q12 10 24 0-2 10-12 10t-12-10Z', K) + Pt('M-6-27l3 5 3-5ZM2-27l3 5 3-5Z', '#fff') + C(-16, -18, 3, '#6a4fb0') + C(15, -14, 3, '#6a4fb0') + C(-4, -12, 2.5, '#6a4fb0'); },
    scary: function () { return Pt('M-30 0q-6-40 4-64 8-22 26-22t26 22q10 24 4 64l-10-10-10 10-10-10-10 10-10-10Z', '#2b2f45') + Pt('M-22-70l-10-18 16 8ZM22-70l10-18-16 8Z', '#2b2f45') + Pt('M-16-56l12 6-12 6ZM16-56l-12 6 12 6Z', '#f3bd4a') +
      Pt('M-14-34h28l-4 8-4-6-3 7-3-7-3 7-3-7-4 6Z', '#f4f1ea') + L('M-30-38q-14 4-16 20M30-38q14 4 16 20', '#2b2f45', 8); },
    ghost: function () { return Pt('M-24-4q-2-70 24-70t24 70l-8-7-8 7-8-7-8 7-8-7Z', '#f6f8fb') + Pt('M-24-4q-2-70 24-70-14 14-14 68l-2 2Z', '#e3e8f0') + E(-8, -46, 4, 6, K) + E(8, -46, 4, 6, K) + E(0, -30, 4, 5, K); },
    fairy: function () { return E(-16, -50, 14, 20, '#cfe9f7', 'transform="rotate(-24 -16 -50)" opacity=".9"') + E(16, -50, 14, 20, '#cfe9f7', 'transform="rotate(24 16 -50)" opacity=".9"') +
      '<g transform="translate(0 -12) scale(.62)">' + A.person(per(3, 'bun', 1, 6, 'grown', 'dress', 'happy')) + '</g>' + L('M12-36l14-12', '#8a6a4a', 2) + Pt('M27-56l1.800 4.500 4.700.400-3.600 3 1.200 4.600-4.100-2.500-4.100 2.500 1.200-4.600-3.600-3 4.700-.400Z', '#f3bd4a'); },
    mermaid: function () { return Pt('M-10-36q-4 20 8 30l-12 10q12 2 18-6 4 8 16 4l-10-10q8-12 0-28Z', '#2f9f9a') + '<g transform="translate(0 -30) scale(.7)"><g transform="translate(0 30)">' +
      Pt('M-14-56q0-8 14-8t14 8v22H-14Z', '#e56f8c') + L('M-13-56L-22-40M13-56L22-40', A.SKIN[2], 7) + C(-23, -38, 4.2, A.SKIN[2]) + C(23, -38, 4.2, A.SKIN[2]) + R(-3.500, -67, 7, 7, 2, A.SKIN[2]) + A.head(per(2, 'long', 3, 6, 'grown', 'plain', 'happy')) + '</g></g>'; },
    robot: function () { return L('M-10-22v20M10-22v20', '#7b8494', 8) + R(-18, -6, 14, 6, 3, '#5d6675') + R(4, -6, 14, 6, 3, '#5d6675') + L('M-20-52h-10v16M20-52h10v16', '#7b8494', 6) + R(-20, -60, 40, 40, 8, '#aeb7c5') + R(-12, -50, 24, 14, 4, '#16253f') + C(-5, -43, 3, '#6fd09a') + C(5, -43, 3, '#f3bd4a') +
      R(-4, -66, 8, 8, 2, '#7b8494') + R(-16, -92, 32, 28, 8, '#c5ccd8') + C(-7, -79, 4.500, '#16253f') + C(7, -79, 4.500, '#16253f') + C(-7, -79, 1.8, '#6fd0e8') + C(7, -79, 1.8, '#6fd0e8') + R(-7, -71, 14, 3, 1.500, '#16253f') + L('M0-92v-6', '#7b8494', 3) + C(0, -99, 3, '#ef8263'); },
    alien: function () { return L('M-7-22v20M7-22v20', '#4fa77a', 7) + E(-9, -2, 7, 3.500, '#3d8a63') + E(9, -2, 7, 3.500, '#3d8a63') + L('M-12-44q-14 6-14 20M12-44q14 6 14 20', '#6fd09a', 6) + Pt('M-13-48q0-6 13-6t13 6v24q0 5-5 5H-8q-5 0-5-5Z', '#6fd09a') +
      L('M-10-84q-6-10-12-10M10-84q6-10 12-10', '#6fd09a', 3) + C(-23, -95, 3.500, '#f3bd4a') + C(23, -95, 3.500, '#f3bd4a') + E(0, -68, 22, 19, '#6fd09a') + E(-9, -68, 6, 8, K, 'transform="rotate(18 -9 -68)"') + E(9, -68, 6, 8, K, 'transform="rotate(-18 9 -68)"') + C(-10, -71, 1.8, '#fff') + C(8, -71, 1.8, '#fff') + L('M-4-56q4 3 8 0', K, 2); },
    snowman: function () { return C(0, -18, 20, '#f6f8fb') + C(0, -48, 15, '#f6f8fb') + C(0, -72, 11, '#f6f8fb') + R(-10, -92, 20, 12, 2, '#2b3547') + R(-15, -82, 30, 4, 2, '#2b3547') + C(-4, -74, 1.8, K) + C(4, -74, 1.8, K) + Pt('M0-71l12 3-12 2Z', '#f08a2e') +
      L('M-14-50l-16-10M14-50l16-10', '#8a5a3a', 3) + C(0, -52, 2, K) + C(0, -44, 2, K) + R(-12, -64, 24, 5, 2.500, '#d9482f'); },
    genie: function () { return Pt('M-4-2q-14-10-6-22t18-14q-18-4-20-14h28q14 12 6 26t-10 14q-8 4-16 10Z', '#7ad0e8') + '<g transform="translate(2 -34) scale(.6)"><g transform="translate(0 30)">' + Pt('M-14-56q0-8 14-8t14 8v22H-14Z', '#7a63c9') +
      L('M-13-56L-23-45L-14-38M13-56L23-45L14-38', A.SKIN[5], 7) + R(-3.500, -67, 7, 7, 2, A.SKIN[5]) + A.head(per(5, 'bald', 0, 5, 'grown', 'plain', 'happy')) + Pt('M-11-98q11-12 22 0-4 6-11 6t-11-6Z', '#f3bd4a') + '</g></g>'; }
  };

  /* ================= buildings, barriers, and ways to go ================= */
  function win(x, y, w, h) { return R(x, y, w, h, 2, '#bfe3f2') + L('M' + (x + w / 2) + ' ' + y + 'v' + h + 'M' + x + ' ' + (y + h / 2) + 'h' + w, '#fff', 1.5); }
  function wheel(x, r) { return C(x, -r, r, '#22293a') + C(x, -r, r * 0.42, '#c5ccd8'); }
  var BU = {
    house: function () { return R(-34, -52, 68, 52, 3, '#f6e3b8') + Pt('M-44-50 0-92l44 42Z', '#d9603f') + R(18, -88, 10, 20, 2, '#b4432b') + R(-8, -30, 16, 30, 3, '#8a5a3a') + C(4, -15, 1.6, '#f3bd4a') + win(-28, -42, 14, 14) + win(14, -42, 14, 14); },
    apartment: function () { var s = R(-30, -96, 60, 96, 4, '#c9b8a4'); for (var i = 0; i < 4; i++) s += win(-22, -88 + i * 20, 12, 12) + win(-6, -88 + i * 20, 12, 12) + win(10, -88 + i * 20, 12, 12); return s + R(-8, -20, 16, 20, 2, '#5d6675'); },
    castle: function () { return R(-30, -56, 60, 56, 2, '#b9bfcb') + R(-46, -78, 22, 78, 2, '#a4abb8') + R(24, -78, 22, 78, 2, '#a4abb8') + Pt('M-46-78v-10h6v6h5v-6h6v6h5v-6h0v10ZM24-78v-10h6v6h5v-6h6v6h5v10Z', '#a4abb8') + Pt('M-30-56v-9h8v5h8v-5h8v5h12v-5h8v5h8v-5h8v9Z', '#b9bfcb') +
      Pt('M-12 0v-22q0-12 12-12t12 12V0Z', '#6b4226') + L('M0-34V0', '#4f2f1c', 2) + R(-39, -62, 8, 12, 4, '#3a4257') + R(31, -62, 8, 12, 4, '#3a4257') + L('M0-65v-26', '#5d6675', 2.5) + Pt('M0-92l16 5-16 6Z', '#d9482f'); },
    school: function () { return R(-44, -48, 88, 48, 3, '#e9a35f') + Pt('M-20-48 0-70l20 22Z', '#c9783a') + R(-14, -48, 28, 48, 0, '#f0b877') + C(0, -52, 6, '#fff') + L('M0-56v4l3 2', K, 1.5) + R(-8, -24, 16, 24, 2, '#8a5a3a') + win(-38, -38, 14, 12) + win(24, -38, 14, 12) + win(-38, -20, 14, 12) + win(24, -20, 14, 12) + L('M0-70v-16', '#5d6675', 2) + Pt('M0-86l12 4-12 4Z', '#3fa56b'); },
    hospital: function () { return R(-40, -70, 80, 70, 4, '#f4f6f9') + R(-40, -70, 80, 12, 4, '#6fb7e8') + C(0, -50, 11, '#fff') + R(-2.500, -58, 5, 16, 1, '#d9482f') + R(-8, -52.500, 16, 5, 1, '#d9482f') + R(-10, -24, 20, 24, 2, '#8fc7ee') + L('M0-24V0', '#fff', 1.5) + win(-34, -52, 14, 12) + win(20, -52, 14, 12) + win(-34, -30, 14, 12) + win(20, -30, 14, 12); },
    shop: function () { return R(-36, -50, 72, 50, 3, '#f4e6c8') + Pt('M-40-50h80l-6-18h-68Z', '#3fa56b') + L('M-26-68l-3 18M-12-68l-1 18M2-68l1 18M16-68l3 18', '#fff', 5) + R(-30, -38, 30, 24, 2, '#bfe3f2') + R(8, -34, 18, 34, 2, '#8a5a3a') + C(22, -17, 1.6, '#f3bd4a'); },
    tent: function () { return Pt('M-44 0 0-70l44 70Z', '#e0a43a') + Pt('M-14 0 0-34l14 34Z', '#6b4226') + L('M0-70v-8', '#8a5a3a', 3) + L('M0-70l-22 70M0-70l22 70', '#c98a2a', 2); },
    tower: function () { return R(-16, -80, 32, 80, 2, '#a4abb8') + Pt('M-22-78 0-100l22 22Z', '#7a3fa0') + R(-6, -62, 12, 18, 6, '#3a4257') + R(-7, -20, 14, 20, 7, '#6b4226') + L('M-16-40h32M-16-22h32', '#8f96a4', 1.5); },
    treehouse: function () { return R(-7, -50, 14, 50, 3, '#8a5a3a') + C(-20, -74, 20, '#4c9a5a') + C(20, -74, 20, '#4c9a5a') + C(0, -86, 18, '#5fb35a') + R(-24, -66, 48, 28, 3, '#d9a273') + Pt('M-30-64 0-84l30 20Z', '#b4432b') + R(-6, -56, 12, 18, 2, '#6b4226') + L('M16-38V0M26-38V0M16-28h10M16-18h10M16-8h10', '#6b4226', 2.5); },
    fence: function () { var s = R(-48, -30, 96, 5, 2, '#c9a273') + R(-48, -14, 96, 5, 2, '#c9a273'); for (var i = 0; i < 6; i++) s += Pt('M' + (-46 + i * 17) + ' 0v-36l5-7 5 7V0Z', '#e6c79c'); return s; },
    wall: function () { var s = R(-48, -52, 96, 52, 2, '#b06a4a'); for (var r = 0; r < 4; r++) { s += L('M-48 ' + (-13 * r - 13) + 'h96', '#e9c9b4', 1.5); for (var c = 0; c < 5; c++) s += L('M' + (-36 + c * 22 + (r % 2 ? 11 : 0)) + ' ' + (-13 * r) + 'v-13', '#e9c9b4', 1.5); } return s; },
    gate: function () { return R(-40, -70, 12, 70, 3, '#8f96a4') + R(28, -70, 12, 70, 3, '#8f96a4') + Pt('M-28 0v-44q0-22 28-22t28 22V0Z', '#3a4257') + L('M-18-2v-50M-9-2v-60M0-2v-64M9-2v-60M18-2v-50M-28-30h56', '#8f96a4', 2.5) + C(-34, -74, 6, '#8f96a4') + C(34, -74, 6, '#8f96a4'); },
    door: function () { return R(-20, -78, 40, 78, 4, '#6b4226') + R(-16, -74, 32, 74, 3, '#a8683f') + R(-11, -68, 22, 26, 2, '#8f5a38') + R(-11, -36, 22, 30, 2, '#8f5a38') + C(10, -38, 2.6, '#f3bd4a'); },
    bridge: function () { return Pt('M-50 0q0-36 50-36t50 36h-14q0-22-36-22T-36 0Z', '#a4abb8') + R(-50, -42, 100, 8, 3, '#8a5a3a') + L('M-40-42v-12M-20-42v-12M0-42v-12M20-42v-12M40-42v-12M-46-54h92', '#6b4226', 3); },
    cage: function () { return R(-30, -8, 60, 8, 3, '#5d6675') + R(-30, -70, 60, 7, 3, '#5d6675') + L('M-24-64v56M-12-64v56M0-64v56M12-64v56M24-64v56', '#8f96a4', 3) + L('M0-70v-8', '#5d6675', 3) + C(0, -81, 4, 'none', 'stroke="#5d6675" stroke-width="2.5"'); },
    ladder: function () { return L('M-12 0l6-90M12 0l-6-90', '#a8683f', 5) + L('M-11-12h22M-10-28h20M-9-44h18M-8-60h16M-7-76h14', '#c98f62', 4); },
    well: function () { return R(-22, -28, 44, 28, 3, '#a4abb8') + L('M-22-14h44M-8-28v14M8-28v14M0-14V0', '#8f96a4', 1.5) + L('M-18-28v-34M18-28v-34', '#8a5a3a', 4) + Pt('M-28-58 0-78l28 20Z', '#b4432b') + L('M0-58v18', '#6b4226', 1.5) + R(-5, -42, 10, 9, 2, '#6b4226'); },
    signpost: function () { return R(-3, -70, 6, 70, 2, '#8a5a3a') + Pt('M-2-66h30l8 8-8 8H-2Z', '#e6c79c') + Pt('M2-44h-30l-8 8 8 8H2Z', '#e6c79c'); },
    road: function () { return Pt('M-50 0l14-26h72l14 26Z', '#5d6675') + L('M0-24v6M0-12v8', '#f3bd4a', 3); },
    car: function () { return Pt('M-42-10q0-12 10-14l8-14q2-4 8-4h20q6 0 10 4l10 12q16 2 16 14v4q0 4-4 4h-74q-4 0-4-4Z', '#d9482f') + Pt('M-20-26l6-11h12v11ZM4-26v-11h10l9 11Z', '#bfe3f2') + wheel(-22, 9) + wheel(22, 9); },
    bus: function () { return R(-46, -50, 92, 44, 8, '#f3bd4a') + R(-46, -22, 92, 5, 0, '#2b3547') + win(-40, -44, 14, 16) + win(-22, -44, 14, 16) + win(-4, -44, 14, 16) + win(14, -44, 14, 16) + R(32, -44, 10, 30, 2, '#bfe3f2') + wheel(-26, 9) + wheel(24, 9); },
    ambulance: function () { return Pt('M-46-48h62v42h-62Z', '#f7f7f4') + Pt('M16-36h14l14 14v16H16Z', '#f7f7f4') + Pt('M20-32h9l10 10H20Z', '#bfe3f2') + R(-46, -22, 90, 5, 0, '#d9482f') + R(-22, -44, 6, 18, 1, '#d9482f') + R(-28, -38, 18, 6, 1, '#d9482f') + R(-8, -54, 10, 6, 2, '#4f9fd8') + wheel(-26, 9) + wheel(24, 9); },
    police: function () { return Pt('M-42-10q0-12 10-14l8-14q2-4 8-4h20q6 0 10 4l10 12q16 2 16 14v4q0 4-4 4h-74q-4 0-4-4Z', '#27367a') + Pt('M-16-22h34v16h-34Z', '#f7f7f4') + Pt('M-20-26l6-11h12v11ZM4-26v-11h10l9 11Z', '#bfe3f2') + R(-8, -48, 8, 6, 2, '#d9482f') + R(0, -48, 8, 6, 2, '#4f9fd8') + C(1, -14, 4, '#f3bd4a') + wheel(-22, 9) + wheel(22, 9); },
    firetruck: function () { return R(-46, -40, 64, 34, 3, '#d9482f') + Pt('M18-46h18q8 0 8 8v32H18Z', '#c23a25') + R(24, -40, 14, 12, 2, '#bfe3f2') + L('M-42-48h56M-42-56h56M-34-56v8M-22-56v8M-10-56v8M2-56v8', '#c5ccd8', 3) + R(-46, -20, 90, 4, 0, '#f3bd4a') + R(22, -52, 8, 6, 2, '#4f9fd8') + wheel(-28, 9) + wheel(26, 9); },
    bike: function () { return C(-22, -14, 14, 'none', 'stroke="#22293a" stroke-width="4"') + C(22, -14, 14, 'none', 'stroke="#22293a" stroke-width="4"') + L('M-22-14l12-24h22l10 24M-10-38l12 24h-24M12-38l-10 24M10-46h10M-14-42h10', '#2f8f8f', 4); },
    boat: function () { return Pt('M-44-22h88l-12 20h-64Z', '#a8683f') + R(-2, -84, 4, 62, 2, '#6b4226') + Pt('M4-82l32 50H4Z', '#f7f7f4') + Pt('M-4-74l-26 42h26Z', '#f0e2c4') + L('M-50-2q8-6 16 0t16 0 16 0 16 0 16 0 16 0', '#6fb7e8', 3); },
    plane: function () { return Pt('M-46-46q0-8 12-8h56q24 0 24 10t-24 10h-56q-12 0-12-12Z', '#f4f6f9') + Pt('M-46-48l-6-22h12l12 20Z', '#d9482f') + Pt('M-8-40l-22 26h14l28-26Z', '#c5ccd8') + Pt('M-4-52l-14-18h10l22 18Z', '#c5ccd8') + L('M-20-46h8M-4-46h8M12-46h8', '#6fb7e8', 5) + Pt('M30-52q10 2 14 8H28Z', '#6fb7e8'); },
    rocket: function () { return Pt('M-12-18l-14 16 16-4ZM12-18l14 16-16-4Z', '#d9482f') + Pt('M0-98q18 22 14 78h-28q-4-56 14-78Z', '#f4f6f9') + Pt('M0-98q9 11 12 26h-24q3-15 12-26Z', '#d9482f') + C(0, -52, 8, '#6fb7e8') + C(0, -52, 8, 'none', 'stroke="#8f96a4" stroke-width="3"') + Pt('M-8-20h16l-8 20Z', '#f3bd4a'); },
    train: function () { return R(-44, -38, 54, 30, 4, '#3fa56b') + R(10, -56, 32, 48, 4, '#2f8a56') + win(16, -50, 20, 16) + R(-34, -54, 12, 18, 2, '#22293a') + R(-38, -58, 20, 6, 3, '#22293a') + C(-12, -64, 6, '#e3e8f0') + C(-2, -74, 8, '#e3e8f0') + wheel(-28, 9) + wheel(-6, 9) + wheel(26, 11) + R(-46, -12, 92, 4, 2, '#d9482f'); },
    wheelchair: function () { return C(-4, -18, 18, 'none', 'stroke="#22293a" stroke-width="4"') + C(-4, -18, 3, '#22293a') + L('M-4-18l-6-36M-10-54h-10M-8-38h24l6 26h8', '#5d6675', 4) + R(-12, -42, 26, 6, 3, '#4f7fd0') + R(-16, -62, 6, 26, 3, '#4f7fd0') + C(28, -5, 5, '#22293a'); }
  };

  /* ================= nature ================= */
  var NA = {
    tree: function () { return Pt('M-7 0q3-20 0-44h14q-3 24 0 44Z', '#8a5a3a') + C(-20, -56, 20, '#4c9a5a') + C(20, -56, 20, '#4c9a5a') + C(0, -74, 24, '#5fb35a') + C(-2, -50, 18, '#5fb35a') + C(-8, -80, 5, '#8fd08a', 'opacity=".6"'); },
    pine: function () { return R(-5, -16, 10, 16, 2, '#8a5a3a') + Pt('M-30-14 0-52l30 38Z', '#2f7a50') + Pt('M-24-38 0-74l24 36Z', '#39895c') + Pt('M-17-62 0-96l17 34Z', '#439a69'); },
    appletree: function () { return Pt('M-7 0q3-20 0-44h14q-3 24 0 44Z', '#8a5a3a') + C(-20, -56, 20, '#4c9a5a') + C(20, -56, 20, '#4c9a5a') + C(0, -74, 24, '#5fb35a') + C(-2, -50, 18, '#5fb35a') + C(-18, -62, 5, '#d9482f') + C(6, -80, 5, '#d9482f') + C(20, -54, 5, '#d9482f') + C(-2, -52, 5, '#d9482f'); },
    deadtree: function () { return L('M0 0v-54M0-40l-22-22M0-50l20-24M-12-52l-12-4M10-62l14 2M0-54l-6-28M-6-70l-10-8', '#5a4636', 6); },
    palm: function () { return L('M-6 0q10-40 4-74', '#a8683f', 8) + L('M-2-74q-20-14-40-4M-2-74q-10-22-30-22M-2-74q14-20 36-14M-2-74q22-6 38 10M-2-74q4-18 22-24', '#3fa56b', 7) + C(2, -70, 4, '#6b4226') + C(-7, -69, 4, '#6b4226'); },
    bush: function () { return C(-20, -14, 16, '#4c9a5a') + C(18, -14, 17, '#4c9a5a') + C(0, -24, 20, '#5fb35a') + R(-34, -10, 68, 10, 5, '#4c9a5a') + C(-10, -24, 3, '#e56f8c') + C(12, -18, 3, '#e56f8c') + C(0, -34, 3, '#e56f8c'); },
    flower: function () { var s = L('M0 0v-40', '#3fa56b', 4) + E(-9, -14, 9, 4.500, '#3fa56b', 'transform="rotate(28 -9 -14)"') + E(9, -22, 9, 4.500, '#3fa56b', 'transform="rotate(-28 9 -22)"'); for (var i = 0; i < 6; i++) s += E(0, -62, 6.500, 11, '#e56f8c', 'transform="rotate(' + i * 60 + ' 0 -50)"'); return s + C(0, -50, 7, '#f3bd4a'); },
    grass: function () { return L('M-24 0q-2-16-10-24M-16 0q0-20 4-30M-6 0q-2-14-8-20M4 0q2-18 10-28M14 0q0-12-4-20M24 0q2-12 8-18', '#4c9a5a', 4); },
    mushroom: function () { return R(-7, -26, 14, 26, 6, '#f4ecd8') + Pt('M-28-24q0-28 28-28t28 28q-28 8-56 0Z', '#d9482f') + C(-12, -36, 5, '#fff') + C(8, -42, 6, '#fff') + C(16, -28, 3.500, '#fff'); },
    rock: function () { return Pt('M-34 0q-8-22 10-32t30-6q22 2 26 22 2 10-4 16Z', '#9aa3b2') + Pt('M-20-26q10-8 22-4-12 2-18 12Z', '#b9c0cc'); },
    mountain: function () { return Pt('M-50 0 -8-86 14-44 26-60 50 0Z', '#7b8494') + Pt('M-8-86l-13 27 8-5 6 8 7-10 5 6Z', '#f6f8fb') + Pt('M26-60l-8 14 8-4 6 6Z', '#f6f8fb'); },
    volcano: function () { return Pt('M-10-74q-8-14 2-22 0 8 8 8 0-10 10-12-2 12 6 18 2 6-4 10Z', '#f08a2e') + Pt('M-50 0-14-72h28L50 0Z', '#6b5648') + Pt('M-14-72h28l4 10q-6 8-8 22-6-14-10-10t-8 12q0-16-10-24Z', '#e2552f'); },
    cave: function () { return Pt('M-48 0q-8-70 48-70T48 0Z', '#7b7468') + Pt('M-24 0q-4-42 24-42T24 0Z', '#2b2433') + Pt('M-30-52q10-10 22-10-10 4-14 14Z', '#958e82'); },
    pond: function () { return E(0, -10, 46, 12, '#6fb7e8') + E(-10, -12, 18, 4, '#a9d8f5') + E(22, -7, 9, 3, '#5fb35a') + L('M22-7l5-3', '#3f8a5a', 1.5); },
    river: function () { return Pt('M-50-4q20-14 50-8t50-10v16q-24 8-50 2T-50 0Z', '#6fb7e8') + L('M-34-6q8-4 16 0M4-8q8-4 16 0', '#a9d8f5', 2.5); },
    waves: function () { return Pt('M-50-14q8-10 16 0t17 0 17 0 17 0 17 0 16 0V0H-50Z', '#4f9fd8') + L('M-50-14q8-10 16 0t17 0 17 0 17 0 17 0 16 0', '#a9d8f5', 3); },
    island: function () { return E(0, -6, 46, 9, '#6fb7e8') + Pt('M-30-6q8-18 30-18t30 18Z', '#f1dfb4') + L('M2-22q6-22 2-40', '#a8683f', 5) + L('M4-62q-14-8-26-2M4-62q-6-14-20-14M4-62q10-12 24-8M4-62q14-2 22 8', '#3fa56b', 5); },
    fire: function () { return L('M-20-2l40-8M-20-10l40 8', '#8a5a3a', 6) + Pt('M0-70q22 22 18 44-2 16-18 18-16-2-18-18-2-12 8-22 0 10 6 12-4-16 4-34Z', '#f08a2e') + Pt('M0-44q12 14 9 24-1 8-9 9-8-1-9-9-1-8 9-24Z', '#fbd45b'); },
    sun: function () { var s = ''; for (var i = 0; i < 8; i++) s += R(-3, -96, 6, 14, 3, '#f3bd4a', 'transform="rotate(' + i * 45 + ' 0 -50)"'); return s + C(0, -50, 24, '#fbd45b') + C(-8, -54, 2.2, K) + C(8, -54, 2.2, K) + L('M-8-44q8 7 16 0', K, 2.4); },
    moon: function () { return Pt('M10-84a34 34 0 1 0 22 56 28 28 0 1 1-22-56Z', '#f5edc8') + C(-6, -52, 3, '#e3d9a8') + C(2, -34, 4, '#e3d9a8'); },
    cloud: function () { return C(-22, -50, 16, '#f6f8fb') + C(20, -50, 18, '#f6f8fb') + C(0, -62, 22, '#f6f8fb') + R(-38, -52, 76, 18, 9, '#f6f8fb'); },
    stormcloud: function () { return C(-22, -60, 16, '#6a7181') + C(20, -60, 18, '#6a7181') + C(0, -72, 22, '#7b8494') + R(-38, -62, 76, 18, 9, '#6a7181') + Pt('M4-44l-14 22h9l-5 18 18-26h-9l6-14Z', '#fbd45b'); },
    rainbow: function () { var cs = ['#d9482f', '#f08a2e', '#fbd45b', '#3fa56b', '#4f9fd8', '#7a63c9'], s = ''; for (var i = 0; i < 6; i++) s += L('M' + (-46 + i * 6) + '-4a' + (46 - i * 6) + ' ' + (46 - i * 6) + ' 0 0 1 ' + (92 - i * 12) + ' 0', cs[i], 6.500); return s + C(-40, -6, 10, '#f6f8fb') + C(40, -6, 10, '#f6f8fb'); },
    star: function () { return Pt('M0-90l11 26 28 2.500-21 18 6.500 27.500L0-31l-24.500 15 6.500-27.500-21-18 28-2.500Z', '#fbd45b'); },
    snowpile: function () { return Pt('M-44 0q4-22 24-22 6-14 22-12t18 14q20 0 24 20Z', '#f6f8fb') + Pt('M-20-22q6-14 22-12-12 2-14 12Z', '#e3e8f0'); },
    web: function () { return L('M0-50l-40-40M0-50l40-40M0-50l-44 0M0-50l44 0M0-50l-34 40M0-50l34 40M0-50v-46M0-50V-2', '#c5ccd8', 1.5) + L('M-14-64l14-6 14 6 6 14-6 14-14 6-14-6-6-14ZM-28-78l28-10 28 10 12 28-12 26-28 12-28-12-12-26Z', '#c5ccd8', 1.5); }
  };

  /* ================= home and everyday things ================= */
  var HO = {
    bed: function () { return R(-46, -34, 8, 34, 3, '#8a5a3a') + R(38, -24, 8, 24, 3, '#8a5a3a') + R(-40, -20, 82, 12, 3, '#a8683f') + R(-38, -30, 78, 14, 6, '#8496e6') + R(-36, -36, 22, 12, 6, '#f6f8fb') + Pt('M-10-30h50v14h-50q6-7 0-14Z', '#6a7fd6'); },
    crib: function () { return R(-36, -44, 72, 6, 3, '#e6c79c') + R(-36, -12, 72, 6, 3, '#e6c79c') + L('M-32-40v30M-22-40v30M-12-40v30M-2-40v30M8-40v30M18-40v30M28-40v30M-34-8v8M34-8v8', '#e6c79c', 3.500) + R(-30, -20, 60, 8, 4, '#f6d7e0'); },
    table: function () { return R(-40, -40, 80, 8, 3, '#a8683f') + R(-34, -32, 7, 32, 2, '#8a5a3a') + R(27, -32, 7, 32, 2, '#8a5a3a'); },
    chair: function () { return R(-16, -64, 6, 64, 2, '#8a5a3a') + R(-16, -34, 34, 7, 3, '#a8683f') + R(12, -28, 6, 28, 2, '#8a5a3a') + R(-16, -62, 6, 26, 2, '#a8683f') + L('M-13-58h0', '#a8683f', 1); },
    sofa: function () { return R(-46, -34, 14, 30, 6, '#3f7f86') + R(32, -34, 14, 30, 6, '#3f7f86') + R(-36, -50, 72, 30, 8, '#4f9a9f') + R(-34, -26, 68, 18, 5, '#5fb9ad') + R(-36, -6, 8, 6, 2, '#6b4226') + R(28, -6, 8, 6, 2, '#6b4226'); },
    lamp: function () { return R(-12, -4, 24, 4, 2, '#5d6675') + R(-2, -56, 4, 54, 2, '#5d6675') + Pt('M-18-52l6-26h24l6 26Z', '#fbd45b') + E(0, -52, 18, 3, '#f3bd4a'); },
    tv: function () { return R(-36, -64, 72, 46, 5, '#22293a') + R(-31, -59, 62, 36, 3, '#6fb7e8') + Pt('M-31-34l18-14 14 10 12-8 18 12v11h-62Z', '#5fb35a') + R(-4, -18, 8, 10, 0, '#22293a') + R(-18, -8, 36, 5, 2, '#22293a'); },
    bath: function () { return Pt('M-44-34h88q0 26-16 26h-56q-16 0-16-26Z', '#f6f8fb') + R(-48, -38, 96, 7, 3.500, '#e3e8f0') + R(-30, -8, 6, 8, 2, '#c5ccd8') + R(24, -8, 6, 8, 2, '#c5ccd8') + L('M34-38v-20q0-8-8-8', '#c5ccd8', 3.500) + C(-20, -44, 6, '#cfe9f7') + C(-8, -48, 8, '#cfe9f7') + C(6, -44, 5, '#cfe9f7'); },
    toilet: function () { return R(-18, -70, 30, 34, 4, '#f6f8fb') + Pt('M-20-36h44q0 20-16 22l2 14h-22l2-14q-10-4-10-22Z', '#f6f8fb') + R(-22, -40, 48, 7, 3.500, '#e3e8f0') + R(4, -62, 8, 3, 1.500, '#c5ccd8'); },
    food: function () { return E(0, -6, 34, 7, '#e3e8f0') + E(0, -8, 26, 5, '#f6f8fb') + Pt('M-18-10q0-18 18-18t18 18Z', '#e0a43a') + C(-6, -18, 3, '#d9482f') + C(6, -20, 3, '#3fa56b') + C(2, -13, 2.5, '#f6f8fb'); },
    apple: function () { return Pt('M0-44q-10-8-18 0t-4 26q4 16 14 16 4 0 8-2 4 2 8 2 10 0 14-16t-4-26q-8-8-18 0Z', '#d9482f') + L('M0-44q0-8 4-12', '#6b4226', 3) + E(10, -54, 7, 3.500, '#3fa56b', 'transform="rotate(-24 10 -54)"') + C(-12, -34, 3, '#fff', 'opacity=".5"'); },
    cake: function () { return R(-28, -28, 56, 28, 5, '#f2a9b4') + Pt('M-28-24q0-6 6-6h44q6 0 6 6v4q-5 6-9 0-5 6-10 0-5 6-9 0-5 6-10 0-5 6-9 0-5 6-9 0Z', '#f6f8fb') + R(-12, -44, 4, 14, 1, '#4f9fd8') + R(-2, -44, 4, 14, 1, '#f3bd4a') + R(8, -44, 4, 14, 1, '#3fa56b') + C(-10, -48, 3, '#f08a2e') + C(0, -48, 3, '#f08a2e') + C(10, -48, 3, '#f08a2e'); },
    bottle: function () { return R(-10, -50, 20, 50, 7, '#eef6fb') + R(-10, -34, 20, 30, 0, '#f6f8fb') + R(-12, -58, 24, 9, 3, '#6fb7e8') + Pt('M-5-58q0-12 5-12t5 12Z', '#f0c9a0') + L('M-10-40h6M-10-28h6M-10-16h6', '#6fb7e8', 2); },
    teddy: function () { return C(-15, -62, 8, '#b9794f') + C(15, -62, 8, '#b9794f') + E(-20, -28, 8, 6, '#b9794f', 'transform="rotate(-30 -20 -28)"') + E(20, -28, 8, 6, '#b9794f', 'transform="rotate(30 20 -28)"') + E(-11, -4, 9, 6, '#b9794f') + E(11, -4, 9, 6, '#b9794f') + E(0, -22, 18, 20, '#b9794f') + E(0, -20, 10, 12, '#e6c3a0') + C(0, -52, 18, '#b9794f') + E(0, -47, 8, 6, '#e6c3a0') + C(-7, -55, 2.2, K) + C(7, -55, 2.2, K) + C(0, -49, 2.4, K) + L('M-4-44q4 3 8 0', K, 1.8); },
    doll: function () { return '<g transform="scale(.55)">' + A.person(per(2, 'pony', 3, 6, 'little', 'dress', 'happy')) + '</g>'; },
    ball: function () { return C(0, -20, 20, '#d9482f') + Pt('M-20-20q20-12 40 0-20 12-40 0Z', '#f6f8fb') + C(0, -20, 5, '#4f9fd8') + C(-8, -30, 3, '#fff', 'opacity=".5"'); },
    blocks: function () { return R(-26, -22, 22, 22, 3, '#4f9fd8') + R(-2, -22, 22, 22, 3, '#f3bd4a') + R(-14, -44, 22, 22, 3, '#d9482f') + L('M-19-11h8M9-17v12M-7-33h8', '#fff', 3); },
    book: function () { return Pt('M-30-38q14-8 30 0v34q-16-8-30 0Z', '#f6f8fb') + Pt('M30-38q-14-8-30 0v34q16-8 30 0Z', '#f6f8fb') + L('M-24-30q8-3 18 0M-24-22q8-3 18 0M-24-14q8-3 18 0M24-30q-8-3-18 0M24-22q-8-3-18 0', '#aeb7c5', 2) + L('M-32-38v34q16-8 32 0 16-8 32 0v-34', '#4f7fd0', 4); },
    backpack: function () { return L('M-12-56q0-14 12-14t12 14', '#27367a', 5) + R(-24, -58, 48, 58, 12, '#4f7fd0') + R(-16, -30, 32, 22, 6, '#3a66b8') + L('M-10-30h20', '#fbd45b', 3) + R(-24, -44, 48, 5, 0, '#3a66b8'); },
    phone: function () { return R(-16, -60, 32, 60, 6, '#22293a') + R(-12, -54, 24, 44, 2, '#6fb7e8') + C(0, -5, 2.5, '#8f96a4') + R(-8, -48, 16, 6, 3, '#fff', 'opacity=".7"') + R(-8, -38, 10, 6, 3, '#fff', 'opacity=".7"'); },
    letter: function () { return R(-30, -40, 60, 40, 4, '#f6f8fb') + L('M-30-36l30 22 30-22', '#aeb7c5', 2.5) + Pt('M-6-22q0-6 6-3 6-3 6 3t-6 9q-6-3-6-9Z', '#d9482f'); },
    gift: function () { return R(-26, -36, 52, 36, 4, '#7a63c9') + R(-30, -46, 60, 12, 3, '#8f7be0') + R(-5, -46, 10, 46, 0, '#fbd45b') + L('M0-46q-16-18-22-6t22 6q16-18 22-6t-22 6', '#fbd45b', 4); },
    balloon: function () { return L('M0-40q-6 20 0 40', '#8f96a4', 1.6) + E(0, -66, 20, 26, '#d9482f') + Pt('M-4-41h8l-4 7Z', '#b4432b') + E(-7, -76, 4, 7, '#fff', 'opacity=".45"'); },
    clock: function () { return C(0, -34, 30, '#2b3547') + C(0, -34, 25, '#f6f8fb') + L('M0-34v-16M0-34l11 6', K, 3) + C(0, -34, 2.5, K) + L('M-22-8l-6 8M22-8l6 8', '#2b3547', 4); },
    mirror: function () { return E(0, -52, 26, 38, '#a8683f') + E(0, -52, 21, 33, '#cfe9f7') + L('M-10-66l14-14M-4-48l16-16', '#fff', 3, 'opacity=".8"') + R(-14, -8, 28, 8, 3, '#8a5a3a') + R(-3, -16, 6, 10, 0, '#8a5a3a'); },
    trash: function () { return Pt('M-18-44h36l-4 44h-28Z', '#8f96a4') + R(-22, -52, 44, 8, 3, '#7b8494') + R(-6, -58, 12, 6, 2, '#7b8494') + L('M-8-36l2 28M8-36l-2 28M0-36v28', '#6a7181', 2.5); },
    medicine: function () { return R(-14, -40, 28, 40, 5, '#f08a2e') + R(-16, -52, 32, 12, 3, '#f6f8fb') + R(-10, -30, 20, 18, 2, '#f6f8fb') + R(-2, -27, 4, 12, 1, '#d9482f') + R(-6, -23, 12, 4, 1, '#d9482f'); },
    bandage: function () { return R(-34, -24, 68, 22, 11, '#eebf94', 'transform="rotate(-18 0 -13)"') + R(-12, -24, 24, 22, 3, '#f6dcc0', 'transform="rotate(-18 0 -13)"') + C(-4, -15, 1.5, '#d9a273') + C(4, -17, 1.5, '#d9a273') + C(0, -9, 1.5, '#d9a273'); },
    money: function () { return R(-34, -30, 68, 30, 3, '#5fb35a') + R(-30, -26, 60, 22, 2, '#8fd08a') + C(0, -15, 8, '#5fb35a') + L('M0-20v10', '#e3f3dc', 2.5); }
  };

  /* ================= symbols and treasures ================= */
  var TR = {
    chest: function () { return R(-34, -30, 68, 30, 4, '#8a5a3a') + Pt('M-34-30q0-22 34-22t34 22Z', '#a8683f') + R(-34, -33, 68, 6, 0, '#f3bd4a') + R(-6, -36, 12, 14, 3, '#f3bd4a') + C(0, -28, 2.2, '#6b4226') + L('M-20-50v48M20-50v48', '#f3bd4a', 4) + C(-12, -56, 3, '#fbd45b') + C(10, -58, 3, '#fbd45b'); },
    key: function () { return C(-22, -24, 14, 'none', 'stroke="#f3bd4a" stroke-width="7"') + L('M-8-24h44M22-24v12M34-24v10', '#f3bd4a', 7); },
    lock: function () { return L('M-14-40v-12q0-14 14-14t14 14v12', '#8f96a4', 7) + R(-24, -42, 48, 42, 7, '#f3bd4a') + C(0, -24, 5, '#6b4226') + R(-2.500, -24, 5, 12, 2, '#6b4226'); },
    crown: function () { return Pt('M-34-6l-6-40 20 18 20-30 20 30 20-18-6 40Z', '#f3bd4a') + R(-34, -12, 68, 10, 3, '#e0a43a') + C(0, -18, 4.500, '#d9482f') + C(-18, -16, 3.500, '#4f9fd8') + C(18, -16, 3.500, '#4f9fd8') + C(0, -58, 4, '#fbd45b') + C(-40, -46, 4, '#fbd45b') + C(40, -46, 4, '#fbd45b'); },
    heart: function () { return Pt('M0-6S-38-30-38-56a19 19 0 0 1 38-8 19 19 0 0 1 38 8C38-30 0-6 0-6Z', '#e2553f') + L('M-26-58a9 9 0 0 1 9-9', '#fff', 4, 'opacity=".6"'); },
    brokenheart: function () { return Pt('M0-6S-38-30-38-56a19 19 0 0 1 38-8 19 19 0 0 1 38 8C38-30 0-6 0-6Z', '#e2553f') + L('M0-64l-8 16 12 8-8 14 6 12', '#fbf8f1', 5); },
    gem: function () { return Pt('M-30-44l14-18h32l14 18-30 40Z', '#4fc0d8') + Pt('M-30-44h60l-30 40Z', '#3aa0c0') + Pt('M-16-62l6 18h20l6-18ZM-10-44 0-4l10-40Z', '#8fe0ee', 'opacity=".7"'); },
    coins: function () { return E(-12, -8, 18, 7, '#e0a43a') + E(-12, -14, 18, 7, '#f3bd4a') + E(-12, -20, 18, 7, '#e0a43a') + E(-12, -26, 18, 7, '#fbd45b') + E(16, -6, 16, 6, '#e0a43a') + E(16, -11, 16, 6, '#fbd45b'); },
    trophy: function () { return R(-16, -8, 32, 8, 3, '#6b4226') + R(-4, -26, 8, 20, 0, '#e0a43a') + Pt('M-22-70h44q0 46-22 46t-22-46Z', '#f3bd4a') + L('M-22-62q-16 0-12 14t16 12M22-62q16 0 12 14t-16 12', '#f3bd4a', 5) + Pt('M0-62l3 7 7 .600-5.500 4.800 1.700 7L0-46.500l-6.200 3.900 1.700-7-5.500-4.800 7-.600Z', '#fff', 'opacity=".8"'); },
    wand: function () { return L('M-24-6l40-56', '#6b4226', 5) + Pt('M20-92l5 12 13 1.200-10 8.600 3 12.700L20-64l-11 6.500 3-12.700-10-8.600 13-1.200Z', '#fbd45b') + C(-8, -66, 2.5, '#fbd45b') + C(38, -46, 2.5, '#fbd45b') + C(0, -84, 2, '#fbd45b'); },
    sword: function () { return Pt('M-5-36 0-98l5 62Z', '#c5ccd8') + L('M0-94v54', '#f6f8fb', 1.5) + R(-18, -38, 36, 7, 3.500, '#f3bd4a') + R(-4, -32, 8, 24, 3, '#6b4226') + C(0, -6, 5, '#f3bd4a'); },
    shield: function () { return Pt('M-30-78q30-12 60 0v30Q30-18 0-4-30-18-30-48Z', '#4f7fd0') + Pt('M0-84v80Q30-18 30-48v-30q-15-6-30-6Z', '#3a66b8') + Pt('M0-66l5 11 12 1-9 8 3 12L0-40l-11 6 3-12-9-8 12-1Z', '#fbd45b'); },
    lantern: function () { return L('M-10-66q0-12 10-12t10 12', '#5d6675', 3.500) + R(-14, -66, 28, 8, 3, '#5d6675') + R(-12, -58, 24, 44, 4, '#fbe7a0') + Pt('M0-48q8 10 6 18-1 6-6 6t-6-6q-2-8 6-18Z', '#f08a2e') + L('M-12-58v44M12-58v44', '#5d6675', 3) + R(-16, -14, 32, 8, 3, '#5d6675'); },
    candle: function () { return R(-8, -40, 16, 40, 3, '#f6f1e2') + L('M0-40v-6', K, 2) + Pt('M0-66q8 10 6 16-1 5-6 5t-6-5q-2-6 6-16Z', '#f08a2e') + Pt('M-8-34q4 4 8 0v6q-4 3-8 0Z', '#e3dcc6'); },
    map: function () { return Pt('M-36-50l24-8 24 8 24-8v48l-24 8-24-8-24 8Z', '#f1dfb4') + L('M-12-58v48M12-50v48', '#d9c28a', 2) + L('M-26-22q8-14 16-6t14-8', '#8a5a3a', 2, 'stroke-dasharray="4 4"') + L('M20-36l8 8M28-36l-8 8', '#d9482f', 3); },
    compass: function () { return C(0, -34, 30, '#8a5a3a') + C(0, -34, 24, '#f6f8fb') + Pt('M0-56l7 22H-7Z', '#d9482f') + Pt('M0-12l7-22H-7Z', '#8f96a4') + C(0, -34, 3, K); },
    telescope: function () { return L('M-4-30l-16 30M-4-30l16 30M-4-30v30', '#6b4226', 4) + R(-36, -52, 50, 16, 4, '#4f7fd0', 'transform="rotate(-24 -4 -40)"') + R(10, -56, 22, 24, 4, '#3a66b8', 'transform="rotate(-24 -4 -40)"'); },
    bell: function () { return Pt('M-24-14q6-8 6-28 0-20 18-20t18 20q0 20 6 28Z', '#f3bd4a') + R(-28, -16, 56, 7, 3.500, '#e0a43a') + C(0, -6, 5, '#e0a43a') + C(0, -66, 5, '#e0a43a'); },
    flag: function () { return R(-22, -92, 5, 92, 2, '#8a5a3a') + Pt('M-17-88q14-8 28 0t26 0v32q-12 8-26 0t-28 0Z', '#3fa56b'); },
    medal: function () { return Pt('M-14-90h10l10 30h-12ZM14-90H4l-10 30h12Z', '#4f7fd0') + C(0, -36, 22, '#f3bd4a') + C(0, -36, 16, '#fbd45b') + Pt('M0-48l3.500 8 8.500.800-6.500 5.600 2 8.400L0-29.700l-7.500 4.500 2-8.400-6.500-5.600 8.500-.800Z', '#e0a43a'); },
    magnet: function () { return L('M-22-14v-30q0-22 22-22t22 22v30', '#d9482f', 14) + R(-29, -16, 14, 12, 0, '#f6f8fb') + R(15, -16, 14, 12, 0, '#f6f8fb'); },
    lightbulb: function () { return Pt('M-22-58q0-24 22-24t22 24q0 12-10 22v10h-24v-10q-10-10-10-22Z', '#fbd45b') + R(-11, -24, 22, 6, 2, '#8f96a4') + R(-9, -17, 18, 6, 2, '#8f96a4') + R(-5, -10, 10, 5, 2, '#5d6675') + L('M-6-36l3-14 3 8 3-8 3 14', '#e0a43a', 2); },
    question: function () { return C(0, -44, 34, '#7a63c9') + L('M-12-54q0-14 12-14t12 12q0 8-12 14v6', '#fff', 7) + C(0, -22, 4.500, '#fff'); },
    stop: function () { return R(-3, -40, 6, 40, 2, '#8f96a4') + Pt('M-14-92h28l20 20v28l-20 20h-28l-20-20v-28Z', '#d9482f') + R(-20, -62, 40, 8, 4, '#fff'); },
    footprints: function () { return E(-14, -14, 8, 12, '#8a6a4a', 'transform="rotate(-10 -14 -14)"') + E(-16, -32, 3.500, 4, '#8a6a4a') + E(-8, -31, 3, 3.500, '#8a6a4a') + E(14, -44, 8, 12, '#8a6a4a', 'transform="rotate(10 14 -44)"') + E(8, -61, 3, 3.500, '#8a6a4a') + E(16, -62, 3.500, 4, '#8a6a4a'); },
    hole: function () { return E(0, -10, 40, 11, '#2b2433') + E(0, -6, 30, 6, '#16121c'); },
    bones: function () { return L('M-24-16l48-8M-22-36l44 28', '#f1ece0', 7) + C(-26, -14, 5, '#f1ece0') + C(-24, -20, 5, '#f1ece0') + C(26, -26, 5, '#f1ece0') + C(24, -20, 5, '#f1ece0') + C(-24, -38, 5, '#f1ece0') + C(24, -6, 5, '#f1ece0'); },
    potion: function () { return R(-7, -70, 14, 22, 3, '#cfe9f7') + R(-10, -76, 20, 8, 3, '#8a5a3a') + C(0, -28, 26, '#cfe9f7') + Pt('M-24-22q24-10 48 0a25 25 0 0 1-48 0Z', '#c584d8') + C(-6, -16, 3, '#e6c3f0') + C(8, -10, 2, '#e6c3f0'); },
    egg: function () { return Pt('M-24-28q0-44 24-44t24 44q0 28-24 28t-24-28Z', '#f6f1e2') + L('M-22-34l10 8 8-10 8 10 8-10 10 8', '#c5bfae', 2.5); },
    nest: function () { return Pt('M-36-24h72q-4 24-36 24T-36-24Z', '#8a5a3a') + L('M-30-18q14 8 30 0t30 0M-24-8q12 6 24 0t24 0', '#6b4226', 2.5) + E(-12, -28, 9, 11, '#cfe9f7') + E(4, -30, 9, 11, '#f6f1e2') + E(18, -27, 8, 10, '#cfe9f7'); }
  };

  /* ================= the list the game shows ================= */
  A.cats = [
    { id: 'place', n: 'Places' }, { id: 'people', n: 'People' }, { id: 'animals', n: 'Animals' }, { id: 'pretend', n: 'Pretend' },
    { id: 'build', n: 'Buildings' }, { id: 'go', n: 'Ways to go' }, { id: 'nature', n: 'Nature' }, { id: 'home', n: 'Home' }, { id: 'treasure', n: 'Treasures' }, { id: 'sky', n: 'Sky' }
  ];
  A.pieces = {}; A.order = [];
  function add(cat, id, n, d, z, live) { A.pieces[id] = { id: id, n: n, cat: cat, d: d, z: z || 1, live: !!live }; A.order.push(id); }
  function addP(id, n, o) { A.pieces[id] = { id: id, n: n, cat: 'people', person: o, z: 1.25, live: true }; A.order.push(id); }
  addP('kid1', 'Kid', per(4, 'pony', 0, 3, 'kid')); addP('kid2', 'Kid', per(5, 'short', 0, 1, 'kid')); addP('kid3', 'Kid', per(1, 'bob', 0, 6, 'kid'));
  addP('kid4', 'Kid', per(6, 'puffs', 0, 5, 'kid')); addP('kid5', 'Kid', per(0, 'short', 3, 4, 'kid', 'plain', 'happy', 1)); addP('kid6', 'Kid', per(2, 'curly', 1, 0, 'kid'));
  addP('kid7', 'Kid', per(3, 'hijab', 8, 5, 'kid', 'dress')); addP('kid8', 'Kid', per(7, 'fade', 0, 2, 'kid'));
  addP('baby', 'Baby', per(3, 'bald', 0, 8, 'little')); addP('tot', 'Little one', per(1, 'short', 1, 1, 'little'));
  addP('mom', 'Grown-up', per(4, 'long', 0, 2, 'grown')); addP('dad', 'Grown-up', per(5, 'short', 0, 4, 'grown')); addP('mom2', 'Grown-up', per(3, 'hijab', 6, 3, 'grown', 'dress'));
  addP('dad2', 'Grown-up', per(0, 'fade', 2, 7, 'grown')); addP('adult3', 'Grown-up', per(6, 'curly', 0, 0, 'grown')); addP('adult4', 'Grown-up', per(1, 'bun', 0, 5, 'grown', 'dress'));
  addP('gran', 'Grandparent', per(2, 'bun', 5, 6, 'grown', 'dress', 'calm', 1)); addP('gramp', 'Grandparent', per(5, 'bald', 5, 7, 'grown', 'plain', 'calm', 1));
  addP('teacher', 'Teacher', per(6, 'bob', 0, 1, 'grown', 'plain', 'happy', 1)); addP('doctor', 'Doctor', per(3, 'pony', 0, 3, 'grown', 'coat', 'calm'));
  addP('officer', 'Police officer', per(1, 'short', 1, 4, 'grown', 'police', 'calm')); addP('firefighter', 'Firefighter', per(4, 'short', 0, 0, 'grown', 'fire'));
  addP('hero', 'Hero', per(5, 'curly', 0, 4, 'kid', 'hero')); addP('royal', 'King or queen', per(2, 'long', 1, 5, 'grown', 'royal', 'calm'));
  addP('wizard', 'Wizard', per(0, 'long', 6, 5, 'grown', 'wizard', 'calm')); addP('shadow', 'Shadow person', per(0, 'bald', 0, 9, 'grown', 'shadow', 'calm'));
  var NAMES = {
    animals: { dog: 'Dog', cat: 'Cat', rabbit: 'Rabbit', mouse: 'Mouse', bird: 'Bird', owl: 'Owl', butterfly: 'Butterfly', horse: 'Horse', cow: 'Cow', sheep: 'Sheep', pig: 'Pig', fox: 'Fox', wolf: 'Wolf', bear: 'Bear', lion: 'Lion', tiger: 'Tiger',
      elephant: 'Elephant', monkey: 'Monkey', snake: 'Snake', spider: 'Spider', frog: 'Frog', turtle: 'Turtle', croc: 'Crocodile', dino: 'Dinosaur', fish: 'Fish', shark: 'Shark', whale: 'Whale', octopus: 'Octopus' },
    pretend: { dragon: 'Dragon', unicorn: 'Unicorn', monster: 'Friendly monster', scary: 'Scary monster', ghost: 'Ghost', fairy: 'Fairy', mermaid: 'Mermaid', genie: 'Genie', robot: 'Robot', alien: 'Alien', snowman: 'Snowman' },
    build: { house: 'House', apartment: 'Apartment', school: 'School', hospital: 'Hospital', shop: 'Shop', castle: 'Castle', tower: 'Tower', tent: 'Tent', treehouse: 'Tree house', fence: 'Fence', wall: 'Wall', gate: 'Gate', door: 'Door', bridge: 'Bridge', cage: 'Cage', ladder: 'Ladder', well: 'Well', signpost: 'Signpost' },
    go: { car: 'Car', bus: 'Bus', ambulance: 'Ambulance', police: 'Police car', firetruck: 'Fire truck', train: 'Train', bike: 'Bike', boat: 'Boat', plane: 'Plane', rocket: 'Rocket', wheelchair: 'Wheelchair', road: 'Road' },
    nature: { tree: 'Tree', appletree: 'Apple tree', pine: 'Pine tree', palm: 'Palm tree', deadtree: 'Bare tree', bush: 'Bush', flower: 'Flower', grass: 'Grass', mushroom: 'Mushroom', rock: 'Rock', mountain: 'Mountain', volcano: 'Volcano', cave: 'Cave', pond: 'Pond', river: 'River', waves: 'Waves', island: 'Island',
      fire: 'Fire', sun: 'Sun', moon: 'Moon', star: 'Star', cloud: 'Cloud', stormcloud: 'Storm cloud', rainbow: 'Rainbow', snowpile: 'Snow', web: 'Spider web' },
    home: { bed: 'Bed', crib: 'Crib', table: 'Table', chair: 'Chair', sofa: 'Sofa', lamp: 'Lamp', tv: 'TV', bath: 'Bathtub', toilet: 'Toilet', food: 'Food', apple: 'Apple', cake: 'Cake', bottle: 'Baby bottle', teddy: 'Teddy bear', doll: 'Doll', ball: 'Ball', blocks: 'Blocks', book: 'Book', backpack: 'Backpack',
      phone: 'Phone', letter: 'Letter', gift: 'Gift', balloon: 'Balloon', clock: 'Clock', mirror: 'Mirror', trash: 'Trash can', medicine: 'Medicine', bandage: 'Bandage', money: 'Money' },
    treasure: { chest: 'Treasure chest', key: 'Key', lock: 'Lock', crown: 'Crown', heart: 'Heart', brokenheart: 'Broken heart', gem: 'Gem', coins: 'Coins', trophy: 'Trophy', medal: 'Medal', wand: 'Magic wand', potion: 'Potion', sword: 'Sword', shield: 'Shield', lantern: 'Lantern', candle: 'Candle', lightbulb: 'Idea',
      map: 'Map', compass: 'Compass', telescope: 'Telescope', bell: 'Bell', flag: 'Flag', magnet: 'Magnet', question: 'Mystery', stop: 'Stop sign', footprints: 'Footprints', hole: 'Hole', bones: 'Bones', egg: 'Egg', nest: 'Nest' }
  };
  var SRC = { animals: AN, pretend: PR, build: BU, go: BU, nature: NA, home: HO, treasure: TR };
  var BIG = { house: 2.4, apartment: 2.8, castle: 3, school: 2.6, hospital: 2.8, shop: 2.2, tower: 2.6, tent: 1.7, treehouse: 2.4, mountain: 3.2, volcano: 3, cave: 2.2, tree: 2, appletree: 2, pine: 2, palm: 2, deadtree: 1.8, bridge: 2, wall: 1.6, fence: 1.5, gate: 1.9, door: 1.5,
    bus: 2, ambulance: 1.8, firetruck: 1.9, train: 2, car: 1.5, police: 1.5, boat: 2, plane: 2, rocket: 1.8, elephant: 1.9, dino: 2, dragon: 1.9, whale: 2.2, shark: 1.7, horse: 1.5, unicorn: 1.5, bear: 1.4, lion: 1.3, tiger: 1.3, cow: 1.4, croc: 1.5, wolf: 1.2,
    island: 2.2, pond: 1.8, river: 2.2, waves: 2.2, rainbow: 2.6, sun: 1.3, cloud: 1.5, stormcloud: 1.5, bed: 1.6, sofa: 1.6, bath: 1.4, table: 1.3, tv: 1.2, crib: 1.3, road: 2.4, scary: 1.5, monster: 1.3, web: 1.4, well: 1.5, ladder: 1.5, cage: 1.5,
    mouse: 0.9, butterfly: 0.6, spider: 0.7, frog: 0.7, apple: 0.5, key: 0.6, coins: 0.7, bandage: 0.6, candle: 0.7, bottle: 0.6, phone: 0.6, letter: 0.6, medicine: 0.6, egg: 0.6, gem: 0.7, flower: 0.8, grass: 0.8, mushroom: 0.7, ball: 0.7, food: 0.7, book: 0.7, money: 0.6, bell: 0.7, medal: 0.7, magnet: 0.6, bird: 0.8 };
  var LIVE = { animals: 1, pretend: 1 };
  Object.keys(NAMES).forEach(function (cat) { Object.keys(NAMES[cat]).forEach(function (id) { if (SRC[cat][id]) add(cat, id, NAMES[cat][id], SRC[cat][id], BIG[id], LIVE[cat]); }); });

  /* ================= sky and weather ================= */
  var SKY = { day: ['#9fd4ee', '#dff2f3'], sunset: ['#e98a62', '#fbdca6'], night: ['#131c40', '#34448a'] };
  function mix(a, b, t) { var o = '#'; for (var i = 1; i < 7; i += 2) { var x = parseInt(a.substr(i, 2), 16), y = parseInt(b.substr(i, 2), 16), v = Math.round(x + (y - x) * t).toString(16); o += v.length < 2 ? '0' + v : v; } return o; }
  var skyIndex=0;
  function sky(t, h) {
    var c=SKY[t]||SKY.day, id='backSky'+(++skyIndex),r=rng(77);
    var s='<defs><linearGradient id="'+id+'" x2="0%" y2="100%"><stop stop-color="'+c[0]+'"/><stop offset="100%" stop-color="'+c[1]+'"/></linearGradient></defs>'+R(0,0,800,h+1,0,'url(#'+id+')');
    if (t === 'night') { for (var j = 0; j < 34; j++) s += C(Math.round(r() * 800), Math.round(r() * h * 0.8), (0.8 + r() * 1.6).toFixed(1), '#fff', 'class="tw" style="animation-delay:-' + (r() * 3).toFixed(1) + 's"'); s += C(668, 84, 34, '#f5edc8') + C(654, 74, 29, mix(c[0], c[1], 0.25)); }
    else if (t === 'sunset') s += C(600, h - 6, 96, '#fbe3a0', 'opacity=".35"') + C(600, h - 6, 62, '#fde9a8');
    else s += C(676, 86, 60, '#fff3b0', 'opacity=".4"') + C(676, 86, 40, '#fbd45b');
    return s;
  }
  A.TIME = [['day', 'Day'], ['sunset', 'Sunset'], ['night', 'Night']];
  A.WEATHER = [['clear', 'Clear'], ['clouds', 'Cloudy'], ['rain', 'Rain'], ['storm', 'Storm'], ['snow', 'Snow'], ['wind', 'Windy'], ['fog', 'Fog'], ['rainbow', 'Rainbow']];
  function cloudAt(x, y, k, f, cls) { return '<g class="' + (cls || 'drift') + '" style="animation-delay:-' + (x % 7) + 's"><g transform="translate(' + x + ' ' + y + ') scale(' + k + ')">' + C(-34, 0, 24, f) + C(30, 0, 27, f) + C(0, -18, 33, f) + R(-58, -4, 116, 28, 14, f) + '</g></g>'; }
  A.tint = function (t) { return t === 'night' ? R(0, 0, 800, 500, 0, '#0c1438', 'opacity=".34"') : t === 'sunset' ? R(0, 0, 800, 500, 0, '#f0803a', 'opacity=".16"') : ''; };
  A.weather = function (w) {
    var s = '', r = rng(31), i;
    if (w === 'clouds') s += cloudAt(150, 80, 1, '#fff') + cloudAt(470, 54, 0.8, '#fff') + cloudAt(700, 120, 1.1, '#fff');
    if (w === 'rain' || w === 'storm') {
      var f = w === 'storm' ? '#4a5266' : '#8b93a3';
      if (w === 'storm') s += R(0, 0, 800, 500, 0, '#141a33', 'opacity=".24"');
      s += cloudAt(110, 40, 1.5, f, 'drift slow') + cloudAt(400, 30, 1.7, f, 'drift slow') + cloudAt(700, 46, 1.5, f, 'drift slow');
      var d = ''; for (i = 0; i < 84; i++) { var x = Math.round(r() * 1000), y = Math.round(r() * 600) - 100; d += 'M' + x + ' ' + y + 'l-7 22'; }
      s += '<g class="rain">' + L(d, '#bfe0f7', 3, 'opacity=".85"') + L(d, '#bfe0f7', 3, 'opacity=".85" transform="translate(190 -600)"') + '</g>';
      if (w === 'storm') s += R(0, 0, 800, 500, 0, '#fff', 'class="flash"') + Pt('M470 70l-46 96h34l-30 92 86-124h-38l32-64Z', '#fbe36a', 'class="bolt"');
    }
    if (w === 'snow') { s += cloudAt(160, 40, 1.4, '#e9eef5', 'drift slow') + cloudAt(560, 34, 1.6, '#e9eef5', 'drift slow'); var q = ''; for (i = 0; i < 60; i++) q += C(Math.round(r() * 800), Math.round(r() * 500), (2 + r() * 3).toFixed(1), '#fff'); s += '<g class="snow">' + q + '<g transform="translate(0 -500)">' + q + '</g></g>'; }
    if (w === 'wind') { s += '<g class="gust">' + L('M40 150h170q30 0 30-22t-24-20M20 210h300q34 0 34 24t-26 22M90 290h190', '#fff', 7, 'opacity=".75"') + L('M420 110h200q30 0 30-22t-24-20M470 250h230M380 330h260q30 0 30 22t-24 20', '#fff', 7, 'opacity=".75"') + '</g>' +
      G(Pt('M0 0q10-10 20 0-10 10-20 0Z', '#e0a43a', 'class="leaf"'), 'transform="translate(200 240)"') + G(Pt('M0 0q10-10 20 0-10 10-20 0Z', '#d9603f', 'class="leaf" style="animation-delay:-1s"'), 'transform="translate(520 180)"') + G(Pt('M0 0q10-10 20 0-10 10-20 0Z', '#5fb35a', 'class="leaf" style="animation-delay:-2s"'), 'transform="translate(360 320)"'); }
    if (w === 'fog') s += R(0, 0, 800, 500, 0, '#e9eef2', 'opacity=".3"') + '<g class="drift slow">' + R(-80, 150, 620, 46, 23, '#fff', 'opacity=".6"') + R(300, 250, 640, 54, 27, '#fff', 'opacity=".55"') + R(-40, 350, 560, 50, 25, '#fff', 'opacity=".6"') + '</g>';
    if (w === 'rainbow') { var cs = ['#d9482f', '#f08a2e', '#fbd45b', '#3fa56b', '#4f9fd8', '#7a63c9']; for (i = 0; i < 6; i++) s += L('M' + (60 + i * 13) + ' 345a' + (215 - i * 13) + ' ' + (215 - i * 13) + ' 0 0 1 ' + (430 - i * 26) + ' 0', cs[i], 13, 'opacity=".5"'); s += cloudAt(690, 70, 0.9, '#fff'); }
    return s;
  };
  /* little pictures for the sky choices */
  A.skyIcon = function (kind, id) {
    var s = '';
    if (kind === 'time') { var c = SKY[id]; s = R(0, 0, 100, 100, 18, c[0]) + R(0, 50, 100, 50, 0, c[1]) + R(0, 82, 100, 18, 0, id === 'night' ? '#2c5a4a' : '#6db56d');
      s += id === 'day' ? C(62, 36, 16, '#fbd45b') : id === 'sunset' ? C(50, 82, 22, '#fde9a8') : C(60, 36, 15, '#f5edc8') + C(53, 31, 13, c[0]) + C(24, 24, 2, '#fff') + C(36, 50, 1.6, '#fff') + C(80, 60, 2, '#fff');
      return '<svg viewBox="0 0 100 100" aria-hidden="true"><g clip-path="inset(0 round 18px)">' + s + '</g></svg>'; }
    var cl = function (f) { return C(34, 46, 15, f) + C(64, 46, 17, f) + C(49, 36, 20, f) + R(20, 44, 60, 18, 9, f); };
    if (id === 'clear') s = C(50, 50, 20, '#fbd45b') + L('M50 14v8M50 78v8M14 50h8M78 50h8M25 25l6 6M69 69l6 6M25 75l6-6M69 31l6-6', '#f3bd4a', 5);
    if (id === 'clouds') s = C(64, 36, 13, '#fbd45b') + cl('#fff');
    if (id === 'rain') s = cl('#8b93a3') + L('M34 70l-4 12M50 70l-4 12M66 70l-4 12', '#6fb7e8', 5);
    if (id === 'storm') s = cl('#4a5266') + Pt('M54 60l-14 20h9l-5 14 18-22h-9l6-12Z', '#fbd45b');
    if (id === 'snow') s = cl('#e9eef5') + C(34, 76, 4, '#fff') + C(50, 82, 4, '#fff') + C(66, 76, 4, '#fff');
    if (id === 'wind') s = L('M18 40h42q10 0 10-8t-8-8M14 56h60q10 0 10 8t-8 8M26 72h26', '#fff', 6);
    if (id === 'fog') s = L('M18 36h64M26 50h56M16 64h60M30 78h44', '#fff', 7);
    if (id === 'rainbow') s = L('M16 74a34 34 0 0 1 68 0', '#d9482f', 6) + L('M24 74a26 26 0 0 1 52 0', '#fbd45b', 6) + L('M32 74a18 18 0 0 1 36 0', '#4f9fd8', 6);
    return '<svg viewBox="0 0 100 100" aria-hidden="true">' + R(0, 0, 100, 100, 18, id === 'storm' ? '#2b3350' : id === 'fog' ? '#b9c3cc' : '#8fc7ee') + s + '</svg>';
  };

  /* ================= places ================= */
  function hills(y, c, seed, amp) { var r = rng(seed), d = 'M0 500V' + y, x = 0; while (x < 800) { var w = 120 + r() * 160; d += 'q' + (w / 2) + ' ' + (-(amp || 40) * (0.5 + r())) + ' ' + w + ' 0'; x += w; } return Pt(d + 'V500Z', c); }
  function windowAt(x, y, w, h, t) { var c = SKY[t] || SKY.day; return R(x - 8, y - 8, w + 16, h + 16, 6, '#fff') + R(x, y, w, h, 2, c[0]) + R(x, y + h * 0.55, w, h * 0.45, 0, c[1]) + (t === 'night' ? C(x + w * 0.7, y + h * 0.3, 12, '#f5edc8') : t === 'sunset' ? C(x + w * 0.5, y + h * 0.75, 18, '#fde9a8') : C(x + w * 0.7, y + h * 0.3, 14, '#fbd45b')) + L('M' + (x + w / 2) + ' ' + y + 'v' + h + 'M' + x + ' ' + (y + h / 2) + 'h' + w, '#fff', 6); }
  function room(wall, floor, t, extra) { return R(0, 0, 800, 340, 0, wall) + R(0, 330, 800, 170, 0, floor) + R(0, 326, 800, 12, 0, '#fff', 'opacity=".7"') + extra; }
  A.places = [
    { id: 'sand', n: 'Sand tray', inside: 1, d: function () { var r = rng(5), s = R(0, 0, 800, 500, 0, '#a8763f') + R(14, 14, 772, 472, 18, '#5fa8d8') + R(30, 30, 740, 440, 12, '#f1dfb4'); for (var i = 0; i < 16; i++) { var x = 60 + r() * 640, y = 60 + r() * 380; s += L('M' + x.toFixed(0) + ' ' + y.toFixed(0) + 'q20-10 40 0t40 0', i % 2 ? '#e6cf9c' : '#f8ecd0', 4); } return s; } },
    { id: 'meadow', n: 'Meadow', d: function (t) { var r = rng(9), s = sky(t, 340) + hills(300, '#a9d6a0', 3, 50) + hills(330, '#86c784', 8, 30) + R(0, 350, 800, 150, 0, '#6db56d'); for (var i = 0; i < 26; i++) { var x = r() * 800, y = 370 + r() * 120; s += C(x.toFixed(0), y.toFixed(0), 4, ['#fff', '#f3bd4a', '#e56f8c'][i % 3]); } return s + Pt('M330 500q40-90 60-150h30q-10 60 30 150Z', '#e6cf9c'); } },
    { id: 'forest', n: 'Forest', d: function(t){
      var s=sky(t,350), r=rng(41);
      s+=hills(241,'#81b7a2',12,65);
      for(var i=0;i<18;i++){
       var x=i*48+r()*21,y=170+r()*100;
       s+=G(Pt('M0-153 -39-64 -24-67 -60 0H60L25-67 40-60Z',i%2?'#448772':'#579775')+Pt('M0-153V0H60L25-67 40-60Z','#1b614e','opacity=".2"'),'transform="translate('+x+' 347) scale('+y/212+')"')
      }
      s+=hills(323,'#8fbf73',6,21)+hills(379,'#74a86a',8,12)+Pt('M475 334Q471 352 421 381T528 500H281Q246 453 367 394T475 334','#dec592','opacity=".68"');
      [[53,1],[728,-1]].forEach(function(side){
       var z=Pt('M-14 0Q-25 260-45 400l-20 35 55-12 9 13 25-10 53 8q-48-65-43-212l67-144-99 84 3-159Z','#825137')+L('M4 279Q-8 409-16 411M9 185 64 119M-8 197 -8 90','#ab7450',8);
       [[20,40,108],[104,33,104],[40,133,70],[170,25,55],[-30,153,82]].forEach(function(pt,j){z+=C(pt[0],pt[1],pt[2],['#246854','#2f7359','#36845b','#42885c','#286d57'][j])});
       for(var j=0;j<28;j++){var p=r()*188-38,q=r()*108;
        z+=E(p,q,5+r()*8,3+r()*3,j%2?'#67a85d':'#85b860','transform="rotate(-28 '+p+' '+q+')" opacity=".63"')}
       z+=C(-30,418,62,'#388061')+C(39,444,63,'#2c775b')+C(92,469,47,'#509452');
       s+=G(z,'transform="translate('+side[0]+' 0) scale('+side[1]+' 1)"')
      });
      for(var k=0;k<36;k++){
       var x1=r()*820,y1=358+r()*151;
       s+=E(x1,y1,6,2.5,'#285e46','opacity=".25"');
       if(k%3===0)s+=C(x1,y1-5,3.9,k%2?'#fff1bc':'#f8c764')
      }
      for(var i=0;i<13;i++)s+=C(110+590*r(),135+200*r(),r()*2+1,'#fff2ae','class="tw" style="animation-delay:-'+r()*3+'s"');
      return s;
    } },
    { id: 'beach', n: 'Beach', d: function (t) { return sky(t, 260) + R(0, 250, 800, 110, 0, '#4fb0c6') + L('M40 280q20-10 40 0t40 0M300 300q20-10 40 0t40 0M560 276q20-10 40 0t40 0M660 320q20-10 40 0', '#bfe9f0', 5) + Pt('M0 350q200-30 400 0t400-6v156H0Z', '#f1dfb4') + L('M0 352q200-30 400 0t400-6', '#fff', 8, 'opacity=".8"') + C(140, 440, 8, '#f6b7a0') + C(620, 420, 7, '#fff') + Pt('M480 460l10-16 10 16Z', '#f6b7a0'); } },
    { id: 'desert', n: 'Desert', d: function (t) { return sky(t, 330) + Pt('M520 330v-70h60v-30h80v40h70v60Z', '#c98a55') + hills(320, '#e9c27d', 12, 44) + R(0, 360, 800, 140, 0, '#dba95e') + hills(380, '#e3b76c', 2, 26) +
      R(138, 250, 24, 130, 12, '#3f8f58') + L('M150 320h-28v-34M150 300h30v-30', '#3f8f58', 18) + R(628, 330, 18, 80, 9, '#3f8f58') + L('M637 380h20v-22', '#3f8f58', 13); } },
    { id: 'snow', n: 'Snowy mountain', d: function (t) { return sky(t, 340) + Pt('M-40 340 180 90l150 250Z', '#8b93a3') + Pt('M180 90l-56 64 34-10 22 26 26-30 26 18Z', '#fff') + Pt('M260 340 520 60l300 280Z', '#7b8494') + Pt('M520 60l-66 72 40-14 26 30 30-36 40 24Z', '#fff') + hills(330, '#e3ecf5', 5, 30) + R(0, 360, 800, 140, 0, '#f4f8fc') +
      [90, 700, 610].map(function (x, i) { var y = 400 + i * 20; return R(x - 6, y - 20, 12, 24, 3, '#6b4a34') + Pt('M' + (x - 40) + ' ' + (y - 16) + 'L' + x + ' ' + (y - 90) + 'L' + (x + 40) + ' ' + (y - 16) + 'Z', '#2f7a50') + Pt('M' + (x - 26) + ' ' + (y - 60) + 'L' + x + ' ' + (y - 120) + 'L' + (x + 26) + ' ' + (y - 60) + 'Z', '#39895c') + Pt('M' + (x - 14) + ' ' + (y - 96) + 'L' + x + ' ' + (y - 122) + 'L' + (x + 14) + ' ' + (y - 96) + 'Z', '#fff'); }).join(''); } },
    { id: 'street', n: 'City street', d: function (t) { var s = sky(t, 340), cols = ['#d9a273', '#b9c0cc', '#e0907a', '#9fb8c9', '#d8c48a'], x = -10, i = 0, r = rng(21), lit = t === 'night' ? '#fbe08a' : '#dff0f7';
      while (x < 800) { var w = 130 + r() * 60, h = 150 + r() * 130; s += R(x, 340 - h, w, h, 4, cols[i % 5]); for (var a = 0; a < Math.floor(h / 46); a++) for (var b = 0; b < Math.floor(w / 44); b++) s += R(x + 16 + b * 44, 340 - h + 18 + a * 46, 22, 26, 3, lit); x += w + 6; i++; }
      return s + R(0, 336, 800, 34, 0, '#cfd3d8') + R(0, 366, 800, 134, 0, '#5d6675') + L('M20 432h90M190 432h90M360 432h90M530 432h90M700 432h90', '#f3bd4a', 8); } },
    { id: 'park', n: 'Playground', d: function (t) { return sky(t, 340) + hills(320, '#a9d6a0', 14, 30) + R(0, 344, 800, 156, 0, '#7fc47f') + E(400, 440, 300, 46, '#e9d6a6') +
      L('M90 380 140 200h150l50 180M165 200v110M265 200v110', '#d9482f', 9) + R(145, 306, 40, 10, 4, '#2b3547') + R(245, 306, 40, 10, 4, '#2b3547') +
      R(560, 210, 14, 180, 4, '#4f7fd0') + R(640, 210, 14, 180, 4, '#4f7fd0') + R(552, 204, 110, 14, 6, '#f3bd4a') + L('M567 250h80M567 290h80M567 330h80', '#4f7fd0', 7) + Pt('M654 216q60 40 110 170h-36q-40-110-74-140Z', '#f3bd4a'); } },
    { id: 'bedroom', n: 'Bedroom', inside: 1, d: function (t) { return room('#e4ecf7', '#d8b98f', t, windowAt(520, 70, 170, 150, t) + R(506, 46, 200, 14, 7, '#8a5a3a') + Pt('M500 60h34v190q-20 10-34 0Z', '#8496e6') + Pt('M676 60h34v190q-14 10-34 0Z', '#8496e6') +
      R(70, 180, 20, 180, 6, '#8a5a3a') + R(80, 270, 330, 70, 10, '#a8683f') + R(84, 240, 330, 60, 16, '#f29a8e') + R(96, 218, 96, 46, 18, '#fff') + R(396, 250, 18, 110, 6, '#8a5a3a') + E(560, 430, 170, 36, '#8fc7b8') + R(150, 60, 90, 70, 6, '#fff') + Pt('M160 120l22-30 18 20 14-12 16 22Z', '#5fb9ad') + C(216, 82, 9, '#f3bd4a')); } },
    { id: 'living', n: 'Living room', inside: 1, d: function (t) { return room('#f6ead2', '#c9a273', t, windowAt(80, 80, 180, 140, t) + R(360, 250, 300, 90, 20, '#3f7f86') + R(340, 280, 46, 80, 16, '#35707a') + R(634, 280, 46, 80, 16, '#35707a') + R(372, 300, 276, 50, 12, '#5fb9ad') +
      R(720, 150, 8, 200, 4, '#5d6675') + Pt('M690 160l14-50h40l14 50Z', '#fbd45b') + E(500, 430, 220, 40, '#e9a08a') + R(440, 90, 120, 90, 6, '#fff') + C(500, 135, 26, '#f29a8e') + R(294, 300, 30, 40, 6, '#b4432b') + Pt('M309 300q-30-40-6-70 6 30 6 70ZM309 300q30-36 10-66-10 28-10 66Z', '#3fa56b')); } },
    { id: 'class', n: 'Classroom', inside: 1, d: function (t) { return room('#f3ecd6', '#c9b08a', t, R(210, 80, 380, 170, 8, '#8a5a3a') + R(222, 92, 356, 146, 4, '#2f6b5a') + L('M250 130h120M250 160h180M250 190h90', '#fff', 5, 'opacity=".7"') + windowAt(630, 90, 120, 120, t) + R(40, 90, 120, 120, 6, '#fff') +
      C(100, 150, 38, '#8fc7ee') + Pt('M76 140q14-16 30-6t18 20q-10 14-26 6t-22-20Z', '#5fb35a') + [140, 400, 660].map(function (x) { return R(x - 70, 380, 140, 14, 5, '#a8683f') + R(x - 60, 394, 10, 70, 3, '#8a5a3a') + R(x + 50, 394, 10, 70, 3, '#8a5a3a'); }).join('')); } },
    { id: 'clinic', n: "Doctor's office", inside: 1, d: function (t) { return room('#e6f1f0', '#cfd8dc', t, windowAt(80, 80, 150, 130, t) + R(420, 250, 300, 40, 12, '#8fc7ee') + R(410, 230, 90, 40, 14, '#bfe0f7') + R(440, 290, 16, 80, 4, '#8f96a4') + R(680, 290, 16, 80, 4, '#8f96a4') +
      R(300, 70, 90, 130, 6, '#fff') + L('M320 100h50M320 122h50M320 144h30', '#aeb7c5', 5) + C(345, 176, 10, '#e2553f') + R(560, 70, 120, 90, 6, '#fff') + R(612, 86, 16, 58, 2, '#d9482f') + R(591, 107, 58, 16, 2, '#d9482f') + R(250, 300, 70, 70, 6, '#f4f6f9') + R(250, 300, 70, 14, 6, '#6fb7e8')); } },
    { id: 'cave', n: 'Cave', fixed: 1, d: function (t) { var c = SKY[t] || SKY.day; return R(0, 0, 800, 500, 0, c[1]) + R(0, 0, 800, 200, 0, c[0]) + (t === 'night' ? C(430, 150, 26, '#f5edc8') : C(430, 160, 34, '#fbd45b')) + hills(330, t === 'night' ? '#2c5a4a' : '#7fc47f', 3, 30) +
      Pt('M0 0h800v500H0ZM250 420q-30-190 60-260t200-10q70 60 50 270Z', '#4a3f3a', 'fill-rule="evenodd"') + Pt('M0 400q200-30 400 0t400-10v110H0Z', '#5c4f48') + Pt('M90 0l26 110 26-110ZM600 0l30 150 30-150ZM700 0l20 80 20-80ZM170 0l14 60 14-60Z', '#3a312d') + Pt('M100 500l30-90 30 90ZM650 500l24-70 24 70Z', '#6b5d55'); } },
    { id: 'sea', n: 'Under the sea', fixed: 1, d: function () { var s = '', i, r = rng(8); for (i = 0; i < 6; i++) s += R(0, i * 70, 800, 72, 0, mix('#5fc3e0', '#1f5f9a', i / 5)); s += Pt('M120 0l80 0-160 420h-100ZM420 0h70L400 420h-90ZM660 0h60l-40 420h-80Z', '#fff', 'opacity=".1"') + hills(420, '#e6cf9c', 9, 26) + R(0, 440, 800, 60, 0, '#e6cf9c');
      [80, 130, 640, 700, 740].forEach(function (x, k) { s += L('M' + x + ' 450q-20-40 0-80t0-80', k % 2 ? '#2f9a6a' : '#3fb07a', 12, 'class="sway" style="animation-delay:-' + k + 's"'); });
      for (i = 0; i < 14; i++) s += C((r() * 800).toFixed(0), (60 + r() * 340).toFixed(0), (3 + r() * 6).toFixed(1), '#fff', 'opacity=".35" class="bub" style="animation-delay:-' + (r() * 6).toFixed(1) + 's"');
      return s + Pt('M520 450q10-50 40-50t30 30q20-10 30 20Z', '#e2743a') + C(300, 452, 14, '#f29a8e') + C(326, 458, 9, '#f29a8e'); } },
    { id: 'space', n: 'Space', fixed: 1, d: function () { var s = R(0, 0, 800, 500, 0, '#0d1230'), r = rng(13), i; for (i = 0; i < 70; i++) s += C((r() * 800).toFixed(0), (r() * 380).toFixed(0), (0.8 + r() * 2).toFixed(1), '#fff', 'class="tw" style="animation-delay:-' + (r() * 3).toFixed(1) + 's"');
      s += C(640, 110, 54, '#e9a35f') + E(640, 110, 92, 16, 'none', 'stroke="#f6d9a8" stroke-width="7" transform="rotate(-16 640 110)"') + C(150, 90, 26, '#6fb7e8') + Pt('M138 82q10-10 22 0-6 12-22 0Z', '#5fb35a') + hills(390, '#aab2c2', 4, 30) + R(0, 410, 800, 90, 0, '#aab2c2');
      [[120, 440, 40], [330, 470, 30], [560, 436, 50], [720, 474, 26]].forEach(function (c) { s += E(c[0], c[1], c[2], c[2] * 0.3, '#8f97a8'); }); return s; } }
  ];
  A.place = function (id) { for (var i = 0; i < A.places.length; i++) if (A.places[i].id === id) return A.places[i]; return A.places[0]; };
  window.StoryArt = A;
})();
