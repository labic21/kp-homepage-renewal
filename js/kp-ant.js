/* 날리지포인트 F — 이스터에그: 지식 조각(시안닷)을 물고 글자 위를 걷는 개미
   - 글자 외곽선을 따라 걷고, 글자끼리 가까운 지점에서만 건너뜀(멈춤 → 빠른 점프)
   - '날리지포인트'가 밝아질 때마다 한 번씩 등장 */
(function () {
  if (window.__kpAnt) return; window.__kpAnt = true;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var PC = window.innerWidth > 640, EGG = /[?&]egg=1/.test(location.search);
  if (PC) window.__kpAntPC = true;   // PC: 워드마크는 30%로만 켜지고, 개미가 점을 가져다 놓아야 100%

  var HOLD = 1400;          // 밴드가 밝아진 뒤 등장까지 (ms) — 점등(0.8s) 끝나고 0.6s 뒤
  var WALK = 46;            // 걷기 속도 px/s (scale 곱)
  var JUMP = 220;           // 점프 속도 px/s
  var css = '' +
    '.kp-ant{position:absolute;left:0;top:0;z-index:3;transform-origin:13px 12px;pointer-events:none;opacity:0;will-change:transform,opacity;color:#6B7385}' +
    '.kp-ant svg{display:block;overflow:visible}' +
    '.kp-ant .lg{transform-box:fill-box}' +
    '.kp-ant.walk .la{animation:kpLeg .22s linear infinite alternate}' +
    '.kp-ant.walk .lb{animation:kpLeg .22s linear infinite alternate-reverse}' +
    '.kp-ant.run .la,.kp-ant.run .lb{animation-duration:.09s}' +
    '.kp-ant.hop .la,.kp-ant.hop .lb{animation:none;transform:rotate(-24deg)}' +
    '.kp-ant .ant-an{transform-origin:5.4px -5.6px}' +
    '.kp-ant.sniff .ant-an{animation:kpSniff .45s ease-in-out infinite alternate}' +
    '.kp-ant .ant-dot{filter:drop-shadow(0 0 3px rgba(19,181,234,.9))}' +
    '@keyframes kpLeg{from{transform:rotate(-16deg)}to{transform:rotate(16deg)}}' +
    '@keyframes kpSniff{from{transform:rotate(-14deg)}to{transform:rotate(10deg)}}' +
    '.kp-bd{position:absolute;left:0;top:0;z-index:2;border-radius:50%;background:#13B5EA;pointer-events:none;will-change:transform}' +
    '.kp-bd i{position:absolute;inset:0;border-radius:50%;background:radial-gradient(circle at 32% 30%,rgba(255,255,255,.85) 0,rgba(255,255,255,.85) 9%,transparent 11%)}' +
    '.kp-br{position:absolute;left:0;top:0;z-index:2;border-radius:50%;border:2px solid #fff;pointer-events:none;opacity:0}' +
    '.kp-wl{position:absolute;pointer-events:none;z-index:0;color:#fff}' +
    '.kp-wl .kp-ch{opacity:0;transition:text-shadow .6s ease}' +
    '.kp-tl{position:absolute;inset:0;pointer-events:none;z-index:1;opacity:0;transition:opacity 1.8s ease}' +
    '.kp-mf,.kp-mb{position:absolute;left:0;top:0;pointer-events:none;opacity:0;transition:opacity .3s linear}' +
    '.kp-mf{z-index:1}.kp-mf i{position:absolute;border-radius:50%}.kp-mb{z-index:3;border-radius:50%}.kp-mb>i{position:absolute;inset:0;border-radius:50%;overflow:hidden;font-style:normal}' +
    '.kp-mb>i:first-child{background:#0B0F1A}' +
    '.kp-kk{position:absolute;z-index:4;pointer-events:none;font:700 13px/1 Pretendard,system-ui,sans-serif;color:#C5CAD3;white-space:nowrap;opacity:0}' +
    '.kp-sw{position:absolute;z-index:4;width:4px;height:5px;margin:-2px 0 0 -2px;border-radius:50% 50% 50% 50%/60% 60% 40% 40%;background:#8AD8F5;pointer-events:none}' +
    '.kp-du{position:absolute;z-index:1;width:5px;height:5px;margin:-2.5px 0 0 -2.5px;border-radius:50%;background:#3A4252;pointer-events:none}' +
    '.kp-sp{position:absolute;z-index:4;width:7px;height:2px;margin-top:-1px;border-radius:1px;transform-origin:0 50%;pointer-events:none}' +
    '.kp-cf{position:fixed;left:0;top:0;width:100vw;height:100vh;pointer-events:none;z-index:60}' +
    '.kp-ant.push .ant-dot{display:none}' +
'@media (max-width:640px){.kp-ant{color:#2A3140}}@media (min-width:641px){.kp-ant{color:#8C95A8}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var SVG = '<svg width="26" height="16" viewBox="-13 -12 26 16">' +
    '<g fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round">' +
    '<g class="lg la" style="transform-origin:-1px -4px"><path d="M-1 -4 L-4 -2 L-6 0"/><path d="M1 -4 L2.5 -2 L4.5 0"/></g>' +
    '<g class="lg lb" style="transform-origin:0px -4px"><path d="M0 -4 L-1 -2 L-1.5 0"/><path d="M-1.5 -4 L-6.5 -2.4 L-9 0" opacity=".55"/><path d="M1.5 -4 L4 -2.2 L6.5 0" opacity=".55"/></g>' +
    '<path class="ant-an" d="M5.4 -5.6 Q7 -9 9.6 -9.6"/>' +
    '</g><g fill="currentColor">' +
    '<ellipse cx="-6.2" cy="-5" rx="4.6" ry="3.3"/><ellipse cx="-0.4" cy="-4.6" rx="2.5" ry="1.7"/><circle cx="4.1" cy="-5" r="2.3"/>' +
    '</g><circle class="ant-dot" cx="8.2" cy="-3.7" r="2.7" fill="#13B5EA"/></svg>';

  // ---------- grid helpers ----------
  function morph(src, w, h, r, isMax) {
    var tmp = new Uint8Array(w * h), out = new Uint8Array(w * h), x, y, k, v;
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
      v = isMax ? 0 : 1;
      for (k = -r; k <= r; k++) { var xx = x + k; var c = (xx < 0 || xx >= w) ? 0 : src[y * w + xx]; if (isMax) { if (c) { v = 1; break; } } else if (!c) { v = 0; break; } }
      tmp[y * w + x] = v;
    }
    for (x = 0; x < w; x++) for (y = 0; y < h; y++) {
      v = isMax ? 0 : 1;
      for (k = -r; k <= r; k++) { var yy = y + k; var c2 = (yy < 0) ? 0 : (yy >= h ? tmp[(h - 1) * w + x] : tmp[yy * w + x]); if (isMax) { if (c2) { v = 1; break; } } else if (!c2) { v = 0; break; } }
      out[y * w + x] = v;
    }
    return out;
  }
  var DX = [0, 1, 1, 1, 0, -1, -1, -1], DY = [-1, -1, 0, 1, 1, 1, 0, -1]; // N NE E SE S SW W NW (clockwise, y down)

  function init() {
    var wm = document.getElementById('k2-wm'), wmt = document.getElementById('k2-wmt');
    if (!wm || !wmt) return setTimeout(init, 200);
    if (wm.__ant) return; wm.__ant = true;
    var ant = document.createElement('div'); ant.className = 'kp-ant'; ant.innerHTML = SVG; wm.appendChild(ant);

    var path = null, total = 0, s = 0, scale = 1, raf = 0, last = 0;
    var G = null, fin = null, finDone = false, bd = null;
    var wasNear = false, sweatAt = 0, strolls = 0;
    function postEnd(ms) { if (window.__kpEggEnd) return; window.__kpEggEnd = 1; setTimeout(function () { try { if (window.parent !== window) parent.postMessage({ kpEnd: 1 }, '*'); } catch (e) {} }, ms); }   // 발표용: 모션 끝 알림
    var landed = false, state = 'idle', holdUntil = 0, pauseUntil = 0, nextPause = 0, runUntil = 0, wasLit = false, mx = -1e4, my = -1e4, jumpWait = -1;

    function build() {
      var img = wmt.querySelector('.k2-wk'), span = wmt.querySelector('.k2-wt');
      var useImg = img && img.offsetWidth > 0, wr = wm.getBoundingClientRect();
      var cv = document.createElement('canvas'), cx = cv.getContext('2d'), W, H, ox, oy, fs = 300;
      if (useImg) {
        if (!img.complete || !img.naturalWidth) return false;
        var ir = img.getBoundingClientRect(); W = Math.ceil(ir.width); H = Math.ceil(ir.height);
        cv.width = W; cv.height = H; cx.drawImage(img, 0, 0, W, H); ox = ir.left - wr.left; oy = ir.top - wr.top; scale = 0.8;
      } else {
        if (!span || !span.offsetWidth) return false;
        fs = parseFloat(getComputedStyle(wmt).fontSize); var ls = -0.065 * fs, sr = span.getBoundingClientRect();
        var mk = document.createElement('i'); mk.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
        span.appendChild(mk); var base = mk.getBoundingClientRect().top; span.removeChild(mk);
        W = Math.ceil(sr.width) + 20; H = Math.ceil(fs * 1.1); cv.width = W; cv.height = H;
        cx.font = '800 ' + fs + 'px Pretendard, system-ui, sans-serif'; cx.textBaseline = 'alphabetic';
        var B = Math.round(fs * 0.95), x0 = 0, txt = span.textContent; var chX = [];
        for (var i = 0; i < txt.length; i++) { cx.fillText(txt[i], x0, B); var cw = cx.measureText(txt[i]).width; chX.push([x0, x0 + cw]); x0 += cw + ls; }
        ox = sr.left - wr.left; oy = base - wr.top - B; scale = Math.max(0.8, Math.min(1.25, fs / 340));
      }
      var data = cx.getImageData(0, 0, W, H).data, C = 2, gw = Math.ceil(W / C), gh = Math.ceil(H / C), ink = new Uint8Array(gw * gh);
      var vw = wm.clientWidth, vh = wm.clientHeight;
      var gxMin = Math.max(0, Math.floor((3 - ox) / C)), gxMax = Math.min(gw - 1, Math.floor((vw - 3 - ox) / C)), gyMax = Math.min(gh - 1, Math.floor((vh - 3 - oy) / C));
      for (var gy = 0; gy <= gyMax; gy++) for (var gx = gxMin; gx <= gxMax; gx++) { var px = Math.min(W - 1, gx * C + 1), py = Math.min(H - 1, gy * C + 1); ink[gy * gw + gx] = data[(py * W + px) * 4 + 3] > 120 ? 1 : 0; }
      var I = function (x, y) { return x >= 0 && y >= 0 && x < gw && y < gh && ink[y * gw + x] === 1; };
      G = { ink: ink, gw: gw, gh: gh, C: C, ox: ox, oy: oy, gyMax: gyMax, vw: vw, vh: vh, img: useImg };
      // 1) connected components
      var lab = new Int32Array(gw * gh), comps = [], stack = [];
      for (var q = 0; q < gw * gh; q++) {
        if (!ink[q] || lab[q]) continue;
        var id = comps.length + 1, cnt = 0, minX = 1e9, maxX = -1, minY = 1e9; lab[q] = id; stack.push(q);
        while (stack.length) { var c0 = stack.pop(), x1 = c0 % gw, y1 = (c0 / gw) | 0; cnt++; if (x1 < minX) minX = x1; if (x1 > maxX) maxX = x1; if (y1 < minY) minY = y1;
          for (var d0 = 0; d0 < 8; d0++) { var nx0 = x1 + DX[d0], ny0 = y1 + DY[d0]; if (I(nx0, ny0)) { var ni = ny0 * gw + nx0; if (!lab[ni]) { lab[ni] = id; stack.push(ni); } } } }
        comps.push({ id: id, n: cnt, minX: minX, maxX: maxX, minY: minY });
      }
      comps = comps.filter(function (c) { return c.n > 40; });
      if (!comps.length) return false;
      // 2) outer boundary of each component (Moore, clockwise)
      comps.forEach(function (c) {
        var sx = -1, sy = -1;
        for (var yy = 0; yy <= gyMax && sx < 0; yy++) for (var xx = c.minX; xx <= c.maxX; xx++) if (lab[yy * gw + xx] === c.id) { sx = xx; sy = yy; break; }
        var b = [], x = sx, y = sy, bd = 6, guard = 0, inC = function (X, Y) { return X >= 0 && Y >= 0 && X < gw && Y < gh && lab[Y * gw + X] === c.id; };
        do { b.push([x, y]); var ok = false;
          for (var t = 1; t <= 8; t++) { var d = (bd + t) % 8, nx = x + DX[d], ny = y + DY[d]; if (inC(nx, ny)) { bd = (d + 5) % 8; x = nx; y = ny; ok = true; break; } }
          if (!ok) break;
        } while (!(x === sx && y === sy) && ++guard < 20000);
        c.b = b;
      });
      if (useImg) { // ---- mobile K: hand-planned route (normalized to the symbol box) ----
        var toPxM = function (p, f) { return [ox + p[0] * C + C / 2, oy + p[1] * C + C / 2, f, 1, 1]; };
        var cs = comps.slice().sort(function (x, y) { return x.minX - y.minX; }), cA = cs[0], rest = cs.slice(1).sort(function (x, y) { return x.minY - y.minY || x.n - y.n; }), cB = rest[0], cD = rest[1] || rest[0];
        var nearIn = function (c, xn, yn) { var gx0 = xn * W / C, gy0 = yn * H / C, best = null;
          c.b.forEach(function (p, i) { var d = (p[0] - gx0) * (p[0] - gx0) + (p[1] - gy0) * (p[1] - gy0); if (!best || d < best.d) best = { c: c, i: i, d: d }; }); return best; };
        var o = [], hopsM = [];
        var walkM = function (a, b) { var c = a.c, n = c.b.length, i = a.i, k = 0, seg = []; while (k++ <= n) { seg.push(toPxM(c.b[i], 0)); if (i === b.i) break; i = (i + 1) % n; }
          for (var it = 0; it < 3; it++) for (var q2 = 1; q2 < seg.length - 1; q2++) { seg[q2][0] = (seg[q2 - 1][0] + seg[q2][0] * 2 + seg[q2 + 1][0]) / 4; seg[q2][1] = (seg[q2 - 1][1] + seg[q2][1] * 2 + seg[q2 + 1][1]) / 4; }
          o = o.concat(seg); };
        var jumpM = function (A, B, fade, lift) { var dd = Math.hypot(B[0] - A[0], B[1] - A[1]), h = (lift || Math.max(5, Math.min(16, dd * 0.4))) * scale, mxp = (A[0] + B[0]) / 2, myp = Math.min(A[1], B[1]) - h, ns = Math.max(6, Math.round(dd / 3));
          for (var m = 1; m < ns; m++) { var u = m / ns, al = fade === 'in' ? u : (fade === 'out' ? 1 - u : 1); o.push([(1 - u) * (1 - u) * A[0] + 2 * (1 - u) * u * mxp + u * u * B[0], (1 - u) * (1 - u) * A[1] + 2 * (1 - u) * u * myp + u * u * B[1], 1, 1, al]); } };
        var ptN = function (xn, yn, al) { return [ox + xn * W, oy + yn * H, 0, 1, al]; };
        var aIn = nearIn(cA, -0.003, 0.057), aOut = nearIn(cA, 0.351, 0.578), d1In = nearIn(cD, 0.419, 0.573), d1Out = nearIn(cD, 0.581, 0.482);
        var bOut = (function () { var bi = 0; cB.b.forEach(function (p, i) { if (p[1] > cB.b[bi][1]) bi = i; }); return { c: cB, i: bi }; })(), bIn = { c: cB, i: (bOut.i + 2) % cB.b.length }, d2In = nearIn(cD, 0.62, 0.482), d2Out = nearIn(cD, 0.99, 0.769);
        var S = ptN(-0.351, -0.272, 0), E = ptN(1.526, 1.174, 0);
        o.push(S); jumpM(S, toPxM(aIn.c.b[aIn.i], 0), 'in', 26);
        walkM(aIn, aOut); jumpM(o[o.length - 1], toPxM(d1In.c.b[d1In.i], 0));
        walkM(d1In, d1Out); jumpM(o[o.length - 1], toPxM(bIn.c.b[bIn.i], 0));
        walkM(bIn, bOut); jumpM(o[o.length - 1], toPxM(d2In.c.b[d2In.i], 0));
        walkM(d2In, d2Out); jumpM(o[o.length - 1], E, 'out', 24); o.push(E);
        var LM = [0]; for (var a3 = 1; a3 < o.length; a3++) LM.push(LM[a3 - 1] + Math.hypot(o[a3][0] - o[a3 - 1][0], o[a3][1] - o[a3 - 1][1]));
        var firstWalk = 1; while (firstWalk < o.length && o[firstWalk][2]) firstWalk++;
        for (var hJ = Math.max(1, firstWalk + 1); hJ < o.length; hJ++) if (o[hJ][2] && !o[hJ - 1][2]) hopsM.push(LM[hJ - 1]);
        path = { p: o, L: LM, hops: hopsM, mobile: true, landAt: LM[Math.min(firstWalk, LM.length - 1)] }; total = LM[LM.length - 1];
        return o.length > 10;
      }
      var dist2 = function (a, b) { var dx = a[0] - b[0], dy = a[1] - b[1]; return dx * dx + dy * dy; };
      var closest = function (A, B) { var best = 1e18, ia = 0, ib = 0, sa = Math.max(1, (A.b.length / 300) | 0), sb = Math.max(1, (B.b.length / 300) | 0);
        for (var i = 0; i < A.b.length; i += sa) for (var j = 0; j < B.b.length; j += sb) { var dd = dist2(A.b[i], B.b[j]); if (dd < best) { best = dd; ia = i; ib = j; } }
        // refine locally
        for (var i2 = Math.max(0, ia - sa); i2 < Math.min(A.b.length, ia + sa + 1); i2++) for (var j2 = Math.max(0, ib - sb); j2 < Math.min(B.b.length, ib + sb + 1); j2++) { var d2 = dist2(A.b[i2], B.b[j2]); if (d2 < best) { best = d2; ia = i2; ib = j2; } }
        return { d: Math.sqrt(best), ia: ia, ib: ib }; };
      // 3) route: start at the left-most visible stroke (the ㄴ), then hop to the nearest stroke further right
      comps.sort(function (a, b) { return a.minX - b.minX || a.minY - b.minY; });
      var startC = comps[0]; for (var cc = 0; cc < comps.length; cc++) if (comps[cc].minX <= comps[0].minX + 4 && comps[cc].minY < startC.minY) startC = comps[cc];
      var seq = [startC], used = {}; used[startC.id] = 1;
      // the lower half of the first syllable (e.g. 날's ㄹ) is skipped: the ant goes ㄴ → ㅏ
      if (!useImg) comps.forEach(function (c) { if (c !== startC && c.minX < startC.maxX && c.minY > startC.minY + 0.45 * gyMax) used[c.id] = 1; });
      while (true) { var cur0 = seq[seq.length - 1], best0 = null;
        comps.forEach(function (c) { if (used[c.id] || c.maxX <= cur0.maxX + 4) return; var r0 = closest(cur0, c); if (!best0 || r0.d < best0.r.d) best0 = { c: c, r: r0 }; });
        if (!best0) break; cur0.exit = best0.r.ia; best0.c.entry = best0.r.ib; seq.push(best0.c); used[best0.c.id] = 1; }
      // 시연(?egg=1): 첫 글자 '날'만 걷고 → 가운데는 건너뛰고 → 마지막 글자 '트'로 나감
      var skipAt = -1;
      if (EGG && typeof chX !== 'undefined' && chX.length > 1) {
        var chOf = function (c) { var mid = (c.minX + c.maxX) / 2 * C; for (var k = 0; k < chX.length; k++) if (mid < chX[k][1] - ls / 2) return k; return chX.length - 1; };
        var lastCh = chX.length - 1, A0 = seq.filter(function (c) { return chOf(c) === 0; }), Z0 = comps.filter(function (c) { return chOf(c) === lastCh; }).sort(function (x, y) { return x.minY - y.minY; }).slice(0, 1);   // '트'의 윗부분(ㅌ) 위로
        if (A0.length && Z0.length) {
          var aL = A0[A0.length - 1], zF = Z0[0], ex0 = 0, en0 = 0;
          aL.b.forEach(function (p, i) { var e0 = aL.b[ex0]; if (p[0] > e0[0] || (p[0] === e0[0] && p[1] < e0[1])) ex0 = i; }); aL.exit = ex0;   // '날' 오른쪽 위에서 사라져
          zF.b.forEach(function (p, i) { var e0 = zF.b[en0]; if (p[0] < e0[0] || (p[0] === e0[0] && p[1] < e0[1])) en0 = i; }); zF.entry = en0;  // '트' 왼쪽 위에서 나타남
          seq = A0.concat(Z0); skipAt = A0.length;
        }
      }
      // entry of first = its top-left cell, exit of last = right-most visible top cell
      startC.entry = 0;
      var lastC = seq[seq.length - 1], ex = 0; lastC.b.forEach(function (p, i) { var e0 = lastC.b[ex]; if (p[0] > e0[0] || (p[0] === e0[0] && p[1] < e0[1])) ex = i; }); lastC.exit = ex;
      // 4) walk each stroke's outline from entry to exit, choosing the side that stays in view and over the top
      var cost = function (b, i0, i1, dir) { var n = b.length, cst = 0, i = i0, k = 0; while (i !== i1 && k++ < n) { var p = b[i], pa = b[(i + 3) % n], pb = b[(i - 3 + n) % n], ddx = pa[0] - pb[0], ddy = pa[1] - pb[1];
        cst += 1 + (p[1] >= gyMax - 1 ? 25 : 0) + (p[0] <= gxMin || p[0] >= gxMax ? 25 : 0) + (ddx < 0 && Math.abs(ddy) < Math.abs(ddx) * 2.2 ? 8 : 0); i = (i + dir + n) % n; } return cst; };
      var skipFrom = -1, out = [], toPx = function (p, f) { return [ox + p[0] * C + C / 2, oy + p[1] * C + C / 2, f]; };
      seq.forEach(function (c, si) {
        var b = c.b, n = b.length, i0 = c.entry, i1 = c.exit, dir = cost(b, i0, i1, 1) <= cost(b, i0, i1, -1) ? 1 : -1, i = i0, k = 0;
        var seg = []; while (k++ <= n) { var pp = toPx(b[i], 0); pp[3] = dir; seg.push(pp); if (i === i1) break; i = (i + dir + n) % n; }
        // smooth stair-steps of the pixel outline
        for (var it = 0; it < 3; it++) for (var o = 1; o < seg.length - 1; o++) { seg[o][0] = (seg[o - 1][0] + seg[o][0] * 2 + seg[o + 1][0]) / 4; seg[o][1] = (seg[o - 1][1] + seg[o][1] * 2 + seg[o + 1][1]) / 4; }
        if (si === skipAt && out.length) {                       // 시연: 사라졌다가(페이드) 다음 글자에서 나타남 — 건너뛰는 구간은 시간 0
          var FD = 14; for (var f1 = 0; f1 < FD && f1 < out.length; f1++) out[out.length - 1 - f1][4] = f1 / FD;
          skipFrom = out.length - 1; for (var f2 = 0; f2 < FD && f2 < seg.length; f2++) seg[f2][4] = f2 / FD;
        } else if (si > 0 && out.length) { // jump from previous exit to this entry
          var A = out[out.length - 1], B = seg[0], dd = Math.hypot(B[0] - A[0], B[1] - A[1]);
          var h = Math.max(5, Math.min(18, dd * 0.4)) * scale, mxp = (A[0] + B[0]) / 2, myp = Math.min(A[1], B[1]) - h, ns = Math.max(5, Math.round(dd / 3));
          for (var m = 1; m < ns; m++) { var u = m / ns; out.push([(1 - u) * (1 - u) * A[0] + 2 * (1 - u) * u * mxp + u * u * B[0], (1 - u) * (1 - u) * A[1] + 2 * (1 - u) * u * myp + u * u * B[1], 1]); }
        }
        for (var z = 0; z < seg.length; z++) out.push(seg[z]);
      });
      // enter from off-stage left and exit off-stage right (no fades)
      if (out.length) { var f0 = out[0], fl = out[out.length - 1], pre = [], post = [];
        for (var xp = -40; xp < f0[0] - 1; xp += 3) pre.push([xp, f0[1], 0, 1]);
        for (var xq = fl[0] + 3; xq <= vw + 40; xq += 3) post.push([xq, fl[1], 0, 1]);
        out = pre.concat(out, post); if (skipFrom >= 0) skipFrom += pre.length; }
      var L = [0]; for (var a2 = 1; a2 < out.length; a2++) L.push(L[a2 - 1] + Math.hypot(out[a2][0] - out[a2 - 1][0], out[a2][1] - out[a2 - 1][1]));
      var hops = []; for (var hI = 1; hI < out.length; hI++) if (out[hI][2] && !out[hI - 1][2]) hops.push(L[hI - 1]);
      path = { p: out, L: L, hops: hops, skip: skipFrom >= 0 ? [L[skipFrom], L[skipFrom + 1]] : null }; total = L[L.length - 1];
      return out.length > 10;
    }
    function at(sv) {
      var L = path.L, p = path.p, lo = 0, hi = L.length - 1;
      while (hi - lo > 1) { var mid = (lo + hi) >> 1; if (L[mid] < sv) lo = mid; else hi = mid; }
      var a = p[lo], b = p[hi], seg = (L[hi] - L[lo]) || 1, u = Math.max(0, Math.min(1, (sv - L[lo]) / seg));
      var i0 = Math.max(0, lo - 4), i1 = Math.min(p.length - 1, hi + 4);
      return { x: a[0] + (b[0] - a[0]) * u, y: a[1] + (b[1] - a[1]) * u, a: Math.atan2(p[i1][1] - p[i0][1], p[i1][0] - p[i0][0]), hop: b[2] === 1, side: (b[2] === 1 ? 1 : (b[3] || 1)), al: (a[4] === undefined ? 1 : a[4] + ((b[4] === undefined ? 1 : b[4]) - a[4]) * u) };
    }
    function opac() { return parseFloat(getComputedStyle(wmt).opacity) || 0; }
    function nextHop(sv) { var hs = path.hops; for (var i = 0; i < hs.length; i++) if (hs[i] > sv + 0.5) return hs[i]; return Infinity; }
    function hide() { ant.style.opacity = 0; }
    // PC: 화면이 닫히면 그 자리에서 멈췄다가, 다시 열면 이어서 진행 (처음부터 다시 나오지 않음)
    var offAt = 0;
    function busy() { return state === 'wait' || state === 'walk' || state === 'finale'; }
    function freeze() {   // 개미는 숨기지 않고 그 자리에 선 자세로 둠 → 화면을 열면 보이는 상태에서 이어짐
      if (!offAt) { offAt = performance.now(); ant.className = 'kp-ant sniff' + (state === 'finale' ? ' push' : ''); }
      litAt = 0; wasLit = false; }
    function thaw(now) { if (!offAt) return; var d = Math.max(0, now - offAt); offAt = 0; holdUntil += d; pauseUntil += d; nextPause += d; runUntil += d; sweatAt += d; }
    // PC: 다른 메뉴에 다녀와도 이어지게 진행 지점을 저장 (새로고침하면 처음부터)
    var SK = 'kpant:pc', saved = null, litAt = 0, finT = 0, ff = false;
    if (PC && !EGG) {
      try {
        var nv = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
        if (nv && nv.type === 'reload') sessionStorage.removeItem(SK); else saved = JSON.parse(sessionStorage.getItem(SK) || 'null');
      } catch (e) {}
      window.addEventListener('pagehide', function () {
        if (saved) return;   // 아직 이어보기 전이면 이전 기록을 그대로 둠
        var d = finDone ? { st: 'done' } : state === 'finale' ? { st: 'finale', t: finT } : state === 'walk' && total ? { st: 'walk', f: s / total } : null;
        if (d) try { sessionStorage.setItem(SK, JSON.stringify(d)); } catch (e) {}
      });
    }
    function restore(now) {
      if (!build()) return;
      if (saved.st === 'done') { settle(true); state = 'done'; finDone = true; }
      else if (saved.st === 'finale') {                          // 지난 장면까지 빠르게 되감기 (효과는 생략)
        state = 'finale'; fin = null; finT = 0; ff = true;
        for (var n = Math.min(3000, Math.floor(saved.t * 30)); n > 0 && state === 'finale'; n--) finale(now, 1 / 30);
        ff = false;
      } else {
        state = 'walk'; s = saved.f * total; nextPause = now + 4000; jumpWait = -1; landed = !!(path.landAt && s >= path.landAt);
        var c = at(s); ant.style.opacity = String(c.al); ant.style.transform = 'translate(' + (c.x - 13).toFixed(1) + 'px,' + (c.y - 12).toFixed(1) + 'px) rotate(' + c.a.toFixed(3) + 'rad) scale(' + scale + ',' + (scale * c.side) + ')';
      }
      saved = null; if (busy()) freeze();
    }
    function frame(now) {
      raf = requestAnimationFrame(frame);
      var dt = Math.min(0.05, (now - (last || now)) / 1000); last = now;
      var lit = PC ? (window.__kpWmOn ? 1 : 0) : Math.max(0, Math.min(1, (opac() - 0.35) / 0.5)), isLit = lit > 0.5;
      if (saved) { restore(now); return; }
      if (PC && busy()) {
        if (!isLit) { freeze(); return; }
        if (offAt) { if (!litAt) litAt = now; if (now - litAt < 600) return; }   // 화면이 다 열리고 잠깐 뒤에 움직임 시작
        thaw(now);
      }
      if (state === 'finale') { wasLit = isLit; finale(now, dt); return; }
      if (PC && finDone && state !== 'wait' && state !== 'walk') {   // 마무리(구슬·빛) 뒤: 잠시 있다가 왼쪽에서 산책
        hide(); if (!isLit) return; state = 'wait'; holdUntil = now + (strolls ? 15000 : 6000); path = null; s = 0; return;
      }
      // every time the band lights up → schedule a new entrance
      if (isLit && !wasLit && !(PC && (busy() || finDone))) { state = 'wait'; holdUntil = now + (EGG ? 600 : HOLD); path = null; s = 0; }
      if (!isLit && wasLit && state !== 'idle') { state = 'idle'; }
      wasLit = isLit;
      if (state === 'idle' || state === 'done') { hide(); return; }
      if (state === 'wait') { hide(); if (now < holdUntil) return; if (!path && !build()) return; if (PC && !finDone) { state = 'finale'; fin = null; finT = 0; return; } state = 'walk'; s = 0; ant.style.zIndex = 4; nextPause = now + 4000 + Math.random() * 2500; jumpWait = -1; landed = false; }
      if (path.skip && s > path.skip[0] && s < path.skip[1]) s = path.skip[1];
      var cur = at(s), cls = 'walk', v = WALK * scale;
      var near = !path.mobile && Math.hypot(mx - cur.x, my - (cur.y - 6)) < 90 * scale;
      if (near && !wasNear && now > sweatAt) {                   // 마우스에 놀라 후다닥 — 땀 두 방울
        sweatAt = now + 700; var ca = Math.cos(cur.a), sa = Math.sin(cur.a), lx = 5 * scale, ly = -7 * scale * cur.side, hx0 = cur.x + lx * ca - ly * sa, hy0 = cur.y + lx * sa + ly * ca;
        sweat(hx0, hy0); setTimeout(function () { sweat(hx0 + 2, hy0 - 1); }, 140);
      }
      wasNear = near;
      if (near) runUntil = now + 900;
      var running = now < runUntil;
      // pause right before a jump, then leap fast
      var nh = nextHop(s);
      if (!cur.hop && nh - s < 3 * scale && jumpWait !== nh) { jumpWait = nh; pauseUntil = now + (running ? 120 : 450 + Math.random() * 450); }
      if (path.landAt && !landed && s >= path.landAt) { landed = true; pauseUntil = now + 800 + Math.random() * 300; nextPause = Math.max(nextPause, now + 4500); }
      var paused = now < pauseUntil;
      if (!EGG && !paused && !cur.hop && !running && now > nextPause) { pauseUntil = now + 700 + Math.random() * 900; nextPause = pauseUntil + 3500 + Math.random() * 4000; paused = true; }
      if (cur.hop) { v = JUMP * scale; cls = 'walk hop'; } else if (running) { v = 300 * scale; cls = 'walk run'; }
      if (EGG) { v *= 1.6; nextPause = Infinity; }   // 시연: 조금 빠르게, 쉬는 건 점프 직전만
      if (paused) cls = 'sniff'; else s += v * dt;
      ant.className = 'kp-ant ' + cls;
      ant.style.opacity = String(lit * cur.al);
      ant.style.transform = 'translate(' + (cur.x - 13).toFixed(1) + 'px,' + (cur.y - 12).toFixed(1) + 'px) rotate(' + cur.a.toFixed(3) + 'rad) scale(' + scale + ',' + (scale * cur.side) + ')';
      if (s >= total) { hide(); if (path.mobile) { state = 'wait'; holdUntil = now + 10000; s = 0; if (EGG && !window.__kpEggEnd) { window.__kpEggEnd = 1; setTimeout(function () { try { if (window.parent !== window) parent.postMessage({ kpEnd: 1 }, '*'); } catch (e) {} }, 800); } } else { state = 'done'; strolls++; } }
    }
    // ---------- PC 피날레 ----------
    // 퇴장한 개미가 큰 시안닷을 낑낑 뒷걸음으로 끌고 나와 '트' 위에 놓고 → 한숨 돌리고 → 톡: 간판처럼 트→날 흰색 점등
    // → 한 번 더 톡: 시안 점등 + 폭죽 → 뿌듯하게 퇴장 → 점과 시안이 서서히 빠지며 흰 '날리지포인트'로 마무리
    function spot() {
      var vw = wm.clientWidth, vh = wm.clientHeight, D = Math.round(Math.max(36, Math.min(64, vw * 0.036))), cx = Math.round(vw * 0.905), top = vh - 30;
      if (G && !G.img) { var gx = Math.floor((cx - G.ox) / G.C), y1 = -1, y0 = -1;
        for (var gy = G.gyMax; gy >= 0; gy--) { var on = G.ink[gy * G.gw + gx] === 1; if (on && y1 < 0) y1 = gy; if (y1 >= 0 && !on) { y0 = gy + 1; break; } }
        if (y0 > 0) top = G.oy + y0 * G.C; }
      return { D: D, R: D / 2, x: cx, y: top - D / 2, floor: top, vw: vw };
    }
    var E = function (u) { return u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2; }, OUT = function (u) { return 1 - Math.pow(1 - u, 3); };
    function say(txt, x, y) {                                   // '낑' — floats up from the ant's head
      var l = document.createElement('span'); l.className = 'kp-kk'; l.textContent = txt; l.style.left = x + 'px'; l.style.top = y + 'px'; wm.appendChild(l);
      if (l.animate) l.animate([{ opacity: 0, transform: 'translate(-50%,0) scale(.7)' }, { opacity: 1, transform: 'translate(-50%,-8px) scale(1)', offset: 0.25 }, { opacity: 0, transform: 'translate(-50%,-22px) scale(1)' }], { duration: 900, easing: 'ease-out' }).onfinish = function () { l.remove(); }; else l.remove();
    }
    function sweat(x, y) { if (ff) return;                                      // a drop flicked off the forehead
      var d = document.createElement('i'); d.className = 'kp-sw'; d.style.left = x + 'px'; d.style.top = y + 'px'; wm.appendChild(d);
      var vx = -10 - Math.random() * 8;
      if (d.animate) d.animate([{ opacity: 1, transform: 'translate(0,0)' }, { opacity: 1, transform: 'translate(' + vx * 0.6 + 'px,-9px)', offset: 0.35 }, { opacity: 0, transform: 'translate(' + vx + 'px,6px)' }], { duration: 650, easing: 'ease-in' }).onfinish = function () { d.remove(); }; else d.remove();
    }
    function ring(x, y, D, col) { if (ff) return;
      var r = document.createElement('div'); r.className = 'kp-br'; r.style.width = r.style.height = D + 'px'; if (col) r.style.borderColor = col; wm.appendChild(r);
      var tr = 'translate(' + (x - D / 2).toFixed(1) + 'px,' + (y - D / 2).toFixed(1) + 'px) ';
      if (r.animate) r.animate([{ opacity: 0.9, transform: tr + 'scale(1)' }, { opacity: 0, transform: tr + 'scale(3.2)' }], { duration: 850, easing: 'cubic-bezier(.2,.7,.2,1)' }).onfinish = function () { r.remove(); }; else r.remove();
    }
    var sign = null;
    function makeSign() {                                       // a per-letter copy of the word laid exactly over it
      var wl = wmt.cloneNode(true); wl.removeAttribute('id'); wl.className = 'kp-wl'; var a2 = wl.querySelector('.kp-ant'); if (a2) a2.remove();
      var cs = getComputedStyle(wmt); ['fontFamily', 'fontSize', 'fontWeight', 'letterSpacing', 'lineHeight', 'whiteSpace', 'display', 'alignItems', 'justifyContent', 'boxSizing', 'padding'].forEach(function (k) { wl.style[k] = cs[k]; });
      wl.style.left = wmt.offsetLeft + 'px'; wl.style.top = wmt.offsetTop + 'px'; wl.style.width = wmt.offsetWidth + 'px'; wl.style.height = wmt.offsetHeight + 'px'; wl.style.margin = '0'; wl.style.opacity = '1';
      var t = wl.querySelector('.k2-wt'), chars = (t.textContent || '').split(''); t.textContent = '';
      var cs2 = chars.map(function (ch) { var c = document.createElement('span'); c.className = 'kp-ch'; c.textContent = ch; t.appendChild(c); return c; });
      wm.insertBefore(wl, wmt.nextSibling); return { el: wl, ch: cs2 };
    }
    function light1() {                                         // 간판 불 들어오듯: 트 → 날, 한 글자씩 깜빡이며
      sign = makeSign(); var n = sign.ch.length;
      sign.ch.forEach(function (c, i) {
        var k = n - 1 - i, delay = 120 + k * 190;
        if (c.animate) c.animate([{ opacity: 0 }, { opacity: 0.85, offset: 0.16 }, { opacity: 0.1, offset: 0.3 }, { opacity: 1, offset: 0.46 }, { opacity: 0.35, offset: 0.58 }, { opacity: 1, offset: 0.72 }, { opacity: 1 }], { duration: 560, delay: delay, easing: 'linear', fill: 'forwards' });
        else c.style.opacity = 1;
      });
      setTimeout(function () { if (sign) sign.el.classList.add('glow'); }, 120 + n * 190 + 200);
    }
    var W_ = '#FFFFFF', C_ = '#13B5EA', GW = '0 0 0 rgba(255,255,255,0),0 0 0 rgba(255,255,255,0)', GC = '0 0 0 rgba(19,181,234,0),0 0 0 rgba(19,181,234,0)';   // 시안은 번짐 없이 또렷하게
    var FL = [[0, 0], [0.16, 0.85], [0.3, 0.1], [0.46, 1], [0.58, 0.35], [0.72, 1], [1, 1]],   // 흰색 간판 점등과 같은 깜빡임
        FS = [[0, 0], [0.35, 1], [0.55, 0.3], [0.75, 1], [1, 1]];                                 // 짧은 깜빡임 (흰색 복귀)
    function neonOn(c, from, gFrom, col, glow, delay, curve, dur) {   // 불이 꺼졌다가 → 새 색으로 깜빡이며 켜짐 (색은 꺼진 순간에 바뀜 — 중간색 없음)
      if (!c.animate) { c.style.color = col; return; }
      var off = 70, T = off + dur, k = [{ opacity: 1, color: from, textShadow: gFrom, offset: 0 }, { opacity: 0, color: from, textShadow: gFrom, offset: off / T - 0.001 }];
      curve.forEach(function (f) { k.push({ opacity: f[1], color: col, textShadow: glow, offset: (off + f[0] * dur) / T }); });
      c.animate(k, { duration: T, delay: delay, easing: 'linear', fill: 'forwards' });
    }
    function light2() {                                         // 시안 간판 점등 트→날 (+폭죽) → 잠시 뒤 흰색으로 트→날 짧게 깜빡이며 다시 점등
      if (!sign) { sign = makeSign(); sign.ch.forEach(function (c) { c.style.opacity = 1; }); }
      var n = sign.ch.length, back = 2200;
      sign.el.classList.remove('glow');
      sign.ch.forEach(function (c, i) { var k = n - 1 - i;
        neonOn(c, W_, GW, C_, GC, 120 + k * 190, FL, 560);
        neonOn(c, C_, GC, W_, GW, back + k * 120, FS, 360); });
      var r = wm.getBoundingClientRect(); confetti(r.left + fin.dx, r.top + fin.P.floor - fin.P.D);
      setTimeout(function () { if (fin && bd) { ring(fin.dx, fin.P.y, fin.P.D, C_); kick(0.1); } }, back + n * 120 + 500);
    }
    function puff(x, y, dir) { if (ff) return;                                  // dust kicked up by scrabbling feet
      var d = document.createElement('i'); d.className = 'kp-du'; d.style.left = x + 'px'; d.style.top = y + 'px'; wm.appendChild(d);
      var vx = dir * (6 + Math.random() * 8), vy = -(3 + Math.random() * 5), s = 0.6 + Math.random() * 0.6;
      if (d.animate) d.animate([{ opacity: 0.7, transform: 'translate(0,0) scale(' + s + ')' }, { opacity: 0, transform: 'translate(' + vx + 'px,' + vy + 'px) scale(' + (s * 2.2) + ')' }], { duration: 520 + Math.random() * 200, easing: 'ease-out' }).onfinish = function () { d.remove(); }; else d.remove();
    }
    function spark(x, y, col, n, len, dir) { if (ff) return;                         // little rays at the point of contact
      for (var i = 0; i < n; i++) { var a = ((dir == null ? -90 : dir) - 65 + 130 * (i / (n - 1))) * Math.PI / 180, l = document.createElement('i'); l.className = 'kp-sp'; l.style.background = col; l.style.left = x + 'px'; l.style.top = y + 'px'; wm.appendChild(l);
        var deg = a * 180 / Math.PI, tr = 'rotate(' + deg + 'deg) ';
        if (l.animate) l.animate([{ opacity: 1, transform: tr + 'translateX(3px) scaleX(.2)' }, { opacity: 1, transform: tr + 'translateX(' + (len * 0.6) + 'px) scaleX(1)', offset: 0.45 }, { opacity: 0, transform: tr + 'translateX(' + len + 'px) scaleX(.3)' }], { duration: 420, easing: 'ease-out' }).onfinish = (function (el) { return function () { el.remove(); }; })(l); else l.remove(); }
    }
    function kick(a) { if (fin) { fin.sqA = a; fin.sqT = 0; } }  // the dot wobbles like jelly
    function confetti(cx, cy) { if (ff) return;                                 // same confetti as the careers game
      var cv = document.createElement('canvas'); cv.className = 'kp-cf'; var dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; document.body.appendChild(cv); var c = cv.getContext('2d'); c.scale(dpr, dpr);
      var COL = ['#13B5EA', '#13B5EA', '#FFFFFF', '#8AD8F5', '#C5CAD3'], Pp = [];
      function burst(x, y, n, spread, up) { for (var i = 0; i < n; i++) { var a = -Math.PI / 2 + (Math.random() - 0.5) * spread, v = up * (0.45 + Math.random() * 0.75);
        Pp.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 2 + Math.random() * 3.5, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 14, sq: Math.random() < 0.55, c: COL[(Math.random() * COL.length) | 0], life: 2.2 + Math.random() * 1.2 }); } }
      burst(cx, cy, 110, Math.PI * 1.1, 900); burst(innerWidth * 0.12, innerHeight + 10, 40, 0.7, 1300); burst(innerWidth * 0.5, innerHeight + 10, 30, 0.6, 1250);
      var t0 = performance.now(), lt = t0;
      (function f(now) { var h = Math.min(0.033, (now - lt) / 1000); lt = now; var t = (now - t0) / 1000; c.clearRect(0, 0, innerWidth, innerHeight); var alive = 0;
        Pp.forEach(function (p) { if (t > p.life) return; alive++; p.vy += 1100 * h; p.vx *= 1 - 1.4 * h; p.vy *= 1 - 0.9 * h; p.x += p.vx * h; p.y += p.vy * h; p.rot += p.vr * h;
          c.globalAlpha = Math.max(0, Math.min(1, (p.life - t) / 0.7)); c.fillStyle = p.c; c.save(); c.translate(p.x, p.y); c.rotate(p.rot);
          if (p.sq) c.fillRect(-p.r, -p.r * 0.45, p.r * 2, p.r * 0.9); else { c.beginPath(); c.arc(0, 0, p.r * 0.75, 0, 6.283); c.fill(); } c.restore(); });
        if (alive) requestAnimationFrame(f); else cv.remove(); })(t0);
    }
    function dimSign(x, vw) {                                   // 개미가 걸어 나가는 만큼 흰빛이 빠져 → 다 나가면 다크 톤
      if (!sign || !fin) return; if (fin.ex0 == null) fin.ex0 = x;
      var k = Math.max(0, Math.min(1, (x - fin.ex0) / (vw + 30 - fin.ex0))); sign.el.style.opacity = (1 - E(k)).toFixed(3);
      marbleEnsure(); var P = spot(); marble(P.D * 4, P.x, P.y, mix([255, 255, 255], DIMC, E(k)));          // 흰빛이 빠지는 만큼 점은 조금씩 입체로
      M.mb.style.opacity = M.floor.style.opacity = E(k).toFixed(3); if (bd) bd.firstChild.style.opacity = (1 - E(k)).toFixed(3);
    }
    function settle(instant) {
      if (EGG) postEnd(PC ? 14000 : 1500);   // 발표용: 모션 끝 알림 (PC는 산책 나오는 모습까지 보인 뒤)
      window.__kpWmDone = true; wmt.getAnimations && wmt.getAnimations().forEach(function (a) { a.cancel(); }); wmt.style.opacity = PC ? '0.2' : '0.9';
      if (sign) { sign.el.remove(); sign = null; } wm.querySelectorAll('.kp-wl,.kp-kk,.kp-sw,.kp-br').forEach(function (n) { n.remove(); });
      placeDot();
      if (PC) torch(instant || ff);
    }
    // ---------- 마무리: 마우스를 따라 비추는 빛 (PC) ----------
    var T = null;
    function torchLayer(color) {
      var box = document.createElement('div'); box.className = 'kp-tl';
      var w = wmt.cloneNode(true); w.removeAttribute('id'); w.querySelectorAll('.kp-ant,.k2-wk').forEach(function (n) { n.remove(); });
      var cs = getComputedStyle(wmt); ['fontFamily', 'fontSize', 'fontWeight', 'letterSpacing', 'lineHeight', 'whiteSpace', 'display', 'alignItems', 'justifyContent', 'boxSizing', 'padding'].forEach(function (k) { w.style[k] = cs[k]; });
      w.style.position = 'absolute'; w.style.left = wmt.offsetLeft + 'px'; w.style.top = wmt.offsetTop + 'px'; w.style.width = wmt.offsetWidth + 'px'; w.style.height = wmt.offsetHeight + 'px'; w.style.margin = '0'; w.style.opacity = '1'; w.style.color = color;
      box.appendChild(w); wm.insertBefore(box, bd); return box;
    }
    function torchBuild() {
      var glow = document.createElement('div'); glow.className = 'kp-tl'; wm.insertBefore(glow, bd);
      T.layers = [glow, torchLayer('#13B5EA'), torchLayer('#FFFFFF')]; T.px = T.py = -1e4;
      marbleEnsure();
      void glow.offsetWidth;                                          // 빛이 0 → 1로 천천히 켜지도록
    }
    var M = null;
    function mix(a, b, t) { return a.map(function (v, i) { return Math.round(v + (b[i] - v) * t); }); }
    var DIMC = [60, 63, 72], LITC = [220, 244, 251];
    function marbleEnsure() {
      if (M) return;
      var floor = document.createElement('div'); floor.className = 'kp-mf'; floor.innerHTML = '<i></i><i></i>'; wm.appendChild(floor);
      var mb = document.createElement('div'); mb.className = 'kp-mb'; mb.style.transformOrigin = '50% 100%'; wm.appendChild(mb);
      var lens = document.createElement('i'), glass = document.createElement('i');
      var w = wmt.cloneNode(true); w.removeAttribute('id'); w.querySelectorAll('.kp-ant,.k2-wk').forEach(function (n) { n.remove(); });
      var cs = getComputedStyle(wmt); ['fontFamily', 'fontSize', 'fontWeight', 'letterSpacing', 'lineHeight', 'whiteSpace', 'display', 'alignItems', 'justifyContent', 'boxSizing', 'padding'].forEach(function (k) { w.style[k] = cs[k]; });
      w.style.position = 'absolute'; w.style.margin = '0'; w.style.opacity = '1'; w.style.width = wmt.offsetWidth + 'px'; w.style.height = wmt.offsetHeight + 'px';
      lens.appendChild(w); mb.appendChild(lens); mb.appendChild(glass);
      M = { floor: floor, mb: mb, text: w, glass: glass };
    }
    // 유리구슬: 반짝임은 빛이 있는 쪽, 안쪽 맺힘·바닥 번짐은 반대쪽
    function marble(R, lx, ly, behind) {             // behind: 구슬 뒤 글자의 지금 색
      var P = spot(), D = P.D, floor = M.floor, mb = M.mb;
      var dx = lx - P.x, dy = ly - P.y, d = Math.hypot(dx, dy) || 1, m = Math.min(1, d / R), ux = dx / d * m, uy = dy / d * m;
      var hx = 50 + ux * 28 - (1 - m) * 16, hy = 50 + uy * 28 - (1 - m) * 20, cx = 100 - hx, cy = 100 - hy;
      var lum = Math.max(0.82, Math.min(1, 1 - (d - R * 0.7) / (R * 3)));
      var at_ = function (x, y) { return 'circle at ' + x.toFixed(1) + '% ' + y.toFixed(1) + '%,'; };
      var st_ = mb.style;
      st_.width = st_.height = D + 'px'; st_.transform = (bd && bd.style.transform) || 'translate(' + (P.x - P.R).toFixed(1) + 'px,' + (P.y - P.R).toFixed(1) + 'px)';   // 점이 출렁이면 같이
      // 뒤 'ㅌ' 획을 구슬 중심에서 확대해 굴절처럼 보이게
      var tx = M.text.style, wl = wmt.offsetLeft, wt = wmt.offsetTop;
      tx.left = (wl - (P.x - P.R)).toFixed(1) + 'px'; tx.top = (wt - (P.y - P.R)).toFixed(1) + 'px';
      tx.transformOrigin = (P.x - wl).toFixed(1) + 'px ' + (P.y - wt).toFixed(1) + 'px'; tx.transform = 'scale(1.35,1.28)'; tx.filter = 'blur(.9px)';
      tx.color = 'rgb(' + behind.join(',') + ')';
      var g = M.glass.style;
      g.background = 'radial-gradient(' + at_(hx, hy) + '#fff 0,#fff 5%,rgba(255,255,255,.55) 8%,transparent 16%),' +
        'radial-gradient(' + at_(50 + (cx - 50) * 1.25, 50 + (cy - 50) * 1.25) + 'rgba(214,250,255,.9) 0,rgba(110,224,252,.5) 18%,transparent 42%),' +
        'radial-gradient(circle at 50% 50%,transparent 46%,rgba(7,100,142,.5) 76%,rgba(4,52,80,.92) 100%),' +
        'radial-gradient(' + at_(hx, hy) + 'rgba(143,227,250,.82) 0,rgba(19,181,234,.72) 34%,rgba(17,160,212,.62) 66%,rgba(10,118,166,.7) 100%)';
      g.boxShadow = 'inset 0 0 1.5px rgba(200,245,255,.9)';
      g.filter = 'brightness(' + lum.toFixed(3) + ')';
      st_.boxShadow = '0 0 ' + (D * 0.35).toFixed(1) + 'px rgba(19,181,234,' + (0.18 + 0.2 * lum).toFixed(2) + ')';
      var sh = floor.children[0].style, ca = floor.children[1].style, base = P.floor;
      var put = function (e, w, h, x, bg) { e.width = w + 'px'; e.height = h + 'px'; e.left = (x - w / 2).toFixed(1) + 'px'; e.top = (base - h / 2).toFixed(1) + 'px'; e.background = bg; };
      put(sh, D * 1.05, D * 0.22, P.x - ux * D * 0.22, 'radial-gradient(closest-side,rgba(2,8,18,.6),rgba(2,8,18,.25) 60%,transparent)');
      put(ca, D * 1.5, D * 0.24, P.x - ux * D * 0.85, 'radial-gradient(closest-side,rgba(19,181,234,' + (0.75 * lum).toFixed(2) + '),rgba(19,181,234,.2) 60%,transparent)');
    }
    function torchPaint() {
      var R = Math.max(150, wm.clientWidth * 0.17), at_ = ' at ' + T.x.toFixed(1) + 'px ' + T.y.toFixed(1) + 'px,';
      var P3 = spot(), lit = Math.max(0, 1 - Math.hypot(T.x - P3.x, T.y - P3.y) / (R * 1.4)) * (T.vis ? T.f : 0);
      marble(R, T.x, T.y, mix(DIMC, LITC, lit));
      T.layers[0].style.background = 'radial-gradient(circle ' + (R * 1.9).toFixed(0) + 'px' + at_ + 'rgba(19,181,234,.11),rgba(19,181,234,.04) 45%,transparent 100%)';
      [[1, 'circle ' + (R * 1.45).toFixed(0) + 'px' + at_ + 'rgba(0,0,0,.85) 0,rgba(0,0,0,.45) 55%,transparent 100%'],
       [2, 'circle ' + R.toFixed(0) + 'px' + at_ + '#000 0,rgba(0,0,0,.7) 35%,rgba(0,0,0,.2) 70%,transparent 100%']].forEach(function (m) {
        var st_ = T.layers[m[0]].style, v = 'radial-gradient(' + m[1] + ')'; st_.webkitMaskImage = v; st_.maskImage = v; });
    }
    function torch(instant) {
      if (T) return;
      var P = spot(); T = { x: P.x, y: P.y, f: 0, px: -1, mouse: null, t0: 0, last: 0, on: false, layers: null };
      var start = function () {
        window.__kpWmDim = true;                                      // 밴드가 다시 열려도 어두운 톤 유지
        wmt.style.opacity = '0.2'; T.on = true; T.t0 = 0; torchBuild(); requestAnimationFrame(run);
      };
      var run = function (now) {
        requestAnimationFrame(run);
        var vis = !!window.__kpWmOn; T.layers.forEach(function (l) { l.style.opacity = vis ? 1 : 0; });
        M.mb.style.opacity = M.floor.style.opacity = 1;                // 구슬은 화면이 덜 열려 있어도 그대로 (평면 점이 보이지 않게)
        if (vis !== T.vis) { T.vis = vis; T.px = -1e4; }
        var dt = Math.min(0.05, (now - (T.last || now)) / 1000); T.last = now;
        if (!vis) { if (T.px === -1e4) { T.px = T.x; T.py = T.y; torchPaint(); } return; }
        if (!T.t0) T.t0 = now;
        T.f = Math.min(1, (now - T.t0) / 1800); if (T.f < 1) T.px = -1e4;      // 빛이 켜지는 동안 구슬 속 글자도 같이 밝아짐
        var P2 = spot(), tx = P2.x, ty = P2.y, k = 3, t = (now - T.t0 - 1300) / 4200;
        if (T.mouse) { tx = T.mouse.x; ty = T.mouse.y; k = 7; T.touched = true; }
        else if (!T.touched && t > 0 && t < 1) {                      // 처음 한 번: 점 → 첫 글자까지 훑고 돌아옴
          var u = (1 - Math.cos(t * Math.PI * 2)) / 2; tx = P2.x + (wm.clientWidth * 0.1 - P2.x) * u; ty = P2.y + (wm.clientHeight * 0.55 - P2.y) * u; k = 9; }
        var a = 1 - Math.exp(-k * dt); T.x += (tx - T.x) * a; T.y += (ty - T.y) * a;
        if (Math.abs(T.x - T.px) + Math.abs(T.y - T.py) > 0.3) { T.px = T.x; T.py = T.y; torchPaint(); }
      };
      if (instant) start(); else setTimeout(start, 500);
    }
    function torchPoint(e) { if (!T) return; var r = wm.getBoundingClientRect(); T.mouse = { x: e.clientX - r.left, y: e.clientY - r.top }; }
    wm.addEventListener('mousemove', torchPoint);
    wm.addEventListener('mouseleave', function () { if (T) T.mouse = null; });
    wm.addEventListener('touchmove', function (e) { if (e.touches[0]) torchPoint(e.touches[0]); }, { passive: true });
    window.addEventListener('resize', function () { if (T && T.layers) setTimeout(function () { T.layers.concat([M.floor, M.mb]).forEach(function (l) { l.remove(); }); M = null; torchBuild(); }, 120); });
    function placeDot() {                                       // the dot stays on '트' for good
      var P = spot(); if (!bd) { bd = document.createElement('div'); bd.className = 'kp-bd'; bd.innerHTML = '<i></i>'; wm.appendChild(bd); }
      bd.style.width = bd.style.height = P.D + 'px'; bd.style.opacity = 1; bd.style.transform = 'translate(' + (P.x - P.R).toFixed(1) + 'px,' + (P.y - P.R).toFixed(1) + 'px)';
    }
    window.addEventListener('resize', function () { if (finDone && bd) setTimeout(function () { path = null; build(); placeDot(); }, 60); });
    function finishNow() { settle(); state = 'done'; finDone = true; fin = null; hide(); }
    function finale(now, dt) {
      finT += dt;
      if (!fin) {
        var P = spot(), SC = scale, start = P.vw + P.R + 6, L = start - P.x;
        bd = document.createElement('div'); bd.className = 'kp-bd'; bd.innerHTML = '<i></i>'; bd.style.width = bd.style.height = P.D + 'px'; bd.style.opacity = 0; bd.style.transformOrigin = '50% 100%'; wm.appendChild(bd);
        var plan = [
          { k: 'tug', to: start - L * 0.22, d: 0.95 }, { k: 'pant', d: 0.5 },
          { k: 'tug', to: start - L * 0.48, d: 1.0 }, { k: 'slip', to: start - L * 0.33, d: 0.5 }, { k: 'shake', d: 0.85 },
          { k: 'tug', to: start - L * 0.72, d: 1.05 }, { k: 'pant', d: 0.45 },
          { k: 'tug', to: P.x - 10, d: 1.0 },                 // 너무 세게 당겨서 점이 굴러와 개미를 덮친다
          { k: 'bonk', d: 0.35 }, { k: 'flail', d: 0.9 }, { k: 'getup', d: 0.4 },
          { k: 'rest', d: 1.5 },
          { k: 'near', d: 0.55 }, { k: 'sniff', d: 0.7 }, { k: 'rear', d: 0.3 }, { k: 'poke', d: 0.18 }, { k: 'recoil', d: 0.45 },
          { k: 'look', d: 2.3 },
          { k: 'back', d: 0.45 }, { k: 'crouch', d: 0.3 }, { k: 'leap', d: 0.5 },
          { k: 'topjoy', d: 1.0 }, { k: 'toppose', d: 2.6 }, { k: 'hopdown', d: 0.5 },
          { k: 'exit' }, { k: 'edge', d: 0.9 }, { k: 'exit2' }
        ];
        fin = { P: P, SC: SC, plan: plan, i: -1, tp: 0, dx: start, rot: 0, ax: 0, ay: P.floor, aa: 0, sx: 1, sy: 1, face: 1, cls: 'walk push', reach: P.R + 8.5 * SC, wait: EGG ? 0.4 : 1.0, from: 0, afrom: 0, ayfrom: P.floor, z: 3, sqA: 0, sqT: 0, dust: 0 };
        fin.ax = start - fin.reach;
      }
      var F = fin, P = F.P, SC = F.SC;
      F.tp += dt; F.sqT += dt;
      var s0 = F.sqA * Math.exp(-F.sqT * 6.5) * Math.cos(F.sqT * 24), bsy = 1 - s0, bsx = 1 + s0 * 0.85, topY = P.floor - P.D * bsy;
      if (F.i < 0) { hide(); if (F.tp < F.wait) return; F.i = 0; F.tp = 0; F.from = F.dx; F.afrom = F.ax; bd.style.opacity = 1; }
      var st = F.plan[F.i], u = st.d ? Math.min(1, F.tp / st.d) : 0, hx = F.ax + 6 * SC * F.face, hy = P.floor - 9 * SC;
      var roll = function (nx) { F.rot += (nx - F.dx) / P.R; F.dx = nx; };
      F.sx = 1; F.z = 3;
      switch (st.k) {
        case 'tug':                                              // 뒤로 젖히고 다리는 헛돌고, 점은 찔끔찔끔
          roll(F.from + (st.to - F.from) * E(u));
          F.ax = F.dx - F.reach + Math.sin(F.tp * 70) * 0.7; F.ay = P.floor; F.aa = -0.22 * Math.sin(Math.PI * Math.min(1, u * 1.15)); F.sx = 1 + 0.12 * Math.sin(Math.PI * u); F.sy = 1; F.face = 1; F.cls = 'walk run push';
          F.dust += dt; if (F.dust > 0.11) { F.dust = 0; puff(F.ax + 2 * SC, P.floor - 1, 1); }
          break;
        case 'pant': F.cls = 'sniff push'; F.aa = 0; F.ax = F.dx - F.reach; F.sy = 1 - 0.06 * (0.5 + 0.5 * Math.sin(F.tp * 16)); if (!st.sw) { st.sw = 1; sweat(hx, hy + 2); } break;
        case 'slip':                                             // 주르륵 — 점이 되굴러가며 개미를 끌고 간다
          roll(F.from + (st.to - F.from) * OUT(u)); F.ax = F.dx - F.reach; F.cls = 'hop push'; F.aa = 0.16; F.sy = 1; F.sx = 1.15;
          F.dust += dt; if (F.dust > 0.06) { F.dust = 0; puff(F.ax - 4 * SC, P.floor - 1, -1); }
          break;
        case 'shake': F.cls = 'sniff push'; F.aa = 0.1 * Math.sin(F.tp * 32) * (1 - u); F.ax = F.dx - F.reach; F.sy = 1;
          if (!st.sw) { st.sw = 1; sweat(hx, hy + 2); setTimeout(function () { sweat(F.ax + 6 * SC, hy); }, 220); } break;
        case 'bonk':                                             // 관성으로 점이 굴러와 쿵 — 개미가 발라당
          roll(F.from + (P.x - 4 - F.from) * OUT(u)); if (!st.hit) { st.hit = 1; kick(0.12); }
          F.ax = F.afrom - 10 * SC * OUT(u); F.aa = -Math.PI * OUT(u); F.ay = P.floor - 7 * SC * Math.sin(Math.PI * u) - 8 * SC * OUT(u); F.cls = 'hop push';
          break;
        case 'flail':                                            // 뒤집힌 채 다리 버둥버둥, 점은 제자리로 스르르
          roll(F.from + (P.x - F.from) * E(u)); F.aa = -Math.PI + 0.12 * Math.sin(F.tp * 22); F.ay = P.floor - 8 * SC; F.cls = 'walk run push'; break;
        case 'getup': F.aa = -Math.PI * (1 - OUT(u)); F.ay = P.floor - 8 * SC * (1 - u) - 6 * SC * Math.sin(Math.PI * u); F.cls = 'hop push'; break;
        case 'rest':                                             // 털썩 주저앉아 숨 고르기
          F.aa = 0; F.ay = P.floor; F.cls = 'sniff push'; F.sy = 0.86 + 0.04 * Math.sin(F.tp * 9); if (!st.sw && F.tp > 0.5) { st.sw = 1; sweat(hx, hy + 4); } break;
        case 'near':                                             // 조심조심 점에게 다가가
          if (!st.a0) st.a0 = F.ax; F.ax = st.a0 + (F.dx - F.reach + 2 * SC - st.a0) * E(u); F.sy = 1; F.aa = 0; F.ay = P.floor; F.cls = 'walk push'; break;
        case 'sniff': F.cls = 'sniff push'; F.aa = 0.05 * Math.sin(F.tp * 12); break;    // 더듬이로 킁킁
        case 'rear': F.cls = 'hop push'; F.aa = -0.75 * OUT(u); F.ay = P.floor - 2 * SC * u; break;   // 뒷다리로 일어서서
        case 'poke':                                             // 톡!
          F.aa = -0.75 + 0.55 * Math.sin(Math.PI * u); F.cls = 'hop push';
          if (!st.hit && u > 0.45) { st.hit = 1; kick(0.09); var cy0 = P.floor - 11 * SC, cx0 = F.dx - Math.sqrt(Math.max(0, P.R * P.R - (P.y - cy0) * (P.y - cy0))); spark(cx0, cy0, '#fff', 5, 14, 180); ring(F.dx, P.y, P.D, '#FFFFFF'); light1(); }
          break;
        case 'recoil':                                           // 깜짝! 뒤로 폴짝
          if (!st.a0) st.a0 = F.ax; F.ax = st.a0 - 9 * SC * OUT(u); F.ay = P.floor - Math.sin(Math.PI * u) * 9 * SC; F.aa = -0.75 * (1 - u); F.cls = 'hop push'; break;
        case 'look':                                             // 돌아서서 간판 불 들어오는 걸 구경 → 고개 끄덕 → 다시 점 쪽으로
          F.ay = P.floor - (u > 0.66 && u < 0.78 ? Math.sin(Math.PI * (u - 0.66) / 0.12) * 4 * SC : 0); F.aa = 0; F.face = u > 0.1 && u < 0.86 ? -1 : 1; F.cls = 'sniff push'; break;
        case 'back': if (!st.a0) st.a0 = F.ax; F.ax = st.a0 - 10 * SC * E(u); F.cls = 'walk push'; F.face = 1; break;     // 도움닫기 거리 확보
        case 'crouch': F.sy = 1 - 0.22 * OUT(u); F.sx = 1 + 0.1 * OUT(u); F.cls = 'sniff push'; break;
        case 'leap':                                             // 점 꼭대기로 점프 — 꾹 눌러 시안 점등
          if (!st.a0) { st.a0 = F.ax; }
          F.ax = st.a0 + (F.dx - st.a0) * E(u); F.ay = P.floor + (topY - P.floor) * E(u) - Math.sin(Math.PI * u) * 22 * SC; F.aa = -0.3 + 0.3 * u; F.sy = 1 + 0.1 * Math.sin(Math.PI * u); F.cls = 'hop push';
          if (u >= 1 && !st.hit) { st.hit = 1; kick(0.2); ring(F.dx, P.y, P.D, C_); spark(F.dx, topY, C_, 7, 18, -90); light2(); }
          break;
        case 'topjoy':                                           // 점 위에서 폴짝폴짝 (점이 말랑하게 출렁)
          var h = (F.tp % 0.5) / 0.5, j = Math.floor(F.tp / 0.5); if (j !== st.j && j < 2) { st.j = j; kick(0.07); }
          F.ax = F.dx; F.ay = topY - Math.sin(Math.PI * h) * 7 * SC; F.aa = 0; F.sy = 1; F.cls = 'hop push'; break;
        case 'toppose':                                          // 가슴 쭉 → 움찔 → 제자리 폴짝! 착지 '쿵'에 맞춰 흰색으로 돌아감
          var t = F.tp; F.ax = F.dx; F.face = 1; F.aa = 0; F.sy = 1; F.sx = 1; F.ay = topY; F.cls = 'sniff push';
          if (t < 0.65) { F.aa = -0.16 * Math.sin(Math.PI * t / 0.65); F.sy = 1 + 0.14 * Math.sin(Math.PI * t / 0.65); }
          else if (t < 0.8) { var q = (t - 0.65) / 0.15; F.sy = 1 - 0.24 * OUT(q); F.sx = 1 + 0.12 * OUT(q); }          // 움찔 웅크리기
          else if (t < 1.2) { var p2 = (t - 0.8) / 0.4; F.ay = topY - Math.sin(Math.PI * p2) * 15 * SC; F.sy = 1 + 0.12 * Math.sin(Math.PI * p2); F.cls = 'hop push'; }   // 폴짝
          else { if (!st.land) { st.land = 1; kick(0.13); } var q2 = Math.min(1, (t - 1.2) / 0.18); F.sy = 1 - 0.16 * Math.sin(Math.PI * q2); F.sx = 1 + 0.08 * Math.sin(Math.PI * q2); }
          break;
        case 'hopdown':                                          // 반대편으로 폴짝 내려와
          F.face = 1; F.ax = F.dx + (P.R + 10 * SC) * E(u); F.ay = topY + (P.floor - topY) * u * u - Math.sin(Math.PI * u) * 10 * SC; F.aa = 0.4 * Math.sin(Math.PI * u); F.sy = 1; F.cls = 'hop push';
          if (u >= 1) { kick(0.05); puff(F.ax, P.floor - 1, 1); puff(F.ax, P.floor - 1, -1); }
          break;
        case 'exit': case 'exit2':                               // 으쓱으쓱 걸어서 퇴장
          F.cls = 'walk push'; F.sy = 1; F.aa = -0.06; F.face = 1; F.ax += 46 * SC * dt; F.ay = P.floor - Math.abs(Math.sin(F.tp * 8)) * 1.6 * SC;
          dimSign(F.ax, P.vw);
          if (st.k === 'exit' && F.ax > P.vw - 20) u = 1; else if (st.k === 'exit2' && F.ax > P.vw + 30) u = 1; else u = 0;
          break;
        case 'edge':                                             // 화면 끝에서 뒤돌아 한 번 보고, 끄덕
          F.ay = P.floor - (u > 0.45 && u < 0.62 ? Math.sin(Math.PI * (u - 0.45) / 0.17) * 5 * SC : 0); F.face = u > 0.12 && u < 0.8 ? -1 : 1; F.aa = 0; F.cls = 'sniff push';
          if (!st.s && u > 0.5) { st.s = 1; kick(0.14); }   // 개미가 돌아보면 점도 '응!' 하고 출렁
          break;
      }
      if (u >= 1) {
        F.i++; F.tp = 0; F.from = F.dx; F.afrom = F.ax; F.ayfrom = F.ay;
        if (F.i >= F.plan.length) { settle(); state = 'done'; finDone = true; fin = null; return; }
      }
      if (!bd) return;
      bd.style.transform = 'translate(' + (F.dx - P.R).toFixed(1) + 'px,' + (P.y - P.R).toFixed(1) + 'px) scale(' + bsx.toFixed(3) + ',' + bsy.toFixed(3) + ')';
      bd.firstChild.style.transform = 'rotate(' + F.rot.toFixed(3) + 'rad)';
      if (M) M.mb.style.transform = bd.style.transform;              // 출렁일 때 구슬이 어긋나지 않게
      if (st.k !== 'fade') {
        ant.className = 'kp-ant ' + F.cls; ant.style.opacity = 1; ant.style.zIndex = F.z;
        ant.style.transform = 'translate(' + (F.ax - 13).toFixed(1) + 'px,' + (F.ay - 12).toFixed(1) + 'px) rotate(' + F.aa.toFixed(3) + 'rad) scale(' + (SC * F.face * F.sx).toFixed(3) + ',' + (SC * F.sy).toFixed(3) + ')';
      }
    }
    function startLoop() { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } }
    function stopLoop() { if (raf) { cancelAnimationFrame(raf); raf = 0; } }
    wm.addEventListener('mousemove', function (e) { var r = wm.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
    wm.addEventListener('mouseleave', function () { mx = my = -1e4; });
    window.addEventListener('resize', function () { path = null; if (state === 'walk') { state = 'wait'; holdUntil = 0; } });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) startLoop(); else { stopLoop(); if (PC) { if (busy()) freeze(); } else { if (state === 'finale') finishNow(); else state = 'idle'; } wasLit = false; if (!PC) hide(); } }); }, { threshold: 0.3 }).observe(wm);
    } else startLoop();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { path = null; });
    // 저장된 장면은 화면을 열기 전에 미리 그려 둠
    var early = function () { setTimeout(function () { if (saved) restore(performance.now()); }, 150); };
    if (saved) { if (document.fonts && document.fonts.ready) document.fonts.ready.then(early); else early(); }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  if (EGG) setTimeout(function () { window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' }); }, 900);   // 시연: PC·모바일 모두 맨 아래 워드마크로
})();
