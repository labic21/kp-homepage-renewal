/* 날리지포인트 F — 서브 타이틀 시안닷 등장 (AI 인사이트 · 포트폴리오)
   · AI 인사이트 "현장에서 쌓은 / AI 인사이트." — '에' '인' '이'의 'ㅇ'에서 점 셋이 차례로 빼꼼 → 튀어나와 검색창 윗선에 통통 → '트' 아래 줄 서기
     → 맨 앞부터 차례로 뛰어올라 같은 자리에 착지(쌓여서 점 하나) → 발광
   · 포트폴리오 "직접 만들고 / 운영해 온 서비스." — 핀볼: 왼쪽 위에서 날아든 점이 '직'·'접' 위에서 튕기고, 글자 사이 틈에서 양쪽 벽에 퉁퉁퉁,
     '해' 위에서 튕겨 다음 틈을 지나 바닥에 통통 → '스' 근처에서 튕겨 올라 안착
   - 들어올 때 1회 (끝까지 못 보고 상세에 다녀오면 목록에서 다시) · prefers-reduced-motion 이면 점은 그냥 켜진 상태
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
    '.kpx-fx{position:absolute;left:0;top:0;z-index:9;pointer-events:none;will-change:transform,opacity}';
  document.head.appendChild(st);
  root.classList.add('kpx-wait');
  var finished = false, seen = false, cut = false, away = false, again = false, gen = 0, tm = 0;   // seen: 끝까지 재생됨 · cut: 중간에 끊김 · away: 상세에 다녀옴
  var ringed = false;                                  // 착지 물결을 여기서 이미 터뜨렸으면 점등 때 또 터뜨리지 않음
  var H1 = function () { return document.querySelector(MODE === 'insight' ? 'h1.i-h1' : 'h1.p-h1'); };
  function finish() {
    if (finished) return; finished = true; var t = H1(); if (!cut && t && t.getClientRects().length) seen = true;   // 제목이 사라진 채 끝나면 못 본 것
    root.classList.remove('kpx-wait'); if (window.__kpLight) window.__kpLight(ringed ? 'noring' : 'glow');
    var h = again && H1(), d = h && h.querySelector(':scope > i');
    if (d) { d.classList.add('kpl-on', 'kpl-nopop'); if (ringed) d.classList.add('kpl-noring'); setTimeout(function () { d.classList.remove('kpl-on', 'kpl-nopop', 'kpl-noring'); d.classList.add('kpl-pulse'); }, 1000); }
  }
  var drop = function () { cut = true; finish(); };   // 못 본 채 끝남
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
    var fs = parseFloat(cs.fontSize), K = 2, W = Math.ceil(fs * 1.4 * K), H = Math.ceil(fs * 1.6 * K);   // 2배 해상도면 충분 (저사양 폰에서 시작 순간 계산 부담 ↓)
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
    [E1, E2, E3, TT].forEach(function (e) { e.style.display = 'inline-block'; });
    var NUD = Math.max(1, parseFloat(getComputedStyle(h1).fontSize) * 0.025), CH = [E1, E2, E3];
    var nudgeEl = function (el, dx, dy) { if (el.animate) el.animate([{ transform: 'translate(0,0)' }, { transform: 'translate(' + dx + 'px,' + dy + 'px)', offset: 0.25 }, { transform: 'translate(0,0)' }], { duration: 220, easing: 'cubic-bezier(.2,.8,.2,1)' }); };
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
      var mk = document.createElement('b'); mk.style.cssText = 'position:absolute;left:30%;top:28%;width:28%;height:28%;margin:-14% 0 0 -14%;border-radius:50%;background:rgba(255,255,255,.45)';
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
    dots.forEach(function (o, oi) {
      var h = o.h, fallH = floorY - (h.y - G.hop), g = 2 * fallH / (tFall * tFall), vUp = Math.sqrt(2 * g * G.hop), tUp = vUp / g, tA = tUp + tFall;
      var drift = D * 1.2, xLand = h.x + drift, bh = [fallH * 0.2, fallH * 0.07], bt = bh.map(function (v) { return 2 * Math.sqrt(2 * v / g); });
      var xH = h.il - R * 1.05, xHalf = h.il + R * 0.15, S = [], T = o.t0, add = function (d, f) { S.push({ a: T, d: d, f: f }); T += d; };
      add(0.2, function (t) { peek(o, lerp(xH, xHalf, eo(t)), h.y, 1, 1); });                         // 빼꼼
      add(0.16, function (t) { peek(o, xHalf + R * 0.25 * Math.sin(t * Math.PI), h.y - R * 0.2 * Math.sin(t * Math.PI), 1, 1); });   // 갸웃
      add(0.1, function (t) { peek(o, lerp(xHalf, h.il + R * 0.05, eio(t)), h.y, 0.86, 1.1); });         // 움찔
      add(0.08, function (t) { peek(o, lerp(h.il + R * 0.05, h.x, t * t), h.y, 1.15, 0.9); });           // 튕기기 직전
      add(tA, function (t) { if (!o.popped) { o.popped = true; nudgeEl(CH[oi], 0, -NUD); } var tt = t * tA, y = h.y - vUp * tt + 0.5 * g * tt * tt, v = Math.abs(-vUp + g * tt) / (g * tFall), k = 1 + 0.15 * Math.min(1, v); put(o, lerp(h.x, xLand, tt / tA), Math.min(y, floorY), 1 / k, k); });
      add(bt[0] + bt[1], function (t) { var tt = t * (bt[0] + bt[1]), i = tt < bt[0] ? 0 : 1, u = i ? tt - bt[0] : tt, v0 = Math.sqrt(2 * g * bh[i]), near = Math.min(u, bt[i] - u), sq = Math.max(0, 1 - near / 0.07) * (0.28 - i * 0.1);
        put(o, xLand + D * 0.6 * (tt / (bt[0] + bt[1])), Math.min(floorY, floorY - (v0 * u - 0.5 * g * u * u)), 1 + sq, 1 - sq); });
      o.rest = xLand + D * 0.6; o.S = S; o.end = T;
    });
    // ---- 모두 멈춘 뒤: 줄 서기 → 맨 앞부터 차례로 점프 ----
    // 굴러가기: 멈춰 있던 공이 서서히 가속 → 감속 → 살짝 지나쳤다가 되굴러 멈춤 (거리에 비례한 시간, 앞 공부터 출발)
    var rollF = function (from, to) { var dist = Math.abs(to - from), dir = to >= from ? 1 : -1, over = dir * Math.min(D * 0.35, dist * 0.08);
      return { d: 0.5 + dist / (3.6 * em), f: function (o) { return function (t) { var x; if (t < 0.82) x = lerp(from, to + over, eio(t / 0.82)); else { var u = (t - 0.82) / 0.18; x = lerp(to + over, to, u * u * (3 - 2 * u)); } put(o, x, floorY, 1, 1); }; } }; };
    var Tg = Math.max.apply(null, dots.map(function (o) { return o.end; })) + 0.12, tRoll = 0;
    dots.forEach(function (o) { o.S.push({ a: o.end, d: Tg - o.end, f: function () { put(o, o.rest, floorY, 1, 1); } });
      var rf = rollF(o.rest, slot(o.q)), st = Tg + o.q * 0.09;   // 맨 앞('이')부터 0.09초 간격으로 출발
      o.S.push({ a: st, d: rf.d, f: rf.f(o) }); tRoll = Math.max(tRoll, st - Tg + rf.d); o.x = slot(o.q); });
    var order = dots.slice().sort(function (a, b) { return a.q - b.q; }), Tn = Tg + tRoll + 0.1, seated = null;
    order.forEach(function (o, n) {
      if (n > 0) {   // 앞 점이 떠나면 남은 점들이 한 칸씩 앞으로
        var mx = 0, own = 0; order.slice(n).forEach(function (w, wi) { var rf = rollF(slot(w.q - n + 1), slot(w.q - n)); w.S.push({ a: Tn + wi * 0.07, d: rf.d, f: rf.f(w) }); mx = Math.max(mx, wi * 0.07 + rf.d); if (!wi) own = rf.d; });
        Tn += Math.max(mx * 0.85, own + 0.04);   // 앞 공이 완전히 멈춘 뒤 점프
      }
      var x0 = slot(0), apex = Math.min(floorY, ty) - 0.4 * em, yc = 2 * apex - 0.5 * (floorY + ty), prev = seated;
      o.S.push({ a: Tn, d: 0.13, f: function (t) { var s = eio(t) * 0.26; put(o, x0, floorY, 1 + s, 1 - s); } });                     // 몸 낮춤
      o.S.push({ a: Tn + 0.13, d: 0.46, f: function (t) { var u = eio(t) * 0.35 + t * 0.65, k = t < .5 ? 1 + 0.14 * (1 - t * 2) : 1;
        put(o, lerp(x0, tx, u), (1 - t) * (1 - t) * floorY + 2 * t * (1 - t) * yc + t * t * ty, 1 / k, k); } });                    // 점프
      o.S.push({ a: Tn + 0.59, d: 0.18, f: function (t) { if (!o.landed) { o.landed = true; nudgeEl(TT, 0, NUD * (1 + n * 0.3));
          { if (n === 2) ringed = true; var rg = document.createElement('div'); rg.style.cssText = 'position:absolute;left:' + (tx - R) + 'px;top:' + (ty - R) + 'px;width:' + D + 'px;height:' + D + 'px;box-sizing:border-box;border-radius:50%;border:1.5px solid #13B5EA;opacity:0'; layer.appendChild(rg);   // 세 번 모두 닿는 순간 물결
            if (rg.animate) rg.animate([{ opacity: 0.9, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(3.2)' }], { duration: 700, easing: 'cubic-bezier(.2,.7,.2,1)' }); } } if (prev) prev.fl.style.opacity = 0; var s = Math.sin(Math.PI * t) * (0.2 + n * 0.06); put(o, tx, ty, 1 + s, 1 - s); o.fl._mk.style.opacity = (1 - t).toFixed(2); } });   // 착지 — 통! (쌓일수록 조금 더 묵직하게)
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

  // ---------- 포트폴리오: 핀볼 ----------
  // 왼쪽 위에서 날아든 점이 '직' → '접' 위에서 튕기고 → '접'·'만' 사이 틈에 빠져 양쪽 벽에 퉁퉁퉁 → '해' 위에서 튕기고
  // → '해'·'온' 사이 틈에서 퉁퉁퉁 → 바닥(SELECTED WORK 윗선)에 떨어져 통통 오른쪽으로 → '스' 근처에서 튕겨 올라 제자리에 안착 → 발광
  function inkOf(el, ch, cs) {   // 글자 실제 잉크 상자 (페이지 좌표)
    var fs = parseFloat(cs.fontSize), K = 2, W = Math.ceil(fs * 1.4 * K), H = Math.ceil(fs * 1.6 * K), pad = Math.round(fs * 0.1 * K);
    var c = document.createElement('canvas'); c.width = W; c.height = H; var x = c.getContext('2d');
    x.font = cs.fontWeight + ' ' + (fs * K) + 'px ' + cs.fontFamily; x.fillStyle = '#000'; var base = Math.round(fs * 1.2 * K); x.fillText(ch, pad, base);
    var d = x.getImageData(0, 0, W, H).data, l = W, r = -1, t = H, b = -1;
    for (var y = 0; y < H; y++) for (var xx = 0; xx < W; xx++) if (d[(y * W + xx) * 4 + 3] > 110) { if (xx < l) l = xx; if (xx > r) r = xx; if (y < t) t = y; if (y > b) b = y; }
    var m = document.createElement('i'); m.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline'; el.appendChild(m);
    var mb = m.getBoundingClientRect(), eb = el.getBoundingClientRect(); el.removeChild(m);
    var X = function (v) { return eb.left + sx() + (v - pad) / K; }, Y = function (v) { return mb.top + sy() + (v - base) / K; };
    var rowL = function (yp) { var ry = Math.round(base + (yp - mb.top - sy()) * K); if (ry < 0 || ry >= H) return null; var a = -1; for (var q = 0; q < W; q++) if (d[(ry * W + q) * 4 + 3] > 110) { a = q; break; } return a < 0 ? null : X(a); };
    var rowR = function (yp) { var ry = Math.round(base + (yp - mb.top - sy()) * K); if (ry < 0 || ry >= H) return null; var a = -1; for (var q = W - 1; q >= 0; q--) if (d[(ry * W + q) * 4 + 3] > 110) { a = q + 1; break; } return a < 0 ? null : X(a); };
    return { l: X(l), r: X(r + 1), t: Y(t), b: Y(b + 1), cx: X((l + r + 1) / 2), rowL: rowL, rowR: rowR };
  }
  function wrapIn(h1, ch, nth) {
    var cnt = 0, out = null;
    Array.prototype.slice.call(h1.childNodes).some(function (n) {
      if (n.nodeType !== 3) return false; var idx = -1, from = 0;
      while ((idx = n.textContent.indexOf(ch, from)) >= 0) { if (cnt++ === nth) { var after = n.splitText(idx); after.splitText(1); var sp = document.createElement('span'); sp.textContent = ch; h1.replaceChild(sp, after); out = sp; return true; } from = idx + 1; }
      return false;
    });
    return out;
  }
  function portfolio(h1, dot) {
    var floorEl = document.querySelector('.p-bar'), cs = getComputedStyle(h1), em = parseFloat(cs.fontSize);
    var C = {}; ['직', '접', '만', '해', '온', '스'].forEach(function (ch) { C[ch] = wrapIn(h1, ch, 0); });
    if (!floorEl || Object.keys(C).some(function (k) { return !C[k]; })) return finish();
    Object.keys(C).forEach(function (k) { C[k].style.display = 'inline-block'; });   // 부딪힐 때 글자가 살짝 밀리게 (transform 적용용)
    var I = {}; Object.keys(C).forEach(function (k) { I[k] = inkOf(C[k], k, cs); });
    var nudge = function (ch, dx, dy) { if (C[ch].animate) C[ch].animate([{ transform: 'translate(0,0)' }, { transform: 'translate(' + dx + 'px,' + dy + 'px)', offset: 0.25 }, { transform: 'translate(0,0)' }], { duration: 220, easing: 'cubic-bezier(.2,.8,.2,1)' }); };
    var NUD = Math.max(1, em * 0.025);
    var db = dot.getBoundingClientRect(), D = db.width, R = D / 2, tx = db.left + sx() + R, ty = db.top + sy() + R;
    var floorY = floorEl.getBoundingClientRect().top + sy() - R;
    // 공
    var fly = document.createElement('div'); fly.className = 'kpx-fx'; fly.style.width = fly.style.height = D + 'px';
    var core = document.createElement('i'); core.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;border-radius:50%;background:#13B5EA;will-change:transform';
    var spin = document.createElement('b'); spin.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;will-change:transform';
    var mk = document.createElement('b'); mk.style.cssText = 'position:absolute;left:30%;top:28%;width:28%;height:28%;margin:-14% 0 0 -14%;border-radius:50%;background:rgba(255,255,255,.45)';
    spin.appendChild(mk); core.appendChild(spin); fly.appendChild(core); document.body.appendChild(fly);
    var ang = 0, lastX = null;
    var put = function (x, y, kx, ky, org) {
      fly.style.transform = 'translate(' + (x - R).toFixed(2) + 'px,' + (y - R).toFixed(2) + 'px)';
      core.style.transformOrigin = org || '50% 100%'; core.style.transform = 'scale(' + kx.toFixed(3) + ',' + ky.toFixed(3) + ')';
      if (lastX !== null) ang += (x - lastX) / R; lastX = x; spin.style.transform = 'rotate(' + ang.toFixed(3) + 'rad)';
    };
    var g = 22 * em, segs = [];
    var squashV = function (tt) { var s = Math.max(0, 1 - tt / 0.08) * 0.28; return [1 + s, 1 - s]; };
    // 포물선: A → B, 더 높은 쪽보다 hA만큼 위가 꼭짓점 (중력 g로 시간 계산)
    var arc = function (A, B, hA, hitStart, onCh) {
      var apex = Math.min(A[1], B[1]) - hA, v0 = Math.sqrt(2 * g * Math.max(0.5, A[1] - apex)), t1 = v0 / g, t2 = Math.sqrt(2 * Math.max(0.5, B[1] - apex) / g), d = t1 + t2;
      var fired = false;
      segs.push({ d: d, f: function (t) { if (onCh && !fired) { fired = true; nudge(onCh, 0, NUD); } var tt = t * d, x = A[0] + (B[0] - A[0]) * t, y = A[1] - v0 * tt + 0.5 * g * tt * tt, k = hitStart ? squashV(tt) : [1, 1];
        if (!hitStart || tt > 0.08) { var v = Math.abs(-v0 + g * tt) / (g * 0.35), st = 1 + 0.12 * Math.min(1, v); k = [1 / st, st]; }
        put(x, y, k[0], k[1]); } });
    };
    // 틈 통과: 실제 획 가장자리에 정확히 닿으며 좌우 벽에 퉁퉁퉁 — 일정한 빠른 속도로 벽까지 가서 탁 반사, 닿은 글자는 살짝 밀림
    var gap = function (Lch, Rch, yIn, yOut, dur) {
      var Y = function (t) { return yIn + (yOut - yIn) * (0.3 * t + 0.7 * t * t); };   // 점점 빨라지는 낙하
      // 벽 = 점이 닿는 높이(±반지름) 안에서 가장 바깥 획. 글자 안쪽 오목한 틈(예: '만'의 ㅁ과 ㄴ 사이)으로는 못 들어가게 막음
      var LIM = 0.1 * em, OV = Math.max(1, 0.04 * em);   // OV: 벽 쪽으로 더 벌려서 획에 확실히 닿게 (글자 가장자리 안티에일리어싱·밀림만큼 보정)
      var band = function (fn, y, pick) { var best = null; for (var yy = y - R; yy <= y + R; yy += 1) { var e = fn(yy); if (e !== null) best = best === null ? e : pick(best, e); } return best; };
      var wallL = function (y) { var e = band(I[Lch].rowR, y, Math.max); e = e === null ? I[Lch].r : Math.max(e, I[Lch].r - LIM); return e + R - OV; };   // 왼쪽 글자 오른쪽 가장자리
      var wallR = function (y) { var e = band(I[Rch].rowL, y, Math.min); e = e === null ? I[Rch].l : Math.min(e, I[Rch].l + LIM); return e - R + OV; };   // 오른쪽 글자 왼쪽 가장자리
      var NH = 6, hitsT = [], side = []; for (var hi = 0; hi < NH; hi++) { hitsT.push(0.1 + 0.8 * hi / (NH - 1)); side.push(hi % 2 ? 0 : 1); }   // 좌우 벽을 6번, 짧은 간격으로 탁탁탁 (긴장감)
      var pts = [{ t: 0, x: wallL(Y(0)) }]; hitsT.forEach(function (ht, k) { var y = Y(ht), xl = wallL(y), xr = wallR(y); pts.push({ t: ht, x: xr < xl ? (xl + xr) / 2 : (side[k] ? xr : xl), hit: side[k] ? Rch : Lch, dir: side[k] ? 1 : -1 }); });
      var yEnd = Y(1), mid = (wallL(yEnd) + wallR(yEnd)) / 2; pts.push({ t: 1, x: mid });
      var fired = {};
      segs.push({ d: dur, f: function (t) {
        var k = 0; while (k < pts.length - 2 && t > pts[k + 1].t) k++;
        var a = pts[k], b = pts[k + 1], u = (t - a.t) / Math.max(1e-4, b.t - a.t), x = a.x + (b.x - a.x) * u, y = Y(t), kx = 1, ky = 1, org = '50% 50%';
        [a, b].forEach(function (p) { if (!p.hit) return; var dt = Math.abs(t - p.t) * dur; if (dt < 0.06) { var q = (1 - dt / 0.06) * 0.34; kx = 1 - q; ky = 1 + q * 0.6; org = p.dir > 0 ? '100% 50%' : '0 50%'; }
          if (t >= p.t && !fired[p.t]) { fired[p.t] = 1; nudge(p.hit, p.dir * NUD, 0); } });
        put(x, y, kx, ky, org); } });
      return [mid, yEnd];
    };
    var top = function (ch) { return [I[ch].cx, I[ch].t - R]; };
    var gap1Top = Math.min(I['접'].t, I['만'].t) + R, gap1Bot = Math.max(I['접'].b, I['만'].b) - R;
    var gap2Top = Math.min(I['해'].t, I['온'].t) + R, gap2Bot = Math.max(I['해'].b, I['온'].b) - R;
    var P0 = [I['직'].l - 1.6 * em, I['직'].t - 1.7 * em];
    arc(P0, top('직'), 0.15 * em, false);                                   // 왼쪽 위에서 날아듦
    arc(top('직'), top('접'), 0.38 * em, true, '직');                             // '직' 위에서 톡
    arc(top('접'), [I['접'].r + R, gap1Top], 0.28 * em, true, '접');             // '접' 위에서 톡 → 틈으로
    var out1 = gap('접', '만', gap1Top, gap1Bot, 0.6);                      // 퉁퉁퉁
    arc(out1, top('해'), 0.05 * em, false);                                 // 빠져나와 '해' 위로
    arc(top('해'), [I['해'].r + R, gap2Top], 0.3 * em, true, '해');              // '해' 위에서 톡 → 틈으로
    var out2 = gap('해', '온', gap2Top, gap2Bot, 0.6);                      // 퉁퉁퉁
    var sxEnd = I['스'].cx, f1 = [out2[0] + D * 0.8, floorY], f3 = [sxEnd - 0.15 * em, floorY], f2 = [f1[0] + (f3[0] - f1[0]) * 0.55, floorY];
    arc(out2, f1, 0.02 * em, false);                                         // 바닥으로 낙하
    arc(f1, f2, 0.5 * em, true);                                             // 통
    arc(f2, f3, 0.28 * em, true);                                            // 통
    arc(f3, [tx, ty], 0.38 * em, true);                                      // '스' 근처에서 튕겨 올라
    segs.push({ d: 0.2, f: function (t) { if (!ringed) { ringed = true; var rg = document.createElement('div'); rg.style.cssText = 'position:absolute;left:' + (tx - D / 2) + 'px;top:' + (ty - D / 2) + 'px;width:' + D + 'px;height:' + D + 'px;box-sizing:border-box;border-radius:50%;border:1.5px solid #13B5EA;pointer-events:none;z-index:40;opacity:0'; document.body.appendChild(rg);   // 닿는 순간 물결 (인사이트와 같은 박자)
          if (rg.animate) rg.animate([{ opacity: 0.9, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(3.2)' }], { duration: 700, easing: 'cubic-bezier(.2,.7,.2,1)' }).onfinish = function () { rg.remove(); }; else rg.remove(); } var s = Math.sin(Math.PI * t) * 0.22; put(tx, ty, 1 + s, 1 - s); mk.style.opacity = (1 - t).toFixed(2); } });   // 안착 — 흰 점은 사라짐
    put(P0[0], P0[1], 1, 1);
    var stop = play(segs, function () { fly.remove(); finish(); });
    return function () { stop(); fly.remove(); finish(); };
  }

  // 제목이 조금이라도 보이면 false. 한 번 시작한 모션은 스크롤과 상관없이 끝까지 재생함
  function kpOff(el) { var r = el.getBoundingClientRect(); if (!r.height) return true; var sk = document.querySelector('.f-stick'), top = sk ? Math.max(0, sk.getBoundingClientRect().bottom) : 0; return Math.min(r.bottom, innerHeight) - Math.max(r.top, top) < r.height * 0.15; }
  // 폭이 바뀔 때만 cb (모바일은 스크롤로 주소창이 접혀도 resize가 옴 — 그때 모션이 끊기던 것 방지)
  function onWidth(cb) { var w0 = window.innerWidth, f = function () { if (window.innerWidth === w0) return; window.removeEventListener('resize', f); cb(); }; window.addEventListener('resize', f); }
  function run() {
    if (finished) return;
    var h1 = H1(), dot = h1 && h1.querySelector(':scope > i');
    if (!h1 || !dot) return drop();
    var shown = function () { return h1.getClientRects().length > 0 && h1.getBoundingClientRect().height > 0; };
    if (!shown()) return drop();                     // 상세 화면이 먼저 열려 있으면(제목이 안 보임) 모션 없이 끝 → 목록에 오면 재생
    if (kpOff(h1)) { tm = setTimeout(run, 350); return; }   // 재생 전에 스크롤로 벗어났으면 제목이 다시 보일 때까지 대기 후 한 번 재생
    root.classList.remove('kpl-wait');                // 대기 축소(scale .55)를 풀고 재야 정확 (점은 kpx-wait로 숨김)
    var raw; try { raw = MODE === 'insight' ? insight(h1, dot) : portfolio(h1, dot); } catch (e) { drop(); return; }
    if (typeof raw === 'function') {
      var me = ++gen, abort = function () { if (me !== gen || finished) return; cut = true; raw(); };
      onWidth(abort);
      document.addEventListener('visibilitychange', function () { if (document.hidden) abort(); }, { once: true });
      // 목록에서 썸네일을 눌러 상세로 넘어가면(제목이 가려지거나 주소가 바뀌면) 공을 바로 치움
      var stopped = false, stopAll = function () { if (stopped) return; stopped = true; clearInterval(watch); abort(); };
      window.addEventListener('hashchange', stopAll, { once: true }); window.addEventListener('popstate', stopAll, { once: true });
      var watch = setInterval(function () { if (finished) { clearInterval(watch); return; } if (!shown()) stopAll(); }, 80);   // 상세 화면으로 넘어갔을 때만 치움
    }
  }
  var go = function () { clearTimeout(tm); tm = setTimeout(run, MODE === 'insight' ? 1150 : 1050); };     // 타이틀 등장(1s)이 끝난 뒤
  // 연출을 끝까지 못 본 채 상세에 들어갔다가 목록으로 돌아오면 처음부터 다시 재생
  function replay(h1) {
    var dot = h1.querySelector(':scope > i'); if (!dot) return;
    [].slice.call(h1.querySelectorAll('span')).forEach(function (sp) { sp.replaceWith(document.createTextNode(sp.textContent)); }); h1.normalize();   // 지난 연출이 감싼 글자 원복
    dot.__kpl = true; dot.classList.remove('kpl-on', 'kpl-nopop', 'kpl-pulse'); dot.style.cssText = '';
    finished = false; cut = false; ringed = false; again = true; root.classList.add('kpx-wait'); go();
  }
  if (window.MutationObserver) new MutationObserver(function () {
    if (seen) return;
    var h1 = H1();
    if (!h1 || !h1.getClientRects().length) { away = true; return; }
    if (away && finished) { away = false; replay(h1); }
  }).observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['class'] });
  var ready = function () { (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(go); };
  if (document.readyState === 'complete') ready(); else window.addEventListener('load', ready);
  setTimeout(function () { if (!finished && !document.querySelector('.kpx-fx')) drop(); }, 8000);   // 안전장치
})();
