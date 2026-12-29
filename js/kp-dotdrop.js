/* 날리지포인트 F — 프로젝트 문의 타이틀 이스터에그: 떨어지는 점
   '?'의 시안닷이 툭 떨어져 아래 검은 선 위에서 몇 번 튀고, 오른쪽으로 굴러 멈춘다.
   선이 오른쪽으로 살짝 기울어 점이 70%쯤 굴러가면 선이 반대로 기울어 한 번 잡아주고(점이 주춤하다 되돌아옴), 다시 오른쪽으로 기울면 끝에서 떨어져 사라지고, 선이 제자리로 돌아온 뒤 '?'에 점이 다시 켜진다.
   - 매 진입마다 · 페이지 진입 3.5s 뒤 · 타이틀 점 근처 더블클릭으로 다시 재생
   - prefers-reduced-motion 이면 실행하지 않음 */
(function () {
  if (window.__kpDotDrop) return; window.__kpDotDrop = true; window.__kpDropPlay = function () { play(); };
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  var DELAY = 1600, NAVY = '#0B0F1A', CYAN = '#13B5EA';
  var css = '.kpd-stage{position:absolute;left:0;top:0;width:100%;overflow:hidden;pointer-events:none;z-index:9}' +
    '.kpd-dot{position:absolute;left:0;top:0;border-radius:50%;background:' + CYAN + ';will-change:transform,opacity}' +
    '.kpd-line{position:absolute;left:0;top:0;transform-origin:50% 50%;will-change:transform}' +
    '.kpd-ring{position:absolute;border-radius:50%;border:1.5px solid ' + CYAN + ';opacity:0}';
  var cl = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
  var io = function (u) { u = cl(u); return u * u * (3 - 2 * u); };

  // ---------- target: the cyan dot of the sub-page title ----------
  function findTarget() {
    var q = document.querySelector('.ct-q');
    if (q) return { kind: 'glyph', el: q, h1: q.closest('h1') };
    var d = document.querySelector('.dv-dot, h1.i-h1 > i, h1.p-h1 > i');
    if (d) return { kind: 'el', el: d, h1: d.closest('h1') };
    return null;
  }
  function measure(tg) {
    var r = tg.el.getBoundingClientRect(), sx = window.scrollX, sy = window.scrollY;
    if (tg.kind === 'el') return { cx: r.left + r.width / 2 + sx, cy: r.top + r.height / 2 + sy, d: r.width, w: r.width, h: r.height };
    // '?' glyph: find the dot ink below the 68% split on an offscreen canvas
    var cs = getComputedStyle(tg.el), fs = parseFloat(cs.fontSize), k = 3;
    var cv = document.createElement('canvas'); cv.width = Math.ceil(r.width * k); cv.height = Math.ceil(r.height * k);
    var c = cv.getContext('2d'); c.scale(k, k); c.font = cs.fontWeight + ' ' + fs + 'px ' + cs.fontFamily; c.fillStyle = '#000';
    var m = c.measureText('?'), fa = m.fontBoundingBoxAscent || fs * 0.93, fd = m.fontBoundingBoxDescent || fs * 0.24;
    var base = (r.height - (fa + fd)) / 2 + fa; c.fillText('?', parseFloat(cs.paddingLeft) || 0, base);
    var img = c.getImageData(0, 0, cv.width, cv.height).data, y0 = Math.floor(r.height * 0.68 * k), mnx = 1e9, mxx = -1, mny = 1e9, mxy = -1;
    for (var y = y0; y < cv.height; y++) for (var x = 0; x < cv.width; x++) if (img[(y * cv.width + x) * 4 + 3] > 110) { if (x < mnx) mnx = x; if (x > mxx) mxx = x; if (y < mny) mny = y; if (y > mxy) mxy = y; }
    if (mxx < 0) return null;
    var top = mny; for (var yy = y0; yy < mny; yy++) { for (var xx = mnx; xx <= mxx; xx++) if (img[(yy * cv.width + xx) * 4 + 3] > 8) { top = yy; break; } if (top !== mny) break; }
    var w = (mxx - mnx + 1) / k, h = (mxy - mny + 1) / k;
    return { cx: r.left + sx + (mnx / k) + w / 2, cy: r.top + sy + (mny / k) + h / 2, d: (w + h) / 2, w: w, h: h, split: Math.max(0, (top / k - 1.2) / r.height * 100) };
  }
  function findLine(h1) {
    var hb = h1.getBoundingClientRect().bottom, best = null;
    document.querySelectorAll('body *').forEach(function (e) {
      var r = e.getBoundingClientRect(); if (r.width < window.innerWidth * 0.5 || r.top < hb - 2) return;
      var cs = getComputedStyle(e);
      if (parseFloat(cs.borderTopWidth) > 0 && cs.borderTopStyle !== 'none' && (!best || r.top < best.y)) best = { y: r.top, x0: r.left, x1: r.right, el: e, w: parseFloat(cs.borderTopWidth), color: cs.borderTopColor };
    });
    if (!best) return null;
    best.y += window.scrollY; best.x0 += window.scrollX; best.x1 += window.scrollX; return best;
  }
  function hideOrig(tg, on, sp) {
    var p = (sp != null ? sp : 68).toFixed(2) + '%';
    if (tg.kind === 'glyph') { if (on) tg.el.style.setProperty('background-image', 'linear-gradient(180deg,' + NAVY + ' 0,' + NAVY + ' ' + p + ',transparent ' + p + ',transparent 100%)', 'important'); else tg.el.style.removeProperty('background-image'); }
    else tg.el.style.visibility = on ? 'hidden' : '';
    if (tg.kind === 'glyph' && glow) { glow.style.display = on ? 'none' : ''; if (!on) placeGlow(); }
  }
  // '?'의 시안 점도 다른 페이지 타이틀 점처럼 은은하게 발광 (글자 점 위에 같은 크기의 링을 겹침)
  var glow = null, glowTg = null;
  function placeGlow() { if (!glow || !glowTg) return; var D = measure(glowTg); if (!D) return; var s = (D.w + D.h) / 2; glow.style.width = glow.style.height = s + 'px'; glow.style.left = (D.cx - s / 2) + 'px'; glow.style.top = (D.cy - s / 2) + 'px'; }
  function makeGlow(tg) {
    glowTg = tg; var st = document.createElement('style'); st.textContent = '.kpd-glow{position:absolute;z-index:2;border-radius:50%;pointer-events:none;animation:kpdGlow 2.8s ease-out 1.2s infinite}@keyframes kpdGlow{0%{box-shadow:0 0 0 0 rgba(19,181,234,.45)}70%,100%{box-shadow:0 0 0 .5em rgba(19,181,234,0)}}@media (prefers-reduced-motion:reduce){.kpd-glow{animation:none}}'; document.head.appendChild(st);
    glow = document.createElement('i'); glow.className = 'kpd-glow'; glow.setAttribute('aria-hidden', 'true'); glow.style.fontSize = getComputedStyle(tg.el).fontSize; document.body.appendChild(glow); placeGlow();
    var t = 0, re = function () { clearTimeout(t); t = setTimeout(function () { glow.style.fontSize = getComputedStyle(tg.el).fontSize; placeGlow(); }, 120); }; window.addEventListener('resize', re); setTimeout(placeGlow, 600);
  }


  var running = false, missing = null, wantBack = false, back = null;
  // ---------- 문의를 쓰기 시작하면: 점이 오른쪽 끝에서 선을 타고 굴러 와 '?' 위로 톡 ----------
  function comeBack(cb) {
    if (back) { if (cb) back.after = cb; return; }
    if (!missing) { if (cb) cb(); return; }
    var tg = missing.tg, D = measure(tg), L = findLine(tg.h1);
    if (!D || !L) { hideOrig(tg, false); missing = null; if (cb) cb(); return; }
    var R = D.h / 2, stage = document.createElement('div'); stage.className = 'kpd-stage'; stage.style.height = (L.y + 60) + 'px';
    var st = document.createElement('style'); st.textContent = css; stage.appendChild(st);
    var dot = document.createElement('div'); dot.className = 'kpd-dot'; dot.style.width = D.w + 'px'; dot.style.height = D.h + 'px';
    var hl = document.createElement('i'); hl.style.cssText = 'position:absolute;inset:0;border-radius:50%;opacity:.5;background:radial-gradient(circle at 30% 28%,rgba(255,255,255,.9) 0,rgba(255,255,255,.9) 14%,transparent 16%)'; dot.appendChild(hl);
    var ring = document.createElement('div'); ring.className = 'kpd-ring';
    stage.appendChild(dot); stage.appendChild(ring); document.body.appendChild(stage);
    var G = 2000, FR = 620, lineTop = L.y - R, hopX = D.cx + 6;                // rolls in, slows, hops up onto the '?'
    var x = Math.min(L.x1 - R, window.scrollX + window.innerWidth + R), y = lineTop, roll = 0, op = 0, phase = 'roll', vx, vy = 0, sq = 1;
    vx = -Math.sqrt(2 * FR * Math.max(40, x - hopX));                           // just enough speed to arrive at the take-off spot
    var T, hx0, hy0, hvy, raf = 0, last = 0, acc = 0, done = false;
    back = { after: cb, stop: function () { if (done) return; done = true; cancelAnimationFrame(raf); stage.remove(); hideOrig(tg, false); missing = null; back = null; } };
    function step(h) {
      if (phase === 'roll') {
        op = Math.min(1, op + h / 0.25); var f = FR * h; vx = Math.min(0, vx + f); x += vx * h; roll += vx * h / R;
        if (x <= hopX || vx === 0) {
          phase = 'hop'; T = 0.42; hx0 = x; hy0 = y; hvy = (D.cy - hy0 - 0.5 * G * T * T) / T; tH = 0; sq = 0.8;
        }
      } else if (phase === 'hop') {
        tH += h; var u = Math.min(1, tH / T); x = hx0 + (D.cx - hx0) * u; y = hy0 + hvy * tH + 0.5 * G * tH * tH; roll -= 6 * h;
        if (u >= 1) { x = D.cx; y = D.cy; phase = 'snap'; snap(); }
      }
      sq += (1 - sq) * Math.min(1, h * 12);
    }
    var tH = 0;
    function draw() { dot.style.opacity = op; dot.style.transform = 'translate(' + (x - D.w / 2).toFixed(2) + 'px,' + (y - D.h / 2).toFixed(2) + 'px) scale(' + sq.toFixed(3) + ',' + (2 - sq).toFixed(3) + ')'; dot.style.transformOrigin = '50% 100%'; hl.style.transform = 'rotate(' + roll.toFixed(3) + 'rad)'; }
    function frame(now) {
      if (done) return; var dt = Math.min(0.05, (now - (last || now)) / 1000); last = now; acc += dt;
      while (acc >= 1 / 240 && phase !== 'snap') { step(1 / 240); acc -= 1 / 240; }
      draw(); if (phase !== 'snap') raf = requestAnimationFrame(frame);
    }
    function snap() {
      draw(); var tr = 'translate(' + (D.cx - D.w / 2) + 'px,' + (D.cy - D.h / 2) + 'px) ';
      ring.style.width = D.w + 'px'; ring.style.height = D.h + 'px'; ring.style.left = (D.cx - D.w / 2) + 'px'; ring.style.top = (D.cy - D.h / 2) + 'px';
      hl.style.opacity = 0;
      var fin = function () { if (done) return; done = true; var after = back && back.after; hideOrig(tg, false); missing = null; back = null; setTimeout(function () { stage.remove(); if (after) after(); }, 60); };
      if (!dot.animate) { fin(); return; }
      dot.animate([{ transform: tr + 'scale(1,1)' }, { transform: tr + 'scale(1.35,.65)', offset: 0.3 }, { transform: tr + 'scale(.9,1.12)', offset: 0.65 }, { transform: tr + 'scale(1,1)' }], { duration: 420, easing: 'ease-out', fill: 'forwards' }).onfinish = fin;
      ring.animate([{ opacity: 0.9, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(3.2)' }], { duration: 700, delay: 60, easing: 'cubic-bezier(.2,.7,.2,1)' });
    }
    draw(); raf = requestAnimationFrame(frame);
  }
  function armForm() {
    var form = document.getElementById('ct-form'); if (!form) return;
    var inView = function () { var q = document.querySelector('.ct-q'); if (!q) return false; var r = q.getBoundingClientRect(); return r.top > 70 && r.bottom < window.innerHeight - 40; };
    var pend = false, tryBack = function () { if (!pend) return; if (!missing) { pend = false; return; } if (inView()) { pend = false; comeBack(); } };
    window.addEventListener('scroll', function () { clearTimeout(tryBack.t); tryBack.t = setTimeout(tryBack, 180); }, { passive: true });
    var go = function (e) { if (e && e.target && e.target.closest && e.target.closest('a')) return; if (missing) { pend = true; setTimeout(tryBack, 250); } else if (running) wantBack = true; };   // plays when the title is on screen
    form.addEventListener('focusin', go); form.addEventListener('pointerdown', go); form.addEventListener('change', go);
  }
  // 제목이 조금이라도 보이면 false. 한 번 시작한 모션은 스크롤과 상관없이 끝까지 재생함
  function kpOff(el) { var r = el.getBoundingClientRect(); if (!r.height) return true; var sk = document.querySelector('.f-stick'), top = sk ? Math.max(0, sk.getBoundingClientRect().bottom) : 0; return Math.min(r.bottom, innerHeight) - Math.max(r.top, top) < r.height * 0.15; }
  // 폭이 바뀔 때만 cb (모바일은 스크롤로 주소창이 접혀도 resize가 옴 — 그때 모션이 끊기던 것 방지)
  function onWidth(cb) { var w0 = window.innerWidth, f = function () { if (window.innerWidth === w0) return; window.removeEventListener('resize', f); cb(); }; window.addEventListener('resize', f); }
  function play() {
    if (running || back) return;
    if (missing) { comeBack(); return; }
    var dn = document.getElementById('ct-done'); if (dn && !dn.hidden) return;   // already submitted
    var tg = findTarget(); if (!tg) return;
    var D = measure(tg), L = findLine(tg.h1); if (!D || !L) return;
    running = true;
    if (/[?&]type=license/.test(location.search)) { playKey(tg, D, L); return; }   // 라이선스 발급: 인증 키 해독 모션
    var R = D.h / 2, lw = L.w || 1, lineLen = L.x1 - L.x0;
    var stage = document.createElement('div'); stage.className = 'kpd-stage'; stage.style.height = (L.y + 260) + 'px';
    var st = document.createElement('style'); st.textContent = css; stage.appendChild(st);
    var line = document.createElement('div'); line.className = 'kpd-line'; line.style.width = lineLen + 'px'; line.style.height = lw + 'px'; line.style.background = L.color;
    line.style.left = L.x0 + 'px'; line.style.top = L.y + 'px';
    var dot = document.createElement('div'); dot.className = 'kpd-dot'; dot.style.width = D.w + 'px'; dot.style.height = D.h + 'px';
    var hl = document.createElement('i'); hl.style.cssText = 'position:absolute;inset:0;border-radius:50%;opacity:0;transition:opacity .4s;background:radial-gradient(circle at 30% 28%,rgba(255,255,255,.9) 0,rgba(255,255,255,.9) 14%,transparent 16%)'; dot.appendChild(hl);
    var ring = document.createElement('div'); ring.className = 'kpd-ring';
    stage.appendChild(line); stage.appendChild(dot); stage.appendChild(ring); document.body.appendChild(stage);
    hideOrig(tg, true, D.split);
    var prevBorder = L.el.style.borderTopColor; L.el.style.borderTopColor = 'transparent';   // the overlay line takes over

    // ---------- physics (fixed step) ----------
    var mob = window.innerWidth <= 640, DEG = Math.PI / 180;
    var G = 2000, SG = 25 * lineLen, x = D.cx, y = D.cy, vx = 0, vy = 0, roll = 0, phase = 'fall', tPhase = 0, op = 1, onLine = false, lineAng = 0;
    var T1 = (mob ? 1.5 : 1.0) * DEG, T3 = (mob ? 2.6 : 1.7) * DEG, CAPC = (mob ? 3.0 : 2.0) * DEG, MU = Math.sin((mob ? 1.0 : 0.6) * DEG);   // MU: rolling resistance
    var PX = L.x0 + lineLen / 2;                                                      // seesaw pivot = centre
    var lineY = function (px) { return L.y + (px - PX) * Math.tan(lineAng); };
    var tw = null, cst = 0, trig = 0, stopX = 0, tNeg = -1, tAll = 0;
    function tweenTo(a, d) { tw = { a0: lineAng, a1: a, t0: tAll, d: d }; }
    function step(h) {
      tPhase += h; tAll += h;
      if (tw) lineAng = tw.a0 + (tw.a1 - tw.a0) * io((tAll - tw.t0) / tw.d);
      if (phase === 'fall' || phase === 'bounce') {
        vy += G * h; x += vx * h; y += vy * h;
        var floor = lineY(x) - R;
        if (y >= floor) { y = floor; if (vy > 70) { vy = -vy * 0.48; if (phase === 'fall') { vx = (L.x1 - x < lineLen * 0.3 ? -55 : 55); phase = 'bounce'; } vx *= 0.92; } else { vy = 0; onLine = true; phase = 'roll'; tPhase = 0; } }
      } else if (phase === 'roll') {                           // rolls to a stop on the flat line
        var f = 60 * h; vx = Math.abs(vx) <= f ? 0 : vx - Math.sign(vx) * f; x += vx * h; y = lineY(x) - R;
        if (vx === 0) { phase = 'rest'; tPhase = 0; }
      } else if (phase === 'rest') {
        if (tPhase > 1.1) { phase = 'incline'; tPhase = 0; cst = 0; trig = x + 0.7 * (L.x1 - x); stopX = trig + 0.72 * (L.x1 - trig); tweenTo(T1, 0.9); }
      } else if (phase === 'incline') {
        var drive = Math.sin(lineAng), K = SG * 5 / 7;
        if (vx === 0 && Math.abs(drive) <= MU) { } else { var nv = vx + K * (drive - (vx !== 0 ? Math.sign(vx) : Math.sign(drive)) * MU) * h; vx = (vx !== 0 && nv * vx < 0) ? 0 : nv; }
        x += vx * h; y = lineY(x) - R;     // rolling ball on a seesaw
        if (cst === 0 && x >= trig) {                        // 70% down: the line tips back to catch it
          var ctw = mob ? 0.38 : 0.45, room = Math.max(6, stopX - x - vx * ctw * (mob ? 0.45 : 0.22)), need = vx * vx / (2 * room) * 1.25 / K - MU;
          cst = 1; var ca = Math.min(CAPC, Math.asin(Math.max(MU * 1.6, Math.min(0.2, need)))); tweenTo(-ca, ctw);
        } else if (cst === 1) {
          if (vx < 0 && tNeg < 0) tNeg = tAll;                 // it hesitates and rolls back
          if (tNeg >= 0 && tAll - tNeg > 0.5) { cst = 2; tweenTo(T3, 0.6); }   // tips right again → off it goes
        }
        if (x - R * 0.2 > L.x1) { phase = 'drop'; tPhase = 0; vy = vx * Math.tan(lineAng); tw = { a0: lineAng, a1: 0, t0: tAll + 0.3, d: 0.7 }; }
      } else if (phase === 'drop') {                           // off the end: falls and fades
        vy += G * h; x += vx * h; y += vy * h; op = 1 - cl(tPhase / 0.45);
        if (tPhase > 1.0) { phase = 'level'; tPhase = 0; }
      } else if (phase === 'level') { tw = null; lineAng = 0; op = 0; if (tPhase > 0.3) { phase = 'gone'; leave(); } }   // the dot is gone: '?' stays dotless until the visitor starts writing
      if (onLine) roll += vx * h / R;
    }
    var last = 0, acc = 0, raf = 0, ended = false;
    function frame(now) {
      var dt = Math.min(0.05, (now - (last || now)) / 1000); last = now; acc += dt;
      while (acc >= 1 / 240) { step(1 / 240); acc -= 1 / 240; }
      if (ended) return;
      line.style.transform = 'rotate(' + lineAng.toFixed(5) + 'rad)';
      dot.style.opacity = op; dot.style.transform = 'translate(' + (x - D.w / 2).toFixed(2) + 'px,' + (y - D.h / 2).toFixed(2) + 'px)';
      hl.style.opacity = onLine ? 0.5 : 0; hl.style.transform = 'rotate(' + roll.toFixed(3) + 'rad)';
      raf = requestAnimationFrame(frame);
    }
    function popNew() {
      var nd = document.createElement('div'); nd.className = 'kpd-dot'; nd.style.width = D.w + 'px'; nd.style.height = D.h + 'px';
      var tr = 'translate(' + (D.cx - D.w / 2) + 'px,' + (D.cy - D.h / 2) + 'px) ';
      nd.style.transformOrigin = '50% 50%'; nd.style.transform = tr + 'scale(0)'; stage.appendChild(nd);
      ring.style.width = D.w + 'px'; ring.style.height = D.h + 'px'; ring.style.left = (D.cx - D.w / 2) + 'px'; ring.style.top = (D.cy - D.h / 2) + 'px';
      if (!nd.animate) { finish(); return; }
      nd.animate([{ transform: tr + 'scale(0)' }, { transform: tr + 'scale(1.35)', offset: 0.55 }, { transform: tr + 'scale(.9)', offset: 0.8 }, { transform: tr + 'scale(1)' }], { duration: 520, easing: 'ease-out', fill: 'forwards' }).onfinish = finish;
      ring.animate([{ opacity: 0.9, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(3.2)' }], { duration: 700, delay: 180, easing: 'cubic-bezier(.2,.7,.2,1)' });
    }
    function leave() {                                          // line back to the page, '?' keeps its hole
      if (ended) return; ended = true; cancelAnimationFrame(raf); L.el.style.borderTopColor = prevBorder;
      if (stage.parentNode) stage.parentNode.removeChild(stage); running = false; missing = { tg: tg };
      if (!/[?&]done=1/.test(location.search)) setTimeout(function () { try { if (window.parent !== window) parent.postMessage({ kpEnd: 1 }, '*'); } catch (e) {} }, 1200);   // 발표용: 모션 끝 알림
      if (wantBack) setTimeout(comeBack, 250);
    }
    function finish() { if (ended) return; ended = true; if (!/[?&]done=1/.test(location.search)) setTimeout(function () { try { if (window.parent !== window) parent.postMessage({ kpEnd: 1 }, '*'); } catch (e) {} }, 1500);   // 발표용: 모션 끝 알림
    cancelAnimationFrame(raf); hideOrig(tg, false); L.el.style.borderTopColor = prevBorder; setTimeout(function () { if (stage.parentNode) stage.parentNode.removeChild(stage); running = false; }, 900); }
    onWidth(function () { if (!ended) leave(); });
    raf = requestAnimationFrame(frame);
  }

  // ---------- 라이선스 발급: 인증 키 해독 ----------
  //  '?'의 점이 오른쪽에 떨어져 통통 → 오른쪽으로 굴러가면 지나간 자리의 선 위에 코드가 나타남 → 되돌아오며 코드가 지워지고 '?'로 튕겨 올라감
  function playKey(tg, D, L) {
    var mob = window.innerWidth <= 640, KEY = mob ? '7F2A-9C1E' : 'KEY-7F2A-9C1E', POOL = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    var R = D.h / 2, floor = L.y - R;
    var x0 = D.cx + (mob ? 6 : 70);                                              // 코드 시작: '?'보다 오른쪽
    var sw = Math.min(mob ? 15 : 24, (L.x1 - x0 - 2) / KEY.length), fs = Math.min(mob ? 13 : 19, sw * 1.15);
    var stage = document.createElement('div'); stage.className = 'kpd-stage'; stage.style.height = (L.y + 40) + 'px';
    var st = document.createElement('style'); st.textContent = css +
      '.kpd-ch{position:absolute;text-align:center;font-family:"JetBrains Mono",ui-monospace,monospace;font-weight:700;line-height:1;color:#9AA3B5;opacity:0;transition:color .25s,opacity .2s}' +
      '.kpd-ch.on{opacity:1;color:' + CYAN + ';text-shadow:0 0 12px rgba(19,181,234,.55);transition:none;animation:kpdIn .2s ease-out}@keyframes kpdIn{from{transform:translateY(5px) scale(1.25)}to{transform:none}}.kpd-ch.ok{color:' + NAVY + ';text-shadow:none}.kpd-ch.on.bye{color:' + CYAN + ';text-shadow:0 0 12px rgba(19,181,234,.55);animation:kpdOut .2s ease-in .12s forwards}@keyframes kpdOut{from{opacity:1;transform:none}to{opacity:0;transform:translateY(5px) scale(1.25)}}'; stage.appendChild(st);
    var chars = KEY.split('').map(function (c, i) {
      var e = document.createElement('div'); e.className = 'kpd-ch'; e.textContent = c;
      e.style.cssText = 'left:' + (x0 + i * sw) + 'px;top:' + (L.y - D.h - fs - (mob ? 4 : 7)) + 'px;width:' + sw + 'px;font-size:' + fs + 'px';
      stage.appendChild(e); return { el: e, c: c, x: x0 + i * sw + sw / 2, at: 0 };
    });
    var dot = document.createElement('div'); dot.className = 'kpd-dot'; dot.style.width = D.w + 'px'; dot.style.height = D.h + 'px';
    var ring = document.createElement('div'); ring.className = 'kpd-ring';
    var hl = document.createElement('i'); hl.style.cssText = 'position:absolute;inset:0;border-radius:50%;opacity:0;background:radial-gradient(circle at 30% 28%,rgba(255,255,255,.9) 0,rgba(255,255,255,.9) 14%,transparent 16%)'; dot.appendChild(hl);
    stage.appendChild(dot); stage.appendChild(ring); document.body.appendChild(stage);
    hideOrig(tg, true, D.split);
    var ex = Math.min(L.x1 - R, x0 + KEY.length * sw + R), FALL = 0.46, B1 = 0.26, B2 = 0.16, GO = 1.45, WAIT = 0.5, RET = 1.15, UP = 0.46, t0 = 0, raf = 0, ended = false, px = null, roll = 0;
    var mix = function (a, b, u) { return a + (b - a) * u; };
    function put(x, y, kx, ky) { dot.style.transformOrigin = '50% 100%'; dot.style.transform = 'translate(' + (x - D.w / 2).toFixed(2) + 'px,' + (y - D.h / 2).toFixed(2) + 'px) scale(' + kx.toFixed(3) + ',' + ky.toFixed(3) + ')'; }
    function hop(x0, y0, x1, y1, u, lift) { var st2 = Math.sin(Math.PI * u) * 0.14; put(mix(x0, x1, u), mix(y0, y1, u) - 4 * lift * u * (1 - u), 1 - st2, 1 + st2); }
    function squash(x, since) { var q = Math.max(0, 1 - since / 0.1) * 0.3; put(x, floor, 1 + q, 1 - q); }
    function finish(quiet) {
      if (ended) return; ended = true; cancelAnimationFrame(raf); hideOrig(tg, false); running = false;
      chars.forEach(function (ch) { ch.el.classList.add('bye'); }); dot.style.display = 'none';
      if (!quiet && ring.animate) { ring.style.width = D.w + 'px'; ring.style.height = D.h + 'px'; ring.style.left = (D.cx - D.w / 2) + 'px'; ring.style.top = (D.cy - D.h / 2) + 'px';
        ring.animate([{ opacity: 0.9, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(3.2)' }], { duration: 700, easing: 'cubic-bezier(.2,.7,.2,1)' }); }
      setTimeout(function () { stage.remove(); }, quiet ? 0 : 750);
      setTimeout(function () { try { if (window.parent !== window) parent.postMessage({ kpEnd: 1 }, '*'); } catch (e) {} }, 1500);   // 발표용: 모션 끝 알림
    }
    function frame(now) {
      if (ended) return; if (!t0) t0 = now; var t = (now - t0) / 1000;
      var a1 = D.cx + (mob ? 3 : 24), a2 = D.cx + (mob ? 6 : 44), a3 = D.cx + (mob ? 8 : 56), back = D.cx + (mob ? 4 : 30), x, going = false, returning = false, onFloor = false;   // 튈 때마다 조금씩 오른쪽으로
      var T1 = FALL, T2 = T1 + B1, T3 = T2 + B2, T4 = T3 + GO, T5 = T4 + WAIT, T6 = T5 + RET, T7 = T6 + UP;
      if (t < T1) { var u = t / T1; x = mix(D.cx, a1, u); hop(D.cx, D.cy, a1, floor, u * u * 0.35 + u * 0.65, mob ? 12 : 24); }
      else if (t < T2) { var v = (t - T1) / B1; x = mix(a1, a2, v); if (t - T1 < 0.05) squash(a1, t - T1); else hop(a1, floor, a2, floor, v, mob ? 9 : 16); }
      else if (t < T3) { var w = (t - T2) / B2; x = mix(a2, a3, w); if (t - T2 < 0.04) squash(a2, t - T2); else hop(a2, floor, a3, floor, w, mob ? 3 : 6); }
      else if (t < T4) { var g = (t - T3) / GO; x = mix(a3, ex, g * 0.75 + io(g) * 0.25); squash(x, t - T3); going = true; onFloor = true; }
      else if (t < T5) { x = ex; put(x, floor, 1, 1); going = true; onFloor = true; }
      else if (t < T6) { var r = (t - T5) / RET; x = mix(ex, back, r * 0.65 + r * r * 0.35); put(x, floor, 1, 1); returning = onFloor = true; }   // 점점 빨라지며 되돌아와 코드를 지움
      else if (t < T7) { var z = (t - T6) / UP; x = mix(back, D.cx, z); returning = true; hop(back, floor, D.cx, D.cy, z, mob ? 26 : 46); }   // 그 힘으로 튕겨 올라감
      else { finish(false); return; }
      if (px !== null && onFloor) roll += (x - px) / R; px = x; hl.style.opacity = onFloor ? 0.5 : 0; hl.style.transform = 'rotate(' + roll.toFixed(3) + 'rad)';
      chars.forEach(function (ch) {
        if (!ch.at) { if (going && x >= ch.x + 2) { ch.at = t; ch.el.classList.add('on'); } return; }   // 점이 지나간 자리에 나타남
        var age = t - ch.at;
        if (age > 0.18) ch.el.classList.add('ok');
        if (returning && !ch.off && x <= ch.x) { ch.off = t; ch.el.classList.add('bye'); }            // 되돌아오는 점이 지나가면: 나타날 때를 거꾸로: 반짝이며 바뀌다가 얌전히 내려앉으며 사라짐
        if ((age < 0.14 || (ch.off && t - ch.off < 0.14)) && ch.c !== '-') ch.el.textContent = POOL.charAt(Math.random() * POOL.length | 0);
        else ch.el.textContent = ch.c;
      });
      raf = requestAnimationFrame(frame);
    }
    onWidth(function () { finish(true); });
    raf = requestAnimationFrame(frame);
  }

  // ---------- 접수 완료: 지하실 문 ----------
  //  ① '계신가요?'의 점이 뚝 떨어져 검은 선 위에 앉음 → 정적
  //  ② 점 밑 선 한 칸이 지하실 문처럼 삐이이~ 천천히 열림 (경첩은 문장 반대쪽, 문장 쪽으로 기울어짐)
  //  ③ 기울기가 커지면 점이 문을 따라 굴러 내려가 끝에서 자연스럽게 떨어짐 → 문은 마저 활짝 열림
  //  ④ 통 통 통 → 데구르르 → "요"에 부딪혀 한 번 튕겨 나옴 → "요" 옆에 멈춰 마침표가 됨
  //  점 크기는 처음부터 끝까지 그대로 · '?'는 점 없이 남음 · 문은 천천히 닫힘
  window.__kpDoneLand = function (done) {
    if (missing || back) {                                    // the '?' is still dotless: the dot rolls back first, then drops through the door
      var big0 = done && done.querySelector('.ct-done-dot'); if (big0) big0.style.display = 'none';
      var per0 = done && done.querySelector('h2 .ct-dot'); if (per0) per0.style.visibility = 'hidden';
      setTimeout(function () { comeBack(function () { setTimeout(function () { doneLand(done, 200); }, 150); }); }, 500);
      return;
    }
    doneLand(done, 450);
  };
  function doneLand(done, wait) {
    var tg = findTarget(), per = done && done.querySelector('h2 .ct-dot'), big = done && done.querySelector('.ct-done-dot');
    if (big) big.style.display = 'none';
    if (back) back.stop(); else if (missing) { hideOrig(missing.tg, false); missing = null; }
    if (!tg || !per || running) return;
    var D = measure(tg), L = findLine(tg.h1); if (!D || !L) return;
    running = true;
    var mob = window.innerWidth <= 640, DS = (D.w + D.h) / 2, R = DS / 2, lw = L.w || 1;
    // the period takes the falling dot's size
    var pcs = getComputedStyle(per), perML = parseFloat(pcs.marginLeft) || 0;
    per.style.width = per.style.height = DS + 'px'; per.style.visibility = 'hidden';
    var stage = document.createElement('div'); stage.className = 'kpd-stage'; stage.style.height = document.documentElement.scrollHeight + 'px';
    var st = document.createElement('style'); st.textContent = css + '.ct-dot.kpd-on{animation:kpdPulse 2.8s ease-out 1s infinite}@keyframes kpdPulse{0%{box-shadow:0 0 0 0 rgba(19,181,234,.45)}70%,100%{box-shadow:0 0 0 .5em rgba(19,181,234,0)}}';
    document.head.appendChild(st);
    function slot() { var r = per.getBoundingClientRect(); return { wall: r.left - (parseFloat(per.style.marginLeft) || perML) + window.scrollX, floor: r.bottom + window.scrollY - R }; }
    var dir = slot().wall < D.cx ? -1 : 1;                    // the sentence's end is on this side
    var DW = Math.round(Math.max(mob ? 26 : 34, DS * 3.4)), dx0 = Math.round(D.cx - DW / 2), dx1 = dx0 + DW;
    function seg(x0, x1) { var e = document.createElement('div'); e.style.cssText = 'position:absolute;left:' + x0 + 'px;top:' + L.y + 'px;width:' + (x1 - x0) + 'px;height:' + lw + 'px;background:' + L.color; stage.appendChild(e); return e; }
    seg(L.x0, dx0); seg(dx1, L.x1);
    var door = seg(dx0, dx1); door.style.transformOrigin = dir < 0 ? '100% 50%' : '0 50%';   // hinge on the far side: the door tips toward the sentence
    var hx = dir < 0 ? dx1 : dx0, hy = L.y + lw / 2;
    var dot = document.createElement('div'); dot.className = 'kpd-dot'; dot.style.width = dot.style.height = DS + 'px';
    var hl = document.createElement('i'); hl.style.cssText = 'position:absolute;inset:0;border-radius:50%;opacity:0;transition:opacity .3s;background:radial-gradient(circle at 30% 28%,rgba(255,255,255,.9) 0,rgba(255,255,255,.9) 14%,transparent 16%)'; dot.appendChild(hl);
    var ring = document.createElement('div'); ring.className = 'kpd-ring';
    stage.appendChild(dot); stage.appendChild(ring); document.body.appendChild(stage);
    hideOrig(tg, true, D.split);
    var prevBorder = L.el.style.borderTopColor; L.el.style.borderTopColor = 'transparent';

    var G = 2000, DEG = Math.PI / 180, x = D.cx, y = D.cy, vx = 0, vy = 0, roll = 0, rolling = false, phase = 'wait', tp = 0, hits = 0;
    var th = 0, om = 0, sPos = 0, sV = 0, FR = 0, F2 = 0, vw = 0, closeT = -1, closeFrom = 0, doorDone = false;
    function onDoor() {                                        // dot resting on the door, sPos from the hinge
      var c = Math.cos(th), s = Math.sin(th), ux = dir * c, uy = s, nx = dir * s, ny = -c;   // u: hinge → free edge (toward the sentence)
      x = hx + ux * sPos + nx * (R + lw / 2); y = hy + uy * sPos + ny * (R + lw / 2);
    }
    function step(h) {
      tp += h;
      if (phase === 'wait') { if (tp > 0.1) { phase = 'drop'; tp = 0; } }
      else if (phase === 'drop') {                             // 뚝
        vy += G * h; y += vy * h;
        var fl = hy - lw / 2 - R;
        if (y >= fl) { y = fl; if (vy > 120) vy = -vy * 0.3; else { vy = 0; phase = 'sit'; tp = 0; sPos = Math.abs(D.cx - hx); } }
      } else if (phase === 'sit') { if (tp > 0.35) { phase = 'creak'; tp = 0; } }
      else if (phase === 'creak') {                            // 삐이이~ opens slowly; past ~9° the dot starts to roll down the door
        var u = Math.min(1, tp / 1.0), jit = Math.max(0, Math.sin(tp * 24)) * 0.8 * (1 - u);
        th = (30 * Math.pow(u, 1.3) - jit) * DEG;
        var a = G * (Math.sin(th) - 0.15) * (5 / 7);
        if (a > 0 || sV > 0) { sV = Math.max(0, sV + a * h); sPos += sV * h; }
        onDoor();
        if (sPos > DW + R * 0.2) {                             // rolls off the edge with the speed it gathered
          var c2 = Math.cos(th), s2 = Math.sin(th); vx = dir * c2 * sV; vy = s2 * sV; om = 0.9; phase = 'fly'; tp = 0;
        }
      } else if (phase === 'fly') {                            // 통 통 통
        vy += G * h; x += vx * h; y += vy * h;
        var S = slot();
        if ((dir < 0 ? x - R <= S.wall : x + R >= S.wall) && y > S.floor - DS * 1.2) { x = S.wall - dir * R; vx = -vx * 0.4; }
        if (vy > 0 && y >= S.floor) {
          y = S.floor; hits++;
          if (hits <= 3) { vy = -vy * (hits === 1 ? 0.62 : 0.55); vx *= 0.97; }
          else {                                               // 데구르르 — plan the roll to reach the '요' with a little speed left
            vy = 0; rolling = true; phase = 'roll'; tp = 0;
            var vr = Math.abs(vx), d = Math.max(6, Math.abs(S.wall - (x + dir * R)));
            vw = mob ? 50 : 60; if (vr * vr < vw * vw + 2 * 12 * d) vr = Math.sqrt(vw * vw + 2 * 12 * d);
            FR = (vr * vr - vw * vw) / (2 * d); vx = dir * vr;
          }
        }
      } else if (phase === 'roll') {
        var S2 = slot(); y = S2.floor; var sp = Math.abs(vx) - FR * h; vx = dir * Math.max(0, sp); x += vx * h;
        if ((dir < 0 ? x - R <= S2.wall : x + R >= S2.wall)) {  // 톡 — hits the '요' and bounces back
          x = S2.wall - dir * R; var vb = Math.abs(vx) * 0.45, g = Math.max(4, R * 1.1);
          F2 = vb * vb / (2 * g); vx = -dir * vb; phase = 'back'; tp = 0;
          per.style.marginLeft = g + 'px';                    // the period will sit exactly where the dot stops
        }
      } else if (phase === 'back') {
        var S3 = slot(); y = S3.floor; var sp2 = Math.abs(vx) - F2 * h; vx = -dir * Math.max(0, sp2); x += vx * h;
        if (sp2 <= 0) { phase = 'snap'; tp = 0; snap(); }
      }
      // door: rebounds a little after the slam, then closes slowly once the dot is gone
      if (phase === 'fly' || phase === 'roll' || phase === 'back' || phase === 'snap') {
        if (closeT < 0) { om += 7 * Math.cos(th) * h - 1.2 * om * h; th += om * h; if (th > Math.PI / 2) { th = Math.PI / 2; om = -om * 0.3; } }   // swings open the rest of the way
        if (closeT < 0 && (phase === 'back' || phase === 'snap')) closeT = 0;
        if (closeT >= 0 && !doorDone) { closeT += h; if (closeT > 0.9) { if (!closeFrom) closeFrom = th; var c = cl((closeT - 0.9) / 1.6); th = closeFrom * (1 - (c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2)); if (c >= 1) { th = 0; doorDone = true; } } }
      }
      if (rolling) roll += vx * h / R;
    }
    var last = performance.now(), acc = 0, ended = false, held = false;
    function draw() {
      if (!held) { dot.style.transform = 'translate(' + (x - R) + 'px,' + (y - R) + 'px)'; hl.style.opacity = rolling ? 0.55 : 0; hl.style.transform = 'rotate(' + roll.toFixed(3) + 'rad)'; }
      door.style.transform = 'rotate(' + (dir < 0 ? -th : th).toFixed(4) + 'rad)';
    }
    function frame(now) {
      if (ended) return;
      acc += Math.min(0.05, (now - last) / 1000) * 1.35; last = now;   // 1.35배속: 접수 안내는 짧고 경쾌하게
      while (acc >= 1 / 240) { step(1 / 240); acc -= 1 / 240; }
      draw();
      if (held && doorDone) { ended = true; setTimeout(function () { try { if (window.parent !== window) parent.postMessage({ kpEnd: 1 }, '*'); } catch (e) {} }, 1800); setTimeout(function () { L.el.style.borderTopColor = prevBorder; stage.remove(); running = false; }, 300); return; }
      requestAnimationFrame(frame);
    }
    function snap() {                                          // settles: hands over to the real period
      held = true; rolling = false; hl.style.opacity = 0;
      var S = slot(), r = per.getBoundingClientRect(), cx = r.left + R + window.scrollX, cy = S.floor;
      ring.style.width = ring.style.height = DS + 'px'; ring.style.left = (cx - R) + 'px'; ring.style.top = (cy - R) + 'px';
      dot.style.transform = 'translate(' + (cx - R) + 'px,' + (cy - R) + 'px)';
      per.style.visibility = ''; per.classList.add('kpd-on'); dot.style.visibility = 'hidden';
      if (ring.animate) ring.animate([{ opacity: 0.9, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(3.2)' }], { duration: 800, easing: 'cubic-bezier(.2,.7,.2,1)' });
    }
    draw();
    setTimeout(function () { last = performance.now(); requestAnimationFrame(frame); }, wait);   // after the page settles on the title
  }

  function arm() {
    var tg = findTarget(); if (!tg) return;
    if (document.querySelector('.ct-q')) { armForm(); if (tg.kind === 'glyph') makeGlow(tg); }
    tg.h1.addEventListener('dblclick', function (e) { var r = tg.el.getBoundingClientRect(); if (Math.abs(e.clientX - (r.left + r.width / 2)) < 60 && Math.abs(e.clientY - (r.top + r.height / 2)) < 70) play(); });
    var go = function () {
      var r = tg.h1.getBoundingClientRect();
      if (document.hidden || r.bottom < 0 || r.top > window.innerHeight || kpOff(tg.h1)) { setTimeout(go, 350); return; }   // 재생 전 스크롤로 벗어났으면 다시 보일 때 한 번 재생
      play();
    };
    if (/[?&]done=1/.test(location.search)) return;   // 접수 완료 시연에서는 입장 장면 생략
    setTimeout(go, DELAY);
  }
  var start = function () { (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () { setTimeout(arm, 60); }); };
  if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
})();
