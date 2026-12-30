/* 날리지포인트 F — 모바일 메뉴 오버레이 (공통) */
(function () {
  if (window.__kpMenu) return; window.__kpMenu = true;
  var ITEMS = [
    ['developer.html', '개발자센터', 'DEVELOPER'],
    ['insight.html', 'AI 인사이트', 'INSIGHT'],
    ['portfolio.html', '포트폴리오', 'PORTFOLIO'],
    ['company.html', '날리지포인트', 'COMPANY']
  ];
  var css = '' +
    '#kp-mn{position:fixed;inset:0;z-index:9000;background:#F6F7F9;display:flex;flex-direction:column;padding:16px 20px calc(24px + env(safe-area-inset-bottom));box-sizing:border-box;visibility:hidden;opacity:0;transition:opacity .32s ease,visibility 0s linear .32s;font-family:Pretendard,system-ui,sans-serif;-webkit-font-smoothing:antialiased;overflow-y:auto}' +
    '#kp-mn.on{visibility:visible;opacity:1;transition:opacity .32s ease}' +
    '#kp-mn .mn-top{display:flex;align-items:center;justify-content:space-between;padding-bottom:14px;border-bottom:1px solid #E3E6EC}' +
    '#kp-mn .mn-top img{height:24px;width:auto;display:block}' +
    '#kp-mn .mn-x{all:unset;position:relative;width:40px;height:40px;margin:-3px -9px -3px 0;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '#kp-mn .mn-x i{position:absolute;left:9px;top:19px;width:22px;height:1.75px;border-radius:2px;background:#0B0F1A;transition:transform .45s cubic-bezier(.16,1,.3,1)}' +
    '#kp-mn.on .mn-x i:nth-child(1){transform:rotate(45deg)}#kp-mn.on .mn-x i:nth-child(2){transform:rotate(-45deg)}' +
    '#kp-mn .mn-list{list-style:none;margin:0;padding:28px 0 0;flex:1}' +
    '#kp-mn .mn-list li{border-bottom:1px solid #E3E6EC;overflow:hidden}' +
    '#kp-mn .mn-list a{display:flex;align-items:baseline;gap:14px;padding:22px 0 20px;color:#0B0F1A;text-decoration:none;transform:translateY(105%);transition:transform .7s cubic-bezier(.16,1,.3,1)}' +
    '#kp-mn.on .mn-list a{transform:none}' +
    '#kp-mn .mn-n{font:500 11px/1 "JetBrains Mono",ui-monospace,monospace;color:#6B7385;letter-spacing:.04em;width:22px;flex:none;transform:translateY(-9.6px)}' +
    '#kp-mn .mn-t{font-size:38px;font-weight:800;letter-spacing:-.05em;line-height:1.05;position:relative}' +
    '#kp-mn .mn-e{margin-left:auto;font:500 10.5px/1 "JetBrains Mono",ui-monospace,monospace;color:#6B7385;letter-spacing:.06em;transform:translateY(-9.6px)}' +
    '#kp-mn .cur .mn-t::after{content:"";display:inline-block;width:.17em;height:.17em;border-radius:50%;background:#13B5EA;margin-left:.06em;vertical-align:baseline;box-shadow:0 0 0 6px rgba(19,181,234,.14)}' +
    '#kp-mn .cur .mn-e{color:#13B5EA}' +
    '#kp-mn .mn-list a:active .mn-t{color:#13B5EA}' +
    '#kp-mn .mn-foot{padding-top:28px;opacity:0;transform:translateY(12px);transition:opacity .5s ease .35s,transform .7s cubic-bezier(.16,1,.3,1) .35s}' +
    '#kp-mn.on .mn-foot{opacity:1;transform:none}' +
    '#kp-mn .mn-cta{display:flex;align-items:center;justify-content:center;gap:8px;height:56px;border-radius:12px;background:#0B0F1A;color:#fff;font-size:15.5px;font-weight:700;text-decoration:none;letter-spacing:-.02em}' +
    '#kp-mn .mn-ct{display:flex;justify-content:space-between;align-items:flex-end;margin-top:22px;font-size:13.5px;line-height:1.7;color:#3A4252}' +
    '#kp-mn .mn-ct a{color:inherit;text-decoration:none}' +
    '#kp-mn .mn-cp{font:500 10.5px/1.6 "JetBrains Mono",ui-monospace,monospace;color:#9AA2B1;margin-top:18px}' +
    '#kp-mn .mn-gm{all:unset;box-sizing:border-box;display:flex;align-items:center;gap:7px;height:44px;margin:0 0 -11px;padding:0 0 0 16px;font:600 12px/1 "JetBrains Mono","Pretendard",monospace;letter-spacing:.02em;color:#0B0F1A;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '#kp-mn .mn-gm i{width:8px;height:8px;border-radius:50%;background:#13B5EA}#kp-mn.on .mn-gm i{animation:mnHop 3.2s 1.2s cubic-bezier(.3,0,.4,1) infinite}#kp-mn .mn-gm:active{color:#13B5EA}#kp-mn .mn-gm:focus-visible{outline:2px solid #13B5EA;outline-offset:-6px}' +
    '@keyframes mnHop{0%,24%,100%{transform:none}4%{transform:scale(1.15,.8)}11%{transform:translateY(-9px) scale(.95,1.08)}18%{transform:scale(1.15,.82)}}@media (prefers-reduced-motion:reduce){#kp-mn.on .mn-gm i{animation:none}}' +
    'html.kp-mn-lock,html.kp-mn-lock body{overflow:hidden!important}';
  var st = document.createElement('style'); st.id = 'kp-mn-css'; st.textContent = css; document.head.appendChild(st);

  var page = (location.pathname.split('/').pop() || 'index.html');
  var el = null, lastFocus = null;
  function build() {
    el = document.createElement('div'); el.id = 'kp-mn'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', '메뉴');
    var li = ITEMS.map(function (it, i) {
      var cur = page === it[0] || (page.indexOf('f-portfolio') === 0 && it[0] === 'portfolio.html');
      return '<li style="--i:' + i + '"' + (cur ? ' class="cur"' : '') + '><a href="' + it[0] + '"' + (cur ? ' aria-current="page"' : '') + ' style="transition-delay:' + (0.06 + i * 0.06) + 's"><span class="mn-n">0' + (i + 1) + '</span><span class="mn-t">' + it[1] + '</span><span class="mn-e">' + it[2] + '</span></a></li>';
    }).join('');
    el.innerHTML = '<div class="mn-top"><a href="index.html" aria-label="홈"><img src="assets/c470db06e874de8f847ecbe11722fb43.png" alt="KnowledgePoint"></a><button class="mn-x" type="button" aria-label="메뉴 닫기"><i></i><i></i></button></div>' +
      '<ul class="mn-list">' + li + '</ul>' +
      '<div class="mn-foot"><a class="mn-cta" href="contact.html">프로젝트 문의<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg></a>' +
      '<div class="mn-ct"><div><a href="tel:070-4325-4033">070-4325-4033</a><br><a href="mailto:maverick@knowledgepoint.co.kr">maverick@knowledgepoint.co.kr</a></div>' + (window.__kpgOpen ? '<button class="mn-gm" type="button" aria-label="숨은 게임 시작"><i></i>Game start?</button>' : '') + '</div>' +
      '<div class="mn-cp">© 2026 KnowledgePoint Inc.</div></div>';
    document.body.appendChild(el);
    el.querySelector('.mn-x').addEventListener('click', close);
    var gm = el.querySelector('.mn-gm'); if (gm) gm.addEventListener('click', function () { window.__kpgOpen(); setTimeout(function () { close(true); }, 320); });
    el.addEventListener('click', function (e) { var a = e.target.closest && e.target.closest('a'); if (a && (a.getAttribute('href') || '').indexOf('.html') > -1) close(true); });
  }
  function open(btn) {
    if (!el) build(); lastFocus = btn || null;
    el.offsetWidth; el.classList.add('on'); document.documentElement.classList.add('kp-mn-lock');
    setTimeout(function () { var x = el.querySelector('.mn-x'); x && x.focus({ preventScroll: true }); }, 60);
  }
  function close(nav) {
    if (!el) return; el.classList.remove('on'); document.documentElement.classList.remove('kp-mn-lock');
    if (!nav && lastFocus) try { lastFocus.focus({ preventScroll: true }); } catch (e) {}
  }
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('.f-menu'); if (b) { e.preventDefault(); open(b); } });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && el && el.classList.contains('on')) close(); });
  window.addEventListener('resize', function () { if (el && el.classList.contains('on') && window.innerWidth > 1023) close(); });
  window.addEventListener('pageshow', function () { if (el) close(true); });
})();

// '회사소개서 받기': PDF 준비 전에는 누르면 안내만 (버튼 주소를 #download에서 PDF로 바꾸면 자동으로 안 뜸)
(function () {
  var t, el;
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href="#download"]'); if (!a) return;
    e.preventDefault();
    if (!el) {
      el = document.createElement('div'); el.setAttribute('role', 'status'); el.innerHTML = '<b style="color:#13B5EA;font-weight:600">회사소개서</b>는 준비 중입니다';
      el.style.cssText = 'position:fixed;left:50%;bottom:40px;z-index:8000;transform:translate(-50%,12px);padding:14px 22px;border-radius:999px;background:#0B0F1A;color:#fff;font:500 14px/1.4 Pretendard,system-ui,sans-serif;letter-spacing:-.01em;white-space:nowrap;opacity:0;pointer-events:none;transition:opacity .3s,transform .4s cubic-bezier(.16,1,.3,1)';
      document.body.appendChild(el); void el.offsetWidth;
    }
    el.style.opacity = 1; el.style.transform = 'translate(-50%,0)'; clearTimeout(t);
    t = setTimeout(function () { el.style.opacity = 0; el.style.transform = 'translate(-50%,12px)'; }, 2200);
  });
})();
