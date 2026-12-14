/* 채용(careers.html) 시소 균형 게임 — 시안 단계 파일명 kp-404.js에서 변경. 원래 404용으로 만들었다가 채용 페이지로 옮겨온 코드라 아래 설명의 '404' 표현은 채용 게임을 뜻함 */
/* 날리지포인트 F — 404: 길을 잃은 점 · 시소 균형 잡기
   처음엔 "페이지예요" 끝 마침표 → 톡 떨어져 아래 검은 선 위로. 검은 선은 가운데 받침의 시소.
   점이 한쪽에 있으면 시소가 그쪽으로 기울어 점이 굴러간다(불안정한 균형).
   '홈으로'에 마우스를 올리면 왼쪽, '프로젝트 문의'에 올리면 오른쪽으로 기울어 — 왔다갔다 하며 중심을 잡는 놀이.
   못 잡으면 양 끝 어디로든 떨어짐 → 잠시 뒤 타이틀 마침표에서 다시 떨어져 재시작. 버틴 시간 · 최고 기록 표시.
   '홈으로'를 누르면 점이 포물선으로 제자리(마침표)로 돌아간 뒤 홈으로 이동.
   - 키보드 ← → 도 됨 · 터치 기기는 선 영역의 왼쪽/오른쪽을 누르고 있으면 됨 · prefers-reduced-motion 이면 마침표가 제자리 */
