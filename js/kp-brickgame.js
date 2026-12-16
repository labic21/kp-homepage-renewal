/* 날리지포인트 F — 숨은 게임: 네온 벽돌깨기 (게임 모드 전용 엔진, 404.html?game=1)
   - 네온 모드: 배경이 어두워지고 벽돌은 줄마다 다른 네온 컬러 (PC 8×6 · 모바일 6×8 = 48장)
   - 슬롯머신 점수판: 숫자가 릴처럼 굴러감 · 연속으로 깰수록 배율 ×2 ×3 ×4 ×5 · 한 번에 와르르 깨면 JACKPOT(코인 비)
   - 효과 벽돌(무지개로 반짝): 멀티볼 · 바 확장 · 슬로우 · 피버(점수 ×2, 8초) · 보너스 +1
   - 단단한 벽돌: 프로젝트 문의 · 레거시 · 보안관제 · 커넥티드카 (두 번)
   - 속도감: 공 빛꼬리(빠를수록 길게) · 맞는 순간 멈칫(히트스톱) · 단계마다 SPEED UP + 스피드 라인
   - 두근두근: 벽돌 6장 이하 → 심장박동 + 붉은 테두리 · 마지막 1장 → 살짝 슬로 · 마지막 타격 → 정지 + 대폭발
   - 판 둘레 전구가 슬롯머신처럼 돌고, 피버·잭팟 땐 미친 듯이 번쩍임
   - 사운드: 파일 없이 브라우저에서 합성 (기본 꺼짐, SOUND 버튼으로 켬, 설정 기억)
   - 시작: 제목 끝 마침표가 떨어져 바닥 선 위에서 통통 → 선이 줄어들며 바가 됨
   - 동작 줄이기 설정이면 번쩍임·흔들림 없음 */
