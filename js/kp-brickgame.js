/* 날리지포인트 F — 숨은 게임: 네온 벽돌깨기 (게임 모드 전용 엔진, 404.html?game=1)
   - 네온 모드: 배경이 어두워지고 벽돌은 줄마다 다른 네온 컬러 (PC 10×6 = 60장 · 모바일 6×8 = 48장)
   - 슬롯머신 점수판: 숫자가 릴처럼 굴러감 · 연속으로 깰수록 배율 ×2 ×3 ×4 ×5 · 한 번에 와르르 깨면 BRILLIANT(빛줄기 + 별가루)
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
  if (/[?&]reset=1(&|$)/.test(location.search)) {   // 최고 기록 지우기: 주소에 &reset=1 (한 번 지우고 주소에서 뺌)
    try { localStorage.removeItem('kpgame:score'); history.replaceState(null, '', location.pathname + location.search.replace(/([?&])reset=1&?/, '$1').replace(/[?&]$/, '') + location.hash); } catch (e) {}
  }
  var BG = '#0B0F1A', CY = '#13B5EA', GD = '#13B5EA', GL = '#FFFFFF', IV = '#FFFFFF', MG = '#E6EBF2', YE = '#E6EBF2', LI = '#E6EBF2', PU = '#E6EBF2', OR = '#E6EBF2', SA = '#E6EBF2', AQ = '#E6EBF2', RED = '#E0435E';
  var ROWC = ['#FF4F9A', '#A25BFF', '#3D74FF', '#12B4FF', '#0FD8D0', '#19DB84', '#0FD8D0', '#12B4FF'], GOLD = '#FFB21E', ICE = '#A9DFFF';   // 보석: 핑크 투어멀린 · 자수정 · 사파이어 · 아쿠아마린 · 터키석 · 에메랄드 / 효과 = 토파즈 / 두 번 = 다이아몬드
  var GEMURL = (document.currentScript && document.currentScript.src || 'js/x').replace(/js\/[^\/]*$/, 'assets/game-gem.webp');
  var RAIN = ['#FFFFFF', '#BDEBFA', '#13B5EA', '#7FD8F5'];
  var LIST = [
    { t: 'DEVELOPER', m: 'DEV', href: 'developer.html' }, { t: 'INSIGHT', href: 'insight.html' }, { t: 'PORTFOLIO', m: 'WORKS', href: 'portfolio.html' }, { t: 'COMPANY', href: 'company.html' },
    { t: 'CONTACT', href: 'contact.html', hp: 2 }, { t: 'LEGACY' }, { t: 'SOC' }, { t: 'CONNECTED CAR', m: 'CAR', hp: 2 },
    { t: 'AUTOMATION', m: 'AUTO', fx: 'bonus' }, { t: 'AI', fx: 'wide' }, { t: 'SI' }, { t: 'CLOUD', fx: 'slow' }, { t: 'UX' }, { t: 'UI' }, { t: 'API' }, { t: 'DB' },
    { t: 'LLM' }, { t: 'RAG' }, { t: 'MCP' }, { t: 'AI AGENT', m: 'AGENT', fx: 'multi' }, { t: 'PROMPT', fx: 'fever' }, { t: 'CHATBOT' }, { t: 'VECTOR DB', m: 'VECTOR' }, { t: 'FINE-TUNING', m: 'TUNING' },
    { t: 'WEBRTC' }, { t: 'RCS' }, { t: 'OTA' }, { t: 'SDK' }, { t: 'VIDEO CALL', m: 'VIDEO' }, { t: 'SMS' }, { t: '5G' }, { t: 'IOT' },
    { t: 'PLANNING', m: 'PLAN' }, { t: 'DESIGN' }, { t: 'CODING' }, { t: 'DATA', fx: 'multi' }, { t: 'DASHBOARD', m: 'BOARD' }, { t: 'BACK OFFICE', m: 'ADMIN' }, { t: 'APP' }, { t: 'WEB' },
    { t: 'OPERATION', m: 'OPS', fx: 'bonus' }, { t: 'QA' }, { t: 'DEVOPS' }, { t: 'DEPLOY', fx: 'wide' }, { t: 'CMS' }, { t: 'MAINTENANCE', m: 'CARE' }, { t: 'TEST' }, { t: 'MONITORING', m: 'MONITOR' }
  ];
  var FXTXT = { wide: 'WIDE BAR!', slow: 'SLOW~', multi: 'MULTI BALL!', fever: 'FEVER ×2', bonus: 'BONUS +1' };
  var FXC = { wide: GL, slow: GL, multi: GL, fever: GL, bonus: GL };
  var KEY = 'kpgame:score', SKEY = 'kpgame:sound', TLIM = 200, TPT = 2500, SMAX = 8999990;
  // 판 구성: PLAN → BUILD → MAINTENANCE (공 속도 · 바 길이 · 제한 시간 · 단단한 벽돌 · 빈칸 · 효과 벽돌 줄이기)
  var STAGES = [
    { name: 'PLAN', spd: 0.94, pad: 1.13, t: 200, hard: 0, holes: false, wall: false, dropFx: [] },
    { name: 'BUILD', spd: 1.11, pad: 0.96, t: 190, hard: 3, holes: true, wall: false, dropFx: [], note: '공 속도 ↑ · 바 길이 ↓ · 단단한 벽돌 ↑' },
    { name: 'MAINTENANCE', spd: 1.14, pad: 0.92, t: 180, hard: 2, holes: false, wall: true, dropFx: ['multi'], note: '공 속도 ↑↑ · 바 길이 ↓↓ · 단단한 벽 등장' }
  ];   // 제한 시간(초) · 남은 1초당 점수
  function rgba(h, a) { var n = parseInt(h.slice(1), 16); return 'rgba(' + (n >> 16) + ',' + (n >> 8 & 255) + ',' + (n & 255) + ',' + a + ')'; }
  function fmt(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  // ================= 사운드 (합성) =================
  var AC = null, master = null, wet = null, sndOn = true, nbuf = null;
  try { sndOn = localStorage.getItem(SKEY) !== '0'; } catch (e) {}
  function ac() {
    if (!sndOn) return null;
    try {
      if (!AC) { var C = window.AudioContext || window.webkitAudioContext; if (!C) return null; AC = new C();
        var comp = AC.createDynamicsCompressor(); comp.threshold.value = -16; comp.ratio.value = 5; comp.connect(AC.destination);
        master = AC.createGain(); master.gain.value = 0.85; master.connect(comp);
        // 홀 잔향 느낌: 짧은 딜레이 두 갈래 + 로우패스
        wet = AC.createGain(); wet.gain.value = 0.22; var lp = AC.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3200; wet.connect(lp);
        [0.083, 0.131].forEach(function (dt) { var d = AC.createDelay(1), fb = AC.createGain(); d.delayTime.value = dt; fb.gain.value = 0.38; lp.connect(d); d.connect(fb); fb.connect(d); d.connect(master); });
        nbuf = AC.createBuffer(1, AC.sampleRate * 0.8, AC.sampleRate); var d0 = nbuf.getChannelData(0); for (var i = 0; i < d0.length; i++) d0[i] = Math.random() * 2 - 1; }
      if (AC.state === 'suspended') AC.resume();
    } catch (e) { return null; }
    return AC;
  }
  // 모바일은 touchstart로는 소리가 안 열림 → 실제 사용자 동작(pointerup·touchend·keydown) 때 깨워둠
  ['pointerdown', 'pointerup', 'touchend', 'keydown'].forEach(function (ev) { window.addEventListener(ev, function () { if (sndOn) { var a = ac(); if (a && a.state !== 'running') a.resume(); } }, { passive: true, capture: true }); });
  function out(g, rev) { g.connect(master); if (rev !== false) g.connect(wet); }
  var VC = []; function voice() { if (AC) VC = VC.filter(function (e) { return e > AC.currentTime; }); return VC.length; }   // 지금 울리는 음 수 (한꺼번에 많이 깨질 때 소리 때문에 버벅이지 않게)
  // 벨/차임: 사인 배음 + 지수 감쇠
  function bell(f, dur, vol, when, parts) {
    var a = ac(); if (!a || voice() > 26) return; var t = a.currentTime + (when || 0), g = a.createGain(); parts = parts || [[1, 1], [2, 0.32], [3.01, 0.12], [4.2, 0.06]]; if (VC.length > 12) parts = parts.slice(0, 2); VC.push(t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.2, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + dur); out(g);
    parts.forEach(function (pp) {
      var o = a.createOscillator(), og = a.createGain(); o.type = 'sine'; o.frequency.value = f * pp[0]; og.gain.value = pp[1];
      o.connect(og); og.connect(g); o.start(t); o.stop(t + dur + 0.05); });
  }
  function tone(f, dur, type, vol, when, to, dry) {
    var a = ac(); if (!a) return; var t = a.currentTime + (when || 0), o = a.createOscillator(), g = a.createGain();
    o.type = type || 'sine'; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol || 0.2, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); out(g, !dry); o.start(t); o.stop(t + dur + 0.03);
  }
  function hiss(dur, vol, f0, f1, when) {
    var a = ac(); if (!a) return; var t = a.currentTime + (when || 0), s = a.createBufferSource(), bp = a.createBiquadFilter(), g = a.createGain();
    s.buffer = nbuf; bp.type = 'bandpass'; bp.Q.value = 0.8; bp.frequency.setValueAtTime(f0, t); bp.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + dur * 0.3); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    s.connect(bp); bp.connect(g); out(g); s.start(t); s.stop(t + dur + 0.03);
  }
  // 펜타토닉 (C D E G A) — 연속으로 깰수록 한 칸씩 올라감
  var SCALE = [523, 587, 659, 784, 880, 1047, 1175, 1319, 1568, 1760, 2093, 2349, 2637, 3136];
  var GLASS = [[1, 1], [2.756, 0.25], [5.404, 0.08]];
  var S = {
    pad: function () { tone(196, 0.16, 'sine', 0.32, 0, 150, true); bell(392, 0.18, 0.05, 0.005); },
    brick: function (c) { var n = SCALE[Math.min(SCALE.length - 1, c - 1)]; bell(n, 0.55, 0.16); bell(n * 1.5, 0.35, 0.04, 0.02); },
    hard: function () { bell(220, 0.5, 0.2, 0, GLASS); bell(330, 0.35, 0.08, 0.01, GLASS); hiss(0.06, 0.08, 4000, 2500); },
    fx: function () { [784, 988, 1175, 1568, 1976, 2349].forEach(function (f, i) { bell(f, 0.7, 0.09, i * 0.055); }); },
    mul: function (m) { var b = 1047 * Math.pow(1.122, m - 2); bell(b, 0.9, 0.14); bell(b * 1.25, 0.9, 0.1, 0.07); bell(b * 1.5, 1.1, 0.1, 0.14); },
    jack: function () {   // BRILLIANT: 하프 글리산도 + 반짝임
      [523, 659, 784, 1047, 1319, 1568, 2093, 2637, 3136].forEach(function (f, i) { bell(f, 1.1, 0.08, i * 0.045); });
      for (var k = 0; k < 14; k++) bell(2600 + Math.random() * 2200, 0.35, 0.03, 0.4 + k * 0.07, [[1, 1]]);
      tone(131, 1.4, 'sine', 0.18, 0.05);
    },
    speed: function () { hiss(0.55, 0.14, 300, 2600); tone(220, 0.5, 'sine', 0.06, 0, 660); },
    lose: function () { tone(440, 0.7, 'sine', 0.2, 0, 165); tone(330, 0.8, 'sine', 0.12, 0.08, 110); },
    beat: function () { tone(70, 0.16, 'sine', 0.7, 0, 55, true); tone(60, 0.18, 'sine', 0.5, 0.17, 48, true); },
    launch: function () { tone(392, 0.25, 'sine', 0.12, 0, 784); bell(1568, 0.3, 0.05, 0.12); },
    tick: function () { bell(3136, 0.12, 0.025, 0, [[1, 1]]); },
    last: function () { [1760, 1760, 1760].forEach(function (f, i) { bell(f, 0.3, 0.1, i * 0.16, [[1, 1], [2, 0.2]]); }); },
    boom: function () { hiss(1.2, 0.25, 1200, 150); tone(65, 1.2, 'sine', 0.6, 0, 40, true); bell(523, 1.6, 0.1, 0.05); bell(784, 1.6, 0.08, 0.05); },
    win: function () { [523, 659, 784, 1047].forEach(function (f, i) { bell(f, 1.2, 0.12, 0.5 + i * 0.13); }); [1047, 1319, 1568, 2093].forEach(function (f) { bell(f, 2.2, 0.07, 1.1); }); },
    over: function () { [659, 523, 440, 330].forEach(function (f, i) { bell(f, 0.9, 0.12, i * 0.24); }); },
    ui: function () { bell(1319, 0.35, 0.09); bell(1976, 0.45, 0.07, 0.07); },
    bonus: function (k) { var b = 1047 * Math.pow(1.189, k); bell(b, 0.6, 0.15); bell(b * 1.5, 0.7, 0.08, 0.05); bell(b * 2, 0.5, 0.05, 0.1); },
    brk: function () { tone(220, 0.6, 'sine', 0.16, 0, 1760); hiss(0.5, 0.12, 600, 5200); [1047, 1319, 1568, 2093, 2637].forEach(function (f, i) { bell(f, 1.1, 0.1, 0.18 + i * 0.06); }); tone(65, 0.5, 'sine', 0.55, 0.16, 45, true); },
    ceil: function () { bell(2349 + Math.random() * 600, 0.18, 0.05, 0, [[1, 1], [2.4, 0.2]]); tone(140, 0.1, 'sine', 0.18, 0, 90, true); },
    kick: function (c) { tone(95, 0.14, 'sine', Math.min(0.55, 0.2 + c * 0.012), 0, 48, true); },
    count: function () { bell(2637, 0.07, 0.018, 0, [[1, 1]]); },
    pop: function () { var a = ac(); if (!a) return; for (var k = 0; k < 3; k++) bell(1800 + Math.random() * 1600, 0.3, 0.035, k * 0.05, [[1, 1]]); hiss(0.25, 0.05, 2000, 6000); }
  };

  function init() {
    var floor = document.getElementById('nf-floor'), home = document.getElementById('nf-home'), logo = document.querySelector('.f-top-l img');
    if (!floor || !home || !logo || !logo.complete || !logo.getBoundingClientRect().width) return setTimeout(init, 80);
    // 공은 로고의 점에서 나와서, 클리어하면 로고의 점으로 돌아감 (그동안 로고의 점 자리는 비어 있음)
    var slot = document.createElement('i'); slot.className = 'bg-slot'; document.body.appendChild(slot);
    function placeSlot() { var r = logo.getBoundingClientRect(), x0 = r.left + r.width * 0.124, x1 = r.left + r.width * 0.198, y0 = r.top + r.height * 0.005, y1 = r.top + r.height * 0.392, d = Math.min(x1 - x0, y1 - y0) + 2;
      slot.style.left = (x0 + x1) / 2 - d / 2 + window.scrollX + 'px'; slot.style.top = (y0 + y1) / 2 - d / 2 + window.scrollY + 'px'; slot.style.width = slot.style.height = d + 'px'; }
    placeSlot();
    var pre = /\/f-[a-z0-9]+\.html$/.test(location.pathname) || /f-404\.html/.test(location.pathname) ? 'f-' : '';
    var mob = window.innerWidth <= 640;
    // 벽돌 사이·위쪽에 공이 지나갈 틈을 둠 (틈으로 파고들면 위에서 와르르)
    if (!mob) {   // PC는 10칸×6줄: 맨 윗줄에 2장, 나머지에 10장 추가 · 늘어난 만큼 제한 시간↑
      LIST.splice(8, 0, { t: 'PLATFORM' }, { t: 'UPGRADE' });
      ['PUBLISHING', 'RESPONSIVE', 'ACCESSIBILITY', 'INFRA', 'SECURITY', 'SPEECH AI', 'OCR', 'OSS', 'BSS', 'ESIM'].forEach(function (t) { LIST.push({ t: t }); });
      STAGES[0].t = TLIM = 240; STAGES[1].t = 230; STAGES[2].t = 220;
    }
    var PK = mob ? 1 : 0.8;   // PC는 벽돌이 25% 늘어 장당 점수를 낮춤 (총점 수준 유지)
    var COLS = mob ? 6 : 10, GAP = mob ? 10 : 14, GAPY = mob ? 9 : 12, BH = mob ? 20 : 25, TOP = mob ? 116 : 120, CEIL = mob ? 150 : 140, CEIL0 = CEIL, GAPY0 = GAPY;
    var st = document.createElement('style');
    var GT = 'background:linear-gradient(180deg,#FFFFFF 0%,#FFFFFF 36%,#BDEBFA 60%,#DDF3FB 100%);-webkit-background-clip:text;background-clip:text;color:transparent';
    var GB = 'linear-gradient(180deg,#FFFFFF 0%,#FFFFFF 45%,#FFFFFF 56%,#FFFFFF 100%)';
    st.textContent =
      '.nf-floor{border-bottom-color:transparent!important;margin-top:' + (mob ? 16 : 22) + 'px!important;position:relative;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:none;-webkit-tap-highlight-color:transparent}' +
      '.nf-a{margin-top:' + (mob ? 22 : 26) + 'px!important}' +
      // HUD
      '.bg-hud{position:absolute;left:0;right:0;top:0;display:flex;align-items:center;justify-content:space-between;font-family:Pretendard,system-ui,sans-serif;color:' + IV + ';pointer-events:none;z-index:7' + (mob ? ';flex-wrap:wrap;row-gap:10px' : '') + '}' +
      '.bg-k{font-size:10px;font-weight:600;letter-spacing:.28em;color:' + GD + ';margin-right:10px}' +
      '.bg-lv{display:flex;align-items:center;gap:7px;min-width:' + (mob ? 0 : 220) + 'px}.bg-lv i{width:9px;height:9px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#FFFFFF,' + GD + ' 55%,#0E86B0);box-shadow:0 0 8px rgba(19,181,234,.5);transition:transform .3s,opacity .3s}.bg-lv i.off{opacity:.15;box-shadow:none;transform:scale(.75)}.bg-lv i.new{animation:bgLife .7s cubic-bezier(.3,.7,.3,1)}@keyframes bgLife{0%{transform:scale(2.6);filter:brightness(2)}100%{transform:scale(1)}}' +
      // 전광판: 검은 래커 + 골드 헤어라인 이중 프레임
      '.bg-scw{position:relative;display:flex;align-items:center;gap:' + (mob ? 12 : 18) + 'px;padding:' + (mob ? '16px 14px' : '18px 22px') + ';border-radius:14px;border:1px solid rgba(19,181,234,.7);background:linear-gradient(180deg,#121828,#0B0F1A);box-shadow:0 0 0 4px #0B0F1A,0 0 0 5px rgba(19,181,234,.28),0 20px 50px rgba(0,0,0,.55),0 0 60px rgba(19,181,234,.12);transition:box-shadow .3s' + (mob ? ';order:-1;width:100%;justify-content:center;box-sizing:border-box' : '') + '}' +
      '.bg-scw::before,.bg-scw::after{display:none;content:"";position:absolute;left:18px;right:18px;height:3px;background:radial-gradient(circle,#BDEBFA 1.1px,transparent 1.7px) 0 50%/14px 3px repeat-x;opacity:.75;animation:bgChase 1.2s steps(2) infinite}.bg-scw::before{top:5px}.bg-scw::after{bottom:5px;animation-direction:reverse}@keyframes bgChase{to{background-position-x:14px}}' +
      '.bg-sb{position:absolute;inset:0;border-radius:13px;overflow:hidden;pointer-events:none;z-index:3}.bg-sb i{position:absolute;top:-20%;bottom:-20%;left:-40%;width:30%;background:linear-gradient(100deg,transparent,rgba(255,255,255,.28),transparent);transform:translateX(-100%) skewX(-18deg);opacity:0}' +
      '.bg-scw.hot{box-shadow:0 0 0 4px #0B0F1A,0 0 0 5px ' + GD + ',0 20px 50px rgba(0,0,0,.55),0 0 80px rgba(19,181,234,.45)}.bg-scw.hot .bg-sb i,.fever .bg-sb i{opacity:1;animation:bgSheen 1.1s ease-in-out infinite}@keyframes bgSheen{to{transform:translateX(560%) skewX(-18deg)}}' +
      '.bg-scw .bg-k{writing-mode:vertical-rl;transform:rotate(180deg);margin:0;font-size:' + (mob ? 8 : 9) + 'px}' +
      '.bg-reel{display:flex;gap:' + (mob ? 4 : 4) + 'px;font:600 ' + (mob ? Math.max(30, Math.min(42, Math.floor(((window.innerWidth || 390) - 150) / 4.9))) : 52) + 'px/1 Pretendard,system-ui,sans-serif;font-variant-numeric:tabular-nums;letter-spacing:0}' +
      '.bg-dg{position:relative;width:.74em;height:1.2em;overflow:hidden;border-radius:4px;background:linear-gradient(180deg,#070A12 0%,#141B2D 48%,#0B1020 52%,#070A12 100%);box-shadow:inset 0 0 0 1px rgba(19,181,234,.22),inset 0 8px 10px -6px rgba(255,255,255,.08)}' +
      '.bg-dg::after{content:"";position:absolute;left:0;right:0;top:50%;height:1px;background:rgba(0,0,0,.7)}' +
      '.bg-st{position:absolute;left:0;right:0;top:0;display:flex;flex-direction:column;align-items:center;transition:transform .55s cubic-bezier(.25,1.35,.45,1)}.bg-st span{display:block;width:100%;height:1.2em;line-height:1.2em;text-align:center;' + GT + '}' +
      '.bg-dg.z span{opacity:.13}' +
      '.bg-slot{position:absolute;z-index:3;border-radius:50%;background:' + BG + ';pointer-events:none;transition:opacity .3s}.bg-slot.on{opacity:0}' +
      '.bg-co{display:none;position:absolute;width:14px;height:14px;border:1px solid ' + GD + ';pointer-events:none}.bg-co::after{content:"";position:absolute;width:5px;height:5px;background:' + GL + ';transform:rotate(45deg);box-shadow:0 0 6px rgba(255,255,255,.8)}' +
      '.bg-co.tl{top:-10px;left:-10px;border-right:0;border-bottom:0}.bg-co.tl::after{top:-3px;left:-3px}.bg-co.tr{top:-10px;right:-10px;border-left:0;border-bottom:0}.bg-co.tr::after{top:-3px;right:-3px}' +
      '.bg-co.bl{bottom:-10px;left:-10px;border-right:0;border-top:0}.bg-co.bl::after{bottom:-3px;left:-3px}.bg-co.br{bottom:-10px;right:-10px;border-left:0;border-top:0}.bg-co.br::after{bottom:-3px;right:-3px}' +
      '.bg-rays{position:absolute;left:50%;top:58%;border-radius:50%;pointer-events:none;z-index:6;background:repeating-conic-gradient(from 0deg,rgba(255,255,255,.14) 0deg 3deg,transparent 3deg 15deg);-webkit-mask-image:radial-gradient(circle,#000 0%,rgba(0,0,0,.6) 25%,transparent 62%);mask-image:radial-gradient(circle,#000 0%,rgba(0,0,0,.6) 25%,transparent 62%);will-change:transform,opacity;opacity:0}' +
      '.bg-mul{display:inline-flex;align-items:center;justify-content:center;width:' + (mob ? 50 : 60) + 'px;height:' + (mob ? 50 : 60) + 'px;flex-shrink:0;border-radius:50%;font:700 ' + (mob ? 18 : 21) + 'px/1 Pretendard,system-ui,sans-serif;color:rgba(19,181,234,.35);border:1px solid rgba(19,181,234,.35);box-shadow:inset 0 0 0 3px #0B0F1A,inset 0 0 0 4px rgba(19,181,234,.18);transition:all .25s}' +
      '.bg-mul.on{color:#0B0F1A;background:' + GB + ';border-color:#FFFFFF;box-shadow:inset 0 0 0 3px rgba(255,255,255,.18),0 0 22px rgba(19,181,234,.6)}.bg-mul.rb{background:radial-gradient(circle at 35% 30%,#FFFFFF,#FFFFFF 40%,#BDEBFA);box-shadow:0 0 34px rgba(255,255,255,.9),0 0 70px rgba(19,181,234,.6)}' +
      (mob ? '.bg-gain{display:none}' : '') + '.bg-gain{position:absolute;left:50%;top:100%;font:700 ' + (mob ? 18 : 24) + 'px/1 Pretendard,system-ui,sans-serif;font-variant-numeric:tabular-nums;white-space:nowrap;pointer-events:none;' + GT + ';opacity:0}' +
      '.bg-r{display:flex;align-items:center;gap:10px;min-width:' + (mob ? 0 : 220) + 'px;justify-content:flex-end}.bg-best{font-size:15px;font-weight:700;font-variant-numeric:tabular-nums;' + GT + '}' +
      '.bg-snd{all:unset;pointer-events:auto;cursor:pointer;display:inline-flex;align-items:center;gap:7px;height:30px;padding:0 13px;border-radius:999px;border:1px solid rgba(19,181,234,.5);color:' + GL + ';font:600 10px/1 Pretendard,system-ui,sans-serif;letter-spacing:.2em;transition:background .25s,color .25s,border-color .25s}' +
      '.bg-snd.off:hover{background:#FFFFFF;border-color:#FFFFFF;color:#0B0F1A;animation:none}.bg-snd.on:hover{background:#13B5EA;border-color:#13B5EA;color:#0B0F1A}.bg-snd.off{animation:bgSnd 2.6s ease-in-out infinite}@keyframes bgSnd{50%{box-shadow:0 0 0 5px rgba(19,181,234,.14)}}.bg-snd.on{background:#FFFFFF;border-color:#FFFFFF;color:#0B0F1A}' +
      '.bg-msg{position:absolute;left:50%;transform:translateX(-50%);font-family:Pretendard,system-ui,sans-serif;font-size:' + (mob ? 13 : 15) + 'px;font-weight:500;letter-spacing:.01em;color:' + IV + ';white-space:nowrap;text-align:center;pointer-events:none;z-index:7}.bg-msg em{font-style:normal;color:' + GL + '}' +
      '.bg-msg b{font-weight:700;font-size:1.25em;' + GT + '}.bg-msg button{all:unset;pointer-events:auto;cursor:pointer;display:inline-block;margin-left:' + (mob ? 24 : 26) + 'px;margin-top:' + (mob ? 16 : 0) + 'px;padding:10px 20px;border-radius:999px;background:#FFFFFF;color:#0B0F1A;font-weight:700;letter-spacing:.04em;box-shadow:0 6px 24px rgba(19,181,234,.35);transition:background-color .25s ease,color .25s ease,box-shadow .25s ease}.bg-msg.win{top:auto!important;bottom:' + (mob ? 86 : 72) + 'px;display:flex;flex-direction:column;align-items:center;line-height:1.2;text-shadow:0 2px 14px rgba(5,9,18,.9)}.bg-msg.win span{display:block}.bg-msg.win .w-t{font-size:' + (mob ? 26 : 36) + 'px;font-weight:800;letter-spacing:.06em;margin-right:-.06em;color:#FFFFFF}.bg-msg.win .w-s{margin-top:4px;font-size:' + (mob ? 14 : 17) + 'px;font-weight:500;opacity:.72}.bg-msg.win .w-r{display:flex;align-items:center;justify-content:center;gap:' + (mob ? 10 : 16) + 'px;margin-top:' + (mob ? 14 : 18) + 'px;padding-top:' + (mob ? 12 : 16) + 'px;min-width:' + (mob ? 240 : 340) + 'px;border-top:1px solid rgba(19,181,234,.35)}.bg-msg.win .w-l{font-size:11px;font-weight:700;letter-spacing:.24em;margin-right:-.24em;color:#13B5EA}.bg-msg.win .w-n{font-size:' + (mob ? 30 : 40) + 'px;font-weight:800;letter-spacing:.01em;font-variant-numeric:tabular-nums}.bg-msg.win .w-b{padding:5px 10px;border-radius:999px;background:#13B5EA;color:#0B0F1A;font-size:' + (mob ? 11 : 13) + 'px;font-weight:800;text-shadow:none}.bg-msg.win button{margin:' + (mob ? 18 : 24) + 'px 0 0;padding:' + (mob ? '16px 48px' : '18px 60px') + ';font-size:' + (mob ? 17 : 19) + 'px;text-shadow:none}.bg-msg button:hover{background:#13B5EA;color:#0B0F1A;box-shadow:0 6px 28px rgba(19,181,234,.55)}' +
      // 벽돌: 어두운 래커 + 보석 톤 헤어라인
      '.bg-b{position:absolute;display:flex;align-items:center;justify-content:center;color:#FFFFFF;font:800 ' + (mob ? 8.5 : 10.5) + 'px/1 Pretendard,system-ui,sans-serif;letter-spacing:' + (mob ? '.03em' : '.1em') + ';text-shadow:0 0 3px rgba(5,10,30,.95),0 1px 2px rgba(5,10,30,.9);white-space:nowrap;z-index:2}.bg-b .gm{position:absolute;inset:-12px;background-size:100% 100%;z-index:-1}.bg-b .nr{letter-spacing:' + (mob ? '-.01em' : '.04em') + '}' +
      '.bg-b.t2{color:#0C2744;text-shadow:0 0 3px #FFFFFF,0 0 2px #FFFFFF}' +
      '.bg-b.fx{color:#FFFFFF}' +
      '.bg-b.in{animation:bgIn .5s cubic-bezier(.3,.7,.3,1) both}@keyframes bgIn{0%{opacity:0;transform:translateY(-8px) scale(.96)}100%{opacity:1;transform:none}}' +
      '.bg-b.dz{animation:bgDz .85s ease-in-out infinite}@keyframes bgDz{0%,100%{transform:scale(1)}12%{transform:scale(1.06)}26%{transform:scale(1)}40%{transform:scale(1.03)}}' +
      '.bg-g{position:absolute;box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:4px;border:1px dashed rgba(19,181,234,.4);border-radius:2px;color:' + GL + ';font:600 ' + (mob ? 10 : 12.5) + 'px/1 Pretendard,system-ui,sans-serif;text-decoration:none;white-space:nowrap;opacity:0;transition:opacity .4s,background-color .2s,color .2s;z-index:1}' +
      (mob ? '.bg-g{font-size:9.5px;letter-spacing:-.01em;transition:opacity .4s,left .5s cubic-bezier(.3,.7,.3,1),width .5s cubic-bezier(.3,.7,.3,1)!important}.bg-g span{display:none}.bg-g.wide{font-size:11px;gap:3px}.bg-g.ar span{display:inline}' : '') +
      '.bg-g.on{opacity:1}.bg-g:hover{color:#0B0F1A;background:' + GB + ';border-style:solid;border-color:#FFFFFF}' +
      // 바 · 공
      '.bg-wmb{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:0}.bg-wm{position:absolute;left:0;top:0;pointer-events:none;z-index:0}img.bg-wm{opacity:.11;max-width:none}.bg-ant{position:absolute;left:0;top:0;width:26px;height:16px;transform-origin:13px 12px;pointer-events:none;z-index:0;color:#A9B4C8;will-change:transform}.bg-ant svg{display:block;overflow:visible}.bg-ant .ad{filter:drop-shadow(0 0 3px rgba(19,181,234,.9))}.bg-ant.walk .la,.bg-ant.run .la{animation:bgLeg .22s linear infinite alternate}.bg-ant.walk .lb,.bg-ant.run .lb{animation:bgLeg .22s linear infinite alternate-reverse}.bg-ant.run .la,.bg-ant.run .lb{animation-duration:.08s}.bg-ant.hop .lg{transform:rotate(-24deg)}@keyframes bgLeg{from{transform:rotate(-16deg)}to{transform:rotate(16deg)}}' +
      '.bg-line{position:absolute;left:0;right:0;bottom:0;height:1px;background:linear-gradient(90deg,transparent,rgba(19,181,234,.3),transparent)}' +
      '.bg-pad{position:absolute;left:0;bottom:0;height:4px;background:' + GB + ';border-radius:3px;box-shadow:0 0 14px rgba(19,181,234,.6);will-change:transform,width;z-index:3;transition:width .25s cubic-bezier(.3,.7,.3,1),box-shadow .25s}' +
      '.bg-pad.wide{box-shadow:0 0 22px rgba(255,255,255,.95)}.bg-pad.hitf{background:#FFFFFF}' +
      '.bg-gauge{position:absolute;left:0;bottom:10px;height:1.5px;border-radius:2px;opacity:0;transition:opacity .2s;z-index:3}' +
      '.bg-ball{position:absolute;left:0;top:0;border-radius:50%;background:radial-gradient(circle at 35% 30%,#8FE0FA,' + CY + ' 55%,#0E86B0);box-shadow:0 0 8px 1px rgba(19,181,234,.75),0 0 18px 3px rgba(19,181,234,.3);will-change:transform;z-index:5}' +
      '.bg-ball.gem{display:none}' +   // 다이아몬드 공은 캔버스에 그림
      '.bg-cv{position:absolute;pointer-events:none;z-index:4}' +
      // 팝업: 골드 레터링
      '.bg-pop{position:absolute;left:50%;top:58%;font:800 ' + (mob ? 36 : 60) + 'px/1 Pretendard,system-ui,sans-serif;letter-spacing:-.02em;' + GT + ';filter:drop-shadow(0 3px 9px rgba(0,0,0,.7));white-space:nowrap;pointer-events:none;z-index:8;opacity:0;will-change:transform,opacity}' +
      '.bg-pop.c{background:none;color:var(--pc);filter:drop-shadow(0 0 10px var(--pc))}' +
      '.bg-pop.big{font-size:' + (mob ? 52 : 112) + 'px;letter-spacing:-.03em}' +
      '.bg-pop.rb{background:linear-gradient(105deg,#BDEBFA 0%,#FFFFFF 30%,#FFFFFF 45%,#FFFFFF 60%,#BDEBFA 100%);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent}' +
      '.bg-pop small{display:block;margin-top:.3em;font-size:.3em;font-weight:600;letter-spacing:.12em;text-align:center}' +
      '@keyframes bgHue{to{filter:hue-rotate(360deg)}}' +
      // 전체 화면
      '.bg-fl{visibility:hidden;position:fixed;inset:0;pointer-events:none;z-index:95;opacity:0}' +
      '.bg-hb{position:fixed;inset:0;pointer-events:none;z-index:94;opacity:0;box-shadow:inset 0 0 ' + (mob ? 90 : 160) + 'px ' + (mob ? 16 : 30) + 'px rgba(200,40,70,.5)}' +
      '.bg-cf{position:fixed;inset:0;pointer-events:none;z-index:96}';
    document.head.appendChild(st);

    // 화면 높이: 주소창이 접히고 펴지거나 두 손가락으로 확대해도 변하지 않는 '가장 작은 화면' 높이(svh)만 씀
    // (예전엔 그때마다 판을 다시 만들고 스크롤까지 옮겨서, 모바일에서 게임 중에 화면이 위아래로 흔들렸음)
    var vhEl = document.createElement('div'); vhEl.style.cssText = 'position:fixed;left:0;top:0;width:0;height:100vh;height:100svh;visibility:hidden;pointer-events:none'; document.body.appendChild(vhEl);
    function VH() { return Math.min(window.innerHeight, vhEl.offsetHeight || 1e5); }
    function fitH() {
      var vh = VH();   // 모바일은 아래 버튼 자리를 빼지 않음 — 바가 먼저 보여야 함
      var top = floor.getBoundingClientRect().top + window.scrollY, act = document.querySelector('.nf-a'), ah = mob ? 20 : 34;   // 아래 버튼 자리는 빼지 않고, 테두리 전구(판 밖 9~16px + 빛망울)까지만 여유
      // 화면이 낮으면(노트북) 위쪽 공간·줄 간격·바 위 공간을 조금씩 줄여서 테두리까지 한 화면에 들어오게
      var rowsN = Math.ceil(LIST.length / COLS), PLAY0 = mob ? 140 : 145, avail = vh - top - ah;
      CEIL = CEIL0; GAPY = GAPY0; var PLAY = PLAY0, over0 = TOP + CEIL + rowsN * (BH + GAPY) + PLAY - avail;
      if (over0 > 0) { var cc = Math.min(over0, CEIL0 - (mob ? 104 : 84)); CEIL -= cc; over0 -= cc;
        if (over0 > 0) { var gy = Math.min(Math.ceil(over0 / rowsN), Math.max(0, GAPY0 - (mob ? 8 : 10))); GAPY -= gy; over0 -= gy * rowsN; }
        if (over0 > 0) PLAY -= Math.min(over0, 20); }
      var need = TOP + CEIL + rowsN * (BH + GAPY) + PLAY;
      floor.style.setProperty('height', Math.max(need, Math.min(mob ? 700 : 760, vh - top - ah)) + 'px', 'important');
      var fit = top + floor.offsetHeight + ah <= vh + 2; document.documentElement.style.overflow = fit || mob ? 'hidden' : ''; if (fit && window.scrollY) window.scrollTo(0, 0);   // 한 화면에 다 들어오면 스크롤 없음
    }
    fitH();

    // ---- HUD ----
    var hud = document.createElement('div'); hud.className = 'bg-hud';
    var CLK = '<div class="bg-clk"><span class="bg-ck">TIME</span><b class="bg-tcv"><i></i><s>:</s><i></i><s>:</s><i></i><s>:</s><i></i></b></div>';
    hud.innerHTML = '<div class="bg-lft"><div class="bg-lv"><span class="bg-k">BONUS</span></div><div class="bg-stw"><span class="bg-k">STAGE</span><b class="bg-stg">1<small>/3</small></b></div>' + (mob ? '' : CLK) + '</div>' +
      '<div class="bg-scw"><div class="bg-sb"><i></i></div><span class="bg-k">SCORE</span><div class="bg-reel"></div><b class="bg-mul">×1</b></div>' + (mob ? CLK : '') +
      '<div class="bg-r"><span class="bg-k" style="margin-right:0">' + (mob ? 'BEST' : 'RECORD') + '</span><b class="bg-best">0</b><button type="button" class="bg-snd"></button></div>';
    floor.appendChild(hud); var ts0 = document.createElement('style'); ts0.textContent = '.bg-lft{display:flex;flex-direction:' + (mob ? 'row' : 'column') + ';align-items:' + (mob ? 'center' : 'flex-start') + ';gap:12px;min-width:' + (mob ? 0 : 250) + 'px}.bg-lft .bg-lv{min-width:0}' + (mob ? '' : '.bg-r{min-width:250px!important}@media (min-width:1100px){.bg-hud{display:grid!important;grid-template-columns:1fr auto 1fr}.bg-hud>.bg-lft{justify-self:start}.bg-hud>.bg-r{justify-self:end}}') +
      '.bg-clk{display:inline-flex;align-items:center;gap:' + (mob ? 10 : 12) + 'px;padding:' + (mob ? '9px 16px 9px 12px' : '8px 16px 8px 10px') + ';border-radius:10px;border:1px solid rgba(19,181,234,.5);background:linear-gradient(180deg,#121828,#0B0F1A);box-shadow:0 0 0 3px #0B0F1A,0 0 0 4px rgba(19,181,234,.18),0 0 28px rgba(19,181,234,.1);transition:border-color .3s,box-shadow .3s,opacity .4s' + (mob ? ';order:-1;width:100%;justify-content:center;box-sizing:border-box' : '') + '}' +
      '.bg-ck{writing-mode:vertical-rl;transform:rotate(180deg);font:600 8px/1 Pretendard,system-ui,sans-serif;letter-spacing:.3em;color:' + GD + '}' +
      '.bg-tcv{display:flex;align-items:baseline;font:700 ' + (mob ? 28 : 27) + 'px/1 Pretendard,system-ui,sans-serif;font-variant-numeric:tabular-nums;font-feature-settings:"tnum","case";color:#FFFFFF;text-shadow:0 0 14px rgba(19,181,234,.4);transition:color .3s}' +
      '.bg-tcv i{font-style:normal;transition:color .3s}.bg-tcv i.z{color:rgba(255,255,255,.2);text-shadow:none}.bg-tcv i:last-child{color:rgba(255,255,255,.78)}.bg-tcv s{text-decoration:none;color:rgba(19,181,234,.75);margin:0 1px;animation:bgColon 1s steps(2,end) infinite}.bg-clk.idle .bg-tcv s,.bg-clk.zero .bg-tcv s{animation:none}@keyframes bgColon{50%{opacity:.35}}' +
      '.bg-clk.low{border-color:' + RED + ';box-shadow:0 0 0 3px #0B0F1A,0 0 0 4px rgba(255,90,90,.3),0 0 34px rgba(255,90,90,.35)}.bg-clk.low .bg-ck,.bg-clk.low .bg-tcv s{color:' + RED + '}.bg-clk.low .bg-tcv{color:' + RED + ';text-shadow:0 0 16px rgba(255,90,90,.6)}.bg-clk.low .bg-tcv i:last-child{color:' + RED + '}.bg-clk.low .bg-tcv i.z{color:rgba(255,90,90,.25)}' +
      '.bg-clk.zero .bg-tcv,.bg-clk.zero .bg-tcv i:last-child{color:rgba(255,255,255,.3);text-shadow:none}.bg-clk.zero{border-color:rgba(19,181,234,.25)}.bg-clk.dim{opacity:.25}' + (mob ? '.bg-snd{padding:0 9px!important;gap:0!important}' : ''); ts0.textContent += '.bg-stw{display:flex;align-items:center}.bg-stw .bg-k{margin-right:' + (mob ? 6 : 10) + 'px}.bg-stg{font:700 ' + (mob ? 14 : 15) + 'px/1 Pretendard,system-ui,sans-serif;color:#FFFFFF;font-variant-numeric:tabular-nums}.bg-stg small{font-size:.72em;color:rgba(255,255,255,.4);margin-left:1px}' + (mob ? '.bg-clk{position:relative}.bg-clk .bg-stw{position:absolute;right:14px;top:50%;transform:translateY(-50%);flex-direction:column;align-items:flex-end;gap:5px}.bg-clk .bg-stw .bg-k{margin:0;font-size:8px;letter-spacing:.24em}.bg-clk .bg-stg{font-size:15px}' : '.bg-lft{display:grid!important;grid-template-columns:auto auto;column-gap:22px;row-gap:12px;justify-content:start}.bg-lft .bg-clk{grid-column:1 / span 2;justify-self:start;width:233px;box-sizing:border-box;justify-content:center}'); if (!mob) ts0.textContent += '.bg-lft .bg-lv .bg-k,.bg-lft .bg-stw .bg-k,.bg-r .bg-k{font-size:12px}.bg-lft .bg-lv,.bg-lft .bg-stw{min-height:24px}.bg-r{display:grid!important;grid-template-columns:auto 1fr;align-content:center;align-items:center;column-gap:16px;row-gap:12px;min-width:0!important;width:233px}.bg-r .bg-k{grid-column:1;grid-row:1}.bg-r .bg-snd{grid-column:2;grid-row:1;justify-self:end;height:22px}.bg-r .bg-best{grid-column:1 / span 2;grid-row:2;justify-self:stretch;box-sizing:border-box;height:46.4px;display:flex;align-items:center;justify-content:center;border-radius:10px;border:1px solid rgba(19,181,234,.5);background:linear-gradient(180deg,#121828,#0B0F1A);box-shadow:0 0 0 3px #0B0F1A,0 0 0 4px rgba(19,181,234,.18),0 0 28px rgba(19,181,234,.1);font:700 27px/1 Pretendard,system-ui,sans-serif;font-variant-numeric:tabular-nums;color:#FFFFFF;text-shadow:0 0 14px rgba(19,181,234,.4)}.bg-r .bg-best{padding:0 18px;justify-content:flex-start}.bg-r .bg-best .bg-ck{text-shadow:none}.bg-r .bg-bn{margin:0 auto}.bg-r .bg-best i{font-style:normal}.bg-r .bg-best s{text-decoration:none;margin:0 1px}.bg-r .bg-best i.z{color:rgba(255,255,255,.2);text-shadow:none}.bg-r .bg-best s.z{color:rgba(255,255,255,.2);text-shadow:none}'; document.head.appendChild(ts0); if (mob) { var hs = document.createElement('style'); hs.textContent = '.bg-clk{height:52px;padding:0!important}.bg-clk .bg-ck{position:absolute;left:0;top:50%;width:58px;transform:translateY(-50%);writing-mode:horizontal-tb;text-align:center;font-size:9px;letter-spacing:.24em;text-indent:.24em}.bg-clk .bg-stw{right:0;width:58px;height:30px;align-items:center;justify-content:center;border-left:1px solid rgba(19,181,234,.28)}.bg-clk .bg-stw .bg-k{letter-spacing:.2em;text-indent:.2em}.bg-clk::before{content:"";position:absolute;left:58px;top:11px;height:30px;width:1px;background:rgba(19,181,234,.28)}.bg-clk.big{width:auto;height:auto;padding:15px 22px!important}.bg-clk.big .bg-ck,.bg-clk.big::before{display:none}.bg-r{gap:6px}.bg-r .bg-k{margin-right:4px!important}.bg-lv{gap:6px}.bg-lv .bg-k{margin-right:6px}.bg-best{font-size:14px}'; document.head.appendChild(hs); }   // 모바일: 점수 ×10로 BEST가 길어져 하단 줄 간격만 조임
    var stgEl = hud.querySelector('.bg-stg'), clkEl = hud.querySelector('.bg-clk'), stwEl = hud.querySelector('.bg-stw'); if (mob) clkEl.appendChild(stwEl); var remMs = TLIM * 1000, tmFrozen = false, tmLast = 0, tmSec = TLIM, setClk = mkClock(clkEl.querySelector('.bg-tcv'));
    function mkClock(cv) {   // 00:00:00:00 (시:분:초:1/100초) — 앞쪽 0 자리는 흐리게
      var g = cv.querySelectorAll('i'), prev = -1;
      return function (ms) { var c = Math.max(0, Math.floor(ms / 10)); if (c === prev) return; prev = c;
        var v = [Math.floor(c / 360000), Math.floor(c / 6000) % 60, Math.floor(c / 100) % 60, c % 100], lead = true;
        for (var k = 0; k < 4; k++) { g[k].textContent = (v[k] < 10 ? '0' : '') + v[k]; if (v[k] || k === 3) lead = false; g[k].className = lead && c ? 'z' : ''; } };
    }
    setClk(remMs); clkEl.classList.add('idle'); var lvBox = hud.querySelector('.bg-lv'), reelEl = hud.querySelector('.bg-reel'), mulEl = hud.querySelector('.bg-mul'), scw = hud.querySelector('.bg-scw'), bestEl = hud.querySelector('.bg-best'), sndBtn = hud.querySelector('.bg-snd');
    var msgEl = document.createElement('div'); msgEl.className = 'bg-msg'; floor.appendChild(msgEl);
    var say = function (h) { msgEl.className = 'bg-msg'; msgEl.innerHTML = h; };
    // 연타 카운터: 한 번 받아칠 때까지 깬 개수가 커지며 튐 → 끝나면 그 랠리 점수 정산
    var cmb = document.createElement('div'); cmb.className = 'bg-cmb'; cmb.innerHTML = '<div class="bg-cmb-n"><b>0</b><span>HIT</span></div><em></em>'; floor.appendChild(cmb);
    var cmbFd = null, cmbN = cmb.querySelector('b'), cmbE = cmb.querySelector('em'), cmbOut = 0;
    var cs0 = document.createElement('style'); cs0.textContent = '.bg-cmb{position:absolute;right:' + (mob ? 4 : 10) + 'px;z-index:6;pointer-events:none;text-align:right;opacity:0;transform-origin:100% 50%}' +
      '.bg-cmb-n{display:flex;align-items:baseline;justify-content:flex-end;gap:' + (mob ? 4 : 8) + 'px;transform:skewX(-9deg)}' +
      '.bg-cmb b{font:900 ' + (mob ? 44 : 76) + 'px/.9 Pretendard,system-ui,sans-serif;letter-spacing:-.04em;color:#FFFFFF;font-variant-numeric:tabular-nums;text-shadow:0 0 14px rgba(19,181,234,.85)}' +
      '.bg-cmb span{font:700 ' + (mob ? 12 : 16) + 'px/1 "JetBrains Mono",ui-monospace,monospace;letter-spacing:.3em;color:#13B5EA}' +
      '.bg-cmb.hot b{color:#13B5EA;text-shadow:0 0 14px rgba(189,235,250,.9)}' +
      '.bg-cmb em{display:block;margin-top:8px;font:800 ' + (mob ? 18 : 26) + 'px/1 Pretendard,system-ui,sans-serif;font-style:normal;color:#FFFFFF;text-shadow:0 0 16px rgba(19,181,234,.8);opacity:0}' +
      '.bg-cmb em small{display:block;margin-bottom:6px;font:600 ' + (mob ? 10 : 11) + 'px/1 "JetBrains Mono",ui-monospace,monospace;letter-spacing:.32em;color:#13B5EA}';
    document.head.appendChild(cs0);
    function cmbHit() {
      if (chain < 3) return; if (cmbOut) { clearTimeout(cmbOut); cmbOut = 0; } if (cmbFd) { cmbFd.cancel(); cmbFd = null; } cmbE.style.opacity = 0;
      cmbN.textContent = chain; cmb.style.opacity = 1; cmb.classList.toggle('hot', chain >= 15);
      var k = Math.min(1.6, 1 + chain * 0.025); cmb.style.transform = 'scale(' + k + ')'; if (tAll - cmbT < 0.12) return; cmbT = tAll;
      if (cmb.animate && !reduce) { if (cmbAn) cmbAn.cancel(); cmbAn = cmb.animate([{ transform: 'scale(' + k * 1.4 + ') rotate(' + (Math.random() * 6 - 3) + 'deg)' }, { transform: 'scale(' + k + ')' }], { duration: 200, easing: 'cubic-bezier(.3,1.6,.5,1)' }); }
    }
    function endRally() {
      var c = chain, pts = rallyPts; rallyPts = 0; balls.forEach(function (b) { b.up = 0; }); upN = 0;
      if (c < 3) { cmb.style.opacity = 0; return; }
      cmbE.innerHTML = '<small>RALLY</small>+' + fmt(pts); cmbE.style.opacity = 1;
      if (cmbE.animate && !reduce) cmbE.animate([{ opacity: 0, transform: 'translateY(-8px) scale(1.3)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.3,1.6,.5,1)' });
      if (c >= 8) { S.ui(); bulbBoost = Math.max(bulbBoost, 0.8); }
      cmbOut = setTimeout(function () { if (cmb.animate) { cmbFd = cmb.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 380, fill: 'forwards' }); cmbFd.onfinish = function () { cmb.style.opacity = 0; if (cmbFd) cmbFd.cancel(); cmbFd = null; }; } else cmb.style.opacity = 0; cmbOut = 0; }, c >= 8 ? 1500 : 900);
    }
    var HINT = mob ? '탭해서 <em>발사</em> · 드래그로 바 이동' : '클릭해서 <em>발사</em> · 마우스로 바 이동';
    var best = 0; try { best = parseInt(localStorage.getItem(KEY), 10) || 0; if (!localStorage.getItem('kpgame:x10')) { best *= 10; localStorage.setItem(KEY, String(best)); localStorage.setItem('kpgame:x10', '1'); } if (!localStorage.getItem('kpgame:x5')) { best = Math.min(SMAX, best * 5); localStorage.setItem(KEY, String(best)); localStorage.setItem('kpgame:x5', '1'); } } catch (e) {}   // 점수 단위 ×10 전환: 예전 최고점도 10배로 한 번만 환산
    function showBest(v) {   // PC: TIME처럼 7자리(백만 단위)를 채우고 앞쪽 0은 흐리게
      if (v == null) v = best;
      if (mob) { bestEl.textContent = fmt(v); return; }
      var t = ('0000000' + Math.min(v, 9999999)).slice(-7), h = '', lead = true;
      for (var k = 0; k < 7; k++) { if (t[k] !== '0' || k === 6) lead = false; h += '<i' + (lead ? ' class="z"' : '') + '>' + t[k] + '</i>'; if (k === 0 || k === 3) h += '<s' + (lead ? ' class="z"' : '') + '>,</s>'; }
      bestEl.innerHTML = '<span class="bg-ck">BEST</span><span class="bg-bn">' + h + '</span>';   // 왼쪽 TIME 상자와 같은 구성
    } showBest();
    // 최고 기록 갱신: 넘어서는 순간 BEST 상자가 번쩍 → 빛이 훑고 불꽃이 튐 → 이후 점수를 따라 올라감
    var recBase = best, recOn = false, bestBox = bestEl.parentNode, bestLb = bestBox.querySelector('.bg-k');
    var rs0 = document.createElement('style'); rs0.textContent = '.bg-r{position:relative}.bg-best.rec{position:relative;overflow:hidden;border-color:#13B5EA!important;box-shadow:0 0 0 3px #0B0F1A,0 0 0 4px rgba(19,181,234,.55),0 0 26px rgba(19,181,234,.45)!important}' +
      '.bg-best.rec::after{content:"";position:absolute;top:0;bottom:0;left:-45%;width:40%;background:linear-gradient(100deg,transparent,rgba(189,235,250,.65),transparent);animation:bgSweep 2.4s ease-in-out infinite;pointer-events:none}@keyframes bgSweep{0%{left:-45%}45%,100%{left:110%}}' +
      '.bg-r .bg-k.rec{color:#FFFFFF;text-shadow:0 0 12px #13B5EA,0 0 4px #13B5EA}.bg-spk{position:absolute;width:5px;height:5px;margin:-2.5px 0 0 -2.5px;border-radius:50%;background:#BDEBFA;box-shadow:0 0 8px 2px rgba(19,181,234,.8);pointer-events:none}' +
      '@media (prefers-reduced-motion:reduce){.bg-best.rec::after{display:none}}';
    document.head.appendChild(rs0);
    function record() {
      if (recOn) return; recOn = true; bestEl.classList.add('rec'); bestLb.classList.add('rec'); bestLb.textContent = mob ? 'NEW' : 'NEW BEST'; S.mul(5);
      if (reduce || !bestEl.animate) return;
      bestEl.animate([{ transform: 'scale(1)', filter: 'brightness(1)' }, { transform: 'scale(1.18)', filter: 'brightness(2.2)', offset: 0.3 }, { transform: 'scale(.96)', filter: 'brightness(1.2)', offset: 0.65 }, { transform: 'scale(1)', filter: 'brightness(1)' }], { duration: 720, easing: 'ease-out' });
      var cx = bestEl.offsetLeft + bestEl.offsetWidth / 2, cy = bestEl.offsetTop + bestEl.offsetHeight / 2, hw = bestEl.offsetWidth / 2, hh = bestEl.offsetHeight / 2;
      for (var i = 0; i < 22; i++) (function (k) {
        var a = k / 22 * Math.PI * 2 + Math.random() * 0.25, c = Math.cos(a), d = Math.sin(a), far = 22 + Math.random() * 34, e = document.createElement('i'); e.className = 'bg-spk'; e.style.left = (cx + c * hw * 0.92) + 'px'; e.style.top = (cy + d * hh * 0.92) + 'px'; bestBox.appendChild(e);
        e.animate([{ transform: 'translate(0,0) scale(1.2)', opacity: 1 }, { transform: 'translate(' + (c * far) + 'px,' + (d * far) + 'px) scale(.7)', opacity: 1, offset: 0.6 }, { transform: 'translate(' + (c * far * 1.15) + 'px,' + (d * far * 1.15 + 14) + 'px) scale(0)', opacity: 0 }], { duration: 700 + Math.random() * 400, easing: 'cubic-bezier(.2,.7,.4,1)' }).onfinish = function () { e.remove(); };
      })(i);
    }
    function recordOff() { recBase = best; recOn = false; bestEl.classList.remove('rec'); bestLb.classList.remove('rec'); bestLb.textContent = mob ? 'BEST' : 'RECORD'; showBest(); }
    function drawSnd() { sndBtn.className = 'bg-snd ' + (sndOn ? 'on' : 'off'); sndBtn.innerHTML = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/>' + (sndOn ? '<path d="M16 8.5a5 5 0 010 7M18.5 6a8.5 8.5 0 010 12"/>' : '<path d="M17 9l5 6M22 9l-5 6"/>') + '</svg>' + (mob ? '' : 'SOUND ' + (sndOn ? 'ON' : 'OFF')); sndBtn.setAttribute('aria-label', 'SOUND ' + (sndOn ? 'ON' : 'OFF')); }
    drawSnd();
    sndBtn.addEventListener('click', function (e) { e.stopPropagation(); sndOn = !sndOn; try { localStorage.setItem(SKEY, sndOn ? '1' : '0'); } catch (er) {} drawSnd(); if (sndOn) S.ui(); });
    sndBtn.addEventListener('mousedown', function (e) { e.stopPropagation(); });

    // 슬롯 릴 숫자판 (6자리 — 잘하면 8만 점대도 나옴, 넘치면 999,999에서 멈춤)
    var NDG = 7, dgs = [];
    for (var di = 0; di < NDG; di++) { var dg = document.createElement('div'); dg.className = 'bg-dg z'; var sp = document.createElement('div'); sp.className = 'bg-st'; var h = ''; for (var k = 0; k < 10; k++) h += '<span>' + k + '</span>'; sp.innerHTML = h; dg.appendChild(sp); reelEl.appendChild(dg); dgs.push({ el: dg, st: sp, v: 0 }); }
    var CELL = mob ? 50 : 62;   // 숫자 칸 높이(px, 정수) — 칸 높이와 굴림 거리가 정확히 같아야 숫자마다 높이가 안 어긋남
    function setReel(v) {
      if (recBase > 0 && v > recBase) { showBest(Math.min(Math.round(v), SMAX)); record(); }
      var s = String(Math.min(9999999, Math.round(v))); while (s.length < NDG) s = '0' + s; var lead = true;
      for (var i = 0; i < NDG; i++) { var d = +s[i]; if (d) lead = false; var o = dgs[i]; o.el.classList.toggle('z', lead && i < NDG - 1);
        if (o.v !== d) { o.v = d; o.st.style.transitionDelay = ((NDG - 1 - i) * 0.035) + 's'; o.st.style.transform = 'translateY(' + (-d * CELL) + 'px)'; } }
    }
    setReel(0);
    // 숫자 세로 가운데: 글꼴마다 윗/아랫 여백이 달라서, 실제 '0' 글자 모양을 재서 칸 정중앙에 오도록 보정
    function centerDigits() {
      try {
        // 칸·숫자 줄 높이를 정수 px로 고정 → 몇 번째 숫자든 같은 위치에 섬
        var fz = parseFloat(getComputedStyle(reelEl).fontSize); CELL = Math.round(fz * 1.2);
        dgs.forEach(function (o) { o.el.style.height = CELL + 'px'; [].forEach.call(o.st.children, function (sp) { sp.style.height = sp.style.lineHeight = CELL + 'px'; }); o.st.style.transition = 'none'; o.st.style.transform = 'translateY(' + (-o.v * CELL) + 'px)'; void o.st.offsetWidth; o.st.style.transition = ''; });
        var sp0 = reelEl.querySelector('.bg-st span'), cs = getComputedStyle(sp0), L = CELL;
        var c = document.createElement('canvas').getContext('2d'); c.font = cs.fontWeight + ' ' + fz + 'px ' + cs.fontFamily; var m = c.measureText('0');
        if (m.fontBoundingBoxAscent == null || !m.actualBoundingBoxAscent) return;
        var fA = m.fontBoundingBoxAscent, fD = m.fontBoundingBoxDescent, base = (L - (fA + fD)) / 2 + fA, mid = base - (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2;
        var off = Math.round(L / 2 - mid); dgs.forEach(function (o) { o.st.style.top = off + 'px'; });
      } catch (e) {}
    }
    centerDigits(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(centerDigits); window.addEventListener('resize', centerDigits);

    var flash = document.createElement('div'); flash.className = 'bg-fl'; document.body.appendChild(flash);
    var hb = document.createElement('div'); hb.className = 'bg-hb'; document.body.appendChild(hb);
    var lineEl = document.createElement('div'); lineEl.className = 'bg-line'; floor.appendChild(lineEl);
    // 벽돌 뒤 배경: 회사소개 맨 아래처럼 어두운 '날리지포인트' 글자. 공이 지나가는 자리만 빛에 드러나고, 개미가 글자 위를 걸어 다님
    var WM = { txt: mob ? ['날리지', '포인트'] : ['날리지포인트'], lx: null, ly: 0, ok: false, LR: mob ? 170 : 330 };
    WM.dim = document.createElement('img'); WM.dim.alt = ''; WM.lit = document.createElement('canvas'); WM.dim.className = WM.lit.className = 'bg-wm'; WM.box = document.createElement('div'); WM.box.className = 'bg-wmb'; WM.box.appendChild(WM.dim); WM.box.appendChild(WM.lit); floor.insertBefore(WM.box, floor.firstChild);
    function wmBuild() {
      if (!W || !H) return; var q = Math.min(2, window.devicePixelRatio || 1), c = document.createElement('canvas'), x = c.getContext('2d'), n = WM.txt.length, F = function (z) { x.font = '800 ' + z + 'px Pretendard, sans-serif'; if ('letterSpacing' in x) x.letterSpacing = (-0.065 * z) + 'px'; };
      F(200); var mw = 0; WM.txt.forEach(function (t) { var m = x.measureText(t); mw = Math.max(mw, m.actualBoundingBoxRight + m.actualBoundingBoxLeft); }); var fs = 200 * (W - 4) / mw;
      c.width = Math.round(W * q); c.height = Math.round(H * q); x.setTransform(q, 0, 0, q, 0, 0); F(fs); x.fillStyle = '#fff'; x.textBaseline = 'alphabetic';
      WM.txt.forEach(function (t, k) { var m = x.measureText(t); x.fillText(t, 2 + m.actualBoundingBoxLeft + (W - 4 - m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2, H - (mob ? 34 : 30) - fs * 0.075 - (n - 1 - k) * fs * 0.98); });
      var bb = TOP + CEIL + Math.ceil(LIST.length / COLS) * (BH + GAPY), g0 = x.createLinearGradient(0, bb - 90, 0, bb + 30); g0.addColorStop(0, 'rgba(0,0,0,.7)'); g0.addColorStop(1, 'rgba(0,0,0,1)'); x.globalCompositeOperation = 'destination-in'; x.fillStyle = g0; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'source-over';   // 벽돌 자리에서는 옅게
      WM.src = c; WM.q = q; WM.fs = fs; WM.dim.style.width = W + 'px'; WM.dim.style.height = H + 'px';
      // 한 번 그린 캔버스는 그래픽 메모리가 정리되면 비워질 수 있어서(긴 플레이, 탭 전환), 글자는 이미지로 바꿔 보관
      WM.dim.onload = function () { if (WM.src === c) WM.src = WM.dim; }; WM.dim.src = c.toDataURL();
      var L = WM.LR * 2; WM.lit.width = WM.lit.height = Math.round(L); WM.lit.style.width = WM.lit.style.height = L + 'px'; WM.ok = true; antBuild(c);
    }
    function wmDraw(dt) {   // 공을 따라가는 빛 — 공 둘레만 다시 그려서 가벼움
      if (!WM.ok) return; var b = WM.b; if (!b || balls.indexOf(b) < 0) { b = null; balls.forEach(function (q) { if (!b || (WM.lx != null && Math.hypot(q.x - WM.lx, q.y - WM.ly) < Math.hypot(b.x - WM.lx, b.y - WM.ly))) b = q; }); WM.b = b; } if (!b && (!WM.end || reduce)) { WM.lit.style.opacity = 0; antStep(dt); return; } if (!b) b = wmTour(dt); else WM.lit.style.opacity = 1; var L = WM.LR, k = 1 - Math.exp(-dt * 14); if (WM.lx == null) { WM.lx = b.x; WM.ly = b.y; } WM.lx += (b.x - WM.lx) * k; WM.ly += (b.y - WM.ly) * k;
      var x = WM.lit.getContext('2d'), ox = WM.lx - L, oy = WM.ly - L, g = x.createRadialGradient(L, L, 0, L, L, L); g.addColorStop(0, 'rgba(180,232,248,.58)'); g.addColorStop(0.22, 'rgba(82,182,218,.45)'); g.addColorStop(0.55, 'rgba(38,130,168,.225)'); g.addColorStop(1, 'rgba(19,80,110,0)');
      x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, 2 * L, 2 * L); x.fillStyle = g; x.fillRect(0, 0, 2 * L, 2 * L); x.globalCompositeOperation = 'destination-in'; x.drawImage(WM.src, -ox, -oy, W, H);
      WM.lit.style.transform = 'translate(' + ox.toFixed(1) + 'px,' + oy.toFixed(1) + 'px)'; antStep(dt);
    }
    // 결과 화면이 뜨면: 빛이 왼쪽 끝에서 켜져 '날리지포인트'를 좌우로 천천히 오가며 비춤 (모바일 두 줄은 윗줄·아랫줄을 번갈아)
    function wmTour(dt) {
      if (!WM.et) { WM.et = 0; WM.lx = null; } WM.et += dt; var P = mob ? 8 : 11, base = H - (mob ? 34 : 30) - WM.fs * 0.4, u = (1 - Math.cos(WM.et * 6.2832 / P)) / 2, m = Math.min(WM.LR * 0.35, W * 0.12);
      WM.lit.style.opacity = (0.85 * Math.min(1, WM.et / 1.2)).toFixed(3);
      return { x: m + (W - 2 * m) * u, y: WM.txt.length > 1 ? base - WM.fs * 0.98 * (1 + Math.cos(WM.et * 3.1416 / P)) / 2 : base };
    }
    function wmEnd(on) { WM.end = on; WM.et = 0; if (!on) { WM.lit.style.opacity = 0; WM.lx = null; } }
    // 개미: 왼쪽 밖에서 들어온 뒤로는 나가지 않고, 글자 사이를 무작위로 돌아다님. 글자 안에서 도는 길도 매번 다름
    // 벽돌에 가린 곳은 피하고(깨지면 그만큼 위로도 감), 공이 다가오면 놀라 반대로 달아났다가 가던 길로, 판을 깨면 폴짝폴짝
    var AN = { L: null }, antEl = document.createElement('div'); antEl.className = 'bg-ant'; antEl.style.opacity = 0;
    antEl.innerHTML = '<svg width="26" height="16" viewBox="-13 -12 26 16"><g fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"><g class="lg la" style="transform-origin:-1px -4px"><path d="M-1 -4 L-4 -2 L-6 0"/><path d="M1 -4 L2.5 -2 L4.5 0"/></g><g class="lg lb" style="transform-origin:0 -4px"><path d="M0 -4 L-1 -2 L-1.5 0"/><path d="M-1.5 -4 L-6.5 -2.4 L-9 0" opacity=".55"/><path d="M1.5 -4 L4 -2.2 L6.5 0" opacity=".55"/></g><path d="M5.4 -5.6 Q7 -9 9.6 -9.6"/></g><g fill="currentColor"><ellipse cx="-6.2" cy="-5" rx="4.6" ry="3.3"/><ellipse cx="-.4" cy="-4.6" rx="2.5" ry="1.7"/><circle cx="4.1" cy="-5" r="2.3"/></g><circle class="ad" cx="8.4" cy="-3.6" r="2.7" fill="#13B5EA"/></svg>';
    floor.insertBefore(antEl, WM.box.nextSibling); if (reduce) antEl.style.display = 'none';
    function antBuild(c) {
      var S = 3, w = Math.ceil(W / S), h = Math.ceil(H / S), t = document.createElement('canvas'); t.width = w; t.height = h; var x = t.getContext('2d', { willReadFrequently: true }); x.drawImage(c, 0, 0, w, h);
      var d = x.getImageData(0, 0, w, h).data, m = new Uint8Array(w * h), i, L = [], X = [0, 1, 1, 1, 0, -1, -1, -1], Y = [-1, -1, 0, 1, 1, 1, 0, -1]; for (i = 0; i < w * h; i++) m[i] = d[i * 4 + 3] > 40 ? 1 : 0;
      var at = function (a, b) { return a >= 0 && b >= 0 && a < w && b < h && m[b * w + a] > 0; };
      for (i = 0; i < w * h; i++) { if (m[i] !== 1) continue; var sx = i % w, sy = (i / w) | 0, px = sx, py = sy, dr = 6, P = [], g = 0;   // 바깥 외곽선을 시계 방향으로 따라감
        do { P.push([px * S + S / 2, py * S + S / 2]); var k, nd = -1; for (k = 1; k <= 8; k++) { var q = (dr + k) % 8; if (at(px + X[q], py + Y[q])) { nd = q; break; } } if (nd < 0) break; px += X[nd]; py += Y[nd]; dr = (nd + 4) % 8; } while ((px !== sx || py !== sy) && ++g < 20000);
        var st = [i]; m[i] = 2; while (st.length) { var e = st.pop(), ex = e % w, ey = (e / w) | 0; for (k = 0; k < 8; k++) { var a = ex + X[k], b = ey + Y[k]; if (at(a, b) && m[b * w + a] === 1) { m[b * w + a] = 2; st.push(b * w + a); } } }
        if (P.length < 40) continue; var n = P.length, Q = P.map(function (_, z) { var u = 0, v = 0; for (var o = -2; o <= 2; o++) { u += P[(z + o + n) % n][0]; v += P[(z + o + n) % n][1]; } return [u / 5, v / 5]; }); L.push(Q); }
      AN.L = L; AN.q = []; AN.on = false; AN.to = null; AN.cel = 0; if (!L.length) return;
      // 길 찾기용 점: 외곽선 12px마다 하나, 외곽선끼리 가까운 곳은 폴짝 건널 수 있게 이음
      var nd = [], per = WM.txt[WM.txt.length - 1].length, cw = W / per, y1 = WM.txt.length > 1 ? H - WM.fs * 1.06 : 0, STP = 4, nL = L.length;
      L.forEach(function (Q, c) { var mx = 0, my = 0; Q.forEach(function (p) { mx += p[0]; my += p[1]; }); mx /= Q.length; my /= Q.length; var g = Math.max(0, Math.min(per - 1, Math.floor(mx / cw))), f = nd.length, k = Math.floor(Q.length / STP);
        for (var z = 0; z < k; z++) nd.push({ c: c, i: z * STP, x: Q[z * STP][0], y: Q[z * STP][1], g: g, r: my < y1 ? 0 : 1, e: [], nx: f + (z + 1) % k, pv: f + (z + k - 1) % k }); });
      for (var a = 0; a < nL; a++) for (var b = 0; b < nL; b++) { if (a === b) continue; var cand = []; nd.forEach(function (p, pi) { if (p.c !== a) return; var bd = 1e9, bi = -1; nd.forEach(function (r, ri) { if (r.c !== b || Math.abs(r.x - p.x) > 120 || Math.abs(r.y - p.y) > 120) return; var dd = Math.hypot(r.x - p.x, r.y - p.y); if (dd < bd) { bd = dd; bi = ri; } }); if (bi >= 0) cand.push([bd, pi, bi]); });
        cand.sort(function (u, v) { return u[0] - v[0]; }); var got = []; cand.some(function (q) { if (q[0] > cand[0][0] * 1.7 + 14) return true; if (got.every(function (o) { return Math.abs(nd[o[1]].x - nd[q[1]].x) + Math.abs(nd[o[1]].y - nd[q[1]].y) > 40; })) { got.push(q); nd[q[1]].e.push([q[2], q[0]]); } return got.length > 5; }); }
      AN.nd = nd; AN.per = per; if (AN.way == null) { AN.way = 1; AN.rest = 5; }
    }
    function antHid(x, y) { for (var i = 0; i < bricks.length; i++) { var b = bricks[i]; if (b.alive && x > b.x - 12 && x < b.x + b.w + 12 && y < b.y + b.h + 5) return true; } return false; }
    function antRoute(from, to) {   // 매번 조금씩 다른 길: 구간마다 무게를 흔들어 줌
      var nd = AN.nd, n = nd.length, D = new Float64Array(n).fill(1e12), P = new Int32Array(n).fill(-1), V = new Uint8Array(n), wt = nd.map(function (p, i) { return i % 9 ? 0 : 0.5 + Math.random() * 1.8; }), hid = nd.map(function (p) { return antHid(p.x, p.y) ? 60 : 1; }); D[from] = 0;
      for (var it = 0; it < n; it++) { var u = -1, m = 1e12; for (var i = 0; i < n; i++) if (!V[i] && D[i] < m) { m = D[i]; u = i; } if (u < 0 || u === to) break; V[u] = 1; var w = wt[u - u % 9]; [nd[u].nx, nd[u].pv].forEach(function (v) { var c = D[u] + 12 * w * hid[v]; if (c < D[v]) { D[v] = c; P[v] = u; } }); nd[u].e.forEach(function (e) { var c = D[u] + (60 + e[1] * 2) * hid[e[0]]; if (c < D[e[0]]) { D[e[0]] = c; P[e[0]] = u; } }); }
      var out = [], z = to; while (z >= 0 && z !== from) { out.push(z); z = P[z]; } return z === from ? out.reverse() : [];
    }
    function antPick(g, low, row) { var L = [], i; AN.nd.forEach(function (p, k) { if (p.g === g && (row == null || p.r === row) && !antHid(p.x, p.y)) L.push(k); }); if (!L.length) return -1; if (low) return L.reduce(function (a, k) { return AN.nd[k].y > AN.nd[a].y + 1 || (Math.abs(AN.nd[k].y - AN.nd[a].y) <= 1 && AN.way * (AN.nd[k].x - AN.nd[a].x) * (low === 1 ? -1 : 1) > 0) ? k : a; }, L[0]); return L[Math.floor(Math.random() * L.length)]; }
    function antHop(x1, y1, a1, h) { var ds = Math.hypot(x1 - AN.x, y1 - AN.y); AN.hop = { t: 0, d: Math.max(0.18, ds / 260), x0: AN.x, y0: AN.y, x1: x1, y1: y1, h: h || Math.min(26, 7 + ds * 0.3), a0: AN.a || 0, a1: a1 == null ? AN.a || 0 : a1 }; }
    function antAng(p, dir) { var Q = AN.L[p.c], n = Q.length, a = Q[(p.i + 4) % n], b = Q[(p.i - 4 + n) % n]; return Math.atan2(a[1] - b[1], a[0] - b[0]); }
    function antNext() { if (AN.at >= 0 && !WM.end && (LQ > 0 || balls.length > 3 || rush() >= 3)) { AN.wait = 0.4; return; }   // 바쁠 땐 길 찾기를 쉼
      // 다음 할 일: 지금 글자를 한 번 더 돌거나, 가까운 글자 중 하나로 (방향은 무작위)
      var t, k;
      if (AN.at < 0) { AN.g = Math.max(0, Math.min(AN.per - 1, AN.g)); for (k = 0, t = -1; k < AN.per && t < 0; k++) { var gk = (AN.g + k) % AN.per; t = antPick(gk, 1); if (t >= 0) AN.g = gk; } if (t < 0) { AN.gx = AN.x; AN.wait = 0.8; return; } AN.gx = Math.max(12, Math.min(W - 12, AN.nd[t].x - AN.way * 24)); AN.up = t; return; }
      if (Math.random() < 0.75) { var g = AN.g + (Math.random() < 0.5 ? -1 : 1) * (Math.random() < 0.3 ? 2 : 1); if (g < 0) g = Math.min(AN.per - 1, 1); if (g >= AN.per) g = Math.max(0, AN.per - 2); AN.way = g < AN.g ? -1 : 1; AN.g = g; }
      if (WM.txt.length > 1 && Math.random() < 0.6) {   // 두 줄(모바일): 벽돌이 깨져 보이는 만큼 윗줄 '날리지'에도 올라감
        var tu = antPick(AN.g, 0, 0), ru = tu < 0 ? [] : antRoute(AN.at, tu); if (ru.length && ru.every(function (k) { return !antHid(AN.nd[k].x, AN.nd[k].y); })) { AN.q = ru; AN.goal = tu; return; } }
      t = antPick(AN.g, 0, 1); AN.q = t < 0 ? [] : antRoute(AN.at, t); AN.goal = t < 0 ? null : t; if (!AN.q.length) AN.wait = 0.6;
    }
    function antStep(dt) {
      if (reduce || !AN.nd || !AN.nd.length) return; var nd = AN.nd, sz = mob ? 0.85 : 1.2, X, Y, ang, hopd = 0;
      if (!AN.on) { antEl.style.opacity = 0; if (WM.end) AN.rest = Math.min(AN.rest, 0.6); if (mode === 'play' || WM.end) AN.rest -= dt; if (AN.rest > 0 || (mode !== 'play' && !WM.end)) return; AN.on = true; AN.way = 1; AN.x = AN.way > 0 ? -30 : W + 30; AN.y = H; AN.a = 0; AN.f = AN.way; AN.at = -1; AN.g = 0; AN.q = []; AN.gx = null; AN.up = -1; AN.sc = AN.wait = AN.cel = 0; AN.hop = null; AN.flee = null; antNext(); }
      if (alive === 0 && !AN.won) { AN.won = true; AN.land = true; } else if (alive > 0) AN.won = false;
      if (AN.sc > 0) AN.sc -= dt; var v = (mob ? 36 : 60) * (AN.sc > 0 ? 2.8 : 1);
      if (AN.hop) { var h = AN.hop; h.t += dt / h.d; var u = Math.min(1, h.t); X = h.x0 + (h.x1 - h.x0) * u; Y = h.y0 + (h.y1 - h.y0) * (h.fall ? u * u : u); hopd = Math.sin(Math.PI * u) * h.h; ang = h.a0 + Math.atan2(Math.sin(h.a1 - h.a0), Math.cos(h.a1 - h.a0)) * u; AN.x = X; AN.y = Y; if (u >= 1) { AN.hop = null; AN.a = ang; } }
      else if (AN.land) { AN.land = false; AN.cel = 6; AN.sc = AN.wait = 0; AN.flee = null; AN.q = []; X = AN.x; Y = AN.y; ang = AN.a;   // 바닥으로 착지
        if (AN.at >= 0) { AN.at = -1; antHop(Math.max(20, Math.min(W - 20, AN.x)), H, 0, 10); AN.hop.d = Math.max(0.24, Math.sqrt((H - AN.y) / 1300)); AN.hop.fall = 1; AN.back = true; } }
      else if (AN.back && !AN.cel) { AN.back = false; AN.up = antPick(Math.max(0, Math.min(AN.per - 1, AN.g)), 1); AN.gx = AN.up >= 0 ? Math.max(12, Math.min(W - 12, nd[AN.up].x - AN.way * 24)) : AN.x; X = AN.x; Y = AN.y; ang = AN.a; }
      else if (AN.cel > 0) { AN.cel--; antHop(AN.x, AN.y, AN.a, 16 + Math.random() * 8); AN.hop.d = 0.3; X = AN.x; Y = AN.y; ang = AN.a; }
      else if (AN.wait > 0) { AN.wait -= dt; X = AN.x; Y = AN.y; ang = AN.a; }
      else if (AN.at < 0) {   // 바닥선 위
        var dx = AN.gx - AN.x, st = Math.min(Math.abs(dx), v * dt); AN.x += (dx < 0 ? -1 : 1) * st; AN.f = dx < 0 ? -1 : 1; ang = 0; X = AN.x; Y = AN.y;
        if (Math.abs(dx) < 1) { if (AN.up < 0) antNext(); else { var p = nd[AN.up]; antHop(p.x, p.y, antAng(p)); AN.at = AN.up; AN.up = -1; } } }
      else {
        var Q = AN.flee || AN.q; if (!Q.length) { if (AN.flee) { AN.flee = null; if (AN.goal != null && AN.goal !== AN.at) AN.q = antRoute(AN.at, AN.goal); } else { if (Math.random() < 0.35) AN.wait = 0.4 + Math.random() * 0.8; antNext(); } X = AN.x; Y = AN.y; ang = AN.a; }
        else { var c0 = nd[AN.at], c1 = nd[Q[0]], near1 = c0.nx === Q[0] || c0.pv === Q[0];
          if (!near1) { antHop(c1.x, c1.y, antAng(c1)); AN.at = Q.shift(); X = AN.x; Y = AN.y; ang = AN.a; }
          else { var ex = c1.x - AN.x, ey = c1.y - AN.y, l = Math.hypot(ex, ey), go = Math.min(l, v * dt); if (l > 0.01) { AN.x += ex / l * go; AN.y += ey / l * go; } AN.f = c0.nx === Q[0] ? 1 : -1; if (l - go < 0.6) AN.at = Q.shift(); X = AN.x; Y = AN.y; ang = antAng(c1); } } }
      if (!AN.hop && AN.a != null) { var da = Math.atan2(Math.sin(ang - AN.a), Math.cos(ang - AN.a)); ang = AN.a + da * (1 - Math.exp(-dt * 13)); AN.a = ang; }
      var nb = null, nr = mob ? 70 : 115; balls.forEach(function (b) { if (b.onPad) return; var d = Math.hypot(b.x - X, b.y - Y); if (d < nr) { nr = d; nb = b; } });
      if (nb && AN.sc <= 0 && !AN.hop && !AN.cel) { AN.sc = 1.2; AN.wait = 0; if (AN.at >= 0) { var A = nd[AN.at], best = null; [1, -1].forEach(function (o) { var L = [], k = AN.at; for (var z = 0; z < 11; z++) { k = o > 0 ? nd[k].nx : nd[k].pv; if (antHid(nd[k].x, nd[k].y)) break; L.push(k); } if (!L.length) return; var e = nd[L[L.length - 1]], d = Math.hypot(e.x - nb.x, e.y - nb.y); if (!best || d > best.d) best = { d: d, L: L }; }); if (best) AN.flee = best.L; }
        if (Math.cos(AN.a) > 0.3) { antHop(X, Y, AN.a, 14); AN.hop.d = 0.24; } }
      var lit = WM.lx == null ? 0 : Math.max(0, 1 - Math.hypot(WM.lx - X, WM.ly - Y) / WM.LR), Hx = X + Math.sin(ang) * hopd, Hy = Y - Math.cos(ang) * hopd; if (AN.cel > 0 || (AN.hop && AN.hop.h > 0 && Math.hypot(AN.hop.x1 - AN.hop.x0, AN.hop.y1 - AN.hop.y0) > 4)) { Hx = X; Hy = Y - hopd; }
      antEl.style.opacity = (0.62 + 0.38 * lit).toFixed(2); antEl.className = 'bg-ant' + (AN.hop ? ' hop' : AN.wait > 0 ? '' : AN.sc > 0 ? ' run' : ' walk');
      antEl.style.transform = 'translate(' + (Hx - 13).toFixed(1) + 'px,' + (Hy - 12).toFixed(1) + 'px) rotate(' + (ang * 57.2958).toFixed(1) + 'deg) scale(' + (sz * AN.f) + ',' + sz + ')';
    }

    // ---- 기하 ----
    var W = 0, H = 0, bricks = [], D = mob ? 10 : Math.max(10, Math.min(13, slot.getBoundingClientRect().width - 2 || 12)), R = D / 2;
    if (mob) { STAGES[1].spd = 1.05; STAGES[1].pad = 1.02; STAGES[2].spd = 1.05; STAGES[2].pad = 1.02; }   // 모바일은 2·3판을 따로 완화
    var PADH = 5, PADW_BASE = mob ? 84 : 124, padW0 = Math.round(PADW_BASE * STAGES[0].pad), padW = padW0, padX = 0, padTarget = 0;
    var pad = document.createElement('div'); pad.className = 'bg-pad'; floor.appendChild(pad);
    var gauge = document.createElement('div'); gauge.className = 'bg-gauge'; floor.appendChild(gauge);
    var M = 40, cv = document.createElement('canvas'); cv.className = 'bg-cv'; floor.appendChild(cv); var cx2 = cv.getContext('2d'), DPR = Math.min(2, window.devicePixelRatio || 1);   // 느린 기기에서는 loop()가 알아서 낮춤
    // ---- 보석: 에메랄드 컷 원석을 면 하나하나 그려서 만듦 (색·모양별로 한 번만 그려 재사용) ----
    var GPAD = 12, gemCache = {};
    function gemArt(w, h, c, seed, kind) {
      var key = [Math.round(w * 2), h, c, seed, kind].join('|'); if (gemCache[key]) return gemCache[key];
      var Q = Math.max(2, Math.min(3, window.devicePixelRatio || 1)), cv = document.createElement('canvas'), P = GPAD; cv.width = Math.round((w + 2 * P) * Q); cv.height = Math.round((h + 2 * P) * Q); var x = cv.getContext('2d'); x.scale(Q, Q); x.translate(P, P);
      var s = seed * 7919 + 13, rnd = function () { s = (s * 16807 + 11) % 2147483647; return s / 2147483647; }, wu = [0, 0, 0, 0, 0, 0, 0, 0, 0].map(rnd), n0 = parseInt(c.slice(1), 16), C = [n0 >> 16, n0 >> 8 & 255, n0 & 255], dia = kind === 'dia' || kind === 'crk', DK = dia ? [70, 120, 165] : [C[0] * 0.13 + 3, C[1] * 0.13 + 6, C[2] * 0.2 + 20];
      var mix = function (a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }, rgb = function (v, a) { return 'rgba(' + Math.round(v[0]) + ',' + Math.round(v[1]) + ',' + Math.round(v[2]) + ',' + (a == null ? 1 : a) + ')'; };
      var tone = function (b) { b = Math.max(0, Math.min(1, b)); return b < 0.52 ? mix(DK, C, b / 0.52) : mix(C, [255, 255, 255], (b - 0.52) / 0.48); };
      var oct = function (dx, dy, k) { return [[dx + k, dy], [w - dx - k, dy], [w - dx, dy + k], [w - dx, h - dy - k], [w - dx - k, h - dy], [dx + k, h - dy], [dx, h - dy - k], [dx, dy + k]]; };
      var poly = function (p, f) { x.beginPath(); p.forEach(function (v, i) { x[i ? 'lineTo' : 'moveTo'](v[0], v[1]); }); x.closePath(); if (f) { x.fillStyle = f; x.fill(); x.strokeStyle = f; x.lineWidth = 0.35; x.stroke(); } };
      var at = function (a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; };
      var k0 = h * 0.3, O = oct(0, 0, k0), I = oct(h * 0.2, h * 0.17, k0 * 0.86), T = oct(h * 0.46, h * 0.31, k0 * 0.62);
      // 은은한 빛 번짐
      x.save(); x.shadowColor = rgb(C, dia ? 0.7 : 0.75); x.shadowBlur = 9 * Q; poly(O); x.fillStyle = rgb(DK); x.fill(); x.restore();
      // 옆면: 바깥 띠(크라운)와 안쪽 띠 — 삼각 면이 번갈아 밝고 어둡게
      var LT = [0.9, 0.66, 0.42, 0.24, 0.14, 0.34, 0.6, 0.84];
      var band = function (A, B, base, amp, flip) { for (var i = 0; i < 8; i++) { var a0 = A[i], a1 = A[(i + 1) % 8], b0 = B[i], b1 = B[(i + 1) % 8], len = Math.hypot(a1[0] - a0[0], a1[1] - a0[1]), n = Math.max(1, Math.round(len / (h * 0.62))); if (len < h * 0.6) n = 1;
          for (var j = 0; j < n; j++) { var p0 = at(a0, a1, j / n), p1 = at(a0, a1, (j + 1) / n), q0 = at(b0, b1, j / n), q1 = at(b0, b1, (j + 1) / n), L = LT[(i + (flip ? 4 : 0)) % 8] * 0.72 + base, up = (j + (flip ? 1 : 0)) % 2;
            if (up) { poly([p0, p1, q1], rgb(tone(L + (rnd() - 0.5) * amp))); poly([p0, q1, q0], rgb(tone(L - 0.16 + (rnd() - 0.5) * amp))); } else { poly([p0, p1, q0], rgb(tone(L + (rnd() - 0.5) * amp))); poly([p1, q1, q0], rgb(tone(L - 0.16 + (rnd() - 0.5) * amp))); } } } };
      band(O, I, 0.14, 0.42, false); band(I, T, 0.1, 0.55, true);
      // 테이블: 바닥 면이 비쳐 보이는 길쭉한 부채꼴 조각
      x.save(); poly(T); x.clip(); var tx0 = T[7][0], tx1 = T[2][0], ty0 = T[0][1], ty1 = T[4][1], my = (ty0 + ty1) / 2, m = Math.max(4, Math.round((tx1 - tx0) / (h * 0.55))), st = (tx1 - tx0) / m;
      for (var i = -1; i <= m; i++) { var X0 = tx0 + i * st, X1 = X0 + st, Xm = X0 + st * (0.3 + rnd() * 0.4); poly([[X0, ty0], [X1, ty0], [Xm, my]], rgb(tone(0.62 + (rnd() - 0.4) * 0.5))); poly([[X0, ty0], [Xm, my], [X0 - st * 0.5, my]], rgb(tone(0.4 + (rnd() - 0.5) * 0.4))); poly([[X1, ty0], [X1 + st * 0.5, my], [Xm, my]], rgb(tone(0.46 + (rnd() - 0.5) * 0.4))); poly([[Xm, my], [X0, ty1], [X1, ty1]], rgb(tone(0.3 + (rnd() - 0.5) * 0.34))); poly([[X0, ty1], [X0 - st * 0.5, my], [Xm, my]], rgb(tone(0.5 + (rnd() - 0.5) * 0.4))); }
      if (dia) for (i = 0; i < 5; i++) { var u = tx0 + rnd() * (tx1 - tx0); poly([[u, ty0], [u + h * 0.5, ty0 + 2], [u + h * 0.2, my]], ['rgba(255,150,215,.34)', 'rgba(255,225,130,.34)', 'rgba(130,255,225,.36)', 'rgba(150,170,255,.4)'][i % 4]); }   // 다이아몬드의 무지갯빛
      // 글자 자리는 살짝 가라앉힘
      var g = x.createRadialGradient(w / 2, my, 1, w / 2, my, w * 0.36); x.save(); x.translate(0, my); x.scale(1, 0.32); x.translate(0, -my); g.addColorStop(0, dia ? 'rgba(255,255,255,.72)' : rgb(DK, 0.66)); g.addColorStop(0.62, dia ? 'rgba(255,255,255,.5)' : rgb(DK, 0.42)); g.addColorStop(1, dia ? 'rgba(255,255,255,0)' : rgb(DK, 0)); x.fillStyle = g; x.fillRect(0, -h * 3, w, h * 8); x.restore(); x.restore();
      // 면 모서리의 가는 빛, 바깥 윤곽
      x.lineJoin = 'round'; poly(T); x.strokeStyle = 'rgba(255,255,255,.62)'; x.lineWidth = 0.6; x.stroke(); poly(I); x.strokeStyle = 'rgba(255,255,255,.28)'; x.lineWidth = 0.5; x.stroke();
      for (i = 0; i < 8; i++) { x.beginPath(); x.moveTo(O[i][0], O[i][1]); x.lineTo(T[i][0], T[i][1]); x.strokeStyle = 'rgba(255,255,255,.4)'; x.lineWidth = 0.5; x.stroke(); }
      g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(255,255,255,.98)'); g.addColorStop(0.5, rgb(mix(C, [255, 255, 255], 0.45), 0.9)); g.addColorStop(1, rgb(mix(C, [255, 255, 255], 0.25), 0.85)); poly(oct(0.4, 0.4, k0)); x.strokeStyle = g; x.lineWidth = 0.9; x.stroke();
      // 아래쪽에 모인 빛과 반짝임
      x.globalCompositeOperation = 'lighter'; g = x.createRadialGradient(w * (0.28 + rnd() * 0.44), h, 0, w * 0.5, h, w * 0.42); g.addColorStop(0, rgb(C, dia ? 0.12 : 0.42)); g.addColorStop(1, rgb(C, 0)); x.save(); poly(O); x.clip(); x.fillStyle = g; x.fillRect(0, h * 0.5, w, h * 0.5); x.restore();
      var star = function (sx, sy, r) { x.fillStyle = 'rgba(255,255,255,.95)'; x.beginPath(); for (var a = 0; a < 8; a++) { var rr = a % 2 ? r * 0.13 : r, an = a * Math.PI / 4; x[a ? 'lineTo' : 'moveTo'](sx + Math.cos(an) * rr, sy + Math.sin(an) * rr); } x.closePath(); x.fill(); var sg = x.createRadialGradient(sx, sy, 0, sx, sy, r * 0.8); sg.addColorStop(0, 'rgba(255,255,255,.7)'); sg.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = sg; x.fillRect(sx - r, sy - r, 2 * r, 2 * r); };
      star(w * [0.13, 0.86, 0.3, 0.74][seed % 4] + rnd() * w * 0.05, I[0][1], h * (dia ? 0.42 : 0.3)); if (seed % 2 || dia) star(w * [0.9, 0.12, 0.9, 0.1][seed % 4], h * 0.72, h * 0.2);
      if (kind === 'crk') { x.globalCompositeOperation = 'source-over'; poly(O); x.clip(); var cx0 = w * 0.62, cy0 = h * 0.45; for (i = 0; i < 9; i++) { var an = i / 9 * 6.283 + rnd() * 0.5, px = cx0, py = cy0; x.beginPath(); x.moveTo(px, py); for (j = 0; j < 4; j++) { px += Math.cos(an) * h * (0.35 + rnd() * 0.5) * 1.5; py += Math.sin(an) * h * 0.22; an += (rnd() - 0.5) * 0.7; x.lineTo(px, Math.max(0, Math.min(h, py))); } x.strokeStyle = 'rgba(20,50,90,.55)'; x.lineWidth = 1.3; x.stroke(); x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineWidth = 0.7; x.stroke(); } }
      return gemCache[key] = cv.toDataURL();
    }
    function gemOf(b, i) { var k = b.d.fx ? '' : b.d.hp ? (b.hp < b.d.hp ? 'crk' : 'dia') : ''; b.gm.style.backgroundImage = 'url(' + gemArt(b.w, b.h, b.c, (i * 7 + Math.floor(i / COLS)) % 4, k) + ')'; }
    // 모바일 결과 화면: 메뉴 링크를 벽돌 칸이 아니라 화면 폭 전체에, 글자 길이에 맞춰 같은 여백으로 다시 배치
    function menuFit() {
      if (!mob || !WM.end || mode !== 'win') return; var L = bricks.filter(function (b) { return b.ghost; }).map(function (b) { return b.ghost; }); if (!L.length) return; var gp = 6, sum = 0, w, ar = true;
      var ms = function () { var c = document.createElement('canvas').getContext('2d'); c.font = '600 11px Pretendard,system-ui,sans-serif'; return L.map(function (g) { return c.measureText(g.firstChild.data).width + (ar ? c.measureText('→').width + 3 : 0); }); };
      w = ms(); sum = w.reduce(function (a, b) { return a + b; }, 0); if (sum + (L.length - 1) * gp + L.length * 10 > W) { ar = false; w = ms(); sum = w.reduce(function (a, b) { return a + b; }, 0); }
      var pd = (W - sum - (L.length - 1) * gp) / L.length, x = 0; L.forEach(function (g, i) { g.classList.add('wide'); g.classList.toggle('ar', ar); g.style.left = x.toFixed(1) + 'px'; g.style.width = (w[i] + pd).toFixed(1) + 'px'; x += w[i] + pd + gp; });
    }
    function sizeCv() { var w = Math.round((W + 2 * M) * DPR), h = Math.round((H + 2 * M) * DPR); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } }
    function layout() {
      var r = floor.getBoundingClientRect(); W = r.width; H = r.height;
      cv.style.left = cv.style.top = -M + 'px'; cv.style.width = (W + 2 * M) + 'px'; cv.style.height = (H + 2 * M) + 'px';
      sizeCv();
      var bb = TOP + CEIL + Math.ceil(LIST.length / COLS) * (BH + GAPY); if (WM.w !== W || WM.h !== H) { WM.w = W; WM.h = H; wmBuild(); } msgEl.style.top = Math.round(bb + (H - bb) * 0.28) + 'px'; if (typeof cmb !== 'undefined') cmb.style.top = Math.round(bb + (mob ? 22 : 30)) + 'px';
      var bw = (W - GAP * (COLS - 1)) / COLS;
      bricks.forEach(function (b, i) {
        i = b.gi != null ? b.gi : i; var row = Math.floor(i / COLS), col = i % COLS, c = ROWC[row % ROWC.length];
        b.x = col * (bw + GAP); b.y = TOP + CEIL + row * (BH + GAPY); b.w = bw; b.h = BH; b.c = b.d.fx ? GOLD : b.d.hp ? ICE : c;
        b.el.style.cssText += ';left:' + b.x + 'px;top:' + b.y + 'px;width:' + bw + 'px;height:' + BH + 'px';
        gemOf(b, i); if (b.d.hp) gemArt(b.w, b.h, b.c, (i * 7 + Math.floor(i / COLS)) % 4, 'crk');   // 금 간 그림은 미리 그려 둠
        if (b.ghost) b.ghost.style.cssText += ';left:' + b.x + 'px;top:' + b.y + 'px;width:' + bw + 'px;height:' + BH + 'px';
      });
      menuFit();
    }
    // 판마다 벽돌 배치 섞기: 맨 윗줄 8장(메뉴·단단한 벽돌)은 고정, 나머지 40장은 무작위
    // 효과 벽돌은 한 줄에 최대 2장, 위아래로 붙지 않게, 피버는 맨 아랫줄 제외
    function shuffled() {
      var FIX = mob ? 8 : 10, head = LIST.slice(0, FIX), rest = LIST.slice(FIX), fx = rest.filter(function (d) { return d.fx; }), plain = rest.filter(function (d) { return !d.fx; });
      var N = rest.length, rows = Math.ceil(LIST.length / COLS), rowOf = function (k) { return Math.floor((FIX + k) / COLS); }, colOf = function (k) { return (FIX + k) % COLS; };
      var mix = function (a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
      for (var tries = 0; tries < 300; tries++) {
        var slots = mix(Array.from({ length: N }, function (_, k) { return k; })), pick = [], perRow = {}, ok = true;
        var fxs = mix(fx.slice()); fxs.sort(function (a, b) { return (b.fx === 'fever') - (a.fx === 'fever'); });   // 피버 먼저 자리 잡기
        for (var f = 0; f < fxs.length; f++) {
          var found = -1;
          for (var q = 0; q < slots.length; q++) { var k = slots[q], r = rowOf(k), c = colOf(k);
            if (pick.some(function (p) { return p.k === k; })) continue;
            if ((perRow[r] || 0) >= 2) continue;
            if (fxs[f].fx === 'fever' && r === rows - 1) continue;
            if (pick.some(function (p) { return colOf(p.k) === c && Math.abs(rowOf(p.k) - r) === 1; })) continue;
            found = k; break; }
          if (found < 0) { ok = false; break; }
          pick.push({ k: found, d: fxs[f] }); perRow[rowOf(found)] = (perRow[rowOf(found)] || 0) + 1;
        }
        if (!ok) continue;
        var out = new Array(N), pl = mix(plain.slice()); pick.forEach(function (p) { out[p.k] = p.d; });
        for (var i = 0, j = 0; i < N; i++) if (!out[i]) out[i] = pl[j++];
        return head.concat(out);
      }
      return LIST.slice();
    }
    function stageList() {   // 기본 배치(섞기) 위에 판별 변형: 빈칸 · 단단한 벽돌 · 효과 줄이기
      var st = STAGES[stage], rows = Math.ceil(LIST.length / COLS), dropped = {};
      var arr = shuffled().map(function (d, i) { var c = Object.assign({}, d); c.gi = i; return c; });
      arr.forEach(function (d) { if (d.fx && st.dropFx.indexOf(d.fx) >= 0 && !dropped[d.fx]) { dropped[d.fx] = 1; delete d.fx; } });
      var row = function (d) { return Math.floor(d.gi / COLS); }, col = function (d) { return d.gi % COLS; };
      if (st.wall) arr.forEach(function (d) { if (row(d) === rows - 1) { d.hp = 2; delete d.fx; } });
      var pool = arr.filter(function (d) { return row(d) >= 2 && row(d) <= rows - 2 && !d.fx && !d.href && !d.hp; });
      for (var k = 0; k < st.hard && pool.length; k++) { var j = Math.floor(Math.random() * pool.length), d = pool.splice(j, 1)[0]; d.hp = st.wall ? 3 : 2; }
      if (st.holes) arr = arr.filter(function (d) { return row(d) === 0 || (row(d) + col(d)) % 4 !== 1 || d.fx; });
      return arr;
    }
    function build() {
      bricks.forEach(function (b) { b.el.remove(); if (b.ghost) b.ghost.remove(); }); bricks = [];
      stageList().forEach(function (d) {
        var i = d.gi, el = document.createElement('div'); el.className = 'bg-b in' + (d.hp ? ' t2' : '') + (d.fx ? ' fx' : '');
        el.style.animationDelay = (Math.floor(i / COLS) * 0.07 + (i % COLS) * 0.02) + 's'; var gm = document.createElement('i'), lb = document.createElement('span'); gm.className = 'gm'; lb.textContent = mob && d.m ? d.m : d.t; if (lb.textContent.length > (mob ? 6 : 10)) lb.className = 'nr'; el.appendChild(gm); el.appendChild(lb); floor.appendChild(el);
        bricks.push({ d: d, gi: i, el: el, gm: gm, hp: d.hp || 1, alive: true });
      });
      alive = bricks.length;
      layout();
    }
    function applyStage() {
      var st = STAGES[stage]; padW0 = Math.round(PADW_BASE * st.pad); padW = padW0; if (typeof putPad === 'function' && W) putPad();
      TLIM = st.t; if (typeof stgEl !== 'undefined' && stgEl) stgEl.innerHTML = (stage + 1) + '<small>/' + STAGES.length + '</small>';
    }

    // ---- 상태 ----
    var stage = 0, balls = [], lives = 3, MAXL = 6, mode = 'intro', t0 = 0, combo = 0, chain = 0, mult = 1, alive = LIST.length;
    var fitPend = false, refitNow = null, LQ = 0, slowT = 0, frE = 16, swT = 0, twT = 0, cmbAn = null, cmbT = -9, odd = 0, oddT = 0, lastBig = -9, chunks = [], rallyPts = 0, slowMo = 0, lastBrk = -9, upN = 0, score = 0, disp = 0, dispT = 0, recent = [], lastJack = -9, freeze = 0, tScale = 1, tAll = 0, beatT = 0, tickT = 0, bulbBoost = 0, lvl = 0;
    var BASE = mob ? 430 : 540, speedMul = 1, eff = { wide: 0, slow: 0, fever: 0 }, EFFDUR = { wide: 10, slow: 7, fever: 8 };
    var parts = [], rings = [], floats = [], streaks = [], stars = [], rockets = [], sparks = [], flares = [], glints = [];
    function drawLives() {
      lvBox.querySelectorAll('i').forEach(function (e) { e.remove(); }); var n = Math.max(3, lives);
      for (var i = 0; i < n; i++) { var e = document.createElement('i'); if (i >= lives) e.className = 'off'; lvBox.appendChild(e); }
    }
    // ---- 공: 라운드 브릴리언트 컷 다이아몬드. 빛은 그대로 두고 돌만 돌린 24장을 미리 그려, 구르는 동안 면마다 반짝임이 바뀜 ----
    var VD = Math.round(D * 1.6), BFN = 24, BPD = 3, BCS = VD + BPD * 2, ballArt = (function () {
      var Q = 3, c = document.createElement('canvas'), x = c.getContext('2d'), sd = 77, rnd = function () { sd = (sd * 16807 + 11) % 2147483647; return sd / 2147483647; }, r0 = VD / 2, NZ = [], i, f; c.width = BCS * BFN * Q; c.height = BCS * Q; for (i = 0; i < 64; i++) NZ.push(rnd());
      var PZ = [[255, 150, 214], [255, 226, 130], [130, 246, 226], [150, 176, 255]];
      for (f = 0; f < BFN; f++) { x.setTransform(Q, 0, 0, Q, (f * BCS + BCS / 2) * Q, BCS / 2 * Q); var th = f / BFN * 6.2832, P = function (k, r, o) { var a = th + (k + (o || 0)) * 0.7854; return [Math.cos(a) * r0 * r, Math.sin(a) * r0 * r]; };
        var face = function (p, id, base) { var mx = 0, my = 0; p.forEach(function (v) { mx += v[0]; my += v[1]; }); var a = Math.atan2(my, mx), L = base + 0.34 * Math.cos(a + 2.2) + 0.5 * Math.pow(Math.max(0, Math.cos((a + 2.2) * 2 + NZ[id] * 6)), 6) - 0.34 * NZ[(id * 3 + 5) % 64]; L = Math.max(0, Math.min(1, L));
          var d = [16, 74, 128], m = [96, 206, 246], w = [255, 255, 255], C = L < 0.5 ? d.map(function (v, z) { return v + (m[z] - v) * L * 2; }) : m.map(function (v, z) { return v + (w[z] - v) * (L - 0.5) * 2; }); if (NZ[(id + 11) % 64] > 0.74 && L > 0.35) { var z0 = PZ[id % 4]; C = C.map(function (v, z) { return v * 0.45 + z0[z] * 0.55; }); }
          x.beginPath(); p.forEach(function (v, z) { x[z ? 'lineTo' : 'moveTo'](v[0], v[1]); }); x.closePath(); x.fillStyle = 'rgb(' + C.map(Math.round).join(',') + ')'; x.fill(); x.strokeStyle = 'rgba(255,255,255,.34)'; x.lineWidth = 0.35; x.stroke(); };
        for (i = 0; i < 8; i++) { face([P(i, 1), P(i, 1, 0.5), P(i, 0.78, 0.5)], i, 0.42); face([P(i + 1, 1), P(i, 1, 0.5), P(i, 0.78, 0.5)], 8 + i, 0.5);   // 거들
          face([P(i, 1), P(i, 0.78, 0.5), P(i, 0.56), P(i - 1, 0.78, 0.5)], 16 + i, 0.6);   // 연 모양 면
          face([P(i, 0.56), P(i, 0.78, 0.5), P(i + 1, 0.56)], 24 + i, 0.74); face([P(i, 0.56), P(i + 1, 0.56), [0, 0]], 32 + i, 0.56); }   // 별 면, 테이블
        x.beginPath(); for (i = 0; i < 8; i++) { var q = P(i, 0.56); x[i ? 'lineTo' : 'moveTo'](q[0], q[1]); } x.closePath(); x.strokeStyle = 'rgba(255,255,255,.9)'; x.lineWidth = 0.6; x.stroke(); x.beginPath(); x.arc(0, 0, r0 - 0.2, 0, 6.2832); x.strokeStyle = 'rgba(255,255,255,.95)'; x.lineWidth = 0.9; x.stroke();
        x.globalCompositeOperation = 'lighter'; var g = x.createRadialGradient(-r0 * 0.36, -r0 * 0.42, 0, -r0 * 0.36, -r0 * 0.42, r0 * 0.6); g.addColorStop(0, 'rgba(255,255,255,.95)'); g.addColorStop(0.35, 'rgba(255,255,255,.3)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.beginPath(); x.arc(0, 0, r0, 0, 6.2832); x.fill(); x.globalCompositeOperation = 'source-over'; }
      return c.toDataURL();
    })();
    // 채점 때 크게 나오는 3D 큐빅: 브릴리언트 컷을 실제로 굴절·반사 계산해 미리 그린 회전 장면 24장 (assets/game-gem.webp, 한 장 224px)
    // size = 상자 크기(보석 폭은 그 91%), glow = 뒤에 퍼지는 빛의 배율
    var GEMF = 24, gemImg = new Image(); setTimeout(function () { gemImg.src = GEMURL; }, 1200);
    function gemDress(o, size, glow) {
      var h = '<i style="position:absolute;left:50%;top:50%;width:' + size * glow + 'px;height:' + size * glow * 0.86 + 'px;margin:' + (-size * glow * 0.43) + 'px 0 0 ' + (-size * glow / 2) + 'px;background:radial-gradient(closest-side,rgba(127,216,245,.5),rgba(19,181,234,.24) 45%,rgba(19,181,234,0))"></i>' +
        '<i data-gem style="position:absolute;left:50%;top:50%;width:' + size + 'px;height:' + size + 'px;margin:' + (-size * 0.473) + 'px 0 0 ' + (-size / 2) + 'px;background:url(' + GEMURL + ') 0 0/' + size * GEMF + 'px ' + size + 'px no-repeat;filter:drop-shadow(0 ' + size * 0.05 + 'px ' + size * 0.07 + 'px rgba(0,10,26,.6))"></i>';
      // 면 모서리에서 짧게 번쩍이는 빛 3곳
      [[-0.27, -0.12, 0.42, 0], [0.24, -0.02, 0.3, 520], [0.02, 0.13, 0.36, 980]].forEach(function (g) { var w = size * g[2]; h += '<i data-gl="' + g[3] + '" style="position:absolute;opacity:0;left:50%;top:50%;width:' + w + 'px;height:' + w + 'px;margin:' + (size * g[1] - w / 2) + 'px 0 0 ' + (size * g[0] - w / 2) + 'px;background:radial-gradient(circle,#FFFFFF 0 4%,rgba(255,255,255,.55) 9%,rgba(189,235,250,0) 26%),#FFFFFF;clip-path:polygon(50% 0,52.5% 47.5%,100% 50%,52.5% 52.5%,50% 100%,47.5% 52.5%,0 50%,47.5% 47.5%)"></i>'; });
      o.innerHTML = h; var d = o.querySelector('[data-gem]'); if (!d.animate) return;
      d.animate([{ backgroundPositionX: '0px' }, { backgroundPositionX: -size * GEMF + 'px' }], { duration: 1500, delay: -Math.random() * 1500, iterations: Infinity, easing: 'steps(' + GEMF + ')' });
      [].slice.call(o.querySelectorAll('[data-gl]')).forEach(function (e) { e.animate([{ transform: 'scale(.2)', opacity: 0 }, { transform: 'scale(1) rotate(8deg)', opacity: 1, offset: 0.12 }, { transform: 'scale(.3) rotate(14deg)', opacity: 0, offset: 0.3 }, { transform: 'scale(.2)', opacity: 0 }], { duration: 1500, delay: +e.getAttribute('data-gl') - Math.random() * 500, iterations: Infinity, easing: 'ease-out' }); });
    }
    // 요소를 도는 다이아몬드로: art 그림을 size 크기로
    function dress(o, size, art, star) { o.style.background = 'none'; var d = document.createElement('i'); d.style.cssText = 'position:absolute;left:50%;top:50%;width:' + size + 'px;height:' + size + 'px;margin:' + (-size / 2) + 'px 0 0 ' + (-size / 2) + 'px;background:url(' + art + ') 0 0/' + size * BFN + 'px ' + size + 'px no-repeat'; o.appendChild(d); if (d.animate) d.animate([{ backgroundPositionX: '0px' }, { backgroundPositionX: -size * BFN + 'px' }], { duration: size > 40 ? 2600 : 900, iterations: Infinity, easing: 'steps(' + BFN + ')' });
      if (star) { var t = document.createElement('i'); t.style.cssText = 'position:absolute;left:50%;top:50%;width:' + star + 'px;height:' + star + 'px;margin:' + (-star / 2) + 'px 0 0 ' + (-star / 2) + 'px;background:#FFFFFF;clip-path:polygon(50% 0,51% 49%,100% 50%,51% 51%,50% 100%,49% 51%,0 50%,49% 49%)'; o.appendChild(t); t.animate([{ transform: 'scale(.55) rotate(0)', opacity: 0.35 }, { transform: 'scale(1) rotate(16deg)', opacity: 0.95 }, { transform: 'scale(.55) rotate(0)', opacity: 0.35 }], { duration: 1300, delay: -Math.random() * 1300, iterations: Infinity, easing: 'ease-in-out' }); } }
    var bst = document.createElement('style'); bst.textContent = '.bg-lv i{background:url(' + ballArt + ') 0 0/' + 14 * BFN + 'px 14px no-repeat;width:14px;height:14px;margin:0 -2.5px}'; document.head.appendChild(bst);
    function gemBall(b) { if (b.gem) return; b.gem = true; b.age = 0; b.el.classList.add('gem'); }
    function mkBall(x, y, vx, vy) {
      var el = document.createElement('div'); el.className = 'bg-ball'; el.style.width = el.style.height = D + 'px'; floor.appendChild(el);
      var b = { x: x, y: y, vx: vx, vy: vy, el: el, onPad: false, hist: [] }; balls.push(b); return b;
    }
    function putBall(b) { if (b.gem) return; b.el.style.transform = 'translate(' + (b.x - R).toFixed(1) + 'px,' + (b.y - R).toFixed(1) + 'px)'; }
    function killBall(b) { b.el.remove(); if (WM.b === b) WM.b = null; var i = balls.indexOf(b); if (i >= 0) balls.splice(i, 1); }
    function padY() { return H - PADH; }
    function putPad() { pad.style.width = padW + 'px'; pad.style.transform = 'translateX(' + (padX - padW / 2).toFixed(1) + 'px)'; }

    // ---- 연출 ----
    // 흔들림은 겹치지 않게 하나만. 플레이 중에는 세기와 간격을 제한해서, 한꺼번에 많이 깨져도 화면과 바가 출렁이지 않음
    var shk = null;
    function rush() { var n = 0; for (var i = recent.length - 1; i >= 0 && tAll - recent[i] < 1; i--) n++; return n; }   // 최근 1초 동안 깬 벽돌 수
    function shake(s) { if (reduce || !floor.animate || s <= 0) return; var vy = 1; if (mode === 'play') { if (mob || balls.length > 3 || rush() >= 3 || tAll - lastShake < 0.4) return; s = Math.min(s, 4); vy = 0; } else s = Math.min(s, mob ? 3 : 8); lastShake = tAll; if (shk) shk.cancel(); shk = floor.animate([{ transform: 'translate(0,0)' }, { transform: 'translate(' + s + 'px,' + (-s * 0.6 * vy) + 'px)' }, { transform: 'translate(' + (-s) + 'px,' + (s * 0.5 * vy) + 'px)' }, { transform: 'translate(' + (s * 0.6) + 'px,' + (-s * 0.3 * vy) + 'px)' }, { transform: 'translate(0,0)' }], { duration: 200 + s * 25, easing: 'ease-out' }); }
    var FLC = 'radial-gradient(circle at 50% 45%,rgba(19,181,234,.5),rgba(19,181,234,.16) 45%,transparent 78%)';   // 흰색이 섞이지 않은 옅은 시안빛
    // 플레이 중에는 화면 전체를 덮는 번쩍임을 쓰지 않음 — 흰 화면으로 바뀌는 오류처럼 보였음. 대신 테두리 전구가 밝아짐
    function doFlash(c, k, dur) { if (mode === 'play' && c !== RED) { bulbBoost = Math.max(bulbBoost, 0.6 + k); return; } if (reduce || !flash.animate) return; flash.style.background = c === RED ? RED : FLC; flash.style.visibility = 'visible';
      flash.animate([{ opacity: 0 }, { opacity: Math.min(c === RED ? 0.22 : 0.4, k || 0.3), offset: 0.12 }, { opacity: 0 }], { duration: dur || 380, easing: 'ease-out' }).onfinish = function () { flash.style.visibility = 'hidden'; }; }
    function pop(html, c, cls, dur) {
      floor.querySelectorAll('.bg-pop').forEach(function (o) { if (o.__out) return; o.__out = 1; if (o.getAnimations) o.getAnimations().forEach(function (an) { if (an.effect && an.effect.getKeyframes && an.effect.getKeyframes().length > 3) an.cancel(); });
        if (o.animate) o.animate([{ opacity: 0.9, transform: 'translate(-50%,-50%) scale(1)' }, { opacity: 0, transform: 'translate(-50%,-75%) scale(.85)' }], { duration: 150, fill: 'forwards' }).onfinish = function () { o.remove(); }; else o.remove(); });
      var p = document.createElement('div'); p.className = 'bg-pop' + (cls ? ' ' + cls : ''); p.innerHTML = html; if (c === RED) { p.classList.add('c'); p.style.setProperty('--pc', c); } floor.appendChild(p);
      if (!p.animate) { setTimeout(function () { p.remove(); }, 900); return; }
            p.animate([
        { opacity: 0, transform: 'translate(-50%,-50%) scale(1.5)' },
        { opacity: 1, transform: 'translate(-50%,-50%) scale(.96)', offset: 0.16 },
        { opacity: 1, transform: 'translate(-50%,-50%) scale(1.03)', offset: 0.26 },
        { opacity: 1, transform: 'translate(-50%,-50%) scale(1)', offset: 0.36 },
        { opacity: 1, transform: 'translate(-50%,-53%) scale(1)', offset: 0.8 },
        { opacity: 0, transform: 'translate(-50%,-64%) scale(1.04)' }
      ], { duration: dur || 1100, easing: 'cubic-bezier(.2,.7,.2,1)' }).onfinish = function () { p.remove(); };
    }
    function burst(x, y, c, n, sp) { if (LQ) n = Math.ceil(n / (LQ + 1)); if (parts.length > (mob ? 160 : 420)) n = Math.min(n, mob ? 2 : 4); for (var i = 0; i < n; i++) { var a = Math.random() * 6.283, v = (sp || 260) * (0.35 + Math.random()); parts.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 80, l: 0.55 + Math.random() * 0.5, s: 2.5 + Math.random() * 4, r: Math.random() * 6.283, vr: (Math.random() - 0.5) * 18, c: Math.random() < 0.22 ? '#FFFFFF' : c }); } }
    function ring(x, y, c, r1, w) { rings.push({ x: x, y: y, r: 6, r1: r1 || 70, l: 1, c: c, w: w || 3 }); }
    function floatTxt(x, y, t, c, big, m) { floats.push({ x: x, y: y, t: t, c: c, l: 1, big: big, m: m || 1 }); }
    function zoomLines(n, c) { if (reduce) return; for (var i = 0; i < n; i++) { var a = Math.random() * 6.283; streaks.push({ a: a, r: 40 + Math.random() * 60, v: 900 + Math.random() * 900, len: 40 + Math.random() * 110, l: 1, c: c || GL }); } }
    // 별가루: 네 갈래 별빛이 반짝이며 천천히 내려옴
    function stardust(n, y0, y1) { for (var i = 0; i < n; i++) stars.push({ x: Math.random() * W, y: (y0 == null ? -10 : y0) + Math.random() * ((y1 == null ? H * 0.5 : y1) - (y0 == null ? -10 : y0)), vx: (Math.random() - 0.5) * 30, vy: 25 + Math.random() * 70, r: (mob ? 3 : 4) + Math.random() * (mob ? 4 : 6), ph: Math.random() * 6.283, tw: 5 + Math.random() * 7, l: 1.6 + Math.random() * 1.6, c: Math.random() < 0.35 ? '#FFFFFF' : Math.random() < 0.5 ? GL : '#BDEBFA' }); }
    // 불꽃놀이: 아래에서 올라가 금빛·아이보리로 터짐
    function fireworks(n) { for (var i = 0; i < n; i++) (function (k) { setTimeout(function () { rockets.push({ x: W * (0.18 + Math.random() * 0.64), y: H, vx: (Math.random() - 0.5) * 60, vy: -(H * 1.25 + Math.random() * H * 0.35), c: [GL, '#FFFFFF', '#BDEBFA', GD][k % 4] }); }, k * 380); })(i); }
    function rays() {
      if (reduce || (mode === 'play' && (LQ || balls.length > 3))) return; var r = document.createElement('div'), sz = Math.min(Math.max(W, H) * 0.95, 1300); r.className = 'bg-rays'; r.style.width = r.style.height = sz + 'px'; floor.appendChild(r);
      if (!r.animate) { r.remove(); return; }
      r.animate([{ opacity: 0, transform: 'translate(-50%,-50%) scale(.3) rotate(0deg)' }, { opacity: 1, transform: 'translate(-50%,-50%) scale(1) rotate(25deg)', offset: 0.2 }, { opacity: 0.8, transform: 'translate(-50%,-50%) scale(1.05) rotate(70deg)', offset: 0.7 }, { opacity: 0, transform: 'translate(-50%,-50%) scale(1.1) rotate(95deg)' }], { duration: 2000, easing: 'ease-out' }).onfinish = function () { r.remove(); };
    }
    // 빛망울 스프라이트 (전구 · 플레어) — 한 번만 그려두고 재사용
    function mkSpr(c) { var cv0 = document.createElement('canvas'); cv0.width = cv0.height = 64; var g = cv0.getContext('2d'), gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
      gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.12, c); gr.addColorStop(0.35, c.replace(/[\d.]+\)$/, '0.35)')); gr.addColorStop(1, c.replace(/[\d.]+\)$/, '0)')); g.fillStyle = gr; g.fillRect(0, 0, 64, 64); var im = new Image(); im.src = cv0.toDataURL(); return im; }
    var SPR = { warm: mkSpr('rgba(170,225,250,1)'), gold: mkSpr('rgba(19,181,234,1)'), ivory: mkSpr('rgba(255,255,255,1)'), ruby: mkSpr('rgba(224,67,94,1)') };
    var SPRC = [SPR.ivory, SPR.warm, SPR.gold, SPR.warm];
    function starPath(x, cx, cy, r) { x.beginPath(); x.moveTo(cx, cy - r); x.quadraticCurveTo(cx, cy, cx + r, cy); x.quadraticCurveTo(cx, cy, cx, cy + r); x.quadraticCurveTo(cx, cy, cx - r, cy); x.quadraticCurveTo(cx, cy, cx, cy - r); x.fill(); }

    // ---- 캔버스 그리기 (빛망울 전구 · 빛꼬리 · 유리 파편 · 링 · 점수 · 별가루 · 불꽃 · 스피드 라인) ----
    var twk = [], TXS = {}, TXN = 0;
    function txtSpr(t, big, m) {
      var k = t + (big ? 'B' : '') + m; if (TXS[k]) return TXS[k]; if (++TXN > 60) { TXS = {}; TXN = 1; }
      var Q = DPR * 1.35, fs = big ? (mob ? 32 : 44) : (mob ? 24 : 32), c = document.createElement('canvas'), x = c.getContext('2d'), F = '800 ' + fs + 'px Pretendard,system-ui,sans-serif'; x.font = F;
      var tw = x.measureText(t).width, mx = m > 1 ? fs * 0.5 : 0, w = tw + mx + fs * 1.4, h = fs * 1.6; c.width = Math.ceil(w * Q); c.height = Math.ceil(h * Q); x.setTransform(Q, 0, 0, Q, 0, 0); x.font = F; x.textAlign = 'center'; x.textBaseline = 'middle'; x.lineJoin = 'round';
      var X = w / 2 - mx / 2, Y = h / 2, gd = x.createLinearGradient(0, Y - fs / 2, 0, Y + fs / 2); gd.addColorStop(0, '#FFFFFF'); gd.addColorStop(0.42, '#FFFFFF'); gd.addColorStop(0.6, '#BDEBFA'); gd.addColorStop(1, '#DDF3FB');
      x.lineWidth = Math.max(3, fs * 0.16); x.strokeStyle = 'rgba(11,15,26,.85)'; x.strokeText(t, X, Y + fs * 0.06); x.fillStyle = gd; x.fillText(t, X, Y);
      if (m > 1) { var mr = fs * 0.36, mc = X + tw / 2 + mr + fs * 0.12; x.beginPath(); x.arc(mc, Y, mr, 0, 6.283); x.fill(); x.lineWidth = 1; x.strokeStyle = '#FFFFFF'; x.stroke(); x.fillStyle = '#0B0F1A'; x.font = '800 ' + Math.round(mr * 1.05) + 'px Pretendard,system-ui,sans-serif'; x.fillText('×' + m, mc, Y + 1); }
      return TXS[k] = { c: c, w: w, h: h };
    }
    // 다이아몬드 공: 빛 번짐 · 돌 · 별빛을 미리 그린 그림으로 캔버스에 찍음 (공마다 그림자·배경을 매 프레임 다시 그리던 것이 버퍼링 원인 중 하나)
    var BIMG = new Image(), STAR = mob ? 34 : 46, GLR = 44; BIMG.src = ballArt;
    // 그래픽 메모리가 초기화되면 캔버스 그림은 지워지므로, 미리 그린 그림은 이미지로 바꿔 보관 (공의 빛 번짐·별빛이 사라지던 문제)
    function keep(c) { var im = new Image(); im.src = c.toDataURL(); return im; }
    function mkGlow(a, b) { var c = document.createElement('canvas'), S = GLR * 2, x = c.getContext('2d'); c.width = c.height = S * 2; x.scale(2, 2); [[b, 34, 10], [a, 14, 4]].forEach(function (v) { x.shadowColor = v[0]; x.shadowBlur = v[1] * 2; x.fillStyle = v[0]; x.beginPath(); x.arc(GLR, GLR, R + v[2] * 0.55, 0, 6.2832); x.fill(); }); return keep(c); }
    var GLOW = mkGlow('rgba(255,255,255,.62)', 'rgba(19,181,234,.72)'), GLOWF = mkGlow('rgba(255,255,255,.9)', 'rgba(255,178,30,.75)');
    var SBS = (function () { var c = document.createElement('canvas'), S = STAR * 3, x = c.getContext('2d'); c.width = c.height = S; x.fillStyle = '#FFFFFF'; x.beginPath(); [[50, 0], [51.6, 48.4], [100, 50], [51.6, 51.6], [50, 100], [48.4, 51.6], [0, 50], [48.4, 48.4]].forEach(function (v, i) { x[i ? 'lineTo' : 'moveTo'](v[0] / 100 * S, v[1] / 100 * S); }); x.closePath(); x.fill(); return keep(c); })();
    cv.addEventListener('contextrestored', function () { TXS = {}; });   // 점수 글자 그림도 다시 그림
    function drawBalls(x, dt, fv) {
      var now = performance.now(), u = (now % 1100) / 1100, e = 0.5 - 0.5 * Math.cos(u * 6.2832);
      balls.forEach(function (b) { if (!b.gem) return; b.age = (b.age || 0) + dt; var y = b.y - (b.onPad ? (VD - D) / 2 : 0), k = b.age < 0.45 ? 1 - 0.6 * Math.pow(1 - b.age / 0.45, 3) : 1;
        x.globalAlpha = 1; x.drawImage(fv ? GLOWF : GLOW, b.x - GLR, y - GLR, GLR * 2, GLR * 2);
        if (BIMG.complete && BIMG.naturalWidth) { var fr = Math.floor(now / (b.onPad ? 110 : 34)) % BFN, sw = BIMG.naturalWidth / BFN, z = BCS * k; x.drawImage(BIMG, (b.vx < 0 ? BFN - 1 - fr : fr) * sw, 0, sw, BIMG.naturalHeight, b.x - z / 2, y - z / 2, z, z); }
        if (LQ < 2) { x.save(); x.translate(b.x, y); x.rotate(e * 0.314); x.globalAlpha = 0.5 + 0.45 * e; var q = STAR * (0.62 + 0.38 * e); x.drawImage(SBS, -q / 2, -q / 2, q, q); x.restore(); } });
      x.globalAlpha = 1;
    }
    function draw(dt) {
      oddT += dt; if ((LQ > 0 || (mob && balls.length > 3)) && (odd ^= 1)) { /* 배경 빛·개미는 한 프레임 걸러 */ } else { wmDraw(oddT); oddT = 0; }
      var x = cx2; x.setTransform(DPR, 0, 0, DPR, 0, 0); x.clearRect(0, 0, W + 2 * M, H + 2 * M); x.translate(M, M);
      // 전구: 부드럽게 번지는 빛망울이 천천히 돔
      var ins = mob ? -9 : -16, pw = W - 2 * ins, ph = H - 2 * ins, cr = mob ? 30 : 46, sx = pw - 2 * cr, sy = ph - 2 * cr, qa = Math.PI * cr / 2, per = 2 * (sx + sy) + 4 * qa, gapB = mob ? 18 : 22, nb = Math.floor(per / gapB);
      var fv = eff.fever > 0, spd = (fv ? 18 : 5) + bulbBoost * 22, strobe = bulbBoost > 0.3 && Math.floor(tAll * 12) % 2 === 0, ph0 = tAll * spd, BS = mob ? 14 : 18;
      var dz = alive <= 6 && mode === 'play';
      for (var i = 0; i < nb; i++) {
        var d = (i / nb) * per, px, py, a0 = null;
        if (d < sx) { px = ins + cr + d; py = ins; }                                                   // 위
        else if ((d -= sx) < qa) { a0 = -Math.PI / 2 + d / cr; px = ins + pw - cr; py = ins + cr; }     // 오른쪽 위 모서리
        else if ((d -= qa) < sy) { px = ins + pw; py = ins + cr + d; }                                  // 오른쪽
        else if ((d -= sy) < qa) { a0 = d / cr; px = ins + pw - cr; py = ins + ph - cr; }               // 오른쪽 아래
        else if ((d -= qa) < sx) { px = ins + pw - cr - d; py = ins + ph; }                             // 아래
        else if ((d -= sx) < qa) { a0 = Math.PI / 2 + d / cr; px = ins + cr; py = ins + ph - cr; }      // 왼쪽 아래
        else if ((d -= qa) < sy) { px = ins; py = ins + ph - cr - d; }                                  // 왼쪽
        else { d -= sy; a0 = Math.PI + d / cr; px = ins + cr; py = ins + cr; }                          // 왼쪽 위
        if (a0 !== null) { px += cr * Math.cos(a0); py += cr * Math.sin(a0); }
        var w = 0.5 + 0.5 * Math.cos(((i - ph0) % 6 + 6) % 6 / 6 * 6.283), lv = strobe ? 1 : (fv ? 0.25 + 0.75 * w : 0.12 + 0.88 * Math.pow(w, 6));
        var spr = dz ? SPR.ruby : (fv || bulbBoost > 0.3) ? SPRC[i % SPRC.length] : SPR.warm;
        x.globalAlpha = lv * 0.6; x.drawImage(spr, px - BS / 2, py - BS / 2, BS, BS);
      }
      bulbBoost = Math.max(0, bulbBoost - dt * 0.9);
      x.globalAlpha = 1;
      // 스피드 라인
      var cxm = W / 2, cym = H * 0.55; x.lineCap = 'round';
      for (i = streaks.length - 1; i >= 0; i--) { var s = streaks[i]; s.r += s.v * dt; s.l -= dt * 1.6; if (s.l <= 0) { streaks.splice(i, 1); continue; }
        x.globalAlpha = s.l * 0.3; x.strokeStyle = s.c; x.lineWidth = 1; x.beginPath(); x.moveTo(cxm + Math.cos(s.a) * s.r, cym + Math.sin(s.a) * s.r); x.lineTo(cxm + Math.cos(s.a) * (s.r + s.len), cym + Math.sin(s.a) * (s.r + s.len)); x.stroke(); }
      // 벽돌 파편
      for (i = chunks.length - 1; i >= 0; i--) { var ch = chunks[i]; ch.vy += 1500 * dt; ch.x += ch.vx * dt; ch.y += ch.vy * dt; ch.r += ch.vr * dt; ch.l -= dt * 0.75;
        if (ch.l <= 0 || ch.y > H + 30) { chunks.splice(i, 1); continue; }
        x.save(); x.translate(ch.x, ch.y); x.rotate(ch.r); x.globalAlpha = Math.min(1, ch.l * 1.6);
        var A0 = x.globalAlpha; x.beginPath(); ch.k.forEach(function (v, z) { x[z ? 'lineTo' : 'moveTo'](v[0] * ch.w / 2, v[1] * ch.h / 2); }); x.closePath(); x.globalAlpha = A0 * 0.55; x.fillStyle = ch.c; x.fill(); x.globalAlpha = A0; x.strokeStyle = 'rgba(255,255,255,.85)'; x.lineWidth = 1; x.stroke(); x.globalAlpha = A0 * 0.5; x.beginPath(); x.moveTo(ch.k[0][0] * ch.w / 2, ch.k[0][1] * ch.h / 2); x.lineTo(ch.k[2][0] * ch.w / 2, ch.k[2][1] * ch.h / 2); x.stroke(); x.restore(); }
      x.globalAlpha = 1;
      // 천장 모드: 천장 라인이 빛나며 맥동
      if (upN > 0 && mode === 'play') { var pu = 0.55 + 0.45 * Math.sin(tAll * 14), cy0 = TOP - 4; x.globalCompositeOperation = 'lighter';
        var gr = x.createLinearGradient(0, cy0 - 10, 0, cy0 + 26); gr.addColorStop(0, 'rgba(19,181,234,0)'); gr.addColorStop(0.3, 'rgba(19,181,234,' + (0.35 * pu) + ')'); gr.addColorStop(1, 'rgba(19,181,234,0)');
        x.fillStyle = gr; x.fillRect(0, cy0 - 10, W, 36); x.globalAlpha = 0.6 + 0.4 * pu; x.strokeStyle = '#BDEBFA'; x.lineWidth = 1.5; x.beginPath(); x.moveTo(0, cy0); x.lineTo(W, cy0); x.stroke(); x.globalAlpha = 1; }
      x.globalCompositeOperation = 'lighter';
      // 공 빛꼬리: 아이보리 → 골드로 가늘어지며 사라짐
      var sp = speedMul * (eff.slow > 0 ? 0.68 : 1), tl = Math.round(8 + sp * 10);
      balls.forEach(function (b) {
        var hh = b.hist; if (hh.length < 3) return;
        if (!b.gem) tl = 10; var many = balls.length > 3; if (many) tl = Math.min(tl, mob ? 8 : 12); x.lineCap = 'butt'; var PC = fv ? ['#FFB21E', '#FF6FB0'] : ['#FF5FB4', '#35F0C8'];
        for (var j = 1; j < hh.length - 1 && j < tl; j++) { var k = 1 - j / tl, p0 = hh[hh.length - j], p1 = hh[hh.length - j - 1], p2 = hh[hh.length - j - 2] || p1, dx = p0[0] - p1[0], dy = p0[1] - p1[1], dl = Math.hypot(dx, dy) || 1, sprd = b.gem ? (1 - k) * D * 0.62 : 0;
          for (var pz = 0; pz < (b.gem && !(many && mob) ? 3 : 1); pz++) { var of = pz ? (pz === 1 ? sprd : -sprd) : 0, ox = -dy / dl * of, oy = dx / dl * of; x.globalAlpha = k * k * (pz ? 0.62 : 0.8); x.strokeStyle = pz ? PC[pz - 1] : j < 3 ? '#FFFFFF' : (fv ? GL : GD); x.lineWidth = Math.max(0.6, D * (pz ? 0.42 : 0.9) * k); x.beginPath();
            x.moveTo((p0[0] + p1[0]) / 2 + ox, (p0[1] + p1[1]) / 2 + oy); x.quadraticCurveTo(p1[0] + ox, p1[1] + oy, (p1[0] + p2[0]) / 2 + ox, (p1[1] + p2[1]) / 2 + oy); x.stroke(); } }
        x.lineCap = 'round';
        if (b.gem && !b.onPad && mode === 'play' && twk.length < 36 && Math.random() < dt * 22) twk.push({ x: b.x + (Math.random() - 0.5) * D * 1.6, y: b.y + (Math.random() - 0.5) * D * 1.6, l: 1, s: 2.5 + Math.random() * 3.5, c: ['#FFFFFF', '#FFFFFF', '#FFC1E4', '#B6FFF0'][Math.floor(Math.random() * 4)] });
      });
      // 지나간 자리에 남는 작은 반짝임
      for (i = twk.length - 1; i >= 0; i--) { var tw = twk[i]; tw.l -= dt * 1.9; tw.y += 14 * dt; if (tw.l <= 0) { twk.splice(i, 1); continue; } var ts = tw.s * Math.sin(Math.PI * Math.min(1, tw.l * 1.15)); x.globalAlpha = 0.95; x.fillStyle = tw.c; x.beginPath(); for (var ta = 0; ta < 8; ta++) { var tr = ta % 2 ? ts * 0.16 : ts, tq = ta * 0.7854; x[ta ? 'lineTo' : 'moveTo'](tw.x + Math.cos(tq) * tr, tw.y + Math.sin(tq) * tr); } x.closePath(); x.fill(); }
      // 바 플레어
      for (i = flares.length - 1; i >= 0; i--) { var fl = flares[i]; fl.l -= dt * 3; if (fl.l <= 0) { flares.splice(i, 1); continue; } var fw = (mob ? 90 : 130) * (1.3 - fl.l * 0.3); x.globalAlpha = fl.l * 0.8; x.drawImage(SPR.warm, fl.x - fw / 2, fl.y - 9, fw, 18); x.globalAlpha = fl.l; x.drawImage(SPR.ivory, fl.x - 14, fl.y - 14, 28, 28); }
      // 링
      for (i = rings.length - 1; i >= 0; i--) { var r = rings[i]; r.l -= dt * 2.2; r.r += (r.r1 - r.r) * Math.min(1, dt * 9); if (r.l <= 0) { rings.splice(i, 1); continue; } x.globalAlpha = r.l * 0.8; x.strokeStyle = r.c; x.lineWidth = Math.max(0.5, r.w * r.l); x.beginPath(); x.arc(r.x, r.y, r.r, 0, 6.283); x.stroke(); }
      x.globalCompositeOperation = 'source-over';
      // 유리 파편: 보석 색 삼각 조각이 돌면서 흩어짐
      for (i = parts.length - 1; i >= 0; i--) { var p = parts[i]; p.vy += 900 * dt; p.vx *= 0.985; p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.vr * dt; p.l -= dt; if (p.l <= 0 || p.y > H + 30) { parts.splice(i, 1); continue; }
        var ss = p.s, cr = Math.cos(p.r), sr = Math.sin(p.r); x.globalAlpha = Math.min(1, p.l * 2) * 0.9; x.fillStyle = p.c; x.beginPath();
        x.moveTo(p.x + cr * ss, p.y + sr * ss); x.lineTo(p.x - sr * ss * 0.8 - cr * ss * 0.4, p.y + cr * ss * 0.8 - sr * ss * 0.4); x.lineTo(p.x + sr * ss * 0.7 - cr * ss * 0.5, p.y - cr * ss * 0.7 - sr * ss * 0.5); x.closePath(); x.fill();
        x.globalAlpha *= 0.6; x.strokeStyle = '#FFFFFF'; x.lineWidth = 0.6; x.stroke(); }
      // 벽돌 위로 스치는 빛
      for (i = glints.length - 1; i >= 0; i--) { var gl = glints[i]; gl.t += dt / (gl.d || 0.24); if (gl.t >= 1 || (gl.b && !gl.b.alive)) { glints.splice(i, 1); continue; }
        x.save(); x.beginPath(); x.rect(gl.x, gl.y, gl.w, gl.h); x.clip(); var gx = gl.x - gl.h + (gl.w + gl.h * 2) * gl.t, gg = x.createLinearGradient(gx - 18, 0, gx + 18, 0);
        gg.addColorStop(0, 'rgba(255,255,255,0)'); gg.addColorStop(0.5, 'rgba(255,255,255,.85)'); gg.addColorStop(1, 'rgba(255,255,255,0)'); x.globalAlpha = gl.a || 1; x.fillStyle = gg;
        x.beginPath(); x.moveTo(gx - 10, gl.y + gl.h); x.lineTo(gx + 4, gl.y); x.lineTo(gx + 16, gl.y); x.lineTo(gx + 2, gl.y + gl.h); x.fill(); x.restore(); }
      x.globalCompositeOperation = 'lighter';
      // 불꽃놀이
      for (i = rockets.length - 1; i >= 0; i--) { var rk = rockets[i]; rk.vy += 900 * dt; rk.x += rk.vx * dt; rk.y += rk.vy * dt;
        x.globalAlpha = 0.9; x.drawImage(SPR.warm, rk.x - 8, rk.y - 8, 16, 16); sparks.push({ x: rk.x, y: rk.y, px: rk.x, py: rk.y, vx: (Math.random() - 0.5) * 30, vy: 40, l: 0.35, L: 0.35, c: GD, tr: 1 });
        if (rk.vy > -50) { rockets.splice(i, 1); S.pop(); var nn = mob ? 44 : 64, base = (mob ? 170 : 230) + Math.random() * 110;
          for (var q = 0; q < nn; q++) { var an = q / nn * 6.283 + Math.random() * 0.1, vv = base * (0.85 + Math.random() * 0.3); sparks.push({ x: rk.x, y: rk.y, px: rk.x, py: rk.y, vx: Math.cos(an) * vv, vy: Math.sin(an) * vv, l: 1.2 + Math.random() * 0.5, L: 1.6, c: Math.random() < 0.3 ? '#FFFFFF' : rk.c }); }
          x.globalAlpha = 1; x.drawImage(SPR.ivory, rk.x - 40, rk.y - 40, 80, 80); } }
      for (i = sparks.length - 1; i >= 0; i--) { var sk = sparks[i]; sk.px = sk.x; sk.py = sk.y; sk.vy += 150 * dt; sk.vx *= 0.975; sk.vy *= 0.975; sk.x += sk.vx * dt; sk.y += sk.vy * dt; sk.l -= dt; if (sk.l <= 0) { sparks.splice(i, 1); continue; }
        var al = Math.min(1, sk.l / sk.L * 1.6) * (sk.tr ? 0.5 : 1) * (0.75 + 0.25 * Math.sin(sk.l * 40)); x.globalAlpha = al * 0.7; x.strokeStyle = sk.c; x.lineWidth = sk.tr ? 1 : 1.3; x.beginPath(); x.moveTo(sk.x - sk.vx * 0.09, sk.y - sk.vy * 0.09); x.lineTo(sk.x, sk.y); x.stroke(); if (!sk.tr) { x.globalAlpha = al; x.drawImage(SPR.warm, sk.x - 5, sk.y - 5, 10, 10); } }
      // 별가루
      for (i = stars.length - 1; i >= 0; i--) { var sa = stars[i]; sa.x += sa.vx * dt; sa.y += sa.vy * dt; sa.l -= dt; sa.ph += sa.tw * dt; if (sa.l <= 0 || sa.y > H + 20) { stars.splice(i, 1); continue; }
        var tw = 0.35 + 0.65 * Math.abs(Math.sin(sa.ph)), fa = Math.min(1, sa.l * 1.5); x.globalAlpha = fa * tw * 0.5; x.drawImage(SPR.warm, sa.x - sa.r * 2, sa.y - sa.r * 2, sa.r * 4, sa.r * 4);
        x.globalAlpha = fa * tw; x.fillStyle = sa.c; starPath(x, sa.x, sa.y, sa.r * (0.7 + 0.5 * tw)); }
      x.globalCompositeOperation = 'source-over';
      // 점수 숫자: 크게, 골드 레터링, 톡 튀어나왔다 자리 잡음
      for (i = floats.length - 1; i >= 0; i--) { var f = floats[i]; f.l -= dt * 1.05; f.y -= dt * 34; if (f.l <= 0) { floats.splice(i, 1); continue; }
        var ag = 1 - f.l, sc = ag < 0.1 ? 0.4 + ag / 0.1 * 0.95 : ag < 0.2 ? 1.35 - (ag - 0.1) / 0.1 * 0.35 : 1, sp0 = txtSpr(f.t, f.big, f.m), sw = sp0.w * sc, sh = sp0.h * sc;
        x.globalAlpha = Math.min(1, f.l * 3); x.drawImage(sp0.c, f.x - sw / 2, f.y - sh / 2, sw, sh); }
      drawBalls(x, dt, fv);
      x.globalAlpha = 1;
    }

    // ---- 점수 · 배율 ----
    function multOf(c) { return c >= 20 ? 5 : c >= 12 ? 4 : c >= 7 ? 3 : c >= 3 ? 2 : 1; }
    function setMult(m) {
      if (m === mult) return; var up = m > mult; mult = m; mulEl.textContent = '×' + m; mulEl.classList.toggle('on', m > 1); mulEl.classList.toggle('rb', m >= 5); mulEl.style.setProperty('--mc', [CY, CY, CY, LI, MG, YE][m] || YE);
      if (up) { S.mul(m); bulbBoost = Math.max(bulbBoost, 0.6); doFlash(YE, 0.14, 300); pop('×' + m + '!', [CY, CY, CY, LI, MG, YE][m], m >= 5 ? 'rb' : '', 900); if (scw.animate && !reduce) scw.animate([{ transform: 'scale(1.12) rotate(-1.5deg)' }, { transform: 'scale(1)' }], { duration: 380, easing: 'cubic-bezier(.3,1.6,.5,1)' });
        if (mulEl.animate) mulEl.animate([{ transform: 'scale(2.2)' }, { transform: 'scale(1)' }], { duration: 420, easing: 'cubic-bezier(.3,1.5,.5,1)' }); }
    }
    function addScore(n, x, y, c) {
      score = Math.min(SMAX, score + n); if (n >= 50000) bulbBoost = Math.max(bulbBoost, 1.2); if (x != null && (n >= 100000 || floats.length < (LQ ? 3 : mob ? 4 : 7))) floatTxt(x, y, '+' + fmt(n), c || '#fff', n >= 30000, n >= 50000 ? 1 : mult);
      // 전광판 들썩임은 transform만 (필터 재그리기 없음), 0.12초 안에 들어온 점수는 하나로 합쳐 표시
      if (scw.animate && !reduce && (n >= 50000 || tAll - gainT > 0.12) && (!mob || tAll - gainS > 0.4)) { gainS = tAll; scw.animate([{ transform: 'scale(' + (n >= 50000 ? 1.1 : 1.04) + ')' }, { transform: 'scale(1)' }], { duration: n >= 50000 ? 420 : 200 }); }
      if (mob) return;
      if (gainEl && tAll - gainT < 0.12) { gainAcc += n; gainEl.textContent = '+' + fmt(gainAcc); gainT = tAll; return; }
      var g = document.createElement('div'); g.className = 'bg-gain'; gainAcc = n; gainEl = g; gainT = tAll; g.textContent = '+' + fmt(n); if (n >= 50000) g.style.fontSize = '44px'; scw.appendChild(g);
      if (g.animate) g.animate([{ opacity: 0, transform: 'translate(-50%,-6px) scale(.6)' }, { opacity: 1, transform: 'translate(-50%,8px) scale(1.15)', offset: 0.2 }, { opacity: 1, transform: 'translate(-50%,14px) scale(1)', offset: 0.6 }, { opacity: 0, transform: 'translate(-50%,30px) scale(.9)' }], { duration: 750, easing: 'ease-out' }).onfinish = function () { g.remove(); if (gainEl === g) gainEl = null; }; else g.remove();
    }

    // ---- 효과 ----
    function applyFx(fx, bx, by) {
      var c = FXC[fx], big = !mob || tAll - lastBig > 1.2; lastBig = tAll; S.fx(); pop(FXTXT[fx], fx === 'fever' ? null : c, fx === 'fever' ? 'rb' : ''); if (big) doFlash(c, 0.3, 420); shake(5); ring(bx, by, c, mob ? 110 : 170, 4); ring(bx, by, '#fff', mob ? 70 : 110, 2); burst(bx, by, c, mob ? 14 : 30, 380); bulbBoost = Math.max(bulbBoost, 0.8);
      if (fx === 'wide') { eff.wide = EFFDUR.wide; padW = padW0 * 1.6; pad.classList.add('wide'); }
      else if (fx === 'slow') { eff.slow = EFFDUR.slow; }
      else if (fx === 'fever') { eff.fever = EFFDUR.fever; floor.classList.add('fever'); zoomLines(mob ? 22 : 50); }
      else if (fx === 'bonus') { lives = Math.min(MAXL, lives + 1); drawLives(); var ls = lvBox.querySelectorAll('i'); if (ls[lives - 1]) ls[lives - 1].classList.add('new'); }
      else if (fx === 'multi') {
        var src = balls.filter(function (b) { return !b.onPad; }); if (!src.length) src = balls.slice(0, 1);
        src.slice(0, 3).forEach(function (b) {
          var sp = Math.hypot(b.vx, b.vy) || BASE, a = Math.atan2(b.vy, b.vx);
          [-0.5, 0.5].forEach(function (da) { if (balls.length >= 8) return; var nb = mkBall(b.x, b.y, Math.cos(a + da) * sp, Math.sin(a + da) * sp); gemBall(nb); putBall(nb); });
        });
      }
    }
    function jackpot(x, y) {
      lastJack = tAll; var bonus = 100000 * mult * (eff.fever > 0 ? 2 : 1), big = !mob || tAll - lastBig > 1.2; lastBig = tAll;
      S.jack(); if (big) rays(); pop('BRILLIANT!<small>+' + fmt(bonus) + '</small>', null, 'big rb', 1800); if (big) doFlash(GL, 0.35, 600); shake(7); bulbBoost = 2.2;
      stardust(mob ? 14 : 50, -10, H * 0.6); zoomLines(mob ? 22 : 50, GL); addScore(bonus, x, y, YE);
      scw.classList.add('hot'); setTimeout(function () { scw.classList.remove('hot'); }, 1600);
    }

    // ---- 벽돌 파편: 깨진 벽돌이 조각나 중력으로 떨어짐 ----
    function glassCut() { var q = function () { return 0.55 + Math.random() * 0.45; }; return Math.random() < 0.4 ? [[-q(), -q()], [q(), -q() * 0.4], [-q() * 0.3, q()]] : [[-q(), -q()], [q(), -q()], [q() * 0.7, q()], [-q(), q() * 0.6]]; }
    function shatter(b, ball) {
      var n = mob || LQ ? (rush() >= 3 || LQ ? 2 : 4) : rush() >= 8 ? 3 : 6, cw = b.w / n, bvx = ball ? ball.vx : 0, bvy = ball ? ball.vy : -300;
      var CM = LQ ? 24 : mob ? 40 : 90; if (chunks.length + n > CM) chunks.splice(0, chunks.length + n - CM);
      for (var i = 0; i < n; i++) chunks.push({ x: b.x + cw * (i + 0.5), y: b.y + b.h / 2, w: cw - 2, h: b.h - (Math.random() * 4), vx: (i - (n - 1) / 2) * (90 + Math.random() * 110) + bvx * 0.18, vy: -(140 + Math.random() * 200) + bvy * 0.14, r: 0, vr: (Math.random() - 0.5) * 14, c: b.c, l: 1, k: glassCut() });
    }
    function chipOff(b, ball) { chunks.push({ x: b.x + b.w * (0.2 + Math.random() * 0.6), y: b.y + b.h / 2, w: 10 + Math.random() * 10, h: 6 + Math.random() * 6, vx: (Math.random() - 0.5) * 220, vy: -(120 + Math.random() * 120), r: 0, vr: (Math.random() - 0.5) * 18, c: '#C9EEFB', l: 0.8, k: glassCut() }); }
    // ---- 천장 돌파: 공이 벽돌 사이 틈을 뚫고 위로 넘어간 순간 (빈 곳으로 지나가면 돌파가 아님) ----
    function inGap(b) {   // 같은 줄에서 양옆이 벽돌(한쪽은 옆벽도 됨)이고, 틈이 벽돌 세 장 폭 이하인지
      var l = -1, r = W + 1, cw = bricks.length ? bricks[0].w + GAP : 0; for (var i = 0; i < bricks.length; i++) { var q = bricks[i]; if (!q.alive || b.y < q.y - GAPY / 2 || b.y > q.y + q.h + GAPY / 2) continue; if (q.x + q.w / 2 < b.x) l = Math.max(l, q.x + q.w); else r = Math.min(r, q.x); }
      return (l >= 0 || r <= W) && Math.min(r, W) - Math.max(l, 0) <= cw * 3 + GAP * 1.5;
    }
    function breakThrough(b) {
      var t0 = tAll - lastBrk > 5; lastBrk = tAll;
      S.brk(); ring(b.x, b.y, '#FFFFFF', mob ? 120 : 200, 4); ring(b.x, b.y, CY, mob ? 80 : 130, 3); burst(b.x, b.y, '#FFFFFF', mob ? 16 : 40, 420);
      if (!t0) return;   // 5초 안에 이어진 돌파는 글자 없이 천장 빛으로만
      slowMo = 0.38; doFlash('#FFFFFF', 0.45, 520); shake(9); bulbBoost = 2.4; zoomLines(mob ? 24 : 60, '#fff');
      pop('BREAK THROUGH!<small>CEILING SCORE ×2</small>', null, 'big rb', 1500);
    }
    // ---- 벽돌 맞음 ----
    function hitBrick(b, ball) {
      var cx = b.x + b.w / 2, cy = b.y + b.h / 2; b.hp--; var busy = rush() >= (mob ? 3 : 8); if (!busy && (!mob || glints.length < 5)) glints.push({ x: b.x, y: b.y, w: b.w, h: b.h, t: 0 });
      if (b.hp > 0) { b.el.classList.add('cr'); gemOf(b, b.gi); S.hard(); shake(4); burst(cx, cy, '#fff', 12, 240); ring(cx, cy, b.c, 56); addScore(2500 * mult, cx, b.y, '#fff'); rallyPts += 2500 * mult; hitStop(0.06); chipOff(b, ball); return; }
      b.alive = false; alive--; chain++; combo++; setMult(multOf(chain));
      var fv = eff.fever > 0, up = ball && ball.up, pts = (b.d.hp ? 12500 : b.d.fx ? 15000 : 5000) * mult * (fv ? 2 : 1) * (up ? 2 : 1) * PK; rallyPts += pts;
      addScore(pts, cx, b.y, fv ? RAIN[combo % RAIN.length] : up ? CY : b.c);
      // 연타가 쌓일수록 멈칫 · 흔들림 · 파편 · 저음이 단계적으로 커짐
      if (tAll - lastBrickSnd > 0.06) { lastBrickSnd = tAll; S.brick(chain); if (chain >= 4) S.kick(chain); }
      burst(cx, cy, up ? '#FFFFFF' : b.c, mob ? (busy ? 4 : Math.min(12, 6 + (chain >> 2))) : busy ? 14 : Math.min(40, 16 + chain)); if (!busy || rings.length < 3) ring(cx, cy, up ? CY : b.c, (mob ? 48 : 64) + Math.min(mob ? 40 : 80, chain * 3), 2 + Math.min(3, chain * 0.12));
      hitStop(0.03 + Math.min(0.06, chain * 0.004)); shake(1.6 + Math.min(7, chain * 0.35));
      if (chain >= 5 && chain % 5 === 0) { doFlash('#FFFFFF', Math.min(0.32, 0.1 + chain * 0.006), 240); bulbBoost = Math.max(bulbBoost, 1); }
      shatter(b, ball); cmbHit();
      if (b.el.animate) b.el.animate(mob ? [{ transform: 'scale(1.1)', opacity: 1 }, { transform: 'scale(1)', opacity: 0 }] : [{ transform: 'scale(1.1)', opacity: 1 }, { transform: 'scale(1)', opacity: 0 }], { duration: 110, fill: 'forwards' });
      setTimeout(function () { b.el.remove(); }, 120);
      if (b.d.href) { var g = document.createElement('a'); g.className = 'bg-g'; g.href = pre + b.d.href; g.innerHTML = (mob && b.d.m ? b.d.m : b.d.t) + '<span>→</span>'; g.style.cssText = 'left:' + b.x + 'px;top:' + b.y + 'px;width:' + b.w + 'px;height:' + b.h + 'px'; floor.appendChild(g); b.ghost = g; setTimeout(function () { g.classList.add('on'); }, 260); }
      var nl = Math.min(4, Math.floor((speedMul - 1) / 0.12 + 1e-6)); speedMul = Math.min(1.55, speedMul + 0.008);
      var lv2 = Math.min(4, Math.floor((speedMul - 1) / 0.12 + 1e-6));
      recent.push(tAll); recent = recent.filter(function (t) { return tAll - t < 1.0; });
      if (alive === 0) { finale(ball, cx, cy); return; }
      if (b.d.fx) applyFx(b.d.fx, cx, cy);
      else if (recent.length >= 4 && tAll - lastJack > 2.5) jackpot(cx, cy);
      else if (lv2 > nl) { S.speed(); pop('SPEED UP!', OR, '', 900); zoomLines(60, '#fff'); doFlash(OR, 0.18, 300); }
      else if (chain === 15 && tAll - lastJack > 2.5) jackpot(cx, cy);
      if (alive === 1) { S.last(); pop('LAST ONE!', RED, '', 1200); tScale = 0.78; }
      if (alive <= 6) bricks.forEach(function (q) { if (q.alive) q.el.classList.add('dz'); });
    }
    function finale(ball, x, y) {
      endRally(); mode = 'win'; freeze = 0; tScale = 1; S.boom(); doFlash(CY, 0.4, 620); shake(mob ? 7 : 14);   // 스테이지 클리어: 화면 전체 흰색 대신 가운데서 퍼지는 시안빛
      bulbBoost = 3;
      ['#FFFFFF', '#FFFFFF', '#13B5EA', '#BDEBFA', IV].forEach(function (c, i) { burst(x, y, c, 30, 300 + i * 90); ring(x, y, c, 80 + i * 70, 4); });
      zoomLines(90, '#fff'); hb.style.opacity = 0;
      setTimeout(function () { win(ball); }, 520);
    }

    // ---- 시작 / 진행 ----
    var raf = 0, last = 0, tStart = 0;
    function slotLocal() { var s = slot.getBoundingClientRect(), f = floor.getBoundingClientRect(); return { x: s.left + s.width / 2 - f.left, y: s.top + s.height / 2 - f.top }; }
    var lives0 = 0;
    function ready() { mode = 'ready'; if (fitPend && refitNow) refitNow(true); chain = 0; setMult(1); var b = balls[0] || mkBall(padX, padY() - R, 0, 0); b.onPad = true; b.vx = b.vy = 0; b.hist = []; if (!b.gem) { if (!lives0) { lives0 = 1; ring(b.x, b.y, '#FFFFFF', 46); burst(b.x, b.y, '#BDEBFA', 14, 160); } gemBall(b); } putBall(b); say(HINT); }
    function launch() {
      if (mode !== 'ready') return; S.launch();
      balls.forEach(function (b) { if (b.onPad) { var a = (-90 + (Math.random() * 30 - 15)) * Math.PI / 180, sp = BASE * speedMul * STAGES[stage].spd; b.vx = Math.cos(a) * sp; b.vy = Math.sin(a) * sp; b.onPad = false; } });
      if (!tStart) tStart = performance.now(); mode = 'play'; say('');
    }
    function endEffects() { eff.wide = eff.slow = eff.fever = 0; padW = padW0; pad.classList.remove('wide'); floor.classList.remove('fever'); }
    function lose() {
      lives--; drawLives(); endRally(); chain = 0; setMult(1); shake(8); doFlash(RED, 0.45, 500); S.lose(); endEffects(); tScale = alive === 1 ? 0.78 : 1;
      if (lives <= 0) { mode = 'over'; hb.style.opacity = 0; S.over(); pop('GAME OVER', RED, 'big', 1800);
        var nb = score > best; if (nb) { best = score; showBest(); record(); try { localStorage.setItem(KEY, String(score)); } catch (e) {} }
        say('STAGE ' + (stage + 1) + ' · ' + STAGES[stage].name + '에서 종료' + (mob ? '<br>' : ' · ') + 'SCORE <b>' + fmt(score) + '</b>' + (nb ? ' · 최고 기록!' : '') + ' <button type="button">다시 하기</button>'); msgEl.querySelector('button').onclick = restart; wmEnd(true); return; }
      pop('OOPS!', RED); mkBall(padX, padY() - R, 0, 0); ready();
    }
    // PC 보너스 무대: 남은 공을 화면 가운데로 크게 불러내 하나씩 터뜨리며 점수판에 꽂음
    function bonusStage(n, gap) {
      var fr = floor.getBoundingClientRect(), dots = [].slice.call(lvBox.querySelectorAll('i:not(.off)')).slice(-n), SZ = 132, sp = Math.min(142, (W - 60) / n);
      var cy = fr.top + H * 0.71, cx0 = fr.left + W / 2 - (n - 1) * sp / 2, t = reelEl.getBoundingClientRect();
      var lab = document.createElement('div'); lab.innerHTML = 'BONUS <b></b>';
      lab.style.cssText = 'position:fixed;z-index:9999;pointer-events:none;left:' + (fr.left + W / 2) + 'px;top:' + (cy + 76) + 'px;transform:translateX(-50%);font:700 15px/1 "JetBrains Mono",ui-monospace,monospace;letter-spacing:.32em;color:#13B5EA;white-space:nowrap;text-shadow:0 0 14px rgba(19,181,234,.7)';
      document.body.appendChild(lab); var lb = lab.querySelector('b'); lb.style.cssText = 'display:inline-block;margin-left:8px;letter-spacing:0;font:800 30px/1 Pretendard,system-ui,sans-serif;color:#FFFFFF';
      lab.animate([{ opacity: 0, transform: 'translate(-50%,10px)' }, { opacity: 1, transform: 'translate(-50%,0)' }], { duration: 400, fill: 'forwards' });
      var orbs = dots.map(function (d, k) {
        var a = d.getBoundingClientRect(), x0 = a.left + a.width / 2, y0 = a.top + a.height / 2, x1 = cx0 + k * sp, o = document.createElement('div');
        o.style.cssText = 'position:fixed;z-index:9999;pointer-events:none;left:' + (x1 - SZ / 2) + 'px;top:' + (cy - SZ / 2) + 'px;width:' + SZ + 'px;height:' + SZ + 'px'; gemDress(o, SZ, 1.75);
        document.body.appendChild(o); setTimeout(function () { d.classList.add('off'); }, k * 90);
        o.animate([{ transform: 'translate(' + (x0 - x1) + 'px,' + (y0 - cy) + 'px) scale(.16)', opacity: 0.9 }, { transform: 'translate(0,-24px) scale(1.15)', offset: 0.75 }, { transform: 'translate(0,0) scale(1)' }], { duration: 640, delay: k * 90, easing: 'cubic-bezier(.3,.7,.3,1)', fill: 'backwards' });
        o.__float = o.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-6px)' }, { transform: 'translateY(0)' }], { duration: 1100, delay: 640 + k * 90, iterations: Infinity, easing: 'ease-in-out' });
        return { el: o, x: x1 };
      });
      S.launch();
      orbs.forEach(function (ob, k) {
        setTimeout(function () {
          var last = k === n - 1, lx = ob.x - fr.left, ly = cy - fr.top;
          if (ob.el.__float) ob.el.__float.cancel();
          ob.el.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.45)', offset: 0.35 }, { transform: 'scale(0)', opacity: 0 }], { duration: 300, easing: 'ease-in', fill: 'forwards' }).onfinish = function () { ob.el.remove(); };
          burst(lx, ly, '#BDEBFA', last ? 40 : 26, last ? 420 : 320); burst(lx, ly, '#FFFFFF', 10, 260); burst(lx, ly, '#FF8FD0', 7, 340); burst(lx, ly, '#7DF5DC', 7, 340); for (var sk0 = 0; sk0 < 14; sk0++) { var sa = Math.random() * 6.283, sd = 20 + Math.random() * 90; twk.push({ x: lx + Math.cos(sa) * sd, y: ly + Math.sin(sa) * sd, l: 1.1, s: 5 + Math.random() * 7, c: ['#FFFFFF', '#FFC1E4', '#B6FFF0'][sk0 % 3] }); } ring(lx, ly, '#13B5EA', last ? 150 : 100, 4); ring(lx, ly, '#FFFFFF', last ? 90 : 60, 2);
          addScore(50000, lx, ly - 30, '#FFFFFF'); S.bonus(k); shake(last ? 7 : 4); doFlash('#13B5EA', last ? 0.28 : 0.14, 360); bulbBoost = Math.max(bulbBoost, last ? 2.4 : 1.4);
          lb.textContent = '×' + (k + 1); lb.animate([{ transform: 'scale(1.8)', color: '#BDEBFA' }, { transform: 'scale(1)', color: '#FFFFFF' }], { duration: 380, easing: 'cubic-bezier(.3,1.6,.5,1)' });
          // 빛줄기: 터진 자리에서 점수판으로 짧게 쏘아 올림
          var sx = ob.x, sy = cy, tx = t.left + t.width * (0.45 + k * 0.12), ty = t.top + t.height / 2, ang = Math.atan2(ty - sy, tx - sx) * 180 / Math.PI;
          // 혜성: 작은 빛 구슬이 짧은 꼬리를 달고 점수판으로 날아감
          var cm = document.createElement('div'), TL = 70; cm.style.cssText = 'position:fixed;z-index:9998;pointer-events:none;left:' + sx + 'px;top:' + sy + 'px;width:0;height:0';
          cm.innerHTML = '<i style="position:absolute;right:4px;top:-3px;width:' + TL + 'px;height:6px;border-radius:6px;background:linear-gradient(90deg,rgba(19,181,234,0),rgba(127,216,245,.75));filter:blur(1px)"></i><b style="position:absolute;left:-10px;top:-10px;width:20px;height:20px;border-radius:50%;box-shadow:0 0 16px 5px rgba(255,255,255,.6),0 0 30px 8px rgba(19,181,234,.7)"></b>'; dress(cm.lastChild, 24, ballArt, 60);
          document.body.appendChild(cm);
          cm.animate([{ transform: 'translate(0,0) rotate(' + ang + 'deg) scale(.6)', opacity: 0 }, { transform: 'translate(' + (tx - sx) * 0.15 + 'px,' + (ty - sy) * 0.15 + 'px) rotate(' + ang + 'deg) scale(1)', opacity: 1, offset: 0.2 }, { transform: 'translate(' + (tx - sx) + 'px,' + (ty - sy) + 'px) rotate(' + ang + 'deg) scale(.7)', opacity: 1 }], { duration: 300, easing: 'cubic-bezier(.5,0,.8,.6)', fill: 'forwards' }).onfinish = function () { cm.remove(); };
          setTimeout(function () { if (scw.animate) scw.animate([{ transform: 'scale(' + (last ? 1.12 : 1.07) + ')' }, { transform: 'scale(1)' }], { duration: 320, easing: 'cubic-bezier(.3,1.6,.5,1)' });
            var hf = document.createElement('div'); hf.style.cssText = 'position:fixed;z-index:9999;pointer-events:none;left:' + (tx - 40) + 'px;top:' + (ty - 40) + 'px;width:80px;height:80px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,255,.9),rgba(19,181,234,.5) 40%,rgba(19,181,234,0) 70%)';
            document.body.appendChild(hf); hf.animate([{ transform: 'scale(.3)', opacity: 1 }, { transform: 'scale(1.6)', opacity: 0 }], { duration: 380, easing: 'ease-out' }).onfinish = function () { hf.remove(); }; }, 300);
          if (last) setTimeout(function () { lab.animate([{ opacity: 1 }, { opacity: 0, transform: 'translate(-50%,-10px)' }], { duration: 500, delay: 500, fill: 'forwards' }).onfinish = function () { lab.remove(); }; }, 0);
        }, 900 + k * gap);
      });
    }
    function flyLife(k, lastOne) {
      var lit = lvBox.querySelectorAll('i:not(.off)'), dot = lit[lit.length - 1];
      var land = function () { addScore(50000, null); S.bonus(k); bulbBoost = Math.max(bulbBoost, 1.4); if (scw.animate && !reduce) scw.animate([{ transform: 'scale(1.08)' }, { transform: 'scale(1)' }], { duration: 260, easing: 'ease-out' }); };
      if (!dot || reduce || !document.body.animate) { if (dot) dot.classList.add('off'); land(); return; }
      var a = dot.getBoundingClientRect(), t = reelEl.getBoundingClientRect(), x0 = a.left + a.width / 2, y0 = a.top + a.height / 2, x1 = t.left + t.width * (0.55 + Math.random() * 0.3), y1 = t.top + t.height / 2, dx = x1 - x0, dy = y1 - y0, sz = mob ? 46 : 52;
      if (dot.animate) dot.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.9)' }, { transform: 'scale(1)' }], { duration: 220 });
      setTimeout(function () { dot.classList.add('off'); }, 120);
      var o = document.createElement('div'); o.style.cssText = 'position:fixed;z-index:9999;pointer-events:none;left:' + (x0 - sz / 2) + 'px;top:' + (y0 - sz / 2) + 'px;width:' + sz + 'px;height:' + sz + 'px;'; gemDress(o, sz, 1.7);
      document.body.appendChild(o); S.launch();
      var lift = -Math.max(60, Math.abs(dx) * 0.35);
      o.animate([{ transform: 'translate(0,0) scale(1)' }, { transform: 'translate(' + dx * 0.35 + 'px,' + (dy * 0.2 + lift) + 'px) scale(1.7)', offset: 0.45 }, { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.5)', opacity: 1 }],
        { duration: 520, easing: 'cubic-bezier(.45,0,.6,1)', fill: 'forwards' }).onfinish = function () {
        o.remove(); land();
        var f = document.createElement('div'); f.style.cssText = 'position:fixed;z-index:9999;pointer-events:none;left:' + (x1 - 30) + 'px;top:' + (y1 - 30) + 'px;width:60px;height:60px;border-radius:50%;border:2px solid #BDEBFA;box-shadow:0 0 20px rgba(19,181,234,.8)';
        document.body.appendChild(f); f.animate([{ transform: 'scale(.3)', opacity: 1 }, { transform: 'scale(' + (lastOne ? 2.6 : 1.8) + ')', opacity: 0 }], { duration: lastOne ? 640 : 420, easing: 'ease-out' }).onfinish = function () { f.remove(); };
        if (!mob) return;   // PC는 점수판 아래 +표시가 따로 뜸
        var g = document.createElement('div'); g.textContent = '+50,000'; g.style.cssText = 'position:fixed;z-index:9999;pointer-events:none;left:' + x1 + 'px;top:' + (y1 - 6) + 'px;font:800 ' + (mob ? 18 : 22) + 'px/1 Pretendard,system-ui,sans-serif;color:#FFFFFF;text-shadow:0 0 12px rgba(19,181,234,.9);white-space:nowrap';
        document.body.appendChild(g); g.animate([{ transform: 'translate(-50%,0) scale(.6)', opacity: 0 }, { transform: 'translate(-50%,-26px) scale(1.15)', opacity: 1, offset: 0.3 }, { transform: 'translate(-50%,-44px) scale(1)', opacity: 0 }], { duration: 800, easing: 'ease-out' }).onfinish = function () { g.remove(); };
      };
    }
    // 남은 시간 보상: HUD 시계가 가운데로 커져 나와 00:00:00:00까지 줄며, 줄어든 시간만큼 점수판으로 빛이 흘러 들어감
    function timeBonus(ms, tb) {
      var fr = floor.getBoundingClientRect(), hb = hud.getBoundingClientRect().bottom + (mob ? 14 : 24), cx = fr.left + W / 2, cy = hb + (fr.bottom - hb) * 0.46, big = mob ? 40 : 64, ck = clkEl.getBoundingClientRect(), tr = reelEl.getBoundingClientRect();
      var wrap = document.createElement('div');
      wrap.style.cssText = 'position:fixed;z-index:9999;pointer-events:none;left:' + cx + 'px;top:' + cy + 'px;transform:translate(-50%,-50%);width:max-content;display:flex;flex-direction:column;align-items:center;gap:' + (mob ? 12 : 16) + 'px;white-space:nowrap';
      wrap.innerHTML = '<div class="tb-k">TIME BONUS</div>' + CLK + '<div class="tb-s">+0</div><div class="tb-r">남은 시간 1초 = ' + fmt(TPT) + '점</div>';
      var scrim = document.createElement('div'); scrim.style.cssText = 'position:fixed;z-index:9998;pointer-events:none;left:' + (fr.left - 6) + 'px;width:' + (fr.width + 12) + 'px;top:' + hb + 'px;height:' + (fr.bottom - hb + 6) + 'px;border-radius:14px;background:radial-gradient(ellipse at 50% 46%,rgba(11,15,26,.96),rgba(11,15,26,.84) 70%);-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px)';
      document.body.appendChild(scrim); if (scrim.animate) scrim.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 350, fill: 'both' });
      document.body.appendChild(wrap);
      var k = wrap.querySelector('.tb-k'), bc = wrap.querySelector('.bg-clk'), sum = wrap.querySelector('.tb-s'), rate = wrap.querySelector('.tb-r'), bcv = bc.querySelector('.bg-tcv'), setBig = mkClock(bcv); bc.classList.add('big');
      k.style.cssText = 'font:700 ' + (mob ? 12 : 14) + 'px/1 "JetBrains Mono",ui-monospace,monospace;letter-spacing:.42em;color:#13B5EA;text-shadow:0 0 14px rgba(19,181,234,.7);opacity:0';
      bc.style.cssText = 'width:auto;padding:' + (mob ? '12px 22px 12px 14px' : '16px 30px 16px 18px') + ';border-radius:16px;border-color:#13B5EA;box-shadow:0 0 0 4px #0B0F1A,0 0 0 5px rgba(19,181,234,.35),0 24px 60px rgba(0,0,0,.6),0 0 70px rgba(19,181,234,.3)';
      bcv.style.fontSize = big + 'px'; bc.querySelector('.bg-ck').style.fontSize = (mob ? 9 : 11) + 'px';
      sum.style.cssText = 'font:800 ' + (mob ? 34 : 48) + 'px/1 Pretendard,system-ui,sans-serif;font-variant-numeric:tabular-nums;letter-spacing:-.02em;color:#FFFFFF;text-shadow:0 0 22px rgba(19,181,234,.75);opacity:0';
      rate.style.cssText = 'font:500 ' + (mob ? 12 : 13) + 'px/1 Pretendard,system-ui,sans-serif;color:rgba(255,255,255,.55);letter-spacing:.04em;opacity:0';
      setBig(ms); say(''); clkEl.classList.add('dim');
      var b0 = bc.getBoundingClientRect(), sc = ck.width / b0.width, dx = (ck.left + ck.width / 2) - (b0.left + b0.width / 2), dy = (ck.top + ck.height / 2) - (b0.top + b0.height / 2);
      var anim = !!(bc.animate && !reduce), IN = anim ? 650 : 0, WAIT = 280, dur = Math.max(1300, Math.min(3000, ms * 0.016));
      if (anim) { bc.animate([{ transform: 'translate(' + dx + 'px,' + dy + 'px) scale(' + sc + ')', opacity: .6 }, { transform: 'none', opacity: 1 }], { duration: IN, easing: 'cubic-bezier(.2,.9,.25,1.12)', fill: 'both' });
        [k, rate, sum].forEach(function (e, n) { e.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 380, delay: IN - 200 + n * 90, fill: 'forwards' }); }); }
      else [k, rate, sum].forEach(function (e) { e.style.opacity = 1; });
      S.ui();
      setTimeout(function () {
        var t0 = performance.now(), given = 0, lastFx = 0;
        (function f(now) {
          var p = Math.min(1, (now - t0) / dur), left = p >= 1 ? 0 : ms * (1 - p), got = p >= 1 ? tb : Math.min(tb, Math.floor((ms - left) / 100) * TPT / 10);
          setBig(left); setClk(left);
          if (got > given) { addScore(got - given, null); given = got; sum.textContent = '+' + fmt(given); }
          if (now - lastFx > (mob ? 85 : 60) && p < 1) { lastFx = now;
            bell(900 + 2200 * p, 0.09, 0.022, 0, [[1, 1], [2, 0.15]]);
            if (anim) { var b = bc.getBoundingClientRect(), o = document.createElement('i'), sx = b.left + b.width * (0.3 + Math.random() * 0.6), sy = b.top - 4, ex = tr.left + tr.width * (0.55 + Math.random() * 0.35), ey = tr.top + tr.height / 2, sz = mob ? 5 : 7;
              o.style.cssText = 'position:fixed;z-index:9999;pointer-events:none;left:' + (sx - sz / 2) + 'px;top:' + (sy - sz / 2) + 'px;width:' + sz + 'px;height:' + sz + 'px;border-radius:50%;background:#FFFFFF;box-shadow:0 0 10px 3px rgba(19,181,234,.9)';
              document.body.appendChild(o);
              o.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: 'translate(' + (ex - sx) * 0.5 + 'px,' + ((ey - sy) * 0.5 - 60) + 'px) scale(1.2)', opacity: 1, offset: .5 }, { transform: 'translate(' + (ex - sx) + 'px,' + (ey - sy) + 'px) scale(.4)', opacity: .2 }], { duration: 520, easing: 'cubic-bezier(.5,0,.6,1)' }).onfinish = function () { o.remove(); }; } }
          if (p < 1) return requestAnimationFrame(f);
          // 0초 도달: 시계 꺼지고 합계가 도장처럼 찍힘
          bc.classList.add('zero'); clkEl.classList.remove('dim', 'low'); clkEl.classList.add('zero');
          S.mul(5); bulbBoost = Math.max(bulbBoost, 1.8);
          var sr = sum.getBoundingClientRect(); ring(sr.left + sr.width / 2 - fr.left, sr.top + sr.height / 2 - fr.top, GD, mob ? 110 : 170, 3); burst(sr.left + sr.width / 2 - fr.left, sr.top + sr.height / 2 - fr.top, GD, mob ? 18 : 32);
          if (anim) { sum.animate([{ transform: 'scale(1.45)', color: '#13B5EA' }, { transform: 'scale(1)', color: '#FFFFFF' }], { duration: 560, easing: 'cubic-bezier(.3,1.7,.5,1)' });
            if (scw.animate) scw.animate([{ transform: 'scale(1.1)' }, { transform: 'scale(1)' }], { duration: 480, easing: 'cubic-bezier(.3,1.6,.5,1)' });
            wrap.animate([{ opacity: 1 }, { opacity: 0, transform: 'translate(-50%,-56%)' }], { duration: 450, delay: 1100, fill: 'forwards' }).onfinish = function () { wrap.remove(); }; scrim.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 500, delay: 1150, fill: 'forwards' }).onfinish = function () { scrim.remove(); }; }
          else setTimeout(function () { wrap.remove(); scrim.remove(); }, 1300);
        })(t0);
      }, IN + WAIT);
      return IN + WAIT + dur + 1600;
    }
    function stageCard(n, done) {
      var st = STAGES[n], fr = floor.getBoundingClientRect(), hb2 = hud.getBoundingClientRect().bottom + (mob ? 14 : 24);
      var scrim = document.createElement('div'); scrim.style.cssText = 'position:fixed;z-index:9998;pointer-events:none;left:' + (fr.left - 6) + 'px;width:' + (fr.width + 12) + 'px;top:' + hb2 + 'px;height:' + (fr.bottom - hb2 + 6) + 'px;border-radius:14px;background:radial-gradient(ellipse at 50% 46%,rgba(11,15,26,.96),rgba(11,15,26,.86) 70%)';
      var w = document.createElement('div'); w.style.cssText = 'position:fixed;z-index:9999;pointer-events:none;left:' + (fr.left + W / 2) + 'px;top:' + (hb2 + (fr.bottom - hb2) * 0.44) + 'px;transform:translate(-50%,-50%);width:max-content;text-align:center';
      w.innerHTML = '<div style="font:700 ' + (mob ? 12 : 14) + 'px/1 \'JetBrains Mono\',ui-monospace,monospace;letter-spacing:.42em;color:#13B5EA;text-shadow:0 0 14px rgba(19,181,234,.7)">STAGE ' + String(n + 1).padStart(2, '0') + ' / ' + String(STAGES.length).padStart(2, '0') + '</div>' +
        '<div style="margin-top:' + (mob ? 14 : 18) + 'px;font:800 ' + (mob ? (st.name.length > 8 ? 40 : 56) : 92) + 'px/1 Pretendard,system-ui,sans-serif;letter-spacing:-.04em;color:#FFFFFF">' + st.name + '<span style="display:inline-block;width:.16em;height:.16em;border-radius:50%;background:#13B5EA;margin-left:.06em;box-shadow:0 0 18px rgba(19,181,234,.9)"></span></div>' +
        (st.note ? '<div style="margin-top:' + (mob ? 16 : 22) + 'px;font:500 ' + (mob ? 13 : 15) + 'px/1.4 Pretendard,system-ui,sans-serif;color:rgba(255,255,255,.62)">' + st.note + '</div>' : '');
      document.body.appendChild(scrim); document.body.appendChild(w);
      S.fx(); bulbBoost = Math.max(bulbBoost, 1.6);
      var an = !!(w.animate && !reduce);
      if (an) { scrim.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300, fill: 'both' }); w.animate([{ opacity: 0, transform: 'translate(-50%,-46%) scale(1.25)', letterSpacing: '.1em' }, { opacity: 1, transform: 'translate(-50%,-50%) scale(1)' }], { duration: 520, easing: 'cubic-bezier(.2,.9,.25,1.1)', fill: 'both' }); }
      setTimeout(function () {
        done();
        if (an) { w.animate([{ opacity: 1 }, { opacity: 0, transform: 'translate(-50%,-58%) scale(.96)' }], { duration: 420, fill: 'forwards' }).onfinish = function () { w.remove(); }; scrim.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 520, fill: 'forwards' }).onfinish = function () { scrim.remove(); }; }
        else { w.remove(); scrim.remove(); }
      }, 2100);
    }
    function nextStage() {
      stage++; applyStage();
      floor.querySelectorAll('.bg-g').forEach(function (g) { g.remove(); });
      tmFrozen = false; remMs = TLIM * 1000; tmSec = TLIM; setClk(remMs); clkEl.classList.remove('low', 'zero', 'dim'); clkEl.classList.add('idle');
      speedMul = 1; chain = combo = 0; tScale = 1; recent = []; rallyPts = 0; upN = 0; slowMo = 0; endEffects(); setMult(1);
      build(); padX = padTarget = W / 2; putPad(); mkBall(padX, padY() - R, 0, 0); ready();
    }
    // ---- 3판 클리어 폭죽: 화면 전체를 덮는 전용 캔버스 (클릭은 통과) · salvo = 클리어 순간 연발, grand = 정산 뒤 피날레 ----
    var fw = null, FWC = ['#FFFFFF', '#BDEBFA', '#7FD8F5', '#13B5EA', '#3E8BFF'];
    function fwStop() { if (!fw) return; var f = fw; fw = null; cancelAnimationFrame(f.raf); f.cv.remove(); f.fl.remove(); }
    function fwStart(kind) {
      fwStop();
      var c = document.createElement('canvas'), fl = document.createElement('div'), vw = window.innerWidth, vh = window.innerHeight, dpr = Math.min(1.5, window.devicePixelRatio || 1), g = c.getContext('2d');
      c.className = 'bg-fw'; c.width = Math.round(vw * dpr); c.height = Math.round(vh * dpr);
      c.style.cssText = 'position:fixed;left:0;top:0;width:100vw;height:100vh;z-index:9990;pointer-events:none';
      fl.style.cssText = 'position:fixed;inset:0;z-index:9989;pointer-events:none;opacity:0;background:radial-gradient(circle at 50% 40%,rgba(19,181,234,.55),transparent 75%)';
      document.body.appendChild(fl); document.body.appendChild(c); g.scale(dpr, dpr); g.lineCap = 'round';
      var U = Math.min(1.25, Math.max(0.62, Math.min(vw, vh) / 720)), CAP = mob ? 1100 : 2800, P = [], K = [], Q = [], T = 0, prev = performance.now(), lastFl = -9, lastSnd = -9, lastCr = -9;
      var me = fw = { cv: c, fl: fl, raf: 0, n: 0 };
      function at(t, fn) { Q.push([t, fn]); }
      function flash2(k) { if (T - lastFl < 0.45 || !fl.animate) return; lastFl = T; fl.animate([{ opacity: k * 0.7 }, { opacity: 0 }], { duration: 420, easing: 'ease-out' }); }   // 번쩍임은 초당 2번 남짓까지만
      function bang(big) { if (!big && T - lastSnd < 0.09) return; lastSnd = T; hiss(big ? 1.1 : 0.4, big ? 0.34 : 0.13, big ? 1400 : 900 + Math.random() * 900, 120); tone(big ? 72 : 95 + Math.random() * 30, big ? 1 : 0.35, 'sine', big ? 0.7 : 0.32, 0, 38, true); }
      function crackle() { if (T - lastCr < 0.16) return; lastCr = T; for (var i = 0; i < 6; i++) hiss(0.04, 0.09, 5200, 3200, i * 0.035 + Math.random() * 0.03); }
      function dot(x, y, vx, vy, l, ci, s, o) { if (P.length >= CAP && !(o && o.must)) return; var p = { x: x, y: y, vx: vx, vy: vy, l: l, L: l, ci: ci, s: s, g: 150, d: 0.9, tp: 0 }; if (o) for (var k in o) p[k] = o[k]; P.push(p); }
      function glow(x, y, r, a) { g.globalCompositeOperation = 'lighter'; g.globalAlpha = a || 1; g.drawImage(SPR.gold, x - r, y - r, r * 2, r * 2); g.drawImage(SPR.ivory, x - r * 0.45, y - r * 0.45, r * 0.9, r * 0.9); g.globalAlpha = 1; }
      // 터지는 모양: 0 둥근 꽃 · 1 이중 고리 · 2 버드나무(길게 흘러내림) · 3 갈라져 한 번 더 터짐
      function boom(x, y, tp, pw) {
        me.n++; pw = pw || 1; var R0 = 430 * U * pw, n = Math.round((mob ? 58 : 105) * pw), c1 = Math.floor(Math.random() * 5), c2 = (c1 + 2) % 5, i, a, v;
        glow(x, y, 120 * U * pw, 0.9); bang(pw > 1.3); bulbBoost = Math.max(bulbBoost, 1.2);
        if (tp === 1) for (i = 0; i < n; i++) { a = i / n * 6.283 * 2; v = i < n / 2 ? R0 : R0 * 0.55; dot(x, y, Math.cos(a) * v, Math.sin(a) * v, 1.3, i < n / 2 ? c1 : c2, 2.2); }
        else if (tp === 2) for (i = 0; i < n; i++) { a = Math.random() * 6.283; v = R0 * (0.35 + Math.random() * 0.75); dot(x, y, Math.cos(a) * v, Math.sin(a) * v, 2.2 + Math.random() * 1.1, i % 4 ? 1 : 0, 1.8, { g: 105, d: 1.25, tp: 1 }); }
        else if (tp === 3) for (i = 0; i < 14; i++) { a = i / 14 * 6.283; dot(x, y, Math.cos(a) * R0 * 0.8, Math.sin(a) * R0 * 0.8, 0.62 + Math.random() * 0.12, 0, 3, { tp: 2, c2: c1 }); }
        else for (i = 0; i < n; i++) { a = Math.random() * 6.283; v = R0 * Math.sqrt(1 - Math.pow(Math.random() * 0.95, 2)) * (0.9 + Math.random() * 0.2); dot(x, y, Math.cos(a) * v, Math.sin(a) * v, 1.1 + Math.random() * 0.6, i % 3 ? c1 : c2, 2.3); }
      }
      // 로켓: 정한 높이까지 0.55~0.75초에 솟아올라 터짐
      function shoot(x0, x1, y1, tp, pw, dur) { K.push({ x0: x0 * vw, x1: x1 * vw, y1: y1 * vh, t: 0, D: dur || 0.62, tp: tp, pw: pw || 1, px: x0 * vw, py: vh }); }
      function fan(x, dir, n) { hiss(0.35, 0.12, 700, 4200); for (var i = 0; i < n; i++) { var a = -Math.PI / 2 + dir * (0.12 + Math.random() * 0.5), v = vh * (1.1 + Math.random() * 1.15); dot(x * vw, vh, Math.cos(a) * v, Math.sin(a) * v, 1.3 + Math.random() * 0.8, i % 5, 2.4, { g: 620, d: 0.75, tp: 1 }); } }
      function rnd(a, b) { return a + Math.random() * (b - a); }
      // 글자 폭죽: 불꽃이 모여 ALL CLEAR를 만들었다가 흩어짐
      function text() {
        var lines = vw < 700 ? ['ALL', 'CLEAR'] : ['ALL CLEAR'], o = document.createElement('canvas'), h = o.getContext('2d'), fs = Math.min(230, vw * (vw < 700 ? 0.27 : 0.155)); o.width = vw; o.height = Math.ceil(fs * 1.02 * lines.length + 20);
        h.font = '800 ' + fs + 'px Pretendard,system-ui,sans-serif'; h.textAlign = 'center'; h.textBaseline = 'middle'; lines.forEach(function (s, i) { h.fillText(s, vw / 2, 10 + fs * (0.52 + i * 1.02)); });
        var im = h.getImageData(0, 0, o.width, o.height).data, pts = [], st = Math.max(3, Math.round(fs / (mob ? 24 : 30))), x, y, top = vh * 0.52 - o.height / 2, card = msgEl.className.indexOf('win') >= 0 ? msgEl.getBoundingClientRect().top : 0, cy = vh * 0.52;
        if (card) { cy = Math.min(cy, card - o.height / 2 - 6); top = cy - o.height / 2; }
        for (y = 0; y < o.height; y += st) for (x = 0; x < o.width; x += st) if (im[(y * o.width + x) * 4 + 3] > 130) pts.push([x, y + top]);
        me.n++; me.txt = pts.length; glow(vw / 2, cy, 300 * U, 1); bang(true); flash2(0.4); shake(12); S.jack();
        pts.forEach(function (q) { dot(vw / 2, cy, 0, 0, 3.1, q[0] / vw < 0.5 ? (Math.random() < 0.3 ? 1 : 0) : (Math.random() < 0.3 ? 2 : 0), Math.max(1.8, st * 0.42), { must: 1, tp: 3, sx: vw / 2, sy: cy, tx: q[0], ty: q[1], g: 260, d: 0.8 }); });
      }
      var i;
      if (kind === 'salvo') {   // 마지막 벽돌이 깨진 직후 1초 남짓 연발
        at(0, function () { fan(0, 1, mob ? 45 : 90); fan(1, -1, mob ? 45 : 90); });
        for (i = 0; i < 9; i++) (function (k) { at(0.05 + k * 0.13, function () { shoot(rnd(0.2, 0.8), k % 2 ? rnd(0.55, 0.9) : rnd(0.1, 0.45), rnd(0.14, 0.48), k % 2, 0.9, 0.5); }); })(i);
      } else {
        // 1막: 한가운데 큰 한 방 + 양쪽 분수
        at(0, function () { shoot(0.5, 0.5, 0.32, 0, 1.7, 0.6); S.launch(); });
        at(0.6, function () { flash2(0.45); shake(14); fan(0, 1, mob ? 60 : 120); fan(1, -1, mob ? 60 : 120); });
        // 2막: 좌우 번갈아 연발
        for (i = 0; i < 12; i++) (function (k) { at(1.3 + k * 0.24, function () { var L = k % 2; shoot(L ? 0.15 : 0.85, L ? rnd(0.12, 0.45) : rnd(0.55, 0.88), rnd(0.12, 0.45), [0, 3, 1, 2][k % 4], rnd(0.85, 1.15)); }); })(i);
        // 3막: 왼→오른, 오른→왼 물결
        for (i = 0; i < 16; i++) (function (k) { at(4.4 + k * 0.1, function () { var p = k < 8 ? k / 7 : 1 - (k - 8) / 7; shoot(0.08 + p * 0.84, 0.08 + p * 0.84, 0.2 + 0.16 * Math.abs(p - 0.5), k < 8 ? 0 : 1, 0.75, 0.55); }); })(i);
        at(5.2, function () { fan(0, 1, mob ? 50 : 100); }); at(5.9, function () { fan(1, -1, mob ? 50 : 100); });
        // 4막: 불꽃 글자
        at(7.1, text);
        for (i = 0; i < 8; i++) (function (k) { at(7.5 + k * 0.26, function () { var L = k % 2; shoot(L ? 0.05 : 0.95, L ? rnd(0.08, 0.4) : rnd(0.6, 0.92), rnd(0.1, 0.24), k % 4 === 3 ? 3 : 0, 0.7, 0.55); }); })(i);
        // 5막: 기관총 연발 → 숨 멈춤 → 하늘을 덮는 마지막 한 방
        for (i = 0; i < 34; i++) (function (k) { at(9.9 + k * 0.075, function () { shoot(rnd(0.05, 0.95), rnd(0.06, 0.94), rnd(0.08, 0.58), Math.floor(Math.random() * 4), rnd(0.7, 1.1), 0.48); if (k % 11 === 0) { fan(0, 1, 40); fan(1, -1, 40); shake(8); } }); })(i);
        at(13.5, function () { S.launch(); shoot(0.5, 0.5, 0.3, 2, 2.6, 0.75); shoot(0.32, 0.2, 0.34, 2, 1.7, 0.8); shoot(0.68, 0.8, 0.34, 2, 1.7, 0.8); });
        at(14.27, function () { P.length = Math.min(P.length, CAP >> 2); flash2(0.6); shake(16); S.boom(); S.win(); bulbBoost = 3; stardust(mob ? 40 : 90, -10, H * 0.4); });
      }
      Q.sort(function (a, b) { return a[0] - b[0]; });
      (function tick(now) {
        if (fw !== me) return;
        var dt = Math.min(0.04, Math.max(0, (now - prev) / 1000)); prev = now; T += dt;
        while (Q.length && Q[0][0] <= T) Q.shift()[1]();
        // 이전 그림을 조금씩 지워 꼬리를 남김
        g.globalCompositeOperation = 'destination-out'; g.globalAlpha = 1 - Math.pow(0.0009, dt); g.fillStyle = '#000'; g.fillRect(0, 0, vw, vh);
        g.globalCompositeOperation = 'lighter'; g.globalAlpha = 1;
        var B = [], j, p;
        for (j = K.length - 1; j >= 0; j--) { var r = K[j]; r.t += dt; var u = Math.min(1, r.t / r.D), e = 1 - (1 - u) * (1 - u), x = r.x0 + (r.x1 - r.x0) * u, y = vh + (r.y1 - vh) * e;
          g.globalAlpha = 0.9; g.strokeStyle = '#BDEBFA'; g.lineWidth = 2.6 * r.pw; g.beginPath(); g.moveTo(r.px, r.py); g.lineTo(x, y); g.stroke(); g.drawImage(SPR.ivory, x - 9, y - 9, 18, 18); r.px = x; r.py = y;
          if (u >= 1) { K.splice(j, 1); boom(x, y, r.tp, r.pw); } }
        for (j = P.length - 1; j >= 0; j--) { p = P[j]; p.l -= dt; var ox = p.x, oy = p.y, age = p.L - p.l;
          if (p.l <= 0) { P[j] = P[P.length - 1]; P.pop();
            if (p.tp === 2) { glow(p.x, p.y, 40 * U, 0.8); crackle(); for (var m = 0; m < (mob ? 7 : 12); m++) { var a2 = Math.random() * 6.283, v2 = 190 * U * (0.5 + Math.random()); dot(p.x, p.y, Math.cos(a2) * v2, Math.sin(a2) * v2, 0.5 + Math.random() * 0.4, m % 3 ? p.c2 : 0, 1.9); } }
            continue; }
          if (p.tp === 3 && age < 2.1) { var q = Math.min(1, age / 0.5), z = 1 - Math.pow(1 - q, 4); p.x = p.sx + (p.tx - p.sx) * z; p.y = p.sy + (p.ty - p.sy) * z; if (q >= 1) { ox = p.x - 0.6; oy = p.y; } p.vx = (p.tx - p.sx) * 0.5 + (Math.random() - 0.5) * 260; p.vy = (Math.random() - 0.7) * 260; }
          else { var dr = Math.exp(-p.d * 1.6 * dt); p.vx *= dr; p.vy = p.vy * dr + p.g * dt; p.x += p.vx * dt; p.y += p.vy * dt; }
          if (p.y > vh + 20) { p.l = 0; p.tp = 0; continue; }
          var k = p.l / p.L; if ((p.tp === 1 || k < 0.35) && Math.random() < 0.3) continue;   // 꺼지기 전 깜빡임
          var id = p.ci * 3 + (k > 0.5 ? 2 : k > 0.22 ? 1 : 0); (B[id] || (B[id] = [])).push(ox, oy, p.x, p.y, p.s); }
        for (j = 0; j < 15; j++) { var bb = B[j]; if (!bb) continue; g.strokeStyle = FWC[Math.floor(j / 3)]; g.globalAlpha = [0.35, 0.7, 1][j % 3]; g.lineWidth = bb[4] * [0.7, 0.9, 1][j % 3]; g.beginPath(); for (var w = 0; w < bb.length; w += 5) { g.moveTo(bb[w], bb[w + 1]); g.lineTo(bb[w + 2] + 0.01, bb[w + 3]); } g.stroke(); }
        if (!Q.length && !K.length && !P.length) { if (!me.end) me.end = T; if (T - me.end > 0.8) { fwStop(); return; } }
        me.raf = requestAnimationFrame(tick);
      })(prev);
    }
    function win(lastBall) {
      tmFrozen = true; var remT = remMs, tb = Math.floor(remT / 100) * TPT / 10, lb = lives * 50000, total = Math.min(SMAX, score + tb + lb);
      clkEl.classList.remove('low'); if (clkEl.animate && !reduce) clkEl.animate([{ transform: 'scale(1.12)' }, { transform: 'scale(1)' }], { duration: 420, easing: 'cubic-bezier(.3,1.6,.5,1)' });
      var fin = stage >= STAGES.length - 1;
      if (!fin) { lb = 0; total = Math.min(SMAX, score + tb); }
      var nb = fin && total > best; if (nb) { best = total; try { localStorage.setItem(KEY, String(total)); } catch (e) {} }
      pop(fin ? (nb ? 'ALL CLEAR!<small>NEW RECORD</small>' : 'ALL CLEAR!') : 'STAGE CLEAR!', null, 'big rb', 2200); rays(); if (fin) { if (reduce) fireworks(3); else fwStart('salvo'); } setTimeout(function () { stardust(mob ? (fin ? 40 : 20) : (fin ? 70 : 35), -10, H * 0.3); }, 600); S.win(); endEffects();
      say('');
      // 남은 보너스 공: 하나씩 점수판으로 날아가 +50,000씩 꽂히며 숫자판이 굴러감
      var nL = fin ? lives : 0, t0 = 1300, gapL = mob ? 520 : 620, tEnd;
      if (!mob && nL > 0 && !reduce && document.body.animate) { setTimeout(function () { say(''); bonusStage(nL, gapL); }, t0); tEnd = t0 + 900 + nL * gapL + 1100; }
      else { if (nL > 0) { setTimeout(function () { say('BONUS ×' + nL + ' <b>+' + fmt(lb) + '</b>'); }, t0);
        for (var li = 0; li < nL; li++) (function (k) { setTimeout(function () { flyLife(k, k === nL - 1); }, t0 + 180 + k * gapL); })(li); }
        tEnd = Math.max(3200, t0 + 180 + nL * gapL + 900); }
      if (nL <= 0) tEnd = t0;
      // 남은 시간 환산: 보너스 공 다음, TIME이 0까지 줄며 1초당 2,500점씩 숫자판으로
      if (tb > 0) { var dStart = tEnd; tEnd = dStart + Math.max(1300, Math.min(3000, remT * 0.016)) + 650 + 280 + 1600 + 100; setTimeout(function () { timeBonus(remT, tb); }, dStart); }
      setTimeout(function () { if (scw.animate && !reduce) scw.animate([{ transform: 'scale(1.14)' }, { transform: 'scale(1)' }], { duration: 520, easing: 'cubic-bezier(.3,1.6,.5,1)' }); scw.classList.add('hot'); setTimeout(function () { scw.classList.remove('hot'); }, 1400); S.mul(5); if (!fin) { stageCard(stage + 1, nextStage); return; }
        say('<span class="w-t">ALL CLEAR</span><span class="w-s">FROM BUILD TO MAINTENANCE</span><span class="w-r"><span class="w-l">SCORE</span><span class="w-n">' + fmt(total) + '</span>' + (nb ? '<span class="w-b">최고 기록!</span>' : '') + '</span><button type="button">다시 하기</button>'); msgEl.className = 'bg-msg win'; msgEl.querySelector('button').onclick = restart; wmEnd(true); menuFit(); bulbBoost = 2; if (nb) { showBest(); record(); } if (!reduce) fwStart('grand'); }, tEnd);
      var keep = lastBall && balls.indexOf(lastBall) >= 0 ? lastBall : balls[0];
      balls.slice().forEach(function (b) { if (b !== keep) killBall(b); });
      if (!fin && keep) {   // 중간 판: 공은 바로 위로 내려앉았다가 다음 판에서 다시 출발
        var px0 = keep.x, py0 = keep.y, st1 = performance.now(), tx = W / 2, ty = padY() - R;
        (function back(now) { var t = Math.min(1, (now - st1) / 700), u = 1 - Math.pow(1 - t, 3); keep.x = px0 + (tx - px0) * u; keep.y = py0 + (ty - py0) * u; putBall(keep); keep.hist.push([keep.x, keep.y]); if (keep.hist.length > 30) keep.hist.shift();
          if (t < 1) requestAnimationFrame(back); else killBall(keep); })(st1);
        return;
      }
      if (!keep) { slot.classList.add('on'); return; }
      if (keep.gem) { keep.gem = false; keep.el.classList.remove('gem'); keep.el.textContent = ''; }   // 로고로 돌아갈 땐 다시 시안닷
      var s = slotLocal(), x0 = keep.x, y0 = keep.y, T = 0.9, st0 = performance.now(), apex = Math.min(y0, s.y) - 120, yc = 2 * apex - 0.5 * (y0 + s.y);
      (function fly(now) { var t = Math.min(1, (now - st0) / 1000 / T), u = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        keep.x = x0 + (s.x - x0) * u; keep.y = (1 - t) * (1 - t) * y0 + 2 * t * (1 - t) * yc + t * t * s.y; putBall(keep); keep.hist.push([keep.x, keep.y]); if (keep.hist.length > 30) keep.hist.shift();
        if (t < 1) requestAnimationFrame(fly); else { killBall(keep); slot.classList.add('on'); ring(s.x, s.y, GD, 60); burst(s.x, s.y, GD, 24); } })(st0);
    }
    function restart() {
      wmEnd(false); fwStop(); S.ui(); balls.slice().forEach(killBall); bricks.forEach(function (b) { if (b.ghost) b.ghost.remove(); b.el.remove(); });
      floor.querySelectorAll('.bg-g').forEach(function (g) { g.remove(); });
      stage = 0; applyStage(); lives = 3; score = 0; disp = 0; recordOff(); setReel(0); tStart = 0; tmFrozen = false; remMs = TLIM * 1000; tmSec = TLIM; setClk(remMs); clkEl.classList.remove('low', 'zero', 'dim'); clkEl.classList.add('idle'); speedMul = 1; alive = LIST.length; chain = combo = 0; tScale = 1; recent = []; chunks = []; rallyPts = 0; upN = 0; slowMo = 0; cmb.style.opacity = 0; endEffects(); setMult(1);
      hb.style.opacity = 0; drawLives(); slot.classList.remove('on'); build(); padX = padTarget = W / 2; putPad(); mkBall(padX, padY() - R, 0, 0); ready();
    }

    // ---- 타이머 (효과 · 심장 · 피버 틱 · 숫자판) ----
    // 스치는 빛: 모든 벽돌에서 무작위로, PC 4곳 · 모바일 3곳까지 동시에. 효과·단단한 벽돌은 두 배 자주, 더 밝게
    // 바로 옆 벽돌끼리는 같이 켜지지 않고, 방금 켜진 벽돌은 잠시 쉼
    function sweep() {
      var on = glints.filter(function (g) { return g.b; }), pool = []; if (on.length >= (mob ? (LQ ? 1 : 3) : LQ ? 3 : 4)) return;   // PC는 느린 기기에서도 3곳까지 동시에
      bricks.forEach(function (b) { if (!b.alive || (b.swp && tAll - b.swp < 2.2)) return; var r = Math.floor(b.gi / COLS), c = b.gi % COLS;
        if (on.some(function (g) { return Math.abs(Math.floor(g.b.gi / COLS) - r) <= 1 && Math.abs(g.b.gi % COLS - c) <= 1; })) return; pool.push(b); if (b.d.fx || b.d.hp) pool.push(b); });
      if (!pool.length) return; var q = pool[Math.floor(Math.random() * pool.length)]; q.swp = tAll;
      glints.push({ b: q, x: q.x, y: q.y, w: q.w, h: q.h, t: 0, d: 0.7 + Math.random() * 0.4, a: q.d.fx || q.d.hp ? 0.75 : 0.55 });
    }
    var clkT = 0;
    function timers(dt) {
      tAll += dt;
      if (mode !== 'intro' && !reduce && rush() < 2) {   // 한가할 때만: 벽돌에 스치는 빛, 벽돌 위 별빛
        if ((swT -= dt) <= 0) { swT = (mob ? 0.2 : 0.12) + Math.random() * (mob ? 0.3 : 0.24); sweep(); }
        if ((twT -= dt) <= 0) { twT = LQ ? 0.9 : 0.35; var q2 = bricks[Math.floor(Math.random() * bricks.length)]; if (q2 && q2.alive) twk.push({ x: q2.x + q2.w * (0.12 + Math.random() * 0.76), y: q2.y, l: 1, s: mob ? 5 : 7, c: '#FFFFFF' }); }
      }
      var tNow = performance.now(), tD = Math.min(100, tNow - (tmLast || tNow)); tmLast = tNow;
      if (!tmFrozen && tStart && mode === 'play' && remMs > 0) { remMs = Math.max(0, remMs - tD); if (!(mob || LQ) || remMs <= 0 || tNow - clkT > 50) { clkT = tNow; setClk(remMs); } clkEl.classList.remove('idle');
        var sec = Math.ceil(remMs / 1000);
        if (sec !== tmSec) { tmSec = sec; clkEl.classList.toggle('low', sec <= 30 && sec > 0);
          if (sec <= 30 && sec > 0) { if (clkEl.animate && !reduce) clkEl.animate([{ transform: 'scale(' + (sec <= 10 ? 1.12 : 1.06) + ')' }, { transform: 'scale(1)' }], { duration: sec <= 10 ? 420 : 300, easing: 'cubic-bezier(.3,1.6,.5,1)' }); if (sec <= 10) S.tick(); } }
        if (remMs <= 0) { clkEl.classList.remove('low'); clkEl.classList.add('zero'); pop('TIME UP', RED, null, 1400); S.lose(); } }
      ['wide', 'slow', 'fever'].forEach(function (k) { if (eff[k] > 0) { eff[k] -= dt; if (eff[k] <= 0) { eff[k] = 0; if (k === 'wide') { padW = padW0; pad.classList.remove('wide'); } if (k === 'fever') floor.classList.remove('fever'); } } });
      var gk = eff.fever > 0 ? 'fever' : eff.wide > 0 ? 'wide' : eff.slow > 0 ? 'slow' : '';
      if (gk) { var gw = padW * (eff[gk] / EFFDUR[gk]); gauge.style.opacity = 1; gauge.style.background = FXC[gk]; gauge.style.boxShadow = '0 0 8px ' + FXC[gk]; gauge.style.width = gw + 'px'; gauge.style.transform = 'translateX(' + (padX - gw / 2) + 'px)'; } else gauge.style.opacity = 0;
      if (eff.fever > 0) { tickT -= dt; if (tickT <= 0) { tickT = 0.125; S.tick(); } }
      // 심장박동: 6장 이하
      if (mode === 'play' && alive <= 6) { beatT -= dt; var per = alive <= 1 ? 0.5 : alive <= 3 ? 0.65 : 0.85;
        if (beatT <= 0) { beatT = per; S.beat(); if (hb.animate && !reduce) hb.animate([{ opacity: 0 }, { opacity: 1, offset: 0.1 }, { opacity: 0.2, offset: 0.3 }, { opacity: 0.8, offset: 0.42 }, { opacity: 0 }], { duration: per * 1000 * 0.9 }); } }
      // 숫자판: 슬롯처럼 따라 올라감
      if (disp < score) { dispT -= dt; if (dispT <= 0) { var wn = mode === 'win'; dispT = wn ? 0.05 : 0.06; disp = Math.min(score, disp + Math.max(500, Math.ceil((score - disp) * (wn ? 0.2 : 0.35)))); setReel(disp); if (wn) S.count(); } }
    }

    // ---- 물리 ----
    function step(dt) {
      if (mode === 'intro') return;
      var slowK = eff.slow > 0 ? 0.68 : 1, brTop = 1e9, brBot = -1e9;
      for (var q0 = 0; q0 < bricks.length; q0++) { var bq = bricks[q0]; if (!bq.alive) continue; if (bq.y < brTop) brTop = bq.y; if (bq.y + bq.h > brBot) brBot = bq.y + bq.h; }
      for (var i = balls.length - 1; i >= 0; i--) {
        var b = balls[i];
        if (b.onPad) { b.x = padX; b.y = padY() - R; putBall(b); b.hist = []; continue; }
        if (mode !== 'play') continue;
        var sp = BASE * speedMul * STAGES[stage].spd * slowK, cur = Math.hypot(b.vx, b.vy) || 1; b.vx *= sp / cur; b.vy *= sp / cur;
        // 수평으로 갇히는 것 방지: 세로 속도가 너무 작으면(멀티볼 분열·벽 모서리 등) 최소 각도 확보
        if (Math.abs(b.vy) < sp * 0.26) { b.vy = (b.vy < 0 ? -1 : 1) * sp * 0.26; b.vx = (b.vx < 0 ? -1 : 1) * Math.sqrt(sp * sp - b.vy * b.vy); }
        var n = Math.max(1, Math.ceil(sp * dt / (R * 0.8))), h = dt / n, gone = false;
        for (var k = 0; k < n && !gone; k++) {
          b.x += b.vx * h; b.y += b.vy * h;
          if (b.x < R) { b.x = R; b.vx = Math.abs(b.vx); } if (b.x > W - R) { b.x = W - R; b.vx = -Math.abs(b.vx); }
          if (b.y < R + TOP - 4) { b.y = R + TOP - 4; b.vy = Math.abs(b.vy); if (!b.ceil) { b.ceil = 1; ring(b.x, TOP - 4, CY, b.up ? 46 : 22, b.up ? 2.4 : 1.2); if (b.up) { S.ceil(); burst(b.x, TOP - 4, '#FFFFFF', mob ? 6 : 14, 260); shake(2.5); } } } else if (b.y > TOP + CEIL) b.ceil = 0;
          if (b.vy < 0 && b.y > brTop && b.y < brBot && inGap(b)) b.gap = tAll;
          if (!b.up && b.vy < 0 && b.y + R < brTop - 2 && alive > 4 && b.gap != null && tAll - b.gap < 0.6) { b.gap = null; b.up = 1; upN++; breakThrough(b); } else if (b.up && b.vy > 0 && b.y - R > brBot + 2) { b.up = 0; upN = Math.max(0, upN - 1); }
          var py = padY();
          if (b.vy > 0 && b.y + R >= py && b.y + R <= py + PADH + 12 && b.x >= padX - padW / 2 - R && b.x <= padX + padW / 2 + R) {
            var off = Math.max(-1, Math.min(1, (b.x - padX) / (padW / 2))), a = (-90 + off * 62) * Math.PI / 180;
            b.vx = Math.cos(a) * sp; b.vy = Math.sin(a) * sp; b.y = py - R; endRally(); chain = 0; setMult(1); S.pad();
            pad.classList.add('hitf'); setTimeout(function () { pad.classList.remove('hitf'); }, 70); ring(b.x, py, GD, 26, 1.5); flares.push({ x: b.x, y: py, l: 1 });
          }
          if (b.y - R > H + 4) { gone = true; break; }
          for (var j = 0; j < bricks.length; j++) {
            var q = bricks[j]; if (!q.alive) continue;
            // 판정 상자는 틈의 일부를 메워 공이 벽돌 사이로 빠져나가지 못하게 함 (눈에 보이는 틈은 그대로)
            var ex = Math.max(0, (GAP - R) / 2), ey = Math.max(0, (GAPY - R) / 2), L = q.x - ex, Rt = q.x + q.w + ex, T = q.y - ey, B = q.y + q.h + ey;
            var nx = Math.max(L, Math.min(b.x, Rt)), ny = Math.max(T, Math.min(b.y, B)), dx = b.x - nx, dy = b.y - ny;
            if (dx * dx + dy * dy > R * R) continue;
            // 직전 위치로 어느 면에 맞았는지 판단: 옆에서 왔을 때만 옆면, 모서리·겹침은 위아래로 튕김 (모서리에서 그대로 뚫고 올라가는 것 방지)
            var px = b.x - b.vx * h, pyy = b.y - b.vy * h, fromX = px + R <= L || px - R >= Rt, fromY = pyy + R <= T || pyy - R >= B;
            if (fromX && !fromY) { var lf = px < (L + Rt) / 2; b.vx = lf ? -Math.abs(b.vx) : Math.abs(b.vx); b.x = lf ? L - R : Rt + R; }
            else { var up = pyy < (T + B) / 2; b.vy = up ? -Math.abs(b.vy) : Math.abs(b.vy); b.y = up ? T - R : B + R; }
            if (Math.abs(b.vy) < sp * 0.22) b.vy = (b.vy < 0 ? -1 : 1) * sp * 0.22;
            hitBrick(q, b); break;
          }
          if (mode !== 'play') break;
        }
        if (gone) { if (b.up) upN = Math.max(0, upN - 1); killBall(b); if (!balls.length && mode === 'play') lose(); continue; }
        putBall(b); b.hist.push([b.x, b.y]); if (b.hist.length > 30) b.hist.shift();
      }
    }
    // 바는 히트스톱 중에도 항상 따라옴 (멈칫은 공에만)
    function movePad(dt) {
      if (mode === 'intro') return;
      padX += (padTarget - padX) * Math.min(1, dt * 20); padX = Math.max(padW / 2, Math.min(W - padW / 2, padX)); putPad();
      balls.forEach(function (b) { if (b.onPad) { b.x = padX; b.y = padY() - R; putBall(b); } });
    }
    // 한꺼번에 깨질 때 연출이 겹겹이 쌓이지 않게 간격을 둠
    var lastStop = -9, lastShake = -9, lastBrickSnd = -9, gainAcc = 0, gainEl = null, gainT = -9, gainS = -9;
    function hitStop(t) { if (tAll - lastStop < 0.6 || rush() >= 3 || balls.length > 3) return; lastStop = tAll; freeze = Math.max(freeze, t); }   // 연속 파괴 중이거나 공이 많을 땐 생략 (이어지면 게임이 느려져 버벅이는 것처럼 보임). 모바일은 멈춤 대신 짧은 슬로모션
    function loop(now) {
      var fr0 = now - last, dt = Math.min(0.05, fr0 / 1000); last = now;
      // 프레임이 계속 늦어지는 기기에서는 스스로 한 단계씩 가볍게 (1: 파편·배경 빛 절반 · 2: 캔버스 해상도 낮춤)
      if (mode === 'play' && fr0 < 400) { frE += (fr0 - frE) * 0.06; slowT = frE > 23 ? slowT + fr0 : 0; if (slowT > 600 && LQ < 2) { LQ++; slowT = 0; frE = 16; if (LQ === 2 && DPR > 1) { DPR = Math.max(1, DPR * 0.67); sizeCv(); } } }
      if (!document.hidden) { movePad(dt); var smo = 1; if (slowMo > 0) { slowMo -= dt; smo = 0.22 + 0.78 * Math.pow(1 - Math.max(0, slowMo) / 0.38, 2); } if (freeze > 0) { freeze -= dt; if (mob) step(dt * tScale * 0.3 * smo); } else step(dt * tScale * smo); timers(dt); draw(dt); }
      raf = requestAnimationFrame(loop);
    }

    // ---- 조작 ----
    var floorX = 0, floorT = -9;   // 흔들림이 섞이지 않은 게임판 왼쪽 위치
    function floorLeft() { if (!(shk && shk.playState === 'running') && performance.now() - floorT > 250) { floorX = floor.getBoundingClientRect().left; floorT = performance.now(); } return floorX; }
    window.addEventListener('mousemove', function (e) { padTarget = e.clientX - floorLeft(); });
    floor.addEventListener('mousedown', function (e) { if (e.target.closest && e.target.closest('a,button')) return; launch(); });
    window.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { padTarget = padX - 100; e.preventDefault(); } else if (e.key === 'ArrowRight') { padTarget = padX + 100; e.preventDefault(); }
      else if (e.key === ' ') { launch(); e.preventDefault(); }
    });
    var tmove = function (e) { var t = e.touches[0]; padTarget = t.clientX - floorLeft(); if (e.cancelable) e.preventDefault(); };
    floor.addEventListener('touchstart', function (e) { if (e.target.closest && e.target.closest('a,button')) return; tmove(e); if (mode === 'ready') launch(); }, { passive: false });
    floor.addEventListener('touchmove', tmove, { passive: false });

    // ---- 인트로: 제목 끝 마침표에 잠깐 앉았다가 → 떨어져 바닥 선에서 통통 → 선이 줄어들며 바가 됨 ----
    build(); drawLives(); layout(); padX = padTarget = W / 2; putPad(); say('');
    // 화면이 낮으면(인앱 브라우저 등) 판 바닥(바)이 보이도록 스크롤을 맞춤
    function showFloor() {
      var over = floor.getBoundingClientRect().bottom + (mob ? 20 : 34) - VH(); if (over > 1) window.scrollTo(0, window.scrollY + over);
    }
    var fitW = 0, fitV = 0, fitT = 0;
    function refit(force) {   // 폭이나 고정 높이가 실제로 바뀌었을 때만 다시 맞춤
      var w = window.innerWidth, v = VH(); if (!force && w === fitW && Math.abs(v - fitV) < 2) return;
      if (!force && mob && mode === 'play' && w === fitW) { fitPend = true; return; }   // 게임 중 높이만 바뀌면 다음 공 때 맞춤
      fitPend = false; fitW = w; fitV = v; var w0 = W; fitH(); layout(); placeSlot(); showFloor(); floorT = -9;
      if (w0 && W !== w0) { var k = W / w0; balls.forEach(function (b) { b.x = Math.max(R, Math.min(W - R, b.x * k)); b.hist = []; }); padX = padTarget = Math.max(padW / 2, Math.min(W - padW / 2, padX * k)); }
      balls.forEach(function (b) { if (b.y > H - PADH - R) b.y = H - PADH - R; });
    }
    refitNow = refit; refit(true); setTimeout(function () { refit(true); }, 400); if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { refit(true); });   // 글꼴·헤더가 늦게 자리 잡아도 다시 맞춤
    window.addEventListener('resize', function () { clearTimeout(fitT); fitT = setTimeout(refit, 120); });
    // 게임 화면에서는 스크롤 · 당겨서 새로고침 · 두 손가락 확대가 일어나지 않게
    document.addEventListener('touchmove', function (e) { if (e.cancelable) e.preventDefault(); }, { passive: false });
    ['gesturestart', 'gesturechange', 'dblclick'].forEach(function (n) { document.addEventListener(n, function (e) { e.preventDefault(); }, { passive: false }); });
    last = performance.now(); raf = requestAnimationFrame(loop);
    var s0 = slotLocal(), intro = mkBall(s0.x, s0.y, 0, 0); putBall(intro);
    var G = 2000, ivx = 0, ivy = 0, iph = 'perch', itt = 0, ilast = performance.now(), cxl = 0;
    pad.style.transition = 'none';
    function lineAt(k) { var w = W - (W - padW0) * k; pad.style.width = w + 'px'; pad.style.height = (1 + (PADH - 1) * k) + 'px'; pad.style.transform = 'translateX(' + ((cxl - padW0 / 2) * k).toFixed(1) + 'px)'; }
    lineAt(0);
    (function introLoop(now) {
      var h = Math.min(0.033, (now - ilast) / 1000); ilast = now; itt += h;
      if (iph === 'perch') { var sl = slotLocal(); intro.x = sl.x; intro.y = sl.y; if (itt > (reduce ? 0.2 : 1.1)) { iph = 'drop'; itt = 0; ivx = 40; ivy = -130; } }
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
