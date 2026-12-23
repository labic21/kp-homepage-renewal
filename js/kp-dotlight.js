/* 날리지포인트 F — 서브 타이틀 시안닷 점등
   인트로에서 시안닷이 켜지는 동작을 서브 타이틀에 그대로 적용: 흐리게 대기 → 톡 켜짐 + 물결 한 번 (약 0.6s) → 이후 메인 상단카피 점과 같은 맥박(2.8s) 반복
   대상: 개발자센터 .dv-dot · 인사이트 h1.i-h1 > i · 포트폴리오 h1.p-h1 > i
   - 매 진입 1회 · prefers-reduced-motion 이면 그냥 켜진 상태 */
(function () {
  if (window.__kpDotLight) return; window.__kpDotLight = true;
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var SEL = '.dv-dot, h1.i-h1 > i, h1.p-h1 > i', root = document.documentElement;
  var st = document.createElement('style');
  st.textContent =
    'html.kpl-wait .dv-dot,html.kpl-wait h1.i-h1>i,html.kpl-wait h1.p-h1>i{opacity:.12;transform:scale(.55);transform-origin:20% 50%}' +
    '.kpl-on{position:relative;transform-origin:20% 50%;animation:kplPop .52s cubic-bezier(.3,.7,.3,1) both}' +
    '.kpl-on::after{content:"";position:absolute;left:0;top:0;width:100%;height:100%;box-sizing:border-box;border-radius:50%;border:1.5px solid #13B5EA;opacity:0;pointer-events:none;animation:kplRing .7s .16s cubic-bezier(.2,.7,.2,1)}' +
    '@keyframes kplPop{0%{opacity:.12;transform:scale(.55)}55%{opacity:1;transform:scale(1.25)}80%{transform:scale(.94)}100%{opacity:1;transform:scale(1)}}' +
    '.kpl-pulse{animation:kplPulse 2.8s ease-out infinite}' +
    '@keyframes kplPulse{0%{box-shadow:0 0 0 0 rgba(19,181,234,.45)}70%,100%{box-shadow:0 0 0 .5em rgba(19,181,234,0)}}' +
    '@keyframes kplRing{0%{opacity:.9;transform:scale(1)}100%{opacity:0;transform:scale(3.2)}}' +
    '.kpl-on.kpl-nopop{animation:none;opacity:1;transform:none}' +
    '.kpl-on.kpl-noring::after{animation:none}';   // 개발자센터: 점이 굴러와 착지한 뒤라 커지는 동작 없이 링만
  document.head.appendChild(st);
  root.classList.add('kpl-wait');
  var done = false;
  function light(mode) {
    if (done) return; var d = document.querySelector(SEL); if (!d) return;
    done = true; if (/[?&]end=1/.test(location.search)) setTimeout(function () { try { if (window.parent !== window) parent.postMessage({ kpEnd: 1 }, '*'); } catch (e) {} }, 1200);   // 발표용: 제목 점 모션 끝 알림
    d.classList.add('kpl-on'); if (mode === 'glow' || mode === 'noring') d.classList.add('kpl-nopop'); if (mode === 'noring') d.classList.add('kpl-noring'); root.classList.remove('kpl-wait');
    setTimeout(function () { d.classList.remove('kpl-on', 'kpl-noring'); d.classList.add('kpl-pulse'); }, 1000);   // then keeps pulsing like the main copy's dot (fPulse 2.8s)
  }
  var HOLD = !!(window.__kpDevBounce || window.__kpTitleFx);   // kp-devbounce · kp-titlefx가 등장 모션 끝난 뒤 직접 켬
  window.__kpLight = function (mode) { light(mode); root.classList.remove('kpl-wait'); };
  var go = function () { if (!HOLD) setTimeout(light, 450); };
  var ready = function () { (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(go); };
  if (document.readyState === 'complete') ready(); else window.addEventListener('load', ready);
  // 등장 모션(.kpx-fx · .kpb-fly)이 아직 돌고 있으면 먼저 켜지 않고 기다림 — 먼저 켜면 착지 때 링이 안 보임
  var safe = function () { if (document.querySelector('.kpx-fx, .kpb-fly')) { setTimeout(safe, 1000); return; } light(); root.classList.remove('kpl-wait'); };
  setTimeout(safe, HOLD ? 8000 : 2600);
  // 목록을 다시 그릴 때(상세 → 목록보기) 새로 생긴 점도 다시 점등
  var relight = function () {
    if (!done) return; var d = document.querySelector(SEL);
    if (!d || d.classList.contains('kpl-on') || d.classList.contains('kpl-pulse') || d.__kpl) return;
    d.__kpl = true; d.style.opacity = '.12'; d.style.transform = 'scale(.55)'; d.style.transformOrigin = '20% 50%';
    setTimeout(function () { d.style.opacity = ''; d.style.transform = ''; d.classList.add('kpl-on'); setTimeout(function () { d.classList.remove('kpl-on'); d.classList.add('kpl-pulse'); }, 1000); }, 450);
  };
  if (window.MutationObserver) new MutationObserver(relight).observe(document.documentElement, { childList: true, subtree: true });   // fail-safe: never leave the dot dim
})();
