/* 날리지포인트 F — 서브 타이틀 시안닷 등장 (AI 인사이트 · 포트폴리오)
   · AI 인사이트 "현장에서 쌓은 / AI 인사이트." — '에' '인' '이'의 'ㅇ'에서 점 셋이 차례로 빼꼼 → 튀어나와 검색창 윗선에 통통 → '트' 아래 줄 서기
     → 맨 앞부터 차례로 뛰어올라 같은 자리에 착지(쌓여서 점 하나) → 발광
   · 포트폴리오 "직접 만들고 / 운영해 온 서비스." — 조립: 점이 네 조각(사분원)으로 사방에서 날아와 제자리에서 딸깍 맞춰지고 발광
   - 처음 들어올 때 1회 · prefers-reduced-motion 이면 점은 그냥 켜진 상태
   - 발광은 kp-dotlight(링 + 맥박)이 이어받음: window.__kpLight('glow') */
(function () {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var root = document.documentElement;
  var MODE = document.querySelector('script[data-kp-fx="insight"]') ? 'insight' : (document.querySelector('script[data-kp-fx="portfolio"]') ? 'portfolio' : '');
  if (!MODE) return;
  window.__kpTitleFx = true;                          // kp-dotlight: 이 점은 등장 모션이 끝난 뒤 켬
  var st = document.createElement('style');
  st.textContent =
    'html.kpx-wait h1.i-h1>i,html.kpx-wait h1.p-h1>i{visibility:hidden}' +
    '.kpx-c{transition:color .55s ease}.kpx-c.on{color:#13B5EA;transition:color .08s ease}' +
    '.kpx-fx{position:absolute;left:0;top:0;z-index:40;pointer-events:none;will-change:transform,opacity}';
  document.head.appendChild(st);
  root.classList.add('kpx-wait');
  var finished = false;
  function finish() { if (finished) return; finished = true; root.classList.remove('kpx-wait'); if (window.__kpLight) window.__kpLight('glow'); }
  var eo = function (t) { return 1 - Math.pow(1 - t, 3); }, eio = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  var sx = function () { return window.scrollX; }, sy = function () { return window.scrollY; };

  // 공통: 구간 타임라인
  function play(segs, done) {
    var t0 = 0, raf = 0, T = 0; segs.forEach(function (s) { s.a = T; T += s.d; });
    var tick = function (now) {
      if (!t0) t0 = now; var e = (now - t0) / 1000;
      for (var i = 0; i < segs.length; i++) { var s = segs[i]; if (e < s.a + s.d) { s.f(Math.max(0, (e - s.a) / s.d)); raf = requestAnimationFrame(tick); return; } }
      segs[segs.length - 1].f(1); done();
    };
    raf = requestAnimationFrame(tick);
    return function () { cancelAnimationFrame(raf); };
  }

  // ---------- AI 인사이트: 세 'ㅇ'에서 나온 점이 하나로 쌓임 ----------
  // '에' '인' '이'의 'ㅇ' 안에서 차례로 빼꼼 → 톡 튀어나와 바닥(검색창 윗선)에 통통 튀다 멈춤 → '트' 아래로 굴러가 줄을 섬
  // → 맨 앞부터 차례로 뛰어올라 제자리에 착지 (같은 자리라 결국 점 하나) → 마지막 착지 후 발광
  function holeOf(el, ch, cs) {   // 캔버스에 같은 글꼴로 그려, 바깥과 이어지지 않은 빈칸(= ㅇ 구멍)을 찾음
    var fs = parseFloat(cs.fontSize), K = 3, W = Math.ceil(fs * 1.4 * K), H = Math.ceil(fs * 1.6 * K);
    var c = document.createElement('canvas'); c.width = W; c.height = H; var x = c.getContext('2d');
    x.font = cs.fontWeight + ' ' + (fs * K) + 'px ' + cs.fontFamily; x.fillStyle = '#000'; var base = Math.round(fs * 1.2 * K); x.fillText(ch, Math.round(fs * 0.1 * K), base);
    var d = x.getImageData(0, 0, W, H).data, ink = new Uint8Array(W * H), seen = new Uint8Array(W * H), q = [];
    for (var k = 0; k < W * H; k++) ink[k] = d[k * 4 + 3] > 110 ? 1 : 0;
    var push = function (k) { if (!ink[k] && !seen[k]) { seen[k] = 1; q.push(k); } };
    for (var a = 0; a < W; a++) { push(a); push((H - 1) * W + a); } for (var b = 0; b < H; b++) { push(b * W); push(b * W + W - 1); }
    while (q.length) { var p = q.pop(), px = p % W, py = (p - px) / W; if (px > 0) push(p - 1); if (px < W - 1) push(p + 1); if (py > 0) push(p - W); if (py < H - 1) push(p + W); }
    var l = W, r = -1, t = H, bt = -1;
    for (var y = 0; y < H; y++) for (var xx = 0; xx < W; xx++) { var kk = y * W + xx; if (!ink[kk] && !seen[kk]) { if (xx < l) l = xx; if (xx > r) r = xx; if (y < t) t = y; if (y > bt) bt = y; } }
    if (r < 0) return null;
    var cx = (l + r) / 2, cyy = Math.round((t + bt) / 2), ol = l, or = r, ot = t, ob = bt, row = cyy * W, col = Math.round(cx);
    while (ol > 0 && ink[row + ol - 1]) ol--; while (or < W - 1 && ink[row + or + 1]) or++;
    while (ot > 0 && ink[(ot - 1) * W + col]) ot--; while (ob < H - 1 && ink[(ob + 1) * W + col]) ob++;
    var m = document.createElement('i'); m.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline'; el.appendChild(m);
    var mb = m.getBoundingClientRect(), eb = el.getBoundingClientRect(); el.removeChild(m);
    var X = function (v) { return eb.left + sx() + (v - Math.round(fs * 0.1 * K)) / K; }, Y = function (v) { return mb.top + sy() + (v - base) / K; };
    return { x: X(cx), y: Y((t + bt) / 2), il: X(l), ol: X(ol), ot: Y(ot), ow: (or - ol + 1) / K, oh: (ob - ot + 1) / K };
  }
  function insight(h1, dot) {
    var wrapCh = function (ch, nth) {   // h1 글자 중 ch의 nth번째를 span으로 감쌈
      var cnt = 0, out = null;
      Array.prototype.slice.call(h1.childNodes).some(function (n) {
        if (n.nodeType !== 3) return false; var idx = -1, from = 0;
        while ((idx = n.textContent.indexOf(ch, from)) >= 0) { if (cnt++ === nth) { var after = n.splitText(idx); after.splitText(1); var sp = document.createElement('span'); sp.textContent = ch; h1.replaceChild(sp, after); out = sp; return true; } from = idx + 1; }
        return false;
      });
      return out;
    };
    var floorEl = document.querySelector('.i-tool');
    var E1 = wrapCh('에', 0), E2 = wrapCh('인', 0), E3 = wrapCh('이', 0), TT = wrapCh('트', 0);
    if (!E1 || !E2 || !E3 || !TT || !floorEl) return finish();
    var cs = getComputedStyle(h1), fs = parseFloat(cs.fontSize), em = fs;
    var db = dot.getBoundingClientRect(), D = db.width, R = D / 2, tx = db.left + sx() + R, ty = db.top + sy() + R;
    var floorY = floorEl.getBoundingClientRect().top + sy() - R, tb = TT.getBoundingClientRect(), qx = tb.left + sx() + tb.width * 0.5;
    var holes = [holeOf(E1, '에', cs), holeOf(E2, '인', cs), holeOf(E3, '이', cs)];
    if (holes.some(function (h) { return !h; })) return finish();
    var hb = h1.getBoundingClientRect(), hx = hb.left + sx(), hy = hb.top + sy();
    h1.style.position = 'relative'; h1.style.isolation = 'isolate';
    var made = [];
    var mkDot = function (parent, z) { var e = document.createElement('i'); e.style.cssText = 'position:absolute;left:0;top:0;width:' + D + 'px;height:' + D + 'px;border-radius:50%;background:#13B5EA;transform-origin:50% 100%;will-change:transform;opacity:0;z-index:' + z; parent.appendChild(e); made.push(e);
      // 흰 점: 구르는 회전이 보이게
      var sp = document.createElement('b'); sp.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;will-change:transform';
      var mk = document.createElement('b'); mk.style.cssText = 'position:absolute;left:50%;top:50%;width:30%;height:30%;margin:-15% 0 0 -15%;border-radius:50%;background:#fff;transform:translate(0,-100%)';
      sp.appendChild(mk); e.appendChild(sp); e._sp = sp; e._mk = mk; return e; };
    var layer = document.createElement('div'); layer.className = 'kpx-fx'; document.body.appendChild(layer); made.push(layer);
    var lerp = function (a, b, t) { return a + (b - a) * t; };
    // 줄 순서: '트'에 가까운 '이'가 맨 앞, 그다음 '인', 맨 뒤 '에'
    var slot = function (k) { return qx - k * D * 1.5; };
    var G = { hop: 0.3 * em }, dots = holes.map(function (h, i) {
      var pk = document.createElement('div'); pk.style.cssText = 'position:absolute;z-index:-1;overflow:hidden;border-radius:50%;pointer-events:none;left:' + (h.ol - hx) + 'px;top:' + (h.ot - hy) + 'px;width:' + h.ow + 'px;height:' + h.oh + 'px';
      h1.appendChild(pk); made.push(pk);
      return { h: h, pk: pk, pd: mkDot(pk, 0), fl: mkDot(layer, 1), q: 2 - i, t0: i * 0.24 };
    });
    var peek = function (o, x, y, kx, ky) { o.pd.style.opacity = 1; o.pd.style.transform = 'translate(' + (x - R - o.h.ol).toFixed(2) + 'px,' + (y - R - o.h.ot).toFixed(2) + 'px) scale(' + kx.toFixed(3) + ',' + ky.toFixed(3) + ')'; };
    var put = function (o, x, y, kx, ky) { o.pk.style.display = 'none'; o.fl.style.opacity = 1; o.fl.style.transform = 'translate(' + (x - R).toFixed(2) + 'px,' + (y - R).toFixed(2) + 'px) scale(' + kx.toFixed(3) + ',' + ky.toFixed(3) + ')';
      if (o.lx !== undefined) o.ang = (o.ang || 0) + (x - o.lx) / R; o.lx = x; o.fl._sp.style.transform = 'rotate(' + (o.ang || 0).toFixed(3) + 'rad)'; };
    // ---- 각 점의 개별 구간 (빼꼼 → 튀어나옴/낙하 → 통통 → 멈춤) ----
    var tFall = 0.5;
    dots.forEach(function (o) {
      var h = o.h, fallH = floorY - (h.y - G.hop), g = 2 * fallH / (tFall * tFall), vUp = Math.sqrt(2 * g * G.hop), tUp = vUp / g, tA = tUp + tFall;
      var drift = D * 1.2, xLand = h.x + drift, bh = [fallH * 0.2, fallH * 0.07], bt = bh.map(function (v) { return 2 * Math.sqrt(2 * v / g); });
      var xH = h.il - R * 1.05, xHalf = h.il + R * 0.15, S = [], T = o.t0, add = function (d, f) { S.push({ a: T, d: d, f: f }); T += d; };
      add(0.2, function (t) { peek(o, lerp(xH, xHalf, eo(t)), h.y, 1, 1); });                         // 빼꼼
      add(0.16, function (t) { peek(o, xHalf + R * 0.25 * Math.sin(t * Math.PI), h.y - R * 0.2 * Math.sin(t * Math.PI), 1, 1); });   // 갸웃
      add(0.1, function (t) { peek(o, lerp(xHalf, h.il + R * 0.05, eio(t)), h.y, 0.86, 1.1); });         // 움찔
      add(0.08, function (t) { peek(o, lerp(h.il + R * 0.05, h.x, t * t), h.y, 1.15, 0.9); });           // 튕기기 직전
      add(tA, function (t) { var tt = t * tA, y = h.y - vUp * tt + 0.5 * g * tt * tt, v = Math.abs(-vUp + g * tt) / (g * tFall), k = 1 + 0.15 * Math.min(1, v); put(o, lerp(h.x, xLand, tt / tA), Math.min(y, floorY), 1 / k, k); });
      add(bt[0] + bt[1], function (t) { var tt = t * (bt[0] + bt[1]), i = tt < bt[0] ? 0 : 1, u = i ? tt - bt[0] : tt, v0 = Math.sqrt(2 * g * bh[i]), near = Math.min(u, bt[i] - u), sq = Math.max(0, 1 - near / 0.07) * (0.28 - i * 0.1);
        put(o, xLand + D * 0.6 * (tt / (bt[0] + bt[1])), Math.min(floorY, floorY - (v0 * u - 0.5 * g * u * u)), 1 + sq, 1 - sq); });
      o.rest = xLand + D * 0.6; o.S = S; o.end = T;
    });
    // ---- 모두 멈춘 뒤: 줄 서기 → 맨 앞부터 차례로 점프 ----
    var Tg = Math.max.apply(null, dots.map(function (o) { return o.end; })) + 0.12, tRoll = 0.5;
    dots.forEach(function (o) { o.S.push({ a: o.end, d: Tg - o.end, f: function () { put(o, o.rest, floorY, 1, 1); } });
      o.S.push({ a: Tg, d: tRoll, f: function (t) { put(o, lerp(o.rest, slot(o.q), eo(t)), floorY, 1, 1); } }); o.x = slot(o.q); });
    var order = dots.slice().sort(function (a, b) { return a.q - b.q; }), Tn = Tg + tRoll + 0.1, seated = null;
    order.forEach(function (o, n) {
      if (n > 0) {   // 앞 점이 떠나면 남은 점들이 한 칸씩 앞으로
        order.slice(n).forEach(function (w) { var from = slot(w.q - n + 1), to = slot(w.q - n); w.S.push({ a: Tn, d: 0.28, f: function (t) { put(w, lerp(from, to, eo(t)), floorY, 1, 1); } }); });
        Tn += 0.3;
      }
      var x0 = slot(0), apex = Math.min(floorY, ty) - 0.4 * em, yc = 2 * apex - 0.5 * (floorY + ty), prev = seated;
      o.S.push({ a: Tn, d: 0.13, f: function (t) { var s = eio(t) * 0.26; put(o, x0, floorY, 1 + s, 1 - s); } });                     // 몸 낮춤
      o.S.push({ a: Tn + 0.13, d: 0.46, f: function (t) { var u = eio(t) * 0.35 + t * 0.65, k = t < .5 ? 1 + 0.14 * (1 - t * 2) : 1;
        put(o, lerp(x0, tx, u), (1 - t) * (1 - t) * floorY + 2 * t * (1 - t) * yc + t * t * ty, 1 / k, k); } });                    // 점프
      o.S.push({ a: Tn + 0.59, d: 0.18, f: function (t) { if (prev) prev.fl.style.opacity = 0; var s = Math.sin(Math.PI * t) * (0.2 + n * 0.06); put(o, tx, ty, 1 + s, 1 - s); o.fl._mk.style.opacity = (1 - t).toFixed(2); } });   // 착지 — 통! (쌓일수록 조금 더 묵직하게)
      o.S.push({ a: Tn + 0.77, d: 99, f: function () { put(o, tx, ty, 1, 1); } });
      seated = o; Tn += 0.82;
    });
    var TEND = Tn, t0 = 0, raf = 0;
    var tick = function (now) {
      if (!document.contains(h1)) { cleanup(); return; }
      if (!t0) t0 = now; var e = (now - t0) / 1000;
      dots.forEach(function (o) { for (var i = o.S.length - 1; i >= 0; i--) { var s = o.S[i]; if (e >= s.a) { s.f(Math.min(1, (e - s.a) / s.d)); break; } } });
      if (e < TEND) raf = requestAnimationFrame(tick); else cleanup();
    };
    var cleanup = function () { cancelAnimationFrame(raf); made.forEach(function (m) { if (m.parentNode) m.parentNode.removeChild(m); }); finish(); };
    raf = requestAnimationFrame(tick);
    return cleanup;
  }

  // ---------- 포트폴리오: 조립 ----------
  function portfolio(h1, dot) {
    var fs = parseFloat(getComputedStyle(h1).fontSize), db = dot.getBoundingClientRect(), D = db.width, R = D / 2;
    var tx = db.left + sx() + R, ty = db.top + sy() + R, vw = document.documentElement.clientWidth;
    var Q = [  // 조각: 사분원 모서리, 최종 위치(중심 기준), 출발 위치, 회전
      { br: 'border-top-left-radius', fx: -R, fy: -R, sx: -3.4, sy: -1.6, rot: -220 },
      { br: 'border-top-right-radius', fx: 0, fy: -R, sx: 3.0, sy: -2.4, rot: 260 },
      { br: 'border-bottom-left-radius', fx: -R, fy: 0, sx: -2.2, sy: 2.6, rot: 200 },
      { br: 'border-bottom-right-radius', fx: 0, fy: 0, sx: 3.6, sy: 1.8, rot: -240 }
    ];
    var wrap = document.createElement('div'); wrap.className = 'kpx-fx'; wrap.style.transform = 'translate(' + tx + 'px,' + ty + 'px)';
    Q.forEach(function (q, i) {
      var p = document.createElement('i'); p.style.cssText = 'position:absolute;left:0;top:0;width:' + R + 'px;height:' + R + 'px;background:#13B5EA;' + q.br + ':' + R + 'px;opacity:0;will-change:transform';
      // 꼬리: 지나온 자리에 옅은 잔상 4개 (조각이 작아도 궤적이 읽히게)
      q.tr = []; q.hist = []; for (var g = 0; g < 4; g++) { var gh = p.cloneNode(); gh.style.opacity = 0; wrap.appendChild(gh); q.tr.push(gh); }
      q.el = p; q.delay = i * 0.12; q.ox = Math.max(-tx + 12, Math.min(vw - tx - 12, q.sx * fs)); q.oy = q.sy * fs;
      // 곡선 경로용 조절점 (바깥으로 살짝 휘게)
      q.cx = q.ox * 0.35 + (q.oy > 0 ? 1 : -1) * fs * 0.6; q.cy = q.oy * 0.35 - fs * 0.9; wrap.appendChild(p);
    });
    document.body.appendChild(wrap);
    var FLY = 0.85, snapAt = Q[3].delay + FLY;
    var segs = [{ d: snapAt, f: function (t) {
      var e = t * snapAt;
      Q.forEach(function (q) {
        var u = Math.max(0, Math.min(1, (e - q.delay) / FLY)), k = eo(u), a = 1 - k;
        // 2차 베지어: 출발 → 조절점 → 최종
        var x = a * a * q.ox + 2 * a * k * q.cx + k * k * 0, y = a * a * q.oy + 2 * a * k * q.cy + k * k * 0;
        q.el.style.opacity = u > 0 ? Math.min(1, u * 4) : 0;
        q.el.style.transform = 'translate(' + (x + q.fx).toFixed(2) + 'px,' + (y + q.fy).toFixed(2) + 'px) rotate(' + (q.rot * a).toFixed(1) + 'deg)';
        q.el.style.transformOrigin = (q.fx < 0 ? '100%' : '0') + ' ' + (q.fy < 0 ? '100%' : '0');
        var tf = q.el.style.transform; if (u > 0 && u < 1) { q.hist.unshift(tf); if (q.hist.length > 12) q.hist.pop(); } else if (u >= 1) q.hist.length = 0;
        q.tr.forEach(function (gh, gi) { var h = q.hist[(gi + 1) * 2]; gh.style.transformOrigin = q.el.style.transformOrigin; if (h) { gh.style.transform = h; gh.style.opacity = (0.34 - gi * 0.08).toFixed(2); } else gh.style.opacity = 0; });
      });
    } }, { d: 0.22, f: function (t) {   // 딸깍 — 맞춰지며 살짝 눌렸다 복원
      var s = 1 + Math.sin(Math.PI * t) * 0.22; wrap.style.transform = 'translate(' + tx + 'px,' + ty + 'px) scale(' + s.toFixed(3) + ',' + (2 - s).toFixed(3) + ')';
      Q.forEach(function (q) { q.el.style.transform = 'translate(' + q.fx + 'px,' + q.fy + 'px)'; q.el.style.opacity = 1; q.tr.forEach(function (gh) { gh.style.opacity = 0; }); });
    } }];
    var stop = play(segs, function () { wrap.remove(); finish(); });
    return function () { stop(); wrap.remove(); finish(); };
  }

  function run() {
    if (finished) return;
    var h1 = document.querySelector(MODE === 'insight' ? 'h1.i-h1' : 'h1.p-h1'), dot = h1 && h1.querySelector(':scope > i');
    if (!h1 || !dot) return finish();
    root.classList.remove('kpl-wait');                // 대기 축소(scale .55)를 풀고 재야 정확 (점은 kpx-wait로 숨김)
    var abort; try { abort = MODE === 'insight' ? insight(h1, dot) : portfolio(h1, dot); } catch (e) { finish(); return; }
    if (typeof abort === 'function') {
      window.addEventListener('resize', abort, { once: true });
      document.addEventListener('visibilitychange', function () { if (document.hidden) abort(); }, { once: true });
    }
  }
  var go = function () { setTimeout(run, MODE === 'insight' ? 1150 : 1050); };     // 타이틀 등장(1s)이 끝난 뒤
  var ready = function () { (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(go); };
  if (document.readyState === 'complete') ready(); else window.addEventListener('load', ready);
  setTimeout(function () { if (!finished && !document.querySelector('.kpx-fx')) finish(); }, 8000);   // 안전장치
})();