(function () {
  if (window.__kp404) return; window.__kp404 = true;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var G = 2000, DEG = Math.PI / 180;
  var TIERS = [{ t: 0, n: '인턴', m: '인턴' }, { t: 5, n: '주니어 개발자', m: '주니어' }, { t: 15, n: '시니어 개발자', m: '시니어' }, { t: 30, n: '수석 아키텍트', m: '수석' }, { t: 60, n: '같이 일하실래요?', m: '같이<br>일해요?' }];

  function init() {
    var floor = document.getElementById('nf-floor'), slot = document.querySelector('.nf-slot'), home = document.getElementById('nf-home'), ask = document.getElementById('nf-ask') || document.querySelector('.nf-a .ct-ghost');
    if (!floor || !slot || !home) return setTimeout(init, 120);
    if (reduce) { slot.classList.add('on'); return; }
    var careers = !!document.querySelector('.nf-careers'), LL = floor.getAttribute('data-l') || '홈으로', RL = floor.getAttribute('data-r') || '프로젝트 문의';
    var mob = window.innerWidth <= 640, demo = /[?&](win|lvl)=1/.test(location.search), demoT = /[?&]lvl=1/.test(location.search) ? 3.5 : 57, lvlFast = /[?&]lvl=1/.test(location.search);   // ?lvl=1 → 자동 균형으로 3초부터 (승진 연출 확인용)   // 발표용: ?win=1 → 자동으로 균형을 잡아 57초에서 시작, 3초 뒤 '스카우트!'

    // ---- the seesaw: the floor's line becomes a beam on a small fulcrum ----
    var st = document.createElement('style');
    st.textContent = '.nf-floor{border-bottom-color:transparent!important;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:none;-webkit-tap-highlight-color:transparent}' +
      '.nf-beam{position:absolute;left:50%;bottom:44px;width:min(720px,100%);transform:translateX(-50%);height:1px;background:#0B0F1A;transform-origin:50% 50%;will-change:transform}' +
      '.nf-ful{position:absolute;left:50%;bottom:36px;width:0;height:0;margin-left:-6px;border-left:6px solid transparent;border-right:6px solid transparent;border-bottom:8px solid #0B0F1A}' +
      '.nf-ful::after{content:"";position:absolute;left:-30px;top:8px;width:60px;height:1px;background:rgba(11,15,26,.18)}' +
      '.nf-hud{position:absolute;left:0;right:0;top:0;text-align:center;pointer-events:none}' +
      '.nf-ins{font-size:16px;font-weight:600;letter-spacing:-.02em;color:#0B0F1A}.nf-ins em{font-style:normal;color:#13B5EA}' +
      '.nf-sc{margin-top:12px;display:flex;justify-content:center;align-items:center;gap:16px;font-family:\'JetBrains Mono\',ui-monospace,monospace}' +
      '.nf-sc span{font-size:12px;letter-spacing:.08em;color:#6B7385}.nf-sc b{font-size:30px;font-weight:600;letter-spacing:-.02em;color:#0B0F1A;font-variant-numeric:tabular-nums;width:124px;height:40px;line-height:40px;display:inline-block;text-align:center}' +
      '.nf-sc b.msg{color:#13B5EA;font-family:Pretendard,system-ui,sans-serif;font-size:24px;font-weight:700}.nf-sc i{font-style:normal;font-size:13px;color:#13B5EA;font-weight:600}' +
      '.nf-end{position:absolute;bottom:35px;display:flex;align-items:center;gap:6px;font-size:14px;font-weight:600;line-height:20px;color:#6B7385;white-space:nowrap;transition:color .2s,transform .2s;pointer-events:none}' +
      '.nf-end.l{right:calc(50% + 380px)}.nf-end.r{left:calc(50% + 380px)}.nf-end.on{color:#13B5EA}.nf-end.l.on{transform:translateX(-4px)}.nf-end.r.on{transform:translateX(4px)}' +
      '.nf-a{justify-content:center}' +
      '.nf-floor{height:232px!important;margin-top:28px!important}.nf-a{margin-top:6px!important}' +
      '.nf-lad{position:relative;width:min(660px,100%);margin:20px auto 0;pointer-events:none}' +
      '.nf-trk{position:absolute;left:10%;right:10%;top:22px;height:1px;background:#D5D9E0}.nf-fill{position:absolute;left:0;top:-1px;height:3px;width:0;background:#13B5EA;border-radius:2px}' +
      '.nf-steps{display:flex}.nf-st{flex:1;text-align:center;position:relative}' +
      '.nf-st em{display:block;font-style:normal;font-family:\'JetBrains Mono\',ui-monospace,monospace;font-size:12px;letter-spacing:.04em;color:#A0A6B2;height:14px;line-height:14px}' +
      '.nf-st .nd{display:block;width:11px;height:11px;margin:3px auto 0;border-radius:50%;box-sizing:border-box;border:1.5px solid #C5CAD3;background:#F6F7F9;transition:background .25s,border-color .25s,transform .25s}' +
      '.nf-st b{display:block;margin-top:8px;font-size:13px;font-weight:600;letter-spacing:-.02em;color:#A0A6B2;transition:color .25s}' +
      '.nf-st.on .nd{background:#13B5EA;border-color:#13B5EA}.nf-st.on b{color:#4A5263}.nf-st.cur b{color:#0B0F1A}.nf-st.cur .nd{transform:scale(1.35)}' +
      '.nf-st.last b{color:#13B5EA}.nf-st.last .nd{border-color:#13B5EA}' +
      '.nf-st.open b a{pointer-events:auto;display:inline-flex;align-items:center;gap:4px;padding:5px 12px;border-radius:999px;background:#13B5EA;color:#fff;text-decoration:none;animation:nfPop .5s cubic-bezier(.3,.7,.3,1)}' +
      '@keyframes nfPop{0%{transform:scale(.6)}60%{transform:scale(1.12)}100%{transform:scale(1)}}' +
      '.nf-sc .bt{font-size:12px;letter-spacing:.02em;color:#4A5263;font-family:Pretendard,system-ui,sans-serif;font-weight:600}' +
      '.nf-st.open b a{white-space:nowrap}' +
      '.nf-cf{position:fixed;inset:0;pointer-events:none;z-index:90}' +
      '.nf-lv{position:absolute;left:50%;top:50%;z-index:45;display:flex;flex-direction:column;align-items:center;gap:4px;padding:12px 26px 13px;border-radius:999px;background:#0B0F1A;color:#fff;white-space:nowrap;pointer-events:none;transform:translate(-50%,-50%)}' +
      '.nf-lv span{font-family:\'JetBrains Mono\',ui-monospace,monospace;font-size:12px;letter-spacing:.14em;color:#13B5EA}.nf-lv b{font-size:24px;font-weight:800;letter-spacing:-.03em;line-height:1.1}' +
      '.nf-rp{position:absolute;left:50%;top:0;width:11px;height:11px;margin:3px 0 0 -5.5px;border-radius:50%;border:1.5px solid #13B5EA;box-sizing:border-box;pointer-events:none;opacity:0}' +
      '.nf-st .nd{position:relative}' +
      '@media (max-width:640px){.nf-lv{padding:9px 18px 10px}.nf-lv b{font-size:18px}}' +
      '.nfm{position:fixed;inset:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(11,15,26,.48);opacity:0;transition:opacity .3s}.nfm.on{opacity:1}' +
      '.nfm-c{position:relative;box-sizing:border-box;width:min(560px,calc(100% - 40px));max-height:calc(100vh - 48px);overflow:auto;background:#fff;border-radius:20px;padding:40px 40px 36px;transform:translateY(16px);transition:transform .4s cubic-bezier(.16,1,.3,1);font-family:Pretendard,system-ui,sans-serif;color:#0B0F1A}.nfm.on .nfm-c{transform:none}' +
      '.nfm-x{all:unset;cursor:pointer;position:absolute;right:18px;top:16px;width:36px;height:36px;display:flex;align-items:center;justify-content:center;border-radius:50%;font-size:22px;color:#6B7385}.nfm-x:hover{background:#F2F4F7;color:#0B0F1A}' +
      '.nfm-k{font-family:\'JetBrains Mono\',ui-monospace,monospace;font-size:12px;font-weight:500;letter-spacing:.06em;text-transform:uppercase}.nfm-k span{color:#13B5EA}' +
      '.nfm h3{margin:14px 0 0;font-size:30px;font-weight:700;letter-spacing:-.04em;line-height:1.25}.nfm h3 i{display:inline-block;width:.15em;height:.15em;margin-left:.06em;border-radius:50%;background:#13B5EA}' +
      '.nfm-p{margin:12px 0 0;font-size:15px;line-height:1.65;color:#4A5263}' +
      '.nfm-f{margin-top:28px;display:grid;grid-template-columns:1fr 1fr;gap:14px 12px}.nfm-f .w{grid-column:1/-1}' +
      '.nfm-f>label>span:not(.nfm-file),.nfm-f>div>label>span{display:block;font-size:13px;font-weight:600;color:#4A5263;margin-bottom:6px}.nfm-f>label>span em,.nfm-f>div>label>span em{font-style:normal;color:#13B5EA;margin-left:2px}' +
      '.nfm-f input[type=text],.nfm-f input[type=email],.nfm-f input[type=tel],.nfm-f input[type=url],.nfm-f textarea{box-sizing:border-box;width:100%;height:46px;padding:0 14px;border:1.5px solid rgba(11,15,26,.12);border-radius:10px;font:500 15px Pretendard,sans-serif;color:#0B0F1A;background:#fff;outline:none;transition:border-color .2s}' +
      '.nfm-f textarea{height:84px;padding:12px 14px;resize:none;line-height:1.55}.nfm-f input:focus,.nfm-f textarea:focus{border-color:#0B0F1A}.nfm-f .bad input,.nfm-f .bad textarea,.nfm-f .bad .nfm-file{border-color:#E5484D}' +
      '.nfm-ch{display:flex;flex-wrap:wrap;gap:6px}.nfm-ch label{cursor:pointer}.nfm-ch input{position:absolute;opacity:0;pointer-events:none}.nfm-ch label span{display:inline-flex;align-items:center;height:36px;padding:0 14px;border:1.5px solid rgba(11,15,26,.12);border-radius:999px;font-size:14px;font-weight:600;color:#4A5263;transition:all .2s}.nfm-ch input:checked+span{background:#0B0F1A;border-color:#0B0F1A;color:#fff}' +
      '.nfm-f .nfm-file{display:flex;align-items:center;gap:10px;box-sizing:border-box;width:100%;height:46px;margin:0;padding:0 6px 0 12px;border:1.5px dashed rgba(11,15,26,.2);border-radius:10px;cursor:pointer;font-size:14px;font-weight:500;color:#6B7385;transition:border-color .2s}.nfm-f .nfm-file:hover{border-color:#0B0F1A}.nfm-file svg{flex:none;color:#6B7385}.nfm-file i{font-style:normal;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.nfm-file b{flex:none;margin-left:auto;height:34px;padding:0 14px;display:inline-flex;align-items:center;border-radius:8px;background:#F2F4F7;color:#0B0F1A;font-size:13px}.nfm-file input{display:none}' +
      '.nfm-ag{display:flex;align-items:center;gap:8px;font-size:13px;color:#4A5263;cursor:pointer}.nfm-ag input{flex:none;width:18px;height:18px;margin:0;accent-color:#0B0F1A}' +
      '.nfm-go{all:unset;box-sizing:border-box;cursor:pointer;grid-column:1/-1;height:54px;margin-top:6px;border-radius:12px;background:#0B0F1A;color:#fff;font-size:16px;font-weight:700;display:flex;align-items:center;justify-content:center;gap:8px;transition:background .2s}.nfm-go:hover{background:#13B5EA}' +
      '.nfm-err{grid-column:1/-1;margin:-4px 0 0;font-size:13px;color:#E5484D;display:none}.nfm-err.on{display:block}' +
      '.nfm-done{text-align:left}.nfm-no{margin-top:22px;font-family:\'JetBrains Mono\',monospace;font-size:12px;color:#6B7385}.nfm-no b{color:#0B0F1A;font-weight:500;margin-left:6px}' +
      '@media (max-width:640px){.nfm{align-items:flex-end}.nfm-c{width:100%;max-height:92vh;border-radius:20px 20px 0 0;padding:32px 20px 28px;transform:translateY(40px)}.nfm h3{font-size:26px}.nfm-f{grid-template-columns:1fr}}' +
      '@media (max-width:640px){.nf-floor{height:320px!important;margin-top:24px!important}.nf-a{margin-top:12px!important}.nf-st b{font-size:12px;line-height:1.35}.nf-st em{font-size:12px}.nf-st.open b a{font-size:12px;padding:4px 9px;margin-right:-6px}}' +
      '@media (max-width:640px){.nf-floor{height:230px!important}.nf-ins{font-size:14.5px;line-height:1.5}.nf-sc b{font-size:24px;width:104px;height:34px;line-height:34px}.nf-sc b.msg{font-size:20px}.nf-end{font-size:13px;bottom:0}.nf-end.l{right:auto;left:0}.nf-end.r{left:auto;right:0}}';
    document.head.appendChild(st);
    var beam = document.createElement('div'); beam.className = 'nf-beam'; floor.appendChild(beam);
    var ful = document.createElement('div'); ful.className = 'nf-ful'; floor.appendChild(ful);
    var hud = document.createElement('div'); hud.className = 'nf-hud';
    var GOAL = careers ? '1분 버텨보세요!' : (mob ? '점이 떨어지지 않게 균형을 잡아보세요!' : '점이 떨어지지 않게!');
    hud.innerHTML = '<div class="nf-ins">' + (mob ? '시소의 왼쪽 · 오른쪽을 누르고 있으면 그쪽으로 기울어요.<br><em>' + GOAL + '</em>' : '아래 버튼에 마우스를 올리면 시소가 그쪽으로 기울어요. <em>' + GOAL + '</em>') + '</div>' +
      '<div class="nf-sc"><span>BALANCE</span><b class="nf-t">0.0s</b><span>BEST <i class="nf-b">0.0s</i> <em class="bt"></em></span></div>' +
      '<div class="nf-lad"><div class="nf-trk"><i class="nf-fill"></i></div><div class="nf-steps">' + TIERS.map(function (t, k) {
        return '<div class="nf-st' + (k === TIERS.length - 1 ? ' last' : '') + '"><em>' + t.t + 's</em><i class="nd"></i><b>' + (mob ? t.m : t.n) + '</b></div>'; }).join('') + '</div></div>';
    floor.appendChild(hud);
    var endL = document.createElement('div'); endL.className = 'nf-end l'; endL.innerHTML = '← ' + (mob ? '왼쪽 누르기' : LL);
    var endR = document.createElement('div'); endR.className = 'nf-end r'; endR.innerHTML = (mob ? '오른쪽 누르기' : RL) + ' →';
    floor.appendChild(endL); floor.appendChild(endR);
    var tEl = hud.querySelector('.nf-t'), bEl = hud.querySelector('.nf-b'), btEl = hud.querySelector('.bt'), best = 0, bal = 0, msgT = 0, tier = -1;
    var steps = [].slice.call(hud.querySelectorAll('.nf-st')), fill = hud.querySelector('.nf-fill');
    try { best = parseFloat(localStorage.getItem('kp404:best')) || 0; } catch (e) {}
    function tierOf(v) { var k = 0; for (var i = 0; i < TIERS.length; i++) if (v >= TIERS[i].t) k = i; return k; }
    function showBest() { bEl.textContent = fmt(best); btEl.textContent = best > 0 ? '· ' + TIERS[tierOf(best)].n : ''; }
    function unlock(anim) {
      if (!demo) try { localStorage.setItem('kp404:open', '1'); } catch (e) {}                                    // the kick: 1 minute earns a real link to the contact page
      var last = steps[steps.length - 1];
      if (last.classList.contains('open')) { if (anim) { var r0 = last.querySelector('a').getBoundingClientRect(); confetti(r0.left + r0.width / 2, r0.top + r0.height / 2); setTimeout(function () { openApply(true); }, 1500); } return; }   // already unlocked earlier: still celebrate
      last.classList.add('open'); last.querySelector('b').innerHTML = '<a href="contact.html">' + (mob ? '같이 일해요 →' : '같이 일하실래요? →') + '</a>';
      var link = last.querySelector('a'); link.addEventListener('click', function (e) { e.preventDefault(); openApply(true); });
      if (anim) { var r = link.getBoundingClientRect(); confetti(r.left + r.width / 2, r.top + r.height / 2); }
      if (anim) setTimeout(function () { openApply(true); }, 1500);
      if (anim && demo) setTimeout(function () { try { if (window.parent !== window) parent.postMessage({ kpEnd: 1 }, '*'); } catch (e) {} }, 4000);   // 발표용: 지원서까지 보여준 뒤 모션 끝 알림   // 1분 버티면 지원서가 바로 열림
      if (anim && !demo && bal > best) { best = bal; showBest(); try { localStorage.setItem('kp404:best', best.toFixed(1)); } catch (e) {} }
    }
    // ---- 승진 연출: LEVEL UP 알림이 튀어나와 사다리 칸으로 쏙 → 칸이 팡 + 물결 + 선 번쩍 → 직급만큼 커지는 폭죽 ----
    // 멈칫: 승진 순간 0.3초 슬로모션(속도 15%) — 완전 정지가 아니라 끊김으로 안 보임. 조작 입력은 계속 받음
    // 멈칫 동안 구슬이 꾹 웅크리며 밝아졌다가, 풀리는 순간 제자리에서 폴짝 두 번 · LEVEL UP · 폭죽
    var SLOW = 300;
    function promote(k) {
      var big = k >= TIERS.length - 1;
      var el = steps[k], nd = el.querySelector('.nd');
      if (!el.animate) return;
      slowT = SLOW / 1000;
      popT0 = performance.now();   // 구슬 폴짝은 draw()에서 위치와 함께 계산 (CSS scale 속성은 위치 이동까지 같이 키워서 구슬이 튀어나가 보였음)
      setTimeout(function () { burstPromo(k, big, el, nd); }, SLOW);
    }
    function burstPromo(k, big, el, nd) {
      // 사다리 칸: 팡 커졌다 자리 잡기 + 물결 두 겹
      nd.animate([{ transform: 'scale(1)' }, { transform: 'scale(2.4)', offset: 0.35 }, { transform: 'scale(1.15)', offset: 0.7 }, { transform: 'scale(1.35)' }], { duration: 520, delay: 160, easing: 'cubic-bezier(.3,.7,.3,1)' });
      [0, 140].forEach(function (d) { var rp = document.createElement('i'); rp.className = 'nf-rp'; el.appendChild(rp);
        rp.animate([{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(' + (big ? 6 : 4.4) + ')' }], { duration: 700, delay: 160 + d, easing: 'cubic-bezier(.2,.7,.2,1)', fill: 'both' }).onfinish = function () { rp.remove(); }; });
      // 진행선 번쩍
      fill.animate([{ transform: 'scaleY(1)', opacity: 1 }, { transform: 'scaleY(2)', opacity: 1, offset: 0.3 }, { transform: 'scaleY(1)', opacity: 1 }], { duration: 420, delay: 120, easing: 'ease-out' });
      // 시간 숫자 툭
      tEl.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.4)', offset: 0.3 }, { transform: 'scale(.95)', offset: 0.65 }, { transform: 'scale(1)' }], { duration: 480, easing: 'ease-out' });
      if (big) return;                                         // 60초는 기존 스카우트 연출(풀 폭죽 + 지원서)
      // LEVEL UP 알림: 튀어나와 잠깐 머문 뒤 그 칸으로 쏙
      var lv = document.createElement('div'); lv.className = 'nf-lv'; lv.innerHTML = '<span>LEVEL UP</span><b>' + TIERS[k].n + '</b>'; floor.appendChild(lv);
      var fr = floor.getBoundingClientRect(), nr = nd.getBoundingClientRect(), lw = lv.getBoundingClientRect().width;   // 자기 칸 바로 그 자리(가로)에서 나와 그 칸으로 사라짐
      lv.style.left = Math.max(lw / 2 + 4, Math.min(fr.width - lw / 2 - 4, nr.left + nr.width / 2 - fr.left)) + 'px';
      var lr = lv.getBoundingClientRect();
      var dx = (nr.left + nr.width / 2) - (lr.left + lr.width / 2), dy = (nr.top + nr.height / 2) - (lr.top + lr.height / 2), C = 'translate(-50%,-50%) ';
      lv.animate([{ opacity: 0, transform: C + 'scale(.4)' }, { opacity: 1, transform: C + 'scale(1.12)', offset: 0.14 }, { opacity: 1, transform: C + 'scale(1)', offset: 0.22 }, { opacity: 1, transform: C + 'scale(1)', offset: 0.72 },
        { opacity: 0.45, transform: 'translate(calc(-50% + ' + (dx * 0.6) + 'px),calc(-50% + ' + (dy * 0.6) + 'px)) scale(.62)', offset: 0.88 },
        { opacity: 0, transform: 'translate(calc(-50% + ' + (dx * 0.8) + 'px),calc(-50% + ' + (dy * 0.8) + 'px)) scale(.45)' }], { duration: 1500, easing: 'cubic-bezier(.5,0,.2,1)', fill: 'forwards' }).onfinish = function () { lv.remove(); };
      // 승진 폭죽은 작게 통일 — 큰 폭죽은 60초 '같이 일하실래요?'에만
      setTimeout(function () { var q = nd.getBoundingClientRect(); confetti(q.left + q.width / 2, q.top + q.height / 2, 0.3); }, 180);
    }
    function ladder(v) {
      var k = tierOf(v), nx = TIERS[k + 1], f = nx ? (v - TIERS[k].t) / (nx.t - TIERS[k].t) : 0;
      fill.style.width = Math.min(100, (k + f) / (TIERS.length - 1) * 100) + '%';
      steps.forEach(function (el, i) { el.classList.toggle('on', i <= k && v > 0); el.classList.toggle('cur', i === k && v > 0); });
      if (k > tier && v > 0) { if (tier >= 0) { tEl.textContent = k === TIERS.length - 1 ? '스카우트!' : '승진!'; tEl.classList.add('msg'); msgT = 1.1; promote(k); } if (k === TIERS.length - 1) setTimeout(function () { unlock(true); }, SLOW); }
      tier = v > 0 ? k : -1;
    }
    // ---- 축하 반짝이 ----
    function confetti(cx, cy, k) {
      if (k == null) k = 1;
      var cv = document.createElement('canvas'); cv.className = 'nf-cf'; var dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = innerWidth * dpr; cv.height = innerHeight * dpr; document.body.appendChild(cv); var c = cv.getContext('2d'); c.scale(dpr, dpr);
      var COL = ['#13B5EA', '#13B5EA', '#0B0F1A', '#8AD8F5', '#C5CAD3'], P = [];
      function burst(x, y, n, spread, up) { for (var i = 0; i < n; i++) { var a = -Math.PI / 2 + (Math.random() - 0.5) * spread, v = up * (0.45 + Math.random() * 0.75);
        P.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: 2 + Math.random() * 3.5, rot: Math.random() * 6, vr: (Math.random() - 0.5) * 14, sq: Math.random() < 0.55, c: COL[(Math.random() * COL.length) | 0], life: 2.2 + Math.random() * 1.2 }); } }
      burst(cx, cy, Math.round(110 * k), Math.PI * 1.1, 900 * Math.max(0.6, k)); if (k >= 0.8) { burst(innerWidth * 0.12, innerHeight + 10, Math.round(40 * k), 0.7, 1300); burst(innerWidth * 0.88, innerHeight + 10, Math.round(40 * k), 0.7, 1300); }
      var t0 = performance.now(), lt = t0;
      (function f(now) { var h = Math.min(0.033, (now - lt) / 1000); lt = now; var t = (now - t0) / 1000; c.clearRect(0, 0, innerWidth, innerHeight); var alive = 0;
        P.forEach(function (p) { if (t > p.life) return; alive++; p.vy += 1100 * h; p.vx *= 1 - 1.4 * h; p.vy *= 1 - 0.9 * h; p.x += p.vx * h; p.y += p.vy * h; p.rot += p.vr * h;
          c.globalAlpha = Math.max(0, Math.min(1, (p.life - t) / 0.7)); c.fillStyle = p.c; c.save(); c.translate(p.x, p.y); c.rotate(p.rot);
          if (p.sq) c.fillRect(-p.r, -p.r * 0.45, p.r * 2, p.r * 0.9); else { c.beginPath(); c.arc(0, 0, p.r * 0.75, 0, 6.283); c.fill(); } c.restore(); });
        if (alive) requestAnimationFrame(f); else cv.remove(); })(t0);
    }
    // ---- 이력서 받는 폼 (시안: 전송 미연결, 접수 화면까지) ----
    function openApply(passed) {
      if (document.querySelector('.nfm')) return;
      var m = document.createElement('div'); m.className = 'nfm';
      m.innerHTML = '<div class="nfm-c" role="dialog" aria-modal="true" aria-label="입사 지원"><button class="nfm-x" type="button" aria-label="닫기">×</button>' +
        '<div class="nfm-v"><div class="nfm-k"><span>Career</span> — ' + (passed ? '60초 합격' : '지원하기') + '</div><h3>' + (passed ? '끈기 합격! ' : '') + '같이 일하실래요<i></i></h3>' +
        '<p class="nfm-p">' + (passed ? '1분을 버틴 끈기라면 언제든 환영이에요.<br>' : '게임은 건너뛰어도 괜찮아요.<br>') + '이력서를 남겨주시면 검토 후 연락드릴게요.</p>' +
        '<form class="nfm-f" novalidate>' +
        '<label><span>이름<em>*</em></span><input type="text" name="name" autocomplete="name"></label>' +
        '<label><span>연락처</span><input type="tel" name="tel" autocomplete="tel" placeholder="010-0000-0000"></label>' +
        '<label class="w"><span>이메일<em>*</em></span><input type="email" name="email" autocomplete="email"></label>' +
        '<div class="w"><label style="display:block"><span>지원 분야</span></label><div class="nfm-ch">' + ['개발', '디자인', '기획 · PM', 'AI · 데이터', '기타'].map(function (v, i) { return '<label><input type="radio" name="field" value="' + v + '"' + (i === 0 ? ' checked' : '') + '><span>' + v + '</span></label>'; }).join('') + '</div></div>' +
        '<label class="w"><span>이력서<em>*</em></span><span class="nfm-file"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.5l-8.5 8.5a5 5 0 0 1-7-7l9-9a3.3 3.3 0 0 1 4.7 4.7l-9 9a1.7 1.7 0 0 1-2.4-2.4l8.3-8.3"/></svg><i class="ft">PDF · DOC · HWP · 최대 20MB</i><b>파일 선택</b><input type="file" name="cv" accept=".pdf,.doc,.docx,.hwp"></span></label>' +
        '<label class="w"><span>포트폴리오 · GitHub 링크</span><input type="url" name="url" placeholder="https://"></label>' +
        '<label class="w"><span>한마디</span><textarea name="msg" placeholder="몇 초 버티셨나요? 자유롭게 남겨주세요."></textarea></label>' +
        '<label class="nfm-ag w"><input type="checkbox" name="agree"> 개인정보 수집·이용에 동의합니다 (채용 검토 목적, 1년 보관)</label>' +
        '<p class="nfm-err">필수 항목(이름 · 이메일 · 이력서)과 동의를 확인해주세요.</p>' +
        '<button class="nfm-go" type="submit">지원하기 <span>→</span></button></form></div></div>';
      document.body.appendChild(m); var prevOv = document.body.style.overflow; document.body.style.overflow = 'hidden';
      requestAnimationFrame(function () { m.classList.add('on'); });
      var form = m.querySelector('form'), fileIn = form.querySelector('input[type=file]'), ft = form.querySelector('.ft'), err = form.querySelector('.nfm-err');
      var mb = form.querySelector('textarea'); if (best > 0) mb.placeholder = best.toFixed(1) + '초 버텼어요! (자유롭게 남겨주세요)';
      fileIn.addEventListener('change', function () { var f = fileIn.files && fileIn.files[0]; if (!f) { ft.textContent = 'PDF · DOC · HWP · 최대 20MB'; ft.style.color = ''; return; } if (f.size > 20 * 1024 * 1024) { ft.textContent = '20MB를 넘었어요'; fileIn.value = ''; return; } ft.textContent = f.name; ft.style.color = '#0B0F1A'; fileIn.closest('label').classList.remove('bad'); });
      function close() { m.classList.remove('on'); document.body.style.overflow = prevOv; setTimeout(function () { m.remove(); }, 300); document.removeEventListener('keydown', esc); }
      function esc(e) { if (e.key === 'Escape') close(); }
      document.addEventListener('keydown', esc); m.querySelector('.nfm-x').onclick = close; m.addEventListener('click', function (e) { if (e.target === m) close(); });
      form.addEventListener('submit', function (e) {
        e.preventDefault(); var ok = true, EM = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
        [['name', function (v) { return v.trim().length > 0; }], ['email', function (v) { return EM.test(v.trim()); }]].forEach(function (q) { var el = form.querySelector('[name=' + q[0] + ']'), good = q[1](el.value); el.closest('label').classList.toggle('bad', !good); if (!good) ok = false; });
        if (!fileIn.files || !fileIn.files[0]) { fileIn.closest('label').classList.add('bad'); ok = false; }
        if (!form.querySelector('[name=agree]').checked) ok = false;
        err.classList.toggle('on', !ok); if (!ok) return;
        var d = new Date(), p2 = function (n) { return (n < 10 ? '0' : '') + n; };
        m.querySelector('.nfm-v').innerHTML = '<div class="nfm-done"><div class="nfm-k"><span>Career</span> — Applied</div><h3>지원이 접수됐어요<i></i></h3><p class="nfm-p">검토 후 영업일 기준 5일 안에 메일로 연락드릴게요.<br>' + (best > 0 ? '기록 <b>' + best.toFixed(1) + '초</b>도 함께 전달할게요.' : '') + '</p>' +
          '<div class="nfm-no">접수번호<b>KP-R-' + d.getFullYear() + p2(d.getMonth() + 1) + p2(d.getDate()) + '-' + (1000 + Math.floor(Math.random() * 9000)) + '</b></div><button class="nfm-go" type="button" style="margin-top:28px;width:100%">닫기</button></div>';
        m.querySelector('.nfm-done .nfm-go').onclick = close; var r = m.querySelector('h3 i').getBoundingClientRect(); confetti(r.left, r.top);
      });
    }
    showBest(); try { if (!demo && localStorage.getItem('kp404:open')) unlock(false); } catch (e) {}

    var D = slot.getBoundingClientRect().width || 11, R = D / 2;
    var dot = document.createElement('div'); dot.className = 'nf-dot'; dot.style.width = dot.style.height = D + 'px';
    var hl = document.createElement('i'); dot.appendChild(hl);
    var ring = document.createElement('div'); ring.className = 'nf-ring';
    document.body.appendChild(dot); document.body.appendChild(ring);

    function B() { var r = floor.getBoundingClientRect(), w = Math.min(720, r.width); return { cx: r.left + r.width / 2 + window.scrollX, cy: r.bottom + window.scrollY - 44 - 0.5, half: w / 2 }; }
    function slotC() { var r = slot.getBoundingClientRect(); return { x: r.left + r.width / 2 + window.scrollX, y: r.top + r.height / 2 + window.scrollY }; }
    function onBeam(b) { var c = Math.cos(ang * DEG), s = Math.sin(ang * DEG); x = b.cx + c * sp + s * (R + 0.5); y = b.cy + s * sp - c * (R + 0.5); }
    function beamY(b, px) { return b.cy + Math.tan(ang * DEG) * (px - b.cx); }

    var MAXA = mob ? 8 : 5, KB = mob ? 0.16 : 0.09, KC = mob ? 55 : 45;
    var ang = 0, angV = 0, ctrl = 0, sp = 0, spV = 0, x = 0, y = 0, vx = 0, vy = 0, op = 1, roll = 0;
    var mode = 'perch', tMode = 0, flight = null, ended = false, slowT = 0;

    function bringIn() {                                       // mobile: scroll so the whole seesaw (and the buttons, if they fit) is on screen
      var fr = floor.getBoundingClientRect(), ar = (document.querySelector('.nf-a') || floor).getBoundingClientRect();
      var want = window.scrollY + ar.bottom - window.innerHeight + 16, cap = window.scrollY + fr.top - 64, to = Math.min(want, cap);
      if (fr.bottom > window.innerHeight - 8 || ar.bottom > window.innerHeight) { if (to > window.scrollY + 4) window.scrollTo({ top: to, behavior: 'smooth' }); }
    }
    function step(h) {
      var b = B(); tMode += h;
      // seesaw: the dot's weight tips it toward the dot, your hover pushes it the other way, a little damping and a weak spring to level
      if (demo && mode === 'beam') ctrl = Math.max(-1, Math.min(1, -(sp + spV * 0.9) / 30));   // autopilot for the preview
      var load = (mode === 'beam') ? sp : 0;
      angV += (KB * load + KC * ctrl - 2.6 * angV - 2.0 * ang) * h; ang += angV * h;
      if (ang > MAXA) { ang = MAXA; angV = Math.min(0, angV); } if (ang < -MAXA) { ang = -MAXA; angV = Math.max(0, angV); }

      if (mode === 'perch') { var s0 = slotC(); x = s0.x; y = s0.y; op = Math.min(1, op + h / 0.3); if (tMode > 0.9) {                                      // hops off toward the beam, landing a bit off-centre so it starts to roll
          if (mob) bringIn();
          mode = 'drop'; tMode = 0; vy = -110; var side = x < b.cx ? -1 : 1, xl = b.cx + side * b.half * (0.25 + Math.random() * 0.25), dy = b.cy - R - y, tf = (-vy + Math.sqrt(vy * vy + 2 * G * Math.max(10, dy))) / G; vx = (xl - x) / tf; } }
      else if (mode === 'drop') {                              // falls from the title onto the beam
        vy += G * h; x += vx * h; y += vy * h;
        var fy = beamY(b, x) - (R + 0.5);
        if (vy > 0 && y >= fy && Math.abs(x - b.cx) < b.half) {
          if (vy > 220) { y = fy; vy = -vy * 0.32; vx *= 0.35; }
          else { sp = (x - b.cx) / Math.cos(ang * DEG); spV = vx * 0.2; mode = 'beam'; tMode = 0; bal = demo ? demoT : 0; }
        }
        if (y > b.cy + 400) respawn();
      } else if (mode === 'beam') {                            // rolls along the tilting beam
        var a = G * Math.sin(ang * DEG) * (5 / 7) - (Math.abs(spV) > 2 ? Math.sign(spV) * 6 : 0);
        spV += a * h; sp += spV * h; onBeam(b); bal += h;
          if (lvlFast) {                                         // ?lvl=1: 승진과 승진 사이를 건너뛰어 연출만 이어서 (다음 칸 1.5초 전으로 점프)
            var pt = 0, nt = 0; for (var q = 0; q < TIERS.length; q++) { if (TIERS[q].t <= bal) pt = TIERS[q].t; else { nt = TIERS[q].t; break; } }
            if (nt && bal - pt > 2.2 && nt - bal > 1.5) bal = nt - 1.5;
          }
        if (Math.abs(sp) > b.half - R * 0.3) {                 // off the end
          var c = Math.cos(ang * DEG), s = Math.sin(ang * DEG); vx = c * spV; vy = s * spV; mode = 'fall'; tMode = 0;
          var nb = !demo && bal > best && bal > 0.5; if (nb) { best = bal; showBest(); try { localStorage.setItem('kp404:best', best.toFixed(1)); } catch (e) {} }
          tEl.textContent = nb ? '최고 기록!' : '앗!'; tEl.classList.add('msg'); msgT = 1.6;
        }
      } else if (mode === 'fall') {
        vy += G * h; x += vx * h; y += vy * h; op = Math.max(0, 1 - tMode / 0.55);
        if (tMode > 1.4) respawn();
      } else if (mode === 'fly') {                             // home: arc back into the title's period slot
        var u = Math.min(1, (performance.now() - flight.t0) / 1000 / flight.T), t = u * flight.T, sc = slotC();
        var vy0 = (sc.y - flight.y0 - 0.5 * G * flight.T * flight.T) / flight.T;
        x = flight.x0 + (sc.x - flight.x0) * u; y = flight.y0 + vy0 * t + 0.5 * G * t * t; op = 1;
        if (u >= 1) { land(sc); return; }
      }
      if (mode === 'beam') roll += spV * h / R;
      if (mode === 'beam') ladder(bal); else if (mode === 'perch') ladder(0);
      if (msgT > 0) { msgT -= h; if (msgT <= 0) tEl.classList.remove('msg'); }
      else tEl.textContent = fmt(mode === 'beam' ? bal : 0);
    }
    function fmt(v) { v = Math.min(99.9, v); return v.toFixed(1) + 's'; }
    function respawn() { mode = 'perch'; tMode = 0; op = 0; sp = 0; spV = 0; }
    // 승진 폴짝: [ms, scaleX, scaleY, 위로 px, 밝기 0~1] — 꾹 웅크림(멈칫 0.3초) → 폴짝 15px → 작게 6px → 제자리
    var POP = [[0, 1, 1, 0, 0], [300, 1.3, .78, 0, 1], [440, 1, 1, 15, 0], [520, .94, 1.06, 0, 0], [560, 1.14, .88, 0, 0], [630, 1, 1, 6, 0], [700, 1.06, .95, 0, 0], [780, 1, 1, 0, 0]], popT0 = -1e9;
    function popFx() {
      var t = performance.now() - popT0; if (t < 0 || t >= 780) return null;
      for (var i = 1; i < POP.length; i++) if (t <= POP[i][0]) break;
      var A = POP[i - 1], Bk = POP[i], u = (t - A[0]) / (Bk[0] - A[0]);
      u = Bk[3] > A[3] ? 1 - (1 - u) * (1 - u) : (Bk[3] < A[3] ? u * u : u * u * (3 - 2 * u));   // 올라갈 땐 감속, 떨어질 땐 가속
      return [A[1] + (Bk[1] - A[1]) * u, A[2] + (Bk[2] - A[2]) * u, A[3] + (Bk[3] - A[3]) * u, A[4] + (Bk[4] - A[4]) * u];
    }
    function draw() {
      var fx = popFx();
      dot.style.opacity = op;
      if (fx) { dot.style.transformOrigin = '50% 100%'; dot.style.transform = 'translate(' + (x - R) + 'px,' + (y - R - fx[2]) + 'px) scale(' + fx[0].toFixed(3) + ',' + fx[1].toFixed(3) + ')';
        dot.style.backgroundColor = 'rgb(' + Math.round(19 + 119 * fx[3]) + ',' + Math.round(181 + 35 * fx[3]) + ',' + Math.round(234 + 11 * fx[3]) + ')'; }
      else { dot.style.transform = 'translate(' + (x - R) + 'px,' + (y - R) + 'px)'; dot.style.backgroundColor = ''; }
      hl.style.transform = 'rotate(' + roll.toFixed(3) + 'rad)';
      beam.style.transform = 'translateX(-50%) rotate(' + ang.toFixed(3) + 'deg)';
    }
    var last = performance.now(), acc = 0;
    function frame(now) {
      if (ended) return;
      var dd = Math.min(0.05, (now - last) / 1000); last = now;
      var ts = 1; if (slowT > 0) { slowT -= dd; ts = slowT > 0.07 ? 0.15 : 0.15 + 0.85 * (1 - Math.max(0, slowT) / 0.07); }   // 멈칫 끝 0.07초는 원래 속도로 탁 복귀
      acc += dd * ts;
      while (acc >= 1 / 240 && !ended) { step(1 / 240); acc -= 1 / 240; }
      if (!ended) { draw(); requestAnimationFrame(frame); }
    }
    function land(s) {
      ended = true; x = s.x; y = s.y; draw();
      var tr = 'translate(' + (s.x - R) + 'px,' + (s.y - R) + 'px) ';
      ring.style.width = ring.style.height = D + 'px'; ring.style.left = (s.x - R) + 'px'; ring.style.top = (s.y - R) + 'px';
      var fin = function () { slot.classList.add('on'); dot.remove(); setTimeout(function () { location.href = home.getAttribute('href'); }, 650); };
      if (!dot.animate) { fin(); return; }
      dot.style.transformOrigin = '50% 100%';
      dot.animate([{ transform: tr + 'scale(1,1)' }, { transform: tr + 'scale(1.35,.65)', offset: 0.3 }, { transform: tr + 'scale(.9,1.12)', offset: 0.65 }, { transform: tr + 'scale(1,1)' }], { duration: 420, easing: 'ease-out', fill: 'forwards' }).onfinish = fin;
      ring.animate([{ opacity: 0.9, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(3.4)' }], { duration: 750, delay: 60, easing: 'cubic-bezier(.2,.7,.2,1)' });
    }

    // ---- controls: hover the buttons (← 홈으로 · 프로젝트 문의 →), arrow keys, or touch the floor's halves ----
    var hov = { home: 0, ask: 0, key: 0, touch: 0 };
    function upd() { ctrl = hov.key || hov.touch || (hov.ask - hov.home); endL.classList.toggle('on', ctrl < 0); endR.classList.toggle('on', ctrl > 0); }
    home.addEventListener('mouseenter', function () { hov.home = 1; upd(); }); home.addEventListener('mouseleave', function () { hov.home = 0; upd(); });
    if (ask) { ask.addEventListener('mouseenter', function () { hov.ask = 1; upd(); }); ask.addEventListener('mouseleave', function () { hov.ask = 0; upd(); }); }
    window.addEventListener('keydown', function (e) { if (e.key === 'ArrowLeft') { hov.key = -1; upd(); } else if (e.key === 'ArrowRight') { hov.key = 1; upd(); } });
    window.addEventListener('keyup', function (e) { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { hov.key = 0; upd(); } });
    floor.addEventListener('touchstart', function (e) { var r = floor.getBoundingClientRect(), t = e.touches[0]; hov.touch = t.clientX < r.left + r.width / 2 ? -1 : 1; upd(); e.preventDefault(); }, { passive: false });
    floor.addEventListener('touchend', function () { hov.touch = 0; upd(); });
    floor.addEventListener('contextmenu', function (e) { e.preventDefault(); });   // no long-press menu on iOS/Android
    floor.addEventListener('touchcancel', function () { hov.touch = 0; upd(); });

    if (careers && ask) ask.addEventListener('click', function (e) { e.preventDefault(); openApply(false); });
    home.addEventListener('click', function (e) {
      if (ended || mode === 'fly') return;
      e.preventDefault(); if (mode === 'perch') { var sc = slotC(); x = sc.x; y = sc.y; }
      var s = slotC(), T = Math.max(0.7, Math.min(1.0, Math.hypot(s.x - x, s.y - y) / 900));
      flight = { x0: x, y0: y, T: T, t0: performance.now() }; mode = 'fly';
    });
    var s1 = slotC(); x = s1.x; y = s1.y; draw(); requestAnimationFrame(frame);
  }
  var start = function () { (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () { setTimeout(init, 500); }); };
  if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
})();
