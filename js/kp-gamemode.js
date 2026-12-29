/* 날리지포인트 F — 404 페이지를 '숨은 게임' 모드로 (?game=1, kp-game.js가 전체화면으로 띄움)
   - 문구를 게임용으로 바꾸고, '홈으로' → '그만하기'(게임 닫기), 로고 클릭도 게임 닫기
   - 메뉴·벽돌 링크는 게임 밖(원래 창)에서 열림 */
(function () {
  if (!/[?&]game=1/.test(location.search)) return;
  document.documentElement.classList.add('kp-game');
  window.__kp404b = true;   // 404 기본 벽돌깨기 대신 게임 전용 엔진(kp-brickgame.js)을 씀
  (function () { var me = document.currentScript, src = me && me.src ? me.src.replace('kp-gamemode.js', 'kp-brickgame.js') : 'js/kp-brickgame.js';
    var sc = document.createElement('script'); sc.src = src; sc.defer = true; document.head.appendChild(sc); })();
  var exit = function () { try { parent.postMessage({ kpGameExit: 1 }, '*'); } catch (e) {} };
  var base = document.createElement('base'); base.target = '_top'; document.head.appendChild(base);   // 링크는 게임 밖에서
  try { document.title = '벽돌깨기 — 날리지포인트'; } catch (e) {}
  var done = false;
  function apply() {
    var home = document.getElementById('nf-home'), h1 = document.querySelector('.nf-h'), slot = h1 && h1.querySelector('.nf-slot');
    if (!home || !h1 || !slot) return false;
    if (done) return true; done = true;
    var lb = h1.parentNode.querySelector('.f-mono'); if (lb) lb.style.display = 'none';   // 'GAME — 벽돌깨기' 라벨 없이 (벽돌만 봐도 게임인 걸 앎)
    h1.style.display = 'none';   // 제목 없이 — 공은 로고의 점에서 나옴   // 한 줄 — 벽돌 놓을 자리를 넓게
    var d = document.querySelector('.nf .ct-desc'); if (d) d.innerHTML = '시안 점 벽돌에 효과가 숨어 있어요.<br>멀티볼 · 바 확장 · 슬로우 · 피버 ×2 · 보너스 +1';
    var t = home.firstChild; if (t && t.nodeType === 3) t.textContent = '그만하기'; else home.insertBefore(document.createTextNode('그만하기'), home.firstChild);
    home.setAttribute('href', '#kp-exit'); home.setAttribute('target', '_self');   // 벽돌깨기가 점을 제자리로 돌린 뒤 이 주소로 이동 → 게임 닫기
    var logo = document.querySelector('.f-top-l img[alt="KnowledgePoint"]'), la = logo && logo.closest('a');
    if (la) la.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); exit(); }, true);
    return true;
  }
  // 모바일 길게 누르기: 로고·벽돌 링크·이미지에서 브라우저 메뉴(열기 · 링크 복사)가 게임 위로 뜨지 않게
  var tc = document.createElement('style'); tc.textContent = 'html.kp-game,html.kp-game *{-webkit-touch-callout:none!important;-webkit-user-select:none!important;user-select:none!important;-webkit-tap-highlight-color:transparent}html.kp-game img,html.kp-game a{-webkit-user-drag:none}'; document.head.appendChild(tc);
  document.addEventListener('contextmenu', function (e) { e.preventDefault(); }, true);
  document.addEventListener('dragstart', function (e) { e.preventDefault(); }, true);
  window.addEventListener('hashchange', function () { if (location.hash === '#kp-exit') exit(); });
  window.addEventListener('keydown', function (e) { if (e.key === 'Escape') exit(); });   // 게임 안에 포커스가 있어도 Esc로 나감
  if (!apply()) { var n = 0, iv = setInterval(function () { if (apply() || ++n > 60) clearInterval(iv); }, 50); }
  var st = document.createElement('style'); st.textContent = 'html.kp-game,html.kp-game body{touch-action:none;overscroll-behavior:none}html.kp-game .p-root{opacity:1!important}html.kp-game,html.kp-game body{background:#0B0F1A radial-gradient(1300px 760px at 50% 62%,#141C30 0%,#0B0F1A 70%) fixed!important}html.kp-game .p-root,html.kp-game .f-stick,html.kp-game main.nf{background:transparent!important}html.kp-game body{color:#fff}html.kp-game .nf-h{font-size:56px!important}@media (max-width:640px){html.kp-game .nf-h{font-size:38px!important}}' +
    'html.kp-game .f-top{border-bottom-color:rgba(255,255,255,.1)!important}html.kp-game .f-top-l img{filter:brightness(0) invert(1)}' +
    'html.kp-game .nf .f-mono{color:rgba(255,255,255,.6)!important;margin-bottom:0!important}html.kp-game .nf .f-mono span{color:#13B5EA!important}html.kp-game .nf .ct-desc{display:none!important}' +
    'html.kp-game .nf-slot{box-shadow:0 0 12px #13B5EA}html.kp-game .ct-send{background:#fff!important;color:#0B0F1A!important}html.kp-game .ct-send:hover{background:#13B5EA!important}html.kp-game .ct-ghost{color:#fff!important;border-color:rgba(255,255,255,.22)!important}html.kp-game .ct-ghost:hover{background:#fff!important;border-color:#fff!important;color:#0B0F1A!important}' +
    'html.kp-game .f-copy,html.kp-game .f-nav,html.kp-game .f-top-r{display:none!important}' +
    'html.kp-game .nf .ct-hd{align-items:end}html.kp-game .nf-h{white-space:nowrap}html.kp-game .nf .ct-hd .f-mono{margin-bottom:14px!important}' +
    'html.kp-game .nf .ct-desc{margin:0}html.kp-game main.nf{padding-top:28px!important}' +
    'html.kp-game .f-stick{position:relative!important;top:auto!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}' +
    'html.kp-game{scrollbar-width:none}html.kp-game::-webkit-scrollbar{display:none}' +
    '@media (max-height:900px){html.kp-game .nf .ct-hd{display:none!important}}' +
    '@media (max-width:640px){html.kp-game .nf .ct-hd{display:none!important}html.kp-game main.nf{padding-top:14px!important}html.kp-game .nf .ct-desc{font-size:13px;margin-top:8px}}html.kp-game .nf-a{display:none!important}'; document.head.appendChild(st);   // 아래 버튼(그만하기 · 프로젝트 문의)은 PC·모바일 모두 숨김 — 나가기 X · Esc · 로고로 닫음   // 게임 화면은 로고(나가기)만 — 오른쪽 위는 큰 X 자리
})();
