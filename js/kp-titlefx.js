/* 날리지포인트 F — 서브 타이틀 시안닷 등장 (AI 인사이트 · 포트폴리오)
   · AI 인사이트 "현장에서 쌓은 / AI 인사이트." — 돋보기: 링을 두른 점이 두 줄을 글 읽듯 훑고(지나간 글자는 잠깐 시안으로 비침)
     마지막 글자 뒤 제자리에 도착하면 링이 터지듯 퍼지고 발광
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

  // ---------- AI 인사이트: 돋보기 ----------
  function insight(h1, dot) {
    // 글자마다 감싸서 렌즈가 지나갈 때 비추기 (텍스트는 그대로)
    var chars = [];
    Array.prototype.slice.call(h1.childNodes).forEach(function (n) {
      if (n.nodeType !== 3) return; var frag = document.createDocumentFragment();
      n.textContent.split('').forEach(function (ch) { if (ch === ' ') { frag.appendChild(document.createTextNode(' ')); return; } var s = document.createElement('span'); s.className = 'kpx-c'; s.textContent = ch; frag.appendChild(s); chars.push(s); });
      h1.replaceChild(frag, n);
    });
    if (!chars.length) return finish();
    var rects = chars.map(function (c) { var r = c.getBoundingClientRect(); return { el: c, l: r.left + sx(), r: r.right + sx(), cx: (r.left + r.right) / 2 + sx(), cy: (r.top + r.bottom) / 2 + sy() }; });
    // 줄 나누기 (y로)
    var lines = []; rects.forEach(function (c) { var L = lines[lines.length - 1]; if (!L || Math.abs(L.cy - c.cy) > 4) lines.push(L = { cy: c.cy, cs: [] }); L.cs.push(c); });
    var fs = parseFloat(getComputedStyle(h1).fontSize), db = dot.getBoundingClientRect(), D = db.width, R = D / 2;
    var tx = db.left + sx() + R, ty = db.top + sy() + R, RING = 0.3 * fs;
    var lens = document.createElement('div'); lens.className = 'kpx-fx';
    lens.innerHTML = '<b style="position:absolute;left:' + (-RING) + 'px;top:' + (-RING) + 'px;width:' + (RING * 2) + 'px;height:' + (RING * 2) + 'px;box-sizing:border-box;border:1.5px solid #13B5EA;border-radius:50%"></b>' +
      '<i style="position:absolute;left:' + (-R) + 'px;top:' + (-R) + 'px;width:' + D + 'px;height:' + D + 'px;border-radius:50%;background:#13B5EA"></i>';
    document.body.appendChild(lens);
    var ring = lens.firstChild, core = lens.lastChild;
    var at = function (x, y, op, rs, ro) { lens.style.transform = 'translate(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px)'; lens.style.opacity = op; ring.style.transform = 'scale(' + rs.toFixed(3) + ')'; ring.style.opacity = ro; };
    var lit = function (x, cy) { rects.forEach(function (c) { if (Math.abs(c.cy - cy) < 4 && Math.abs(c.cx - x) < RING * 0.95) { c.el.classList.add('on'); clearTimeout(c.t); c.t = setTimeout(function () { c.el.classList.remove('on'); }, 90); } }); };
    var segs = [], L1 = lines[0], L2 = lines[lines.length - 1];
    var x1a = L1.cs[0].l - RING * 0.6, x1b = L1.cs[L1.cs.length - 1].r, x2a = L2.cs[0].l - RING * 0.3;
    var bob = function (t, n) { return Math.sin(t * Math.PI * n) * fs * 0.025; };
    segs.push({ d: 0.28, f: function (t) { at(x1a, L1.cy, eo(t), 0.6 + 0.4 * eo(t), 1); } });                                         // 렌즈 등장
    segs.push({ d: 1.0, f: function (t) { var x = x1a + (x1b - x1a) * eio(t); at(x, L1.cy + bob(t, 6), 1, 1, 1); lit(x, L1.cy); } });  // 1줄 훑기
    segs.push({ d: 0.3, f: function (t) { var u = eio(t); at(x1b + (x2a - x1b) * u, L1.cy + (L2.cy - L1.cy) * u - Math.sin(u * Math.PI) * fs * 0.12, 1, 1 - 0.15 * Math.sin(u * Math.PI), 1); } });   // 줄바꿈
    segs.push({ d: 0.95, f: function (t) { var u = eio(t), x = x2a + (tx - x2a) * u, y = L2.cy + (ty - L2.cy) * Math.pow(u, 3) + bob(t, 5) * (1 - u); at(x, y, 1, 1, 1); lit(x, L2.cy); } });   // 2줄 훑으며 제자리로
    segs.push({ d: 0.42, f: function (t) { at(tx, ty, 1, 1 + 1.6 * eo(t), 1 - eo(t)); } });                                            // 링이 터지듯 퍼짐
    var stop = play(segs, function () { lens.remove(); finish(); });
    return function () { stop(); lens.remove(); chars.forEach(function (c) { c.classList.remove('on'); }); finish(); };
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
  var go = function () { setTimeout(run, 1050); };     // 타이틀 등장(1s)이 끝난 뒤
  var ready = function () { (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(go); };
  if (document.readyState === 'complete') ready(); else window.addEventListener('load', ready);
  setTimeout(function () { if (!finished && !document.querySelector('.kpx-fx')) finish(); }, 8000);   // 안전장치
})();