(function () {
  if (window.__kpBrickGame) return; window.__kpBrickGame = true;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var BG = '#07071A', CY = '#13B5EA', GD = '#D9B36C', GL = '#F3DFA8', IV = '#F4EEE0', MG = '#F0A8B8', YE = '#E8C987', LI = '#8FE3C0', PU = '#C3B2FF', OR = '#E8B07F', SA = '#9DB4FF', AQ = '#7FD8F5', RED = '#E0435E';
  var ROWC = [YE, SA, AQ, LI, PU, MG, YE, SA];
  var RAIN = ['#FFF8E2', '#F3DFA8', '#D9B36C', '#B98A40'];
  var LIST = [
    { t: '개발자센터', m: '개발자', href: 'developer.html' }, { t: 'AI 인사이트', m: '인사이트', href: 'insight.html' }, { t: '포트폴리오', m: '포폴', href: 'portfolio.html' }, { t: '날리지포인트', m: '회사', href: 'company.html' },
    { t: '프로젝트 문의', m: '문의', href: 'contact.html', hp: 2 }, { t: '레거시', hp: 2 }, { t: '보안관제', hp: 2 }, { t: '커넥티드카', m: '커넥티드', hp: 2 },
    { t: 'KT', fx: 'bonus' }, { t: 'AI', fx: 'wide' }, { t: 'SI' }, { t: '클라우드', fx: 'slow' }, { t: 'UX' }, { t: 'UI' }, { t: 'API' }, { t: 'DB' },
    { t: 'LLM' }, { t: 'RAG' }, { t: 'MCP' }, { t: 'AI 에이전트', m: '에이전트', fx: 'multi' }, { t: '프롬프트', fx: 'fever' }, { t: '챗봇' }, { t: '벡터DB' }, { t: '파인튜닝' },
    { t: 'WebRTC' }, { t: 'RCS' }, { t: 'OTA' }, { t: 'SDK' }, { t: '영상통화' }, { t: '문자' }, { t: '5G' }, { t: 'IoT' },
    { t: '기획' }, { t: '디자인' }, { t: '개발' }, { t: '데이터', fx: 'multi' }, { t: '대시보드' }, { t: '백오피스' }, { t: '앱' }, { t: '웹' },
    { t: '운영', fx: 'bonus' }, { t: 'QA' }, { t: 'DevOps' }, { t: '배포', fx: 'wide' }, { t: 'CMS' }, { t: '유지보수' }, { t: '테스트' }, { t: '모니터링' }
  ];
  var FXTXT = { wide: '바 확장!', slow: '슬로우~', multi: '멀티볼!', fever: 'FEVER ×2', bonus: '보너스 +1' };
  var FXC = { wide: GL, slow: GL, multi: GL, fever: GL, bonus: GL };
  var KEY = 'kpgame:score', SKEY = 'kpgame:sound';
  function rgba(h, a) { var n = parseInt(h.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a + ')'; }
  function fmt(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  // ================= 사운드 (합성) =================
  var AC = null, master = null, sndOn = false, nbuf = null;
  try { sndOn = localStorage.getItem(SKEY) === '1'; } catch (e) {}
  function ac() {
    if (!sndOn) return null;
    try {
      if (!AC) { var C = window.AudioContext || window.webkitAudioContext; if (!C) return null; AC = new C();
        var comp = AC.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 6;
        master = AC.createGain(); master.gain.value = 0.26; master.connect(comp); comp.connect(AC.destination);
        nbuf = AC.createBuffer(1, AC.sampleRate * 0.6, AC.sampleRate); var d = nbuf.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
      if (AC.state === 'suspended') AC.resume();
    } catch (e) { return null; }
    return AC;
  }
  function tone(f, dur, type, vol, when, to) {
    var a = ac(); if (!a) return; var t = a.currentTime + (when || 0), o = a.createOscillator(), g = a.createGain();
    o.type = type || 'square'; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.2, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + 0.03);
  }
  function hiss(dur, vol, f0, f1, when) {
    var a = ac(); if (!a) return; var t = a.currentTime + (when || 0), s = a.createBufferSource(), bp = a.createBiquadFilter(), g = a.createGain();
    s.buffer = nbuf; bp.type = 'bandpass'; bp.Q.value = 1.2; bp.frequency.setValueAtTime(f0, t); bp.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(bp); bp.connect(g); g.connect(master); s.start(t); s.stop(t + dur + 0.03);
  }
  var SCALE = [523, 587, 659, 784, 880, 1047, 1175, 1319, 1568, 1760, 2093, 2349, 2637];
  var S = {
    pad: function () { tone(262, 0.07, 'square', 0.14); tone(131, 0.1, 'triangle', 0.22); },
    brick: function (c) { var n = SCALE[Math.min(SCALE.length - 1, c - 1)]; tone(n, 0.12, 'square', 0.13); tone(n * 2, 0.09, 'sine', 0.08, 0.015); },
    hard: function () { hiss(0.08, 0.35, 3000, 900); tone(160, 0.09, 'square', 0.18); },
    fx: function () { [523, 659, 784, 1047, 1319, 1568].forEach(function (f, i) { tone(f, 0.09, 'square', 0.12, i * 0.045); }); },
    mul: function (m) { tone(1319 + m * 120, 0.1, 'sine', 0.3); tone(1760 + m * 160, 0.22, 'sine', 0.3, 0.08); tone(2637, 0.25, 'triangle', 0.1, 0.12); },
    jack: function () {
      for (var r = 0; r < 3; r++) [784, 988, 1175, 1568].forEach(function (f, i) { tone(f, 0.07, 'square', 0.12, r * 0.2 + i * 0.045); });
      for (var k = 0; k < 18; k++) tone(1800 + Math.random() * 1600, 0.08, 'sine', 0.13, 0.15 + k * 0.055);
      tone(98, 0.6, 'sawtooth', 0.12, 0, 196);
    },
    speed: function () { hiss(0.5, 0.4, 250, 4000); tone(180, 0.45, 'sawtooth', 0.07, 0, 900); },
    lose: function () { tone(523, 0.55, 'sawtooth', 0.14, 0, 70); tone(262, 0.55, 'square', 0.08, 0.05, 50); },
    beat: function () { tone(72, 0.13, 'sine', 0.7); tone(58, 0.16, 'sine', 0.55, 0.17); },
    launch: function () { tone(330, 0.14, 'square', 0.12, 0, 1320); },
    tick: function () { tone(1568, 0.025, 'square', 0.05); },
    last: function () { [880, 0, 880, 0, 880].forEach(function (f, i) { if (f) tone(f, 0.08, 'square', 0.14, i * 0.09); }); },
    boom: function () { hiss(0.9, 0.6, 1800, 120); tone(70, 0.8, 'sine', 0.8, 0, 35); },
    win: function () { [523, 659, 784, 1047].forEach(function (f, i) { tone(f, 0.18, 'square', 0.14, 0.5 + i * 0.12); }); [1047, 1319, 1568, 2093].forEach(function (f) { tone(f, 0.9, 'triangle', 0.1, 1.0); }); },
    over: function () { [392, 330, 262, 196].forEach(function (f, i) { tone(f, 0.28, 'square', 0.12, i * 0.2); }); },
    ui: function () { tone(1047, 0.06, 'square', 0.12); tone(1568, 0.1, 'square', 0.12, 0.06); }
  };

  function init() {
    var floor = document.getElementById('nf-floor'), slot = document.querySelector('.nf-slot'), home = document.getElementById('nf-home');
    if (!floor || !slot || !home) return setTimeout(init, 80);
    var pre = /\/f-[a-z0-9]+\.html$/.test(location.pathname) || /f-404\.html/.test(location.pathname) ? 'f-' : '';
    var mob = window.innerWidth <= 640;
    var COLS = mob ? 6 : 8, GAP = mob ? 5 : 7, BH = mob ? 24 : 28, TOP = mob ? 124 : 128;
    var st = document.createElement('style');
    var GT = 'background:linear-gradient(180deg,#FFF8E2 0%,#F3DCA0 36%,#B98A40 60%,#EBCD88 100%);-webkit-background-clip:text;background-clip:text;color:transparent';
    var GB = 'linear-gradient(180deg,#F7E4AC 0%,#DDB76E 45%,#A97E38 56%,#E4C27C 100%)';
    st.textContent =
      '.nf-floor{border-bottom-color:transparent!important;margin-top:' + (mob ? 16 : 22) + 'px!important;position:relative;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:none;-webkit-tap-highlight-color:transparent}' +
      '.nf-a{margin-top:' + (mob ? 22 : 26) + 'px!important}' +
      // HUD
      '.bg-hud{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;justify-content:space-between;font-family:Pretendard,system-ui,sans-serif;color:' + IV + ';pointer-events:none;z-index:7' + (mob ? ';flex-wrap:wrap;row-gap:10px' : '') + '}' +
      '.bg-k{font-size:10px;font-weight:600;letter-spacing:.28em;color:' + GD + ';margin-right:10px}' +
      '.bg-lv{display:flex;align-items:center;gap:7px;min-width:' + (mob ? 0 : 220) + 'px}.bg-lv i{width:9px;height:9px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#FFF8E2,' + GD + ' 55%,#8A6A2E);box-shadow:0 0 8px rgba(217,179,108,.5);transition:transform .3s,opacity .3s}.bg-lv i.off{opacity:.15;box-shadow:none;transform:scale(.75)}.bg-lv i.new{animation:bgLife .7s cubic-bezier(.3,.7,.3,1)}@keyframes bgLife{0%{transform:scale(2.6);filter:brightness(2)}100%{transform:scale(1)}}' +
      // 전광판: 검은 래커 + 골드 헤어라인 이중 프레임
      '.bg-scw{position:relative;display:flex;align-items:center;gap:' + (mob ? 12 : 18) + 'px;padding:' + (mob ? '14px 16px' : '18px 22px') + ';border-radius:14px;border:1px solid rgba(217,179,108,.7);background:linear-gradient(180deg,#14132E,#07071A);box-shadow:0 0 0 4px #07071A,0 0 0 5px rgba(217,179,108,.28),0 20px 50px rgba(0,0,0,.55),0 0 60px rgba(217,179,108,.12);transition:box-shadow .3s' + (mob ? ';order:-1;width:100%;justify-content:center;box-sizing:border-box' : '') + '}' +
      '.bg-scw::before,.bg-scw::after{content:"";position:absolute;left:18px;right:18px;height:3px;background:radial-gradient(circle,#FFE7B0 1.1px,transparent 1.7px) 0 50%/14px 3px repeat-x;opacity:.75;animation:bgChase 1.2s steps(2) infinite}.bg-scw::before{top:5px}.bg-scw::after{bottom:5px;animation-direction:reverse}@keyframes bgChase{to{background-position-x:14px}}' +
      '.bg-sb{position:absolute;inset:0;border-radius:13px;overflow:hidden;pointer-events:none;z-index:3}.bg-sb i{position:absolute;top:-20%;bottom:-20%;left:-40%;width:30%;background:linear-gradient(100deg,transparent,rgba(255,244,214,.28),transparent);transform:translateX(-100%) skewX(-18deg);opacity:0}' +
      '.bg-scw.hot{box-shadow:0 0 0 4px #07071A,0 0 0 5px ' + GD + ',0 20px 50px rgba(0,0,0,.55),0 0 80px rgba(217,179,108,.45)}.bg-scw.hot .bg-sb i,.fever .bg-sb i{opacity:1;animation:bgSheen 1.1s ease-in-out infinite}@keyframes bgSheen{to{transform:translateX(560%) skewX(-18deg)}}' +
      '.bg-scw .bg-k{writing-mode:vertical-rl;transform:rotate(180deg);margin:0;font-size:' + (mob ? 8 : 9) + 'px}' +
      '.bg-reel{display:flex;gap:' + (mob ? 3 : 4) + 'px;font:600 ' + (mob ? 32 : 52) + 'px/1 Pretendard,system-ui,sans-serif;font-variant-numeric:tabular-nums;letter-spacing:0}' +
      '.bg-dg{position:relative;width:.64em;height:1.2em;overflow:hidden;border-radius:4px;background:linear-gradient(180deg,#05050E 0%,#16152F 48%,#0B0A1C 52%,#05050E 100%);box-shadow:inset 0 0 0 1px rgba(217,179,108,.22),inset 0 8px 10px -6px rgba(255,255,255,.08)}' +
      '.bg-dg::after{content:"";position:absolute;left:0;right:0;top:50%;height:1px;background:rgba(0,0,0,.7)}' +
      '.bg-st{position:absolute;left:0;right:0;top:.1em;display:flex;flex-direction:column;align-items:center;transition:transform .55s cubic-bezier(.25,1.35,.45,1)}.bg-st span{display:block;height:1.2em;line-height:1em;' + GT + ';filter:drop-shadow(0 0 6px rgba(217,179,108,.35))}' +
      '.bg-dg.up span{filter:drop-shadow(0 0 10px rgba(255,240,200,.95)) brightness(1.35)}' +
      '.bg-dg.z span{opacity:.13;filter:none}' +
      '.bg-mul{display:inline-flex;align-items:center;justify-content:center;width:' + (mob ? 42 : 60) + 'px;height:' + (mob ? 42 : 60) + 'px;border-radius:50%;font:700 ' + (mob ? 15 : 21) + 'px/1 Pretendard,system-ui,sans-serif;color:rgba(217,179,108,.35);border:1px solid rgba(217,179,108,.35);box-shadow:inset 0 0 0 3px #07071A,inset 0 0 0 4px rgba(217,179,108,.18);transition:all .25s}' +
      '.bg-mul.on{color:#1A1206;background:' + GB + ';border-color:#FFF1C8;box-shadow:inset 0 0 0 3px rgba(255,255,255,.18),0 0 22px rgba(217,179,108,.6)}.bg-mul.rb{background:radial-gradient(circle at 35% 30%,#FFFBEA,#F3DCA0 40%,#B98A40);box-shadow:0 0 34px rgba(255,230,170,.9),0 0 70px rgba(217,179,108,.6)}' +
      '.bg-gain{position:absolute;left:50%;top:100%;font:700 ' + (mob ? 18 : 24) + 'px/1 Pretendard,system-ui,sans-serif;font-variant-numeric:tabular-nums;white-space:nowrap;pointer-events:none;' + GT + ';filter:drop-shadow(0 2px 8px rgba(0,0,0,.6));opacity:0}' +
      '.bg-r{display:flex;align-items:center;gap:10px;min-width:' + (mob ? 0 : 220) + 'px;justify-content:flex-end}.bg-best{font-size:15px;font-weight:700;font-variant-numeric:tabular-nums;' + GT + '}' +
      '.bg-snd{all:unset;pointer-events:auto;cursor:pointer;display:inline-flex;align-items:center;gap:7px;height:30px;padding:0 13px;border-radius:999px;border:1px solid rgba(217,179,108,.5);color:' + GL + ';font:600 10px/1 Pretendard,system-ui,sans-serif;letter-spacing:.2em;transition:background .25s,color .25s,border-color .25s}' +
      '.bg-snd:hover{border-color:' + GL + '}.bg-snd.off{animation:bgSnd 2.6s ease-in-out infinite}@keyframes bgSnd{50%{box-shadow:0 0 0 5px rgba(217,179,108,.14)}}.bg-snd.on{background:' + GB + ';border-color:#FFF1C8;color:#1A1206}' +
      '.bg-msg{position:absolute;left:50%;transform:translateX(-50%);font-family:Pretendard,system-ui,sans-serif;font-size:' + (mob ? 13 : 15) + 'px;font-weight:500;letter-spacing:.01em;color:' + IV + ';white-space:nowrap;text-align:center;pointer-events:none;z-index:7}.bg-msg em{font-style:normal;color:' + GL + '}' +
      '.bg-msg b{font-weight:700;font-size:1.25em;' + GT + '}.bg-msg button{all:unset;pointer-events:auto;cursor:pointer;display:inline-block;margin-left:14px;padding:10px 20px;border-radius:999px;background:' + GB + ';color:#1A1206;font-weight:700;letter-spacing:.04em;box-shadow:0 6px 24px rgba(217,179,108,.35)}' +
      // 벽돌: 어두운 래커 + 보석 톤 헤어라인
      '.bg-b{position:absolute;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1px solid var(--cl);border-radius:' + (mob ? 5 : 6) + 'px;background:linear-gradient(180deg,rgba(255,255,255,.07),rgba(255,255,255,0) 55%),var(--cb);color:var(--c);font:600 ' + (mob ? 10 : 12.5) + 'px/1 Pretendard,system-ui,sans-serif;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 4px 14px rgba(0,0,0,.25);z-index:2}' +
      '.bg-b.t2{background:' + GB + ';border-color:#FFF0C4;color:#2A1C05;box-shadow:inset 0 1px 0 rgba(255,255,255,.6),0 4px 16px rgba(217,179,108,.3)}.bg-b.t2.cr{background:linear-gradient(180deg,#9C7A3C,#5E4520);color:#F3DFA8;border-color:#C9A25A}' +
      '.bg-b.t2.cr::after{content:"";position:absolute;inset:0;background:linear-gradient(115deg,transparent 46%,rgba(20,12,0,.7) 47%,transparent 49%),linear-gradient(60deg,transparent 60%,rgba(20,12,0,.6) 61%,transparent 63%)}' +
      '.bg-b.fx{border-color:rgba(243,223,168,.9);color:' + GL + ';background:linear-gradient(105deg,transparent 35%,rgba(255,240,200,.32) 48%,transparent 60%) 0 0/260% 100%,linear-gradient(180deg,rgba(217,179,108,.2),rgba(217,179,108,.06));animation:bgFx 2.6s ease-in-out infinite;box-shadow:inset 0 1px 0 rgba(255,255,255,.2),0 0 14px rgba(217,179,108,.25)}@keyframes bgFx{0%{background-position:130% 0,0 0}60%,100%{background-position:-30% 0,0 0}}' +
      '.bg-b.in{animation:bgIn .5s cubic-bezier(.3,.7,.3,1) both}.bg-b.fx.in{animation:bgIn .5s cubic-bezier(.3,.7,.3,1) both,bgFx 2.6s ease-in-out .5s infinite}@keyframes bgIn{0%{opacity:0;transform:translateY(-8px) scale(.96)}100%{opacity:1;transform:none}}' +
      '.bg-b.dz{animation:bgDz .85s ease-in-out infinite}@keyframes bgDz{0%,100%{transform:scale(1)}12%{transform:scale(1.05);box-shadow:0 0 22px rgba(224,67,94,.75)}26%{transform:scale(1)}40%{transform:scale(1.03);box-shadow:0 0 16px rgba(224,67,94,.55)}}' +
      '.fever .bg-b:not(.t2){border-color:' + GL + ';box-shadow:0 0 14px rgba(217,179,108,.45),inset 0 1px 0 rgba(255,255,255,.15)}' +
      '.bg-g{position:absolute;box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:4px;border:1px dashed rgba(217,179,108,.4);border-radius:6px;color:' + GL + ';font:600 ' + (mob ? 10 : 12.5) + 'px/1 Pretendard,system-ui,sans-serif;text-decoration:none;white-space:nowrap;opacity:0;transition:opacity .4s,background-color .2s,color .2s;z-index:1}' +
      '.bg-g.on{opacity:1}.bg-g:hover{color:#1A1206;background:' + GB + ';border-style:solid;border-color:#FFF0C4}' +
      // 바 · 공
      '.bg-line{position:absolute;left:0;right:0;bottom:0;height:1px;background:linear-gradient(90deg,transparent,rgba(217,179,108,.3),transparent)}' +
      '.bg-pad{position:absolute;left:0;bottom:0;height:4px;background:' + GB + ';border-radius:3px;box-shadow:0 0 14px rgba(217,179,108,.6);will-change:transform,width;z-index:3;transition:width .25s cubic-bezier(.3,.7,.3,1),box-shadow .25s}' +
      '.bg-pad.wide{box-shadow:0 0 22px rgba(255,236,180,.95)}.bg-pad.hitf{background:#FFF8E2}' +
      '.bg-gauge{position:absolute;left:0;bottom:10px;height:1.5px;border-radius:2px;opacity:0;transition:opacity .2s;z-index:3}' +
      '.bg-ball{position:absolute;left:0;top:0;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#F4EEE0 45%,#CDBF9F);box-shadow:0 0 8px 1px rgba(255,236,190,.7),0 0 18px 3px rgba(217,179,108,.35);will-change:transform;z-index:5}' +
      '.fever .bg-ball{box-shadow:0 0 10px 3px rgba(255,236,190,.95),0 0 26px 6px rgba(217,179,108,.7)}' +
      '.bg-cv{position:absolute;pointer-events:none;z-index:4}' +
      // 팝업: 골드 레터링
      '.bg-pop{position:absolute;left:50%;top:58%;font:800 ' + (mob ? 36 : 60) + 'px/1 Pretendard,system-ui,sans-serif;letter-spacing:-.02em;' + GT + ';filter:drop-shadow(0 6px 22px rgba(0,0,0,.55)) drop-shadow(0 0 18px rgba(217,179,108,.35));white-space:nowrap;pointer-events:none;z-index:8;opacity:0}' +
      '.bg-pop.c{background:none;color:var(--pc);filter:drop-shadow(0 6px 22px rgba(0,0,0,.55)) drop-shadow(0 0 14px var(--pc))}' +
      '.bg-pop.big{font-size:' + (mob ? 52 : 112) + 'px;letter-spacing:-.03em}' +
      '.bg-pop.rb{background:linear-gradient(105deg,#B98A40 0%,#F3DCA0 30%,#FFFBEA 45%,#F3DCA0 60%,#B98A40 100%);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:bgRb 1.4s linear infinite}@keyframes bgRb{from{background-position:120% 0}to{background-position:-120% 0}}' +
      '.bg-pop small{display:block;margin-top:.3em;font-size:.3em;font-weight:600;letter-spacing:.12em;text-align:center}' +
      '@keyframes bgHue{to{filter:hue-rotate(360deg)}}' +
      // 전체 화면
      '.bg-fl{position:fixed;inset:0;pointer-events:none;z-index:95;opacity:0}' +
      '.bg-hb{position:fixed;inset:0;pointer-events:none;z-index:94;opacity:0;box-shadow:inset 0 0 ' + (mob ? 90 : 160) + 'px ' + (mob ? 16 : 30) + 'px rgba(200,40,70,.5)}' +
      '.bg-cf{position:fixed;inset:0;pointer-events:none;z-index:96}';
    document.head.appendChild(st);

    function fitH() {
      var top = floor.getBoundingClientRect().top + window.scrollY, act = document.querySelector('.nf-a'), ah = act ? act.offsetHeight + 26 : 60;
      var h = window.innerHeight - top - ah - (mob ? 14 : 26);
      floor.style.setProperty('height', Math.max(mob ? 540 : 520, Math.min(mob ? 680 : 720, h)) + 'px', 'important');
    }
    fitH();

    // ---- HUD ----
    var hud = document.createElement('div'); hud.className = 'bg-hud';
    hud.innerHTML = '<div class="bg-lv"><span class="bg-k">BONUS</span></div>' +
      '<div class="bg-scw"><div class="bg-sb"><i></i></div><span class="bg-k">SCORE</span><div class="bg-reel"></div><b class="bg-mul">×1</b></div>' +
      '<div class="bg-r"><span class="bg-k" style="margin-right:0">BEST</span><b class="bg-best">0</b><button type="button" class="bg-snd"></button></div>';
    floor.appendChild(hud);
    var lvBox = hud.querySelector('.bg-lv'), reelEl = hud.querySelector('.bg-reel'), mulEl = hud.querySelector('.bg-mul'), scw = hud.querySelector('.bg-scw'), bestEl = hud.querySelector('.bg-best'), sndBtn = hud.querySelector('.bg-snd');
    var msgEl = document.createElement('div'); msgEl.className = 'bg-msg'; floor.appendChild(msgEl);
    var say = function (h) { msgEl.innerHTML = h; };
    var HINT = mob ? '탭해서 <em>발사</em> · 드래그로 바 이동' : '클릭해서 <em>발사</em> · 마우스로 바 이동';
    var best = 0; try { best = parseInt(localStorage.getItem(KEY), 10) || 0; } catch (e) {}
    function showBest() { bestEl.textContent = fmt(best); } showBest();
    function drawSnd() { sndBtn.className = 'bg-snd ' + (sndOn ? 'on' : 'off'); sndBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/>' + (sndOn ? '<path d="M16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12"/>' : '<path d="M17 9l5 6M22 9l-5 6"/>') + '</svg>SOUND ' + (sndOn ? 'ON' : 'OFF'); }
    drawSnd();
    sndBtn.addEventListener('click', function (e) { e.stopPropagation(); sndOn = !sndOn; try { localStorage.setItem(SKEY, sndOn ? '1' : '0'); } catch (er) {} drawSnd(); if (sndOn) S.ui(); });
    sndBtn.addEventListener('mousedown', function (e) { e.stopPropagation(); });

    // 슬롯 릴 숫자판 (7자리)
    var NDG = 7, dgs = [];
    for (var di = 0; di < NDG; di++) { var dg = document.createElement('div'); dg.className = 'bg-dg z'; var sp = document.createElement('div'); sp.className = 'bg-st'; var h = ''; for (var k = 0; k < 10; k++) h += '<span>' + k + '</span>'; sp.innerHTML = h; dg.appendChild(sp); reelEl.appendChild(dg); dgs.push({ el: dg, st: sp, v: 0 }); }
    function setReel(v) {
      var s = String(Math.min(9999999, Math.round(v))); while (s.length < NDG) s = '0' + s; var lead = true;
      for (var i = 0; i < NDG; i++) { var d = +s[i]; if (d) lead = false; var o = dgs[i]; o.el.classList.toggle('z', lead && i < NDG - 1);
        if (o.v !== d) { o.v = d; (function (e) { e.classList.add('up'); setTimeout(function () { e.classList.remove('up'); }, 230); })(o.el); o.st.style.transitionDelay = ((NDG - 1 - i) * 0.035) + 's'; o.st.style.transform = 'translateY(' + (-d * 1.18) + 'em)'; } }
    }
    setReel(0);

    var flash = document.createElement('div'); flash.className = 'bg-fl'; document.body.appendChild(flash);
    var hb = document.createElement('div'); hb.className = 'bg-hb'; document.body.appendChild(hb);
    var lineEl = document.createElement('div'); lineEl.className = 'bg-line'; floor.appendChild(lineEl);

    // ---- 기하 ----
    var W = 0, H = 0, bricks = [], D = Math.max(9, slot.getBoundingClientRect().width || 11), R = D / 2;
    var PADH = 5, padW0 = mob ? 84 : 124, padW = padW0, padX = 0, padTarget = 0;
    var pad = document.createElement('div'); pad.className = 'bg-pad'; floor.appendChild(pad);
    var gauge = document.createElement('div'); gauge.className = 'bg-gauge'; floor.appendChild(gauge);
    var M = 40, cv = document.createElement('canvas'); cv.className = 'bg-cv'; floor.appendChild(cv); var cx2 = cv.getContext('2d'), DPR = Math.min(2, window.devicePixelRatio || 1);
    function layout() {
      var r = floor.getBoundingClientRect(); W = r.width; H = r.height;
      cv.style.left = cv.style.top = -M + 'px'; cv.style.width = (W + 2 * M) + 'px'; cv.style.height = (H + 2 * M) + 'px';
      cv.width = Math.round((W + 2 * M) * DPR); cv.height = Math.round((H + 2 * M) * DPR);
      msgEl.style.top = Math.round(TOP + 8 * (BH + GAP) * (mob ? 1 : 0.75) + (H - TOP) * 0.08) + 'px';
      var bw = (W - GAP * (COLS - 1)) / COLS;
      bricks.forEach(function (b, i) {
        var row = Math.floor(i / COLS), col = i % COLS, c = ROWC[row % ROWC.length];
        b.x = col * (bw + GAP); b.y = TOP + row * (BH + GAP); b.w = bw; b.h = BH; b.c = b.d.fx ? FXC[b.d.fx] : c;
        b.el.style.cssText += ';left:' + b.x + 'px;top:' + b.y + 'px;width:' + bw + 'px;height:' + BH + 'px';
        b.el.style.setProperty('--c', c); b.el.style.setProperty('--cb', rgba(c, 0.1));
        if (b.ghost) b.ghost.style.cssText += ';left:' + b.x + 'px;top:' + b.y + 'px;width:' + bw + 'px;height:' + BH + 'px';
      });
    }
    function build() {
      bricks.forEach(function (b) { b.el.remove(); if (b.ghost) b.ghost.remove(); }); bricks = [];
      LIST.forEach(function (d, i) {
        var el = document.createElement('div'); el.className = 'bg-b in' + (d.hp ? ' t2' : '') + (d.fx ? ' fx' : '');
        el.style.animationDelay = (Math.floor(i / COLS) * 0.07 + (i % COLS) * 0.02) + 's'; el.textContent = mob && d.m ? d.m : d.t; floor.appendChild(el);
        bricks.push({ d: d, el: el, hp: d.hp || 1, alive: true });
      });
      layout();
    }

    // ---- 상태 ----
    var balls = [], lives = 3, MAXL = 6, mode = 'intro', t0 = 0, combo = 0, chain = 0, mult = 1, alive = LIST.length;
    var score = 0, disp = 0, dispT = 0, recent = [], lastJack = -9, freeze = 0, tScale = 1, tAll = 0, beatT = 0, tickT = 0, bulbBoost = 0, lvl = 0;
    var BASE = mob ? 430 : 540, speedMul = 1, eff = { wide: 0, slow: 0, fever: 0 }, EFFDUR = { wide: 10, slow: 7, fever: 8 };
    var parts = [], rings = [], floats = [], streaks = [], coins = [];
    function drawLives() {
      lvBox.querySelectorAll('i').forEach(function (e) { e.remove(); }); var n = Math.max(3, lives);
      for (var i = 0; i < n; i++) { var e = document.createElement('i'); if (i >= lives) e.className = 'off'; lvBox.appendChild(e); }
    }
    function mkBall(x, y, vx, vy) {
      var el = document.createElement('div'); el.className = 'bg-ball'; el.style.width = el.style.height = D + 'px'; floor.appendChild(el);
      var b = { x: x, y: y, vx: vx, vy: vy, el: el, onPad: false, hist: [] }; balls.push(b); return b;
    }
    function putBall(b) { b.el.style.transform = 'translate(' + (b.x - R).toFixed(1) + 'px,' + (b.y - R).toFixed(1) + 'px)'; }
    function killBall(b) { b.el.remove(); var i = balls.indexOf(b); if (i >= 0) balls.splice(i, 1); }
    function padY() { return H - PADH; }
    function putPad() { pad.style.width = padW + 'px'; pad.style.transform = 'translateX(' + (padX - padW / 2).toFixed(1) + 'px)'; }

    // ---- 연출 ----
    function shake(s) { if (reduce || !floor.animate || s <= 0) return; floor.animate([{ transform: 'translate(0,0)' }, { transform: 'translate(' + s + 'px,' + (-s * 0.6) + 'px)' }, { transform: 'translate(' + (-s) + 'px,' + (s * 0.5) + 'px)' }, { transform: 'translate(' + (s * 0.6) + 'px,' + (-s * 0.3) + 'px)' }, { transform: 'translate(0,0)' }], { duration: 200 + s * 25, easing: 'ease-out' }); }
    function doFlash(c, k, dur) { if (reduce || !flash.animate) return; flash.style.background = c || '#fff'; flash.animate([{ opacity: 0 }, { opacity: k || 0.5, offset: 0.12 }, { opacity: 0 }], { duration: dur || 380, easing: 'ease-out' }); }
    function pop(html, c, cls, dur) {
      floor.querySelectorAll('.bg-pop').forEach(function (o) { if (o.__out) return; o.__out = 1; if (o.getAnimations) o.getAnimations().forEach(function (an) { if (an.effect && an.effect.getKeyframes && an.effect.getKeyframes().length > 3) an.cancel(); });
        if (o.animate) o.animate([{ opacity: 0.9, transform: 'translate(-50%,-50%) scale(1)' }, { opacity: 0, transform: 'translate(-50%,-75%) scale(.85)' }], { duration: 150, fill: 'forwards' }).onfinish = function () { o.remove(); }; else o.remove(); });
      var p = document.createElement('div'); p.className = 'bg-pop' + (cls ? ' ' + cls : ''); p.innerHTML = html; if (c === RED) { p.classList.add('c'); p.style.setProperty('--pc', c); } floor.appendChild(p);
      if (!p.animate) { setTimeout(function () { p.remove(); }, 900); return; }
      p.animate([
        { opacity: 0, transform: 'translate(-50%,-50%) scale(2.6) rotate(-6deg)', filter: 'brightness(3)' },
        { opacity: 1, transform: 'translate(-50%,-50%) scale(.92) rotate(1deg)', filter: 'brightness(1.6)', offset: 0.14 },
        { opacity: 1, transform: 'translate(-50%,-50%) scale(1.06) rotate(0)', filter: 'brightness(1)', offset: 0.24 },
        { opacity: 1, transform: 'translate(-50%,-50%) scale(1)', offset: 0.34 },
        { opacity: 1, transform: 'translate(-50%,-54%) scale(1)', offset: 0.78 },
        { opacity: 0, transform: 'translate(-50%,-70%) scale(1.1)' }
      ], { duration: dur || 1100, easing: 'cubic-bezier(.2,.7,.2,1)' }).onfinish = function () { p.remove(); };
    }
    function burst(x, y, c, n, sp) { for (var i = 0; i < n; i++) { var a = Math.random() * 6.283, v = (sp || 260) * (0.35 + Math.random()); parts.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 80, l: 0.5 + Math.random() * 0.45, L: 0.95, s: 2 + Math.random() * 3.2, c: Math.random() < 0.25 ? '#fff' : c }); } }
    function ring(x, y, c, r1, w) { rings.push({ x: x, y: y, r: 6, r1: r1 || 70, l: 1, c: c, w: w || 3 }); }
    function floatTxt(x, y, t, c, big) { floats.push({ x: x, y: y, t: t, c: c, l: 1, big: big }); }
    function zoomLines(n, c) { if (reduce) return; for (var i = 0; i < n; i++) { var a = Math.random() * 6.283; streaks.push({ a: a, r: 40 + Math.random() * 60, v: 900 + Math.random() * 900, len: 40 + Math.random() * 110, l: 1, c: c || GL }); } }
    function coinRain(n, sy) { for (var i = 0; i < n; i++) coins.push({ x: Math.random() * W, y: (sy == null ? -20 : sy) - Math.random() * 160, vx: (Math.random() - 0.5) * 120, vy: Math.random() * 120, sp: Math.random() * 6, vs: 8 + Math.random() * 10, r: mob ? 4 + Math.random() * 3 : 5 + Math.random() * 4, b: 0, l: 1 }); }
    function confetti() {
      if (reduce) return; var c = document.createElement('canvas'); c.className = 'bg-cf'; c.width = innerWidth; c.height = innerHeight; document.body.appendChild(c);
      var x = c.getContext('2d'), ps = [], fr = floor.getBoundingClientRect(), cols = ['#FFF8E2', '#F3DFA8', '#D9B36C', '#B98A40', '#FFFFFF', '#E8C987'];
      for (var s = 0; s < 2; s++) for (var i = 0; i < 110; i++) ps.push({ x: s ? innerWidth - 20 : 20, y: fr.top + fr.height * 0.7, vx: (s ? -1 : 1) * (300 + Math.random() * 900), vy: -Math.random() * 1200 - 300, w: 4 + Math.random() * 6, h: 3 + Math.random() * 4, a: Math.random() * 6, va: (Math.random() - 0.5) * 18, c: cols[i % cols.length], l: 1 });
      var last = performance.now();
      (function f(now) { var dt = Math.min(.033, (now - last) / 1000); last = now; x.clearRect(0, 0, c.width, c.height); var any = false;
        ps.forEach(function (p) { p.vy += 1100 * dt; p.vx *= 0.99; p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.va * dt; p.l -= dt * .33; if (p.l > 0 && p.y < c.height + 20) { any = true; x.save(); x.globalAlpha = Math.min(1, p.l * 2); x.translate(p.x, p.y); x.rotate(p.a); x.fillStyle = p.c; x.fillRect(-p.w / 2, -p.h / 2 * Math.abs(Math.cos(p.a * 1.7)), p.w, p.h); x.restore(); } });
        if (any) requestAnimationFrame(f); else c.remove(); })(last);
    }

    // ---- 캔버스 그리기 (전구 · 빛꼬리 · 파편 · 링 · 점수 · 코인 · 스피드 라인) ----
    function draw(dt) {
      var x = cx2; x.setTransform(DPR, 0, 0, DPR, 0, 0); x.clearRect(0, 0, W + 2 * M, H + 2 * M); x.translate(M, M);
      // 전구 (판 둘레, 슬롯머신처럼 도는 불빛)
      var ins = mob ? -9 : -16, pw = W - 2 * ins, ph = H - 2 * ins, per = 2 * (pw + ph), gapB = mob ? 18 : 22, nb = Math.floor(per / gapB);
      var fv = eff.fever > 0, spd = (fv ? 26 : 7) + bulbBoost * 30, strobe = bulbBoost > 0.3 && Math.floor(tAll * 16) % 2 === 0, ph0 = Math.floor(tAll * spd);
      for (var i = 0; i < nb; i++) {
        var d = (i / nb) * per, px, py;
        if (d < pw) { px = ins + d; py = ins; } else if (d < pw + ph) { px = ins + pw; py = ins + d - pw; } else if (d < 2 * pw + ph) { px = ins + pw - (d - pw - ph); py = ins + ph; } else { px = ins; py = ins + ph - (d - 2 * pw - ph); }
        var on = strobe || ((i + ph0) % 4 === 0) || (fv && (i + ph0) % 2 === 0), col = fv || bulbBoost > 0.3 ? RAIN[(i + ph0) % RAIN.length] : (alive <= 6 && mode === 'play' ? RED : '#FFE3A3');
        x.globalAlpha = on ? 0.28 : 0.05; x.fillStyle = col; x.beginPath(); x.arc(px, py, mob ? 4 : 5, 0, 6.283); x.fill();
        x.globalAlpha = on ? 1 : 0.22; x.fillStyle = on ? '#FFF8E2' : col; x.beginPath(); x.arc(px, py, mob ? 1.4 : 1.8, 0, 6.283); x.fill();
      }
      bulbBoost = Math.max(0, bulbBoost - dt * 0.9);
      x.globalAlpha = 1;
      // 스피드 라인 (가운데서 바깥으로)
      var cxm = W / 2, cym = H * 0.55; x.lineCap = 'round';
      for (i = streaks.length - 1; i >= 0; i--) { var s = streaks[i]; s.r += s.v * dt; s.l -= dt * 1.6; if (s.l <= 0) { streaks.splice(i, 1); continue; }
        x.globalAlpha = s.l * 0.3; x.strokeStyle = s.c; x.lineWidth = 1; x.beginPath(); x.moveTo(cxm + Math.cos(s.a) * s.r, cym + Math.sin(s.a) * s.r); x.lineTo(cxm + Math.cos(s.a) * (s.r + s.len), cym + Math.sin(s.a) * (s.r + s.len)); x.stroke(); }
      // 공 빛꼬리
      var sp = speedMul * (eff.slow > 0 ? 0.68 : 1), tl = Math.round(6 + sp * 9);
      balls.forEach(function (b) {
        var hh = b.hist; if (hh.length < 2) return;
        for (var j = 1; j < hh.length && j < tl; j++) { var k = 1 - j / tl, p0 = hh[hh.length - j], p1 = hh[hh.length - j - 1]; if (!p1) break;
          x.globalAlpha = k * 0.75; x.strokeStyle = fv ? RAIN[(j + ph0) % RAIN.length] : (j < 2 ? '#FFF8E2' : GD); x.lineWidth = D * k * 0.95; x.beginPath(); x.moveTo(p0[0], p0[1]); x.lineTo(p1[0], p1[1]); x.stroke(); }
      });
      // 링
      for (i = rings.length - 1; i >= 0; i--) { var r = rings[i]; r.l -= dt * 2.2; r.r += (r.r1 - r.r) * Math.min(1, dt * 9); if (r.l <= 0) { rings.splice(i, 1); continue; } x.globalAlpha = r.l; x.strokeStyle = r.c; x.lineWidth = r.w * r.l; x.beginPath(); x.arc(r.x, r.y, r.r, 0, 6.283); x.stroke(); }
      // 파편
      for (i = parts.length - 1; i >= 0; i--) { var p = parts[i]; p.vy += 900 * dt; p.vx *= 0.985; p.x += p.vx * dt; p.y += p.vy * dt; p.l -= dt; if (p.l <= 0 || p.y > H + 30) { parts.splice(i, 1); continue; } x.globalAlpha = Math.min(1, p.l * 2); x.fillStyle = p.c; x.fillRect(p.x - p.s / 2, p.y - p.s / 2, p.s, p.s); }
      // 코인
      for (i = coins.length - 1; i >= 0; i--) { var c = coins[i]; c.vy += 1300 * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.sp += c.vs * dt;
        if (c.y > H - c.r && c.vy > 0) { if (c.b < 2) { c.vy = -c.vy * 0.42; c.y = H - c.r; c.b++; } else c.l -= dt * 2.5; }
        if (c.b >= 1) c.l -= dt * 0.7; if (c.l <= 0) { coins.splice(i, 1); continue; }
        var sx = Math.abs(Math.cos(c.sp)); x.globalAlpha = Math.min(1, c.l * 2); x.fillStyle = '#B8860B'; x.beginPath(); x.ellipse(c.x, c.y, Math.max(0.6, c.r * sx), c.r, 0, 0, 6.283); x.fill();
        x.fillStyle = YE; x.beginPath(); x.ellipse(c.x, c.y, Math.max(0.4, c.r * sx * 0.78), c.r * 0.78, 0, 0, 6.283); x.fill();
        if (sx > 0.5) { x.fillStyle = '#FFF6C8'; x.beginPath(); x.arc(c.x - c.r * 0.25 * sx, c.y - c.r * 0.3, c.r * 0.22, 0, 6.283); x.fill(); } }
      // 점수 숫자
      x.textAlign = 'center'; x.textBaseline = 'middle';
      for (i = floats.length - 1; i >= 0; i--) { var f = floats[i]; f.l -= dt * 1.25; f.y -= dt * 46; if (f.l <= 0) { floats.splice(i, 1); continue; }
        var sc = f.l > 0.85 ? 1 + (f.l - 0.85) * 4 : 1; x.globalAlpha = Math.min(1, f.l * 2.2); x.font = '800 ' + Math.round((f.big ? (mob ? 17 : 21) : (mob ? 12 : 14)) * sc) + 'px "JetBrains Mono",ui-monospace,monospace';
        x.lineWidth = 3; x.strokeStyle = BG; x.strokeText(f.t, f.x, f.y); x.fillStyle = f.c; x.fillText(f.t, f.x, f.y); }
      x.globalAlpha = 1;
    }

    // ---- 점수 · 배율 ----
    function multOf(c) { return c >= 20 ? 5 : c >= 12 ? 4 : c >= 7 ? 3 : c >= 3 ? 2 : 1; }
    function setMult(m) {
      if (m === mult) return; var up = m > mult; mult = m; mulEl.textContent = '×' + m; mulEl.classList.toggle('on', m > 1); mulEl.classList.toggle('rb', m >= 5); mulEl.style.setProperty('--mc', [CY, CY, CY, LI, MG, YE][m] || YE);
      if (up) { S.mul(m); bulbBoost = Math.max(bulbBoost, 0.6); doFlash(YE, 0.14, 300); pop('×' + m + '!', [CY, CY, CY, LI, MG, YE][m], m >= 5 ? 'rb' : '', 900); if (scw.animate && !reduce) scw.animate([{ transform: 'scale(1.12) rotate(-1.5deg)', filter: 'brightness(1.8)' }, { transform: 'scale(1)', filter: 'none' }], { duration: 380, easing: 'cubic-bezier(.3,1.6,.5,1)' });
        if (mulEl.animate) mulEl.animate([{ transform: 'scale(2.2)', filter: 'brightness(3)' }, { transform: 'scale(1)', filter: 'none' }], { duration: 420, easing: 'cubic-bezier(.3,1.5,.5,1)' }); }
    }
    function addScore(n, x, y, c) {
      score += n; if (x != null) floatTxt(x, y, '+' + fmt(n), c || '#fff', n >= 600);
      if (scw.animate && !reduce) scw.animate([{ transform: 'scale(' + (n >= 1000 ? 1.12 : 1.05) + ')', filter: 'brightness(' + (n >= 1000 ? 2 : 1.4) + ')' }, { transform: 'scale(1)', filter: 'none' }], { duration: n >= 1000 ? 420 : 200 });
      var g = document.createElement('div'); g.className = 'bg-gain'; g.textContent = '+' + fmt(n); if (n >= 1000) g.style.fontSize = (mob ? 28 : 44) + 'px'; scw.appendChild(g);
      if (g.animate) g.animate([{ opacity: 0, transform: 'translate(-50%,-6px) scale(.6)' }, { opacity: 1, transform: 'translate(-50%,8px) scale(1.15)', offset: 0.2 }, { opacity: 1, transform: 'translate(-50%,14px) scale(1)', offset: 0.6 }, { opacity: 0, transform: 'translate(-50%,30px) scale(.9)' }], { duration: 750, easing: 'ease-out' }).onfinish = function () { g.remove(); }; else g.remove();
      if (n >= 1000) bulbBoost = Math.max(bulbBoost, 1.2);
    }

    // ---- 효과 ----
    function applyFx(fx, bx, by) {
      var c = FXC[fx]; S.fx(); pop(FXTXT[fx], fx === 'fever' ? null : c, fx === 'fever' ? 'rb' : ''); doFlash(c, 0.3, 420); shake(5); ring(bx, by, c, mob ? 110 : 170, 4); ring(bx, by, '#fff', mob ? 70 : 110, 2); burst(bx, by, c, 30, 380); bulbBoost = Math.max(bulbBoost, 0.8);
      if (fx === 'wide') { eff.wide = EFFDUR.wide; padW = padW0 * 1.6; pad.classList.add('wide'); }
      else if (fx === 'slow') { eff.slow = EFFDUR.slow; }
      else if (fx === 'fever') { eff.fever = EFFDUR.fever; floor.classList.add('fever'); zoomLines(50); }
      else if (fx === 'bonus') { lives = Math.min(MAXL, lives + 1); drawLives(); var ls = lvBox.querySelectorAll('i'); if (ls[lives - 1]) ls[lives - 1].classList.add('new'); }
      else if (fx === 'multi') {
        var src = balls.filter(function (b) { return !b.onPad; }); if (!src.length) src = balls.slice(0, 1);
        src.slice(0, 3).forEach(function (b) {
          var sp = Math.hypot(b.vx, b.vy) || BASE, a = Math.atan2(b.vy, b.vx);
          [-0.5, 0.5].forEach(function (da) { if (balls.length >= 8) return; var nb = mkBall(b.x, b.y, Math.cos(a + da) * sp, Math.sin(a + da) * sp); putBall(nb); });
        });
      }
    }
    function jackpot(x, y) {
      lastJack = tAll; var bonus = 2000 * mult * (eff.fever > 0 ? 2 : 1);
      S.jack(); pop('JACKPOT!<small>+' + fmt(bonus) + '</small>', null, 'big rb', 1700); doFlash(YE, 0.55, 600); shake(9); bulbBoost = 2.2;
      coinRain(mob ? 40 : 70); zoomLines(70, YE); addScore(bonus, x, y, YE);
      scw.classList.add('hot'); setTimeout(function () { scw.classList.remove('hot'); }, 1600);
    }

    // ---- 벽돌 맞음 ----
    function hitBrick(b, ball) {
      var cx = b.x + b.w / 2, cy = b.y + b.h / 2; b.hp--;
      if (b.hp > 0) { b.el.classList.add('cr'); S.hard(); shake(3); burst(cx, cy, '#fff', 10, 220); ring(cx, cy, b.c, 50); addScore(50 * mult, cx, b.y, '#fff'); freeze = Math.max(freeze, 0.05); return; }
      b.alive = false; alive--; chain++; combo++; setMult(multOf(chain));
      var fv = eff.fever > 0, pts = (b.d.hp ? 250 : b.d.fx ? 300 : 100) * mult * (fv ? 2 : 1);
      addScore(pts, cx, b.y, fv ? RAIN[combo % RAIN.length] : b.c);
      S.brick(chain); burst(cx, cy, b.c, mob ? 14 : 20); ring(cx, cy, b.c, mob ? 48 : 64);
      freeze = Math.max(freeze, 0.026 + Math.min(0.04, chain * 0.003)); shake(1.5 + Math.min(4, chain * 0.25));
      if (b.el.animate) b.el.animate([{ transform: 'scale(1)', filter: 'brightness(1)', opacity: 1 }, { transform: 'scale(1.22)', filter: 'brightness(4)', opacity: 1, offset: 0.3 }, { transform: 'scale(.3)', filter: 'brightness(2)', opacity: 0 }], { duration: 260, fill: 'forwards' });
      setTimeout(function () { b.el.remove(); }, 270);
      if (b.d.href) { var g = document.createElement('a'); g.className = 'bg-g'; g.href = pre + b.d.href; g.innerHTML = (mob && b.d.m ? b.d.m : b.d.t) + ' <span>→</span>'; floor.appendChild(g); b.ghost = g; layout(); setTimeout(function () { g.classList.add('on'); }, 260); }
      var nl = Math.min(4, Math.floor((speedMul - 1) / 0.12 + 1e-6)); speedMul = Math.min(1.55, speedMul + 0.0095);
      var lv2 = Math.min(4, Math.floor((speedMul - 1) / 0.12 + 1e-6));
      recent.push(tAll); recent = recent.filter(function (t) { return tAll - t < 1.0; });
      if (alive === 0) { finale(ball, cx, cy); return; }
      if (b.d.fx) applyFx(b.d.fx, cx, cy);
      else if (recent.length >= 4 && tAll - lastJack > 2.5) jackpot(cx, cy);
      else if (lv2 > nl) { S.speed(); pop('SPEED UP!', OR, '', 900); zoomLines(60, '#fff'); doFlash(OR, 0.18, 300); }
      else if (chain === 15 && tAll - lastJack > 2.5) jackpot(cx, cy);
      else if (chain === 10 || chain === 20 || chain === 30) { pop(chain + ' COMBO!', MG); bulbBoost = Math.max(bulbBoost, 1); }
      if (alive === 1) { S.last(); pop('LAST ONE!', RED, '', 1200); tScale = 0.78; }
      if (alive <= 6) bricks.forEach(function (q) { if (q.alive) q.el.classList.add('dz'); });
    }
    function finale(ball, x, y) {
      mode = 'win'; freeze = 0; tScale = 1; S.boom(); doFlash('#fff', 0.9, 700); shake(14); bulbBoost = 3;
      ['#FFF8E2', '#F3DFA8', '#D9B36C', '#B98A40', IV].forEach(function (c, i) { burst(x, y, c, 30, 300 + i * 90); ring(x, y, c, 80 + i * 70, 4); });
      zoomLines(90, '#fff'); hb.style.opacity = 0;
      setTimeout(function () { win(ball); }, 520);
    }

    // ---- 시작 / 진행 ----
    var raf = 0, last = 0, tStart = 0;
    function slotLocal() { var s = slot.getBoundingClientRect(), f = floor.getBoundingClientRect(); return { x: s.left + s.width / 2 - f.left, y: s.top + s.height / 2 - f.top }; }
    function ready() { mode = 'ready'; chain = 0; setMult(1); var b = balls[0] || mkBall(padX, padY() - R, 0, 0); b.onPad = true; b.vx = b.vy = 0; b.hist = []; say(HINT); }
    function launch() {
      if (mode !== 'ready') return; S.launch();
      balls.forEach(function (b) { if (b.onPad) { var a = (-90 + (Math.random() * 30 - 15)) * Math.PI / 180, sp = BASE * speedMul; b.vx = Math.cos(a) * sp; b.vy = Math.sin(a) * sp; b.onPad = false; } });
      if (!tStart) tStart = performance.now(); mode = 'play'; say('');
    }
    function endEffects() { eff.wide = eff.slow = eff.fever = 0; padW = padW0; pad.classList.remove('wide'); floor.classList.remove('fever'); }
    function lose() {
      lives--; drawLives(); chain = 0; setMult(1); shake(8); doFlash(RED, 0.45, 500); S.lose(); endEffects(); tScale = alive === 1 ? 0.78 : 1;
      if (lives <= 0) { mode = 'over'; hb.style.opacity = 0; S.over(); pop('GAME OVER', RED, 'big', 1800);
        say('SCORE <b>' + fmt(score) + '</b> <button type="button">다시 하기</button>'); msgEl.querySelector('button').onclick = restart; return; }
      pop('앗!', RED); mkBall(padX, padY() - R, 0, 0); ready();
    }
    function win(lastBall) {
      var tm = (performance.now() - tStart) / 1000, tb = Math.max(0, Math.round(200 - tm)) * 50, lb = lives * 1000, total = score + tb + lb;
      var nb = total > best; if (nb) { best = total; try { localStorage.setItem(KEY, String(total)); } catch (e) {} }
      pop(nb ? 'NEW RECORD!' : 'CLEAR!', null, 'big rb', 2200); confetti(); coinRain(mob ? 60 : 110); S.win(); endEffects();
      say('');
      // 보너스 합산: 숫자판이 한 번 더 굴러감
      setTimeout(function () { addScore(tb, W / 2, H * 0.4, YE); say('TIME BONUS <b>+' + fmt(tb) + '</b>'); S.ui(); }, 1300);
      setTimeout(function () { addScore(lb, W / 2, H * 0.4, CY); say('BONUS ×' + lives + ' <b>+' + fmt(lb) + '</b>'); S.ui(); }, 2200);
      setTimeout(function () { showBest(); say('SCORE <b>' + fmt(total) + '</b>' + (nb ? ' · 최고 기록!' : '') + ' <button type="button">다시 하기</button>'); msgEl.querySelector('button').onclick = restart; bulbBoost = 2; }, 3200);
      var keep = lastBall && balls.indexOf(lastBall) >= 0 ? lastBall : balls[0];
      balls.slice().forEach(function (b) { if (b !== keep) killBall(b); });
      if (!keep) { slot.classList.add('on'); return; }
      var s = slotLocal(), x0 = keep.x, y0 = keep.y, T = 0.9, st0 = performance.now(), apex = Math.min(y0, s.y) - 120, yc = 2 * apex - 0.5 * (y0 + s.y);
      (function fly(now) { var t = Math.min(1, (now - st0) / 1000 / T), u = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        keep.x = x0 + (s.x - x0) * u; keep.y = (1 - t) * (1 - t) * y0 + 2 * t * (1 - t) * yc + t * t * s.y; putBall(keep); keep.hist.push([keep.x, keep.y]); if (keep.hist.length > 30) keep.hist.shift();
        if (t < 1) requestAnimationFrame(fly); else { killBall(keep); slot.classList.add('on'); ring(s.x, s.y, GD, 60); burst(s.x, s.y, GD, 24); } })(st0);
    }
    function restart() {
      S.ui(); balls.slice().forEach(killBall); bricks.forEach(function (b) { if (b.ghost) b.ghost.remove(); b.el.remove(); });
      floor.querySelectorAll('.bg-g').forEach(function (g) { g.remove(); });
      lives = 3; score = 0; disp = 0; setReel(0); tStart = 0; speedMul = 1; alive = LIST.length; chain = combo = 0; tScale = 1; recent = []; endEffects(); setMult(1);
      hb.style.opacity = 0; drawLives(); slot.classList.remove('on'); build(); padX = padTarget = W / 2; putPad(); mkBall(padX, padY() - R, 0, 0); ready();
    }

    // ---- 타이머 (효과 · 심장 · 피버 틱 · 숫자판) ----
    function timers(dt) {
      tAll += dt;
      ['wide', 'slow', 'fever'].forEach(function (k) { if (eff[k] > 0) { eff[k] -= dt; if (eff[k] <= 0) { eff[k] = 0; if (k === 'wide') { padW = padW0; pad.classList.remove('wide'); } if (k === 'fever') floor.classList.remove('fever'); } } });
      var gk = eff.fever > 0 ? 'fever' : eff.wide > 0 ? 'wide' : eff.slow > 0 ? 'slow' : '';
      if (gk) { var gw = padW * (eff[gk] / EFFDUR[gk]); gauge.style.opacity = 1; gauge.style.background = FXC[gk]; gauge.style.boxShadow = '0 0 8px ' + FXC[gk]; gauge.style.width = gw + 'px'; gauge.style.transform = 'translateX(' + (padX - gw / 2) + 'px)'; } else gauge.style.opacity = 0;
      if (eff.fever > 0) { tickT -= dt; if (tickT <= 0) { tickT = 0.125; S.tick(); } }
      // 심장박동: 6장 이하
      if (mode === 'play' && alive <= 6) { beatT -= dt; var per = alive <= 1 ? 0.5 : alive <= 3 ? 0.65 : 0.85;
        if (beatT <= 0) { beatT = per; S.beat(); if (hb.animate && !reduce) hb.animate([{ opacity: 0 }, { opacity: 1, offset: 0.1 }, { opacity: 0.2, offset: 0.3 }, { opacity: 0.8, offset: 0.42 }, { opacity: 0 }], { duration: per * 1000 * 0.9 }); } }
      // 숫자판: 슬롯처럼 따라 올라감
      if (disp < score) { dispT -= dt; if (dispT <= 0) { dispT = 0.06; disp = Math.min(score, disp + Math.max(10, Math.ceil((score - disp) * 0.35))); setReel(disp); } }
    }

    // ---- 물리 ----
    function step(dt) {
      if (mode === 'intro') return;
      padX += (padTarget - padX) * Math.min(1, dt * 20); padX = Math.max(padW / 2, Math.min(W - padW / 2, padX)); putPad();
      var slowK = eff.slow > 0 ? 0.68 : 1;
      for (var i = balls.length - 1; i >= 0; i--) {
        var b = balls[i];
        if (b.onPad) { b.x = padX; b.y = padY() - R; putBall(b); b.hist = []; continue; }
        if (mode !== 'play') continue;
        var sp = BASE * speedMul * slowK, cur = Math.hypot(b.vx, b.vy) || 1; b.vx *= sp / cur; b.vy *= sp / cur;
        var n = Math.max(1, Math.ceil(sp * dt / (R * 0.8))), h = dt / n, gone = false;
        for (var k = 0; k < n && !gone; k++) {
          b.x += b.vx * h; b.y += b.vy * h;
          if (b.x < R) { b.x = R; b.vx = Math.abs(b.vx); } if (b.x > W - R) { b.x = W - R; b.vx = -Math.abs(b.vx); }
          if (b.y < R + TOP - 10) { b.y = R + TOP - 10; b.vy = Math.abs(b.vy); }
          var py = padY();
          if (b.vy > 0 && b.y + R >= py && b.y + R <= py + PADH + 12 && b.x >= padX - padW / 2 - R && b.x <= padX + padW / 2 + R) {
            var off = Math.max(-1, Math.min(1, (b.x - padX) / (padW / 2))), a = (-90 + off * 62) * Math.PI / 180;
            b.vx = Math.cos(a) * sp; b.vy = Math.sin(a) * sp; b.y = py - R; chain = 0; setMult(1); S.pad();
            pad.classList.add('hitf'); setTimeout(function () { pad.classList.remove('hitf'); }, 70); ring(b.x, py, GD, 26, 2);
          }
          if (b.y - R > H + 4) { gone = true; break; }
          for (var j = 0; j < bricks.length; j++) {
            var q = bricks[j]; if (!q.alive) continue;
            var nx = Math.max(q.x, Math.min(b.x, q.x + q.w)), ny = Math.max(q.y, Math.min(b.y, q.y + q.h)), dx = b.x - nx, dy = b.y - ny;
            if (dx * dx + dy * dy > R * R) continue;
            if (Math.abs(dx) > Math.abs(dy)) { b.vx = dx > 0 ? Math.abs(b.vx) : -Math.abs(b.vx); b.x = dx > 0 ? q.x + q.w + R : q.x - R; }
            else { b.vy = dy > 0 ? Math.abs(b.vy) : -Math.abs(b.vy); b.y = dy > 0 ? q.y + q.h + R : q.y - R; }
            if (Math.abs(b.vy) < sp * 0.22) b.vy = (b.vy < 0 ? -1 : 1) * sp * 0.22;
            hitBrick(q, b); break;
          }
          if (mode !== 'play') break;
        }
        if (gone) { killBall(b); if (!balls.length && mode === 'play') lose(); continue; }
        putBall(b); b.hist.push([b.x, b.y]); if (b.hist.length > 30) b.hist.shift();
      }
    }
    function loop(now) {
      var dt = Math.min(0.033, (now - last) / 1000); last = now;
      if (!document.hidden) { if (freeze > 0) freeze -= dt; else step(dt * tScale); timers(dt); draw(dt); }
      raf = requestAnimationFrame(loop);
    }

    // ---- 조작 ----
    window.addEventListener('mousemove', function (e) { var r = floor.getBoundingClientRect(); padTarget = e.clientX - r.left; });
    floor.addEventListener('mousedown', function (e) { if (e.target.closest && e.target.closest('a,button')) return; launch(); });
    window.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { padTarget = padX - 100; e.preventDefault(); } else if (e.key === 'ArrowRight') { padTarget = padX + 100; e.preventDefault(); }
      else if (e.key === ' ') { launch(); e.preventDefault(); }
    });
    var tmove = function (e) { var r = floor.getBoundingClientRect(), t = e.touches[0]; padTarget = t.clientX - r.left; if (e.cancelable) e.preventDefault(); };
    floor.addEventListener('touchstart', function (e) { if (e.target.closest && e.target.closest('a,button')) return; tmove(e); if (mode === 'ready') launch(); }, { passive: false });
    floor.addEventListener('touchmove', tmove, { passive: false });
    window.addEventListener('resize', function () { fitH(); layout(); });

    // ---- 인트로: 제목 끝 마침표에 잠깐 앉았다가 → 떨어져 바닥 선에서 통통 → 선이 줄어들며 바가 됨 ----
    build(); drawLives(); layout(); padX = padTarget = W / 2; putPad(); say('');
    last = performance.now(); raf = requestAnimationFrame(loop);
    var s0 = slotLocal(), intro = mkBall(s0.x, s0.y, 0, 0); putBall(intro);
    var G = 2000, ivx = 0, ivy = 0, iph = 'perch', itt = 0, ilast = performance.now(), cxl = 0;
    pad.style.transition = 'none';
    function lineAt(k) { var w = W - (W - padW0) * k; pad.style.width = w + 'px'; pad.style.height = (1 + (PADH - 1) * k) + 'px'; pad.style.transform = 'translateX(' + ((cxl - padW0 / 2) * k).toFixed(1) + 'px)'; }
    lineAt(0);
    (function introLoop(now) {
      var h = Math.min(0.033, (now - ilast) / 1000); ilast = now; itt += h;
      if (iph === 'perch') { if (itt > (reduce ? 0.2 : 0.9)) { iph = 'drop'; itt = 0; ivx = 40; ivy = -130; } }
      else if (iph === 'drop') {
        ivy += G * h; intro.x += ivx * h; intro.y += ivy * h;
        var ly = H - 1 - R;
        if (ivy > 0 && intro.y >= ly) { intro.y = ly; ring(intro.x, ly, GD, 30, 2);
          if (ivy > 200) { ivy = -ivy * 0.38; ivx *= 0.6; }
          else { ivy = ivx = 0; cxl = Math.max(padW0 / 2, Math.min(W - padW0 / 2, intro.x)); iph = 'shrink'; itt = 0; } }
      } else if (iph === 'shrink') {
        var u = Math.min(1, itt / 0.6), e = 1 - Math.pow(1 - u, 3); lineAt(e);
        intro.x += (cxl - intro.x) * Math.min(1, h * 12); intro.y = H - 1 - R - (PADH - 1) * e;
        if (u >= 1) { pad.style.height = ''; pad.style.transition = ''; padX = padTarget = cxl; putPad(); ready(); return; }
      }
      putBall(intro); requestAnimationFrame(introLoop);
    })(ilast);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 60); }); else setTimeout(init, 60);
})();
