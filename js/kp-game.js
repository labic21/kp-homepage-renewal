/* 날리지포인트 F — 숨은 게임: 로고 'K'의 시안 점 → 벽돌깨기
   - PC: 로고의 시안 점에 마우스를 올리면 작게 "Game start?" → 점을 클릭하면 게임 (로고의 나머지 부분은 그대로 홈으로)
   - 모바일: 전체 메뉴 맨 아래 'Game start?' 버튼(kp-menu.js), 또는 로고를 길게(0.5초) 누르기 · 짧게 탭하면 원래대로 홈으로
   - 게임은 전체 화면(404 페이지의 벽돌깨기를 게임 모드로 띄움) · 나가기: 오른쪽 위 큰 X · Esc · 게임 화면의 로고 클릭
   - <script src="js/kp-game.js" data-game="404.html"> — data-game: 게임 페이지 주소 */
(function () {
  if (window.self !== window.top) return;                       // 게임 안(iframe)에서는 다시 열지 않음
  var me = document.currentScript, GAME = (me && me.getAttribute('data-game')) || '404.html';
  var DOT = { x0: 0.124, x1: 0.198, y0: 0.005, y1: 0.392 };    // 로고 이미지 안 시안 점 위치(비율)
  var FINE = !!(window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches);   // 마우스 환경
  var css = document.createElement('style');
  css.textContent =
    '.kpg-hot{position:absolute;z-index:5;border-radius:50%;cursor:pointer;-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}' +
    '.kpg-tip{position:absolute;left:0;top:calc(100% + 8px);transform:translate(0,-4px);white-space:nowrap;padding:5px 10px;border-radius:999px;background:#0B0F1A;color:#fff;font:600 11px/1 "JetBrains Mono","Pretendard",monospace;letter-spacing:.04em;opacity:0;pointer-events:none;transition:opacity .2s ease,transform .2s ease}' +
    '.kpg-tip b{color:#13B5EA;font-weight:600}' +
    '.kpg-hot:hover .kpg-tip,.kpg-hot.hold .kpg-tip{opacity:1;transform:translate(0,0)}' +
    '.kpg-hot.hold::after{content:"";position:absolute;inset:-6px;border-radius:50%;border:2px solid #13B5EA;animation:kpgHold .5s linear forwards}' +
    '@keyframes kpgHold{from{opacity:.2;transform:scale(.6)}to{opacity:1;transform:scale(1)}}' +
    'a.kpg-logo,a.kpg-logo img{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none;-webkit-user-drag:none}' +
    '.kpg-ov{position:fixed;inset:0;z-index:99990;background:#0B0F1A;opacity:0;transition:opacity .28s ease}' +
    '.kpg-ov.on{opacity:1}.kpg-ov{touch-action:none;overscroll-behavior:none}.kpg-ov iframe{position:absolute;left:0;top:0;width:100%;height:100%;height:100svh;border:0;background:#0B0F1A}' +
    '.kpg-x{position:absolute;top:24px;right:40px;z-index:2;width:64px;height:64px;border:1.5px solid rgba(255,255,255,.35);border-radius:50%;background:rgba(255,255,255,.06);color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:none;transition:background-color .25s ease,color .25s ease,transform .2s ease}' +
    '.kpg-x:hover{background:#13B5EA;color:#0B0F1A;transform:rotate(90deg)}.kpg-x:focus-visible{outline:3px solid #13B5EA;outline-offset:3px}' +
    '.kpg-x span{position:absolute;top:calc(100% + 6px);left:50%;transform:translateX(-50%);font:600 11px/1 "Pretendard",system-ui,sans-serif;color:rgba(255,255,255,.7);white-space:nowrap}' +
    '@media (max-width:640px){.kpg-x{top:12px;right:16px;width:56px;height:56px}}' +
    'html.kpg-lock,html.kpg-lock body{overflow:hidden}html.kpg-only body>*:not(.kpg-ov){visibility:hidden!important}';
  document.head.appendChild(css);

  var ov = null, vids = [], onlyT = 0;
  // 게임이 화면을 다 덮으면 뒤쪽 페이지는 그리지 않고 영상도 멈춤 (그래픽 부담을 줄임) · 닫으면 그대로 되돌림
  function rest(on) {
    document.documentElement.classList.toggle('kpg-only', on);
    if (on) { vids = [].filter.call(document.querySelectorAll('video'), function (v) { return !v.paused; }); vids.forEach(function (v) { v.pause(); }); }
    else { vids.forEach(function (v) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }); vids = []; }
  }
  // 낮은 휴대폰 화면(주소창·아래 버튼이 있을 때): 게임 한 판이 696px라 위가 잘리므로, 화면 높이에 맞춰 통째로 축소 (벽돌 배치·난이도는 그대로)
  function fitFrame() {
    var f = ov && ov.querySelector('iframe'); if (!f) return;
    f.style.width = f.style.height = f.style.transform = '';
    var w = f.offsetWidth, h = f.offsetHeight, k = w <= 640 ? Math.max(0.7, Math.min(1, h / 696)) : 1; if (k >= 1) return;
    f.style.transformOrigin = '0 0'; f.style.width = Math.ceil(w / k) + 'px'; f.style.height = Math.ceil(h / k) + 'px'; f.style.transform = 'scale(' + k.toFixed(4) + ')';
  }
  var fitW = window.innerWidth; window.addEventListener('resize', function () { if (window.innerWidth === fitW) return; fitW = window.innerWidth; fitFrame(); });   // 주소창 접힘(높이만 바뀜)에는 다시 맞추지 않음
  function open() {
    if (ov) return;
    ov = document.createElement('div'); ov.className = 'kpg-ov'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', '게임: 벽돌깨기');
    ov.innerHTML = '<iframe src="' + GAME + (GAME.indexOf('?') < 0 ? '?' : '&') + 'game=1&t=' + Date.now() + '" title="벽돌깨기"></iframe>' +
      '<button class="kpg-x" type="button" aria-label="게임 나가기"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
    ov.addEventListener('touchmove', function (e) { if (e.cancelable) e.preventDefault(); }, { passive: false });
    document.body.appendChild(ov); document.documentElement.classList.add('kpg-lock');
    fitFrame();
    requestAnimationFrame(function () { if (ov) ov.classList.add('on'); }); onlyT = setTimeout(function () { if (ov) rest(true); }, 400);
    ov.querySelector('.kpg-x').addEventListener('click', close);
    setTimeout(function () { try { ov.querySelector('iframe').focus(); } catch (e) {} }, 300);
  }
  window.__kpgOpen = open;   // 모바일 메뉴의 게임 버튼에서 사용
  function close() {
    if (!ov) return; clearTimeout(onlyT); rest(false); var o = ov; ov = null; o.classList.remove('on'); document.documentElement.classList.remove('kpg-lock');
    setTimeout(function () { o.remove(); }, 300);
  }
  window.addEventListener('keydown', function (e) { if (e.key === 'Escape' && ov) close(); });
  document.addEventListener('contextmenu', function (e) { if (ov) e.preventDefault(); }, true);
  window.addEventListener('message', function (e) { if (e.data && e.data.kpGameExit) close(); });

  // 로고가 여러 개일 수 있음 (메인은 스크롤하면 복제된 상단바가 나옴) → 모든 로고에 붙임
  function attachAll() { [].forEach.call(document.querySelectorAll('.f-top-l img[alt="KnowledgePoint"]'), attach); }
  function attach(img) {
    var a = img && img.closest('a');
    if (!img || !a || a.__kpg) return;
    // 핫스팟은 로고 링크 '밖'(형제)에 둠 → 길게 눌러도 브라우저가 링크로 인식하지 않아 '열기 · 링크 복사' 메뉴가 안 뜸 (인앱 브라우저 포함)
    var host = a.parentNode; [].forEach.call(host.querySelectorAll(':scope > .kpg-hot'), function (o) { o.remove(); }); var old = a.querySelector('.kpg-hot'); if (old) old.remove();
    a.__kpg = true;
    a.classList.add('kpg-logo'); if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
    var hot = document.createElement('span'); hot.className = 'kpg-hot'; hot.setAttribute('role', 'button'); hot.setAttribute('aria-label', '숨은 게임 시작'); hot.tabIndex = 0;
    hot.innerHTML = '<span class="kpg-tip"><b>●</b> Game start?</span>';
    host.appendChild(hot); var tip = hot.querySelector('.kpg-tip');
    var place = function () {   // 시안 점 위에, 누르기 쉽게 최소 22px
      var w = img.offsetWidth, h = img.offsetHeight, cx = w * (DOT.x0 + DOT.x1) / 2, cy = h * (DOT.y0 + DOT.y1) / 2, d = Math.min(w * (DOT.x1 - DOT.x0), h * (DOT.y1 - DOT.y0)), s = FINE ? w * 0.23 : Math.max(26, d * 1.8);   // 마우스는 점을 중심으로 K 심볼 대부분 (로고 글자 앞까지), 터치는 손가락 크기
      var ir = img.getBoundingClientRect(), hr = host.getBoundingClientRect(); hot.style.width = hot.style.height = s + 'px'; hot.style.left = (ir.left - hr.left + cx - s / 2) + 'px'; hot.style.top = (ir.top - hr.top + cy - s / 2) + 'px';
      tip.style.top = (h - (cy - s / 2) + 10) + 'px';   // 안내는 로고 글자를 가리지 않게 로고 아래로
    };
    place(); if (!img.complete) img.addEventListener('load', place); a.addEventListener('mouseenter', place); hot.addEventListener('mouseenter', place); a.addEventListener('touchstart', place, { passive: true }); window.addEventListener('resize', place);
    var fine = window.matchMedia && matchMedia('(hover:hover) and (pointer:fine)').matches;
    // PC: 클릭 → 게임 (홈 이동 막음)
    hot.addEventListener('click', function (e) { if (hot.__fromTouch) { hot.__fromTouch = false; return; } if (!fine) return; e.preventDefault(); e.stopPropagation(); open(); });
    hot.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); open(); } });
    // 모바일: 길게 누르기 → 게임 · 짧은 탭은 홈으로 그대로
    var timer = 0, fired = false;
    // 누르고 있는 동안은 로고 링크의 href를 잠시 빼 둠 → 길게 누를 때 브라우저 링크 메뉴(열기 · 링크 복사)가 게임 위로 뜨지 않음
    var moved = false;
    hot.addEventListener('touchstart', function () { fired = false; moved = false; hot.classList.add('hold'); timer = setTimeout(function () { fired = true; hot.classList.remove('hold'); if (navigator.vibrate) try { navigator.vibrate(15); } catch (e) {} open(); }, 500); }, { passive: true });
    var cancel = function () { clearTimeout(timer); hot.classList.remove('hold'); };
    hot.addEventListener('touchend', function (e) { cancel(); e.preventDefault(); hot.__fromTouch = true; if (!fired && !moved && a.href) location.href = a.href; }, { passive: false });   // 짧은 탭은 로고처럼 홈으로
    hot.addEventListener('touchmove', function () { moved = true; cancel(); }, { passive: true }); hot.addEventListener('touchcancel', cancel, { passive: true });
    hot.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    a.addEventListener('click', function (e) { if (fired) { e.preventDefault(); fired = false; } }, true);
    a.addEventListener('contextmenu', function (e) { if (!FINE) e.preventDefault(); }, true);
    hot.addEventListener('contextmenu', function (e) { e.preventDefault(); }, true);
    // 모바일: 로고 어디를 길게 눌러도 게임 — 누르는 동안 href를 빼 둬서 인앱 브라우저(카카오톡 등)의 '열기 · 링크 복사' 메뉴가 뜨지 않게 함
    if (!FINE) {
      var href0 = '', lt = 0, lFired = false, lMoved = false;
      var restore = function () { if (href0 && !a.getAttribute('href')) a.setAttribute('href', href0); };
      var lCancel = function () { clearTimeout(lt); hot.classList.remove('hold'); };
      a.addEventListener('touchstart', function () {
        href0 = a.getAttribute('href') || href0; a.removeAttribute('href'); lFired = false; lMoved = false; hot.classList.add('hold');
        lt = setTimeout(function () { lFired = true; hot.classList.remove('hold'); if (navigator.vibrate) try { navigator.vibrate(15); } catch (e) {} open(); }, 500);
      }, { passive: true });
      a.addEventListener('touchmove', function () { lMoved = true; lCancel(); restore(); }, { passive: true });
      a.addEventListener('touchcancel', function () { lCancel(); restore(); }, { passive: true });
      a.addEventListener('touchend', function (e) { lCancel(); e.preventDefault(); restore(); if (!lFired && !lMoved && href0) location.href = a.href; }, { passive: false });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', attachAll); else attachAll();
  var tries = 0, poll = setInterval(function () { attachAll(); if (++tries > 40) clearInterval(poll); }, 150);   // 늦게 그려지는 헤더 대비
  if (window.MutationObserver) new MutationObserver(function (ms) { for (var i = 0; i < ms.length; i++) if (ms[i].addedNodes.length) { attachAll(); break; } }).observe(document.body || document.documentElement, { childList: true, subtree: false });
})();
