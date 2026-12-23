/* 날리지포인트 F — 검색 결과 없음: 타이틀 시안닷이 떨어진다
   AI 인사이트 · 포트폴리오에서 검색 결과가 없으면
   타이틀 끝의 시안닷이 톡 튀어 올라 포물선으로 떨어짐 → 빈 행의 바닥선에서 3~4번 튕김 → 굴러가 멈춤
   → '검색 결과가 없습니다.' 문구가 나타남 · 점은 바닥에 있으니 타이틀은 점 없이 유지 → 결과가 다시 나오면 타이틀에 점이 다시 켜짐
   - 타이틀이 화면 밖이면: 빈 행의 왼쪽 위에서 투명하게 나타나며 떨어짐
   - 결과가 다시 나오면(목록 재렌더) 바닥의 점은 사라짐 · prefers-reduced-motion 이면 실행 안 함 */
(function () {
  if (window.__kpEmptyDrop) return; window.__kpEmptyDrop = true;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var EMPTY = '.i-empty, .pl-empty', TITLE = 'h1.i-h1 > i, h1.p-h1 > i', CYAN = '#13B5EA';
  var st = document.createElement('style');
  st.textContent =
    '.i-empty,.pl-empty{padding:clamp(36px,calc(13svh - 30px),96px) 0!important;transition:color .6s}' +   // 화면 높이에 맞춰 줄어듦 (낮은 노트북에서도 바닥선이 보이게)
    '@media (max-width:640px){.i-empty,.pl-empty{padding:clamp(32px,calc(10svh - 12px),72px) 0!important}}' +
    '.kpe-wait{color:transparent!important}' +
    '.kpe-dot{position:absolute;left:0;top:0;border-radius:50%;background:' + CYAN + ';pointer-events:none;z-index:40;will-change:transform,opacity}' +
    '.kpe-dot::after{content:"";position:absolute;left:22%;top:22%;width:24%;height:24%;border-radius:50%;background:rgba(255,255,255,.55);opacity:var(--hl,0);transform:rotate(var(--rot,0deg));transform-origin:115% 115%}' +
    '.kpe-pop{animation:kpePop .52s cubic-bezier(.3,.7,.3,1) both}' +
    '@keyframes kpePop{0%{opacity:0;transform:scale(0)}55%{opacity:1;transform:scale(1.35)}80%{transform:scale(.9)}100%{opacity:1;transform:scale(1)}}';
  document.head.appendChild(st);

  var run = null;   // current animation
  function cl(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }

  function abort() {
    if (!run) return; cancelAnimationFrame(run.raf); clearTimeout(run.t1);
    if (run.dot && run.dot.parentNode) run.dot.remove();
    if (run.td) run.td.classList.remove('kpe-wait');
    if (run.title) {                                          // results are back: the title gets its dot again
      var t = run.title; t.style.visibility = ''; t.classList.add('kpe-pop');
      setTimeout(function () { t.classList.remove('kpe-pop'); }, 700);
    }
    run = null;
  }

  function start(td) {
    abort();
    var dot = document.createElement('div'); dot.className = 'kpe-dot';
    var title = document.querySelector(TITLE), sx = window.scrollX, sy = window.scrollY;
    var tr = td.getBoundingClientRect(), D, x, y, op, fadeIn = false;
    var tRect = null; if (title) { var tf0 = title.style.transform, an0 = title.style.animation; title.style.transform = 'none'; title.style.animation = 'none'; tRect = title.getBoundingClientRect(); title.style.transform = tf0; title.style.animation = an0; }   // 재점등 중(scale .55)이어도 실제 크기로 잼
    if (tRect && tRect.width && tRect.bottom > 0) {          // the title's own dot jumps off
      D = tRect.width; x = tRect.left + sx + D / 2; y = tRect.top + sy + D / 2; op = 1;
      title.style.visibility = 'hidden';
    } else {                                                  // title scrolled away: appear above-left of the row
      title = null; D = window.innerWidth <= 640 ? 9 : 11; x = tr.left + sx + tr.width * 0.36; y = tr.top + sy + 8; op = 0; fadeIn = true;
    }
    var over = Math.ceil(tr.bottom + 32 - window.innerHeight);      // 좁은 화면: 바닥선이 화면 아래로 잘리면 점이 보이도록 살짝 올려줌
    if (over > 0 && tr.top < window.innerHeight) window.scrollBy({ top: over, behavior: 'smooth' });
    var R = D / 2; dot.style.width = dot.style.height = D + 'px'; document.body.appendChild(dot);
    td.classList.add('kpe-wait');
    var G = 2000, floorY = function () { return td.getBoundingClientRect().bottom + window.scrollY - 1 - R; };
    var E = 0.55, KX = 0.6, FR = 300, VMIN = 150;
    var vy = fadeIn ? 0 : -360, fy0 = floorY() + 18;          // row is still easing up 18px: aim at its final floor
    // pick the launch speed so the dot comes to rest a little right of the row centre
    var xEnd = tr.left + sx + tr.width * 0.6;
    function restX(v0) {
      var px = x, py = y, pvx = v0, pvy = vy, h = 1 / 120, fly = true;
      for (var k = 0; k < 1200; k++) {
        if (fly) { pvy += G * h; px += pvx * h; py += pvy * h; if (py >= fy0) { py = fy0; if (pvy > VMIN) { pvy = -pvy * E; pvx *= KX; } else fly = false; } }
        else { var f = FR * h; if (Math.abs(pvx) <= f) return px; pvx -= Math.sign(pvx) * f; px += pvx * h; }
      }
      return px;
    }
    var lo = -2500, hi = 2500;
    for (var it = 0; it < 28; it++) { var mid = (lo + hi) / 2; if (restX(mid) < xEnd) lo = mid; else hi = mid; }
    var vx = (lo + hi) / 2;
    var phase = 'fly', bounces = 0, roll = 0, onFloor = false, tRest = 0, t0 = performance.now(), last = t0, acc = 0;
    run = { dot: dot, td: td, title: title, raf: 0, t1: 0 };
    var me = run;
    function step(h) {
      if (phase === 'fly') {
        vy += G * h; x += vx * h; y += vy * h;
        if (fadeIn) op = Math.min(1, op + h / 0.35);
        var f = floorY();
        if (y >= f) {
          y = f; onFloor = true;
          if (vy > VMIN) { vy = -vy * E; vx *= KX; bounces++; }
          else { vy = 0; phase = 'roll'; }
        }
      } else if (phase === 'roll') {
        y = floorY(); var fr = FR * h; vx = Math.abs(vx) <= fr ? 0 : vx - Math.sign(vx) * fr; x += vx * h;
        if (vx === 0) { phase = 'rest'; tRest = 0; }
      } else if (phase === 'rest') {
        y = floorY(); tRest += h;
        if (tRest > 0.25 && td.classList.contains('kpe-wait')) {
          td.classList.remove('kpe-wait');                    // the message appears once the dot settles
        }
      }
      if (onFloor) roll += vx * h / R;
    }
    function frame(now) {
      if (run !== me) return;
      if (!td.isConnected) { abort(); return; }
      acc += Math.min(0.05, (now - last) / 1000); last = now;
      while (acc >= 1 / 240) { step(1 / 240); acc -= 1 / 240; }
      dot.style.opacity = op;
      dot.style.transform = 'translate(' + (x - R) + 'px,' + (y - R) + 'px)';
      dot.style.setProperty('--hl', onFloor ? '1' : '0'); dot.style.setProperty('--rot', (roll * 57.3) + 'deg');
      if (phase === 'rest' && tRest > 0.3) {     // settled: keep the dot resting, stop the loop
        dot.style.setProperty('--hl', '1'); watchGone(me); if (/[?&]empty=1/.test(location.search)) setTimeout(function () { try { if (window.parent !== window) parent.postMessage({ kpEnd: 1 }, '*'); } catch (e) {} }, 1800); return;   // 발표용: 모션 끝 알림
      }
      me.raf = requestAnimationFrame(frame);
    }
    me.raf = requestAnimationFrame(frame);
  }

  function watchGone(me) {      // remove the resting dot when the empty row goes away, keep it aligned on resize/re-layout
    var x0 = parseFloat((me.dot.style.transform.match(/translate\(([-\d.]+)px/) || [0, 0])[1]);
    var dx = x0 - me.td.getBoundingClientRect().left - window.scrollX;
    var R = me.dot.offsetWidth / 2;
    var keep = function () {
      if (run !== me) return; if (!me.td.isConnected) { abort(); return; }
      var r = me.td.getBoundingClientRect();
      me.dot.style.transform = 'translate(' + (r.left + window.scrollX + dx) + 'px,' + (r.bottom + window.scrollY - 1 - 2 * R) + 'px)';
      me.raf = requestAnimationFrame(keep);
    };
    me.raf = requestAnimationFrame(keep);
  }

  var seen = null, wait = 0;
  function check() {
    var td = document.querySelector(EMPTY);
    if (td && td !== seen) {
      seen = td;
      if (reduce) return;
      td.classList.add('kpe-wait');
      var t = document.querySelector(TITLE), r = t && t.getBoundingClientRect();
      var glow = r && r.width && r.bottom > 0 ? 1350 : 380;   // 타이틀 점이 보이면 제자리에서 켜지고 물결(kp-dotlight)이 끝난 뒤 튕겨 나감
      clearTimeout(wait); wait = setTimeout(function () { if (td.isConnected) start(td); }, glow);
    } else if (!td) { seen = null; if (run) abort(); }
  }
  new MutationObserver(check).observe(document.documentElement, { childList: true, subtree: true });
  window.__kpEmptyDropReplay = function () { seen = null; check(); };
  // 발표용: ?empty=1 → 결과가 없는 검색어를 넣어 자동 검색 (검색 결과 없음 장면 바로 보기)
  if (/[?&]empty=1/.test(location.search)) (function auto(n) {
    var q = document.getElementById('i-q') || document.getElementById('pl-q'), btn = q && q.form && q.form.querySelector('[type=submit]');
    if (!btn) { if (n < 60) setTimeout(function () { auto(n + 1); }, 150); return; }
    setTimeout(function () { q.value = '양자 컴퓨터'; btn.click(); }, 1400);
  })(0);
})();
