/* 날리지포인트 F — 숨은 게임: 시안닷 벽돌깨기 (게임 모드 전용 엔진, 404.html?game=1)
   - 벽돌 20장 (PC 5×4 · 모바일 4×5): 메뉴 · 키워드 · AI 용어 · 우리 서비스/SI 용어
   - 효과 벽돌(모서리 시안 점): AI=바 확장 · 클라우드=공 느려짐 · AI 에이전트=멀티볼 · RAG=관통 5초 · KT=목숨 +1 · 프롬프트=시간 −3초
   - 단단한 벽돌: 프로젝트 문의 · 레거시 (두 번 맞아야 깨짐)
   - 연출: 큰 팝업 글자 · 깨진 자리 시안 링 · 판 전체 번쩍 · 흔들림 · 콤보(3·5·10) · 관통 중 공 빛꼬리
   - 시작: 제목 끝 마침표가 톡 떨어져 바 위에 올라탐 → 클릭/탭/스페이스로 발사
   - 클리어: 마지막 공이 마침표 자리로 날아가 박힘 + 꽃가루 + 최고 기록(localStorage)
   - 조작: 마우스 좌우(화면 어디서든) · 터치 드래그 · ← → · 동작 줄이기 설정이면 흔들림/번쩍임 없음 */
(function () {
  if (window.__kpBrickGame) return; window.__kpBrickGame = true;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var NAVY = '#0B0F1A', CYAN = '#13B5EA';
  var LIST = [
    { t: '개발자센터', href: 'developer.html' }, { t: 'AI 인사이트', href: 'insight.html' }, { t: '포트폴리오', href: 'portfolio.html' }, { t: '날리지포인트', href: 'company.html' }, { t: '프로젝트 문의', href: 'contact.html', hp: 2 },
    { t: 'KT', fx: 'life' }, { t: 'AI', fx: 'wide' }, { t: 'SI' }, { t: '클라우드', fx: 'slow' }, { t: 'UX' },
    { t: 'LLM' }, { t: 'RAG' }, { t: 'MCP' }, { t: 'AI 에이전트', fx: 'multi' }, { t: '프롬프트', fx: 'time' },
    { t: 'WebRTC' }, { t: 'RCS' }, { t: 'OTA' }, { t: 'SDK' }, { t: '레거시', hp: 2 }
  ];
  var FXTXT = { wide: '바 확장!', slow: '슬로우~', multi: '멀티볼 ×3!', pierce: '관통 5초!', life: '목숨 +1', time: '−3초!' };
  var KEY = 'kpgame:best';

  function init() {
    var floor = document.getElementById('nf-floor'), slot = document.querySelector('.nf-slot'), home = document.getElementById('nf-home');
    if (!floor || !slot || !home) return setTimeout(init, 80);
    // 게임 모드에서 링크는 사이트 기준 경로 (발표용 사본은 f- 접두사)
    var pre = /\/f-[a-z0-9]+\.html$/.test(location.pathname) || /f-404\.html/.test(location.pathname) ? 'f-' : '';
    var mob = window.innerWidth <= 640;
    var st = document.createElement('style');
    st.textContent =
      '.nf-floor{border-bottom-color:transparent!important;margin-top:' + (mob ? 18 : 22) + 'px!important;position:relative;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:none;-webkit-tap-highlight-color:transparent;will-change:transform}' +
      '.nf-a{margin-top:18px!important}' +
      '.bg-hud{position:absolute;left:0;right:0;top:0;height:22px;display:flex;align-items:center;justify-content:space-between;font-family:"JetBrains Mono",ui-monospace,monospace;font-size:12px;letter-spacing:.06em;color:#6B7385;pointer-events:none;z-index:4}' +
      '.bg-lv{display:flex;align-items:center;gap:6px}.bg-lv i{width:9px;height:9px;border-radius:50%;background:' + CYAN + ';transition:transform .3s,opacity .3s}.bg-lv i.off{opacity:.18;transform:scale(.7)}.bg-lv i.new{animation:bgLife .6s cubic-bezier(.3,.7,.3,1)}@keyframes bgLife{0%{transform:scale(2.4)}100%{transform:scale(1)}}' +
      '.bg-msg{position:absolute;left:50%;transform:translateX(-50%);font-family:Pretendard,system-ui,sans-serif;font-size:' + (mob ? 13 : 15) + 'px;font-weight:600;letter-spacing:-.02em;color:' + NAVY + ';white-space:nowrap}.bg-msg em{font-style:normal;color:' + CYAN + '}' + (mob ? '.bg-msg{top:26px}' : '') +
      '.bg-msg button{all:unset;cursor:pointer;pointer-events:auto;color:' + CYAN + ';margin-left:10px;text-decoration:underline;text-underline-offset:3px}' +
      '.bg-sc{display:flex;gap:14px;align-items:center}.bg-sc b{font-weight:600;color:' + NAVY + ';font-variant-numeric:tabular-nums;font-size:13px}.bg-sc b.minus{color:' + CYAN + '}' +
      '.bg-b{position:absolute;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid ' + NAVY + ';border-radius:10px;background:#fff;color:' + NAVY + ';font:600 ' + (mob ? 12 : 14) + 'px/1 Pretendard,system-ui,sans-serif;letter-spacing:-.02em;white-space:nowrap;transition:transform .16s,background-color .16s,color .16s,opacity .2s;z-index:2}' +
      '.bg-b.t2{background:' + NAVY + ';color:#fff}.bg-b.t2.cr{background:#4A5263;border-color:#4A5263}' +
      '.bg-b.t2.cr::after{content:"";position:absolute;inset:0;border-radius:9px;background:linear-gradient(115deg,transparent 46%,rgba(255,255,255,.55) 47%,transparent 49%),linear-gradient(60deg,transparent 60%,rgba(255,255,255,.4) 61%,transparent 63%)}' +
      '.bg-b.fx{border-color:' + CYAN + ';color:' + CYAN + '}.bg-b.fx::before{content:"";position:absolute;right:7px;top:7px;width:5px;height:5px;border-radius:50%;background:' + CYAN + ';animation:bgBlink 1.4s ease-in-out infinite}@keyframes bgBlink{50%{opacity:.2}}' +
      '.bg-b.hit{background:' + CYAN + '!important;color:#fff!important;border-color:' + CYAN + '!important;transform:scale(1.06)}' +
      '.bg-b.out{opacity:0;transform:scale(.6)}' +
      '.bg-b.in{animation:bgIn .5s cubic-bezier(.3,.7,.3,1) both}@keyframes bgIn{0%{opacity:0;transform:translateY(-14px) scale(.9)}100%{opacity:1;transform:none}}' +
      '.bg-g{position:absolute;box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:4px;border:1.5px dashed rgba(11,15,26,.22);border-radius:10px;color:#6B7385;font:600 ' + (mob ? 12 : 14) + 'px/1 Pretendard,system-ui,sans-serif;letter-spacing:-.02em;text-decoration:none;white-space:nowrap;opacity:0;transition:opacity .4s,background-color .2s,color .2s;z-index:1}' +
      '.bg-g.on{opacity:1}.bg-g:hover{color:#fff;background:' + NAVY + ';border-style:solid;border-color:' + NAVY + '}' +
      '.bg-line{position:absolute;left:0;right:0;bottom:0;height:1px;background:rgba(11,15,26,.14)}' +
      '.bg-pad{position:absolute;left:0;bottom:0;height:4px;background:' + NAVY + ';border-radius:3px;will-change:transform,width;z-index:3;transition:width .25s cubic-bezier(.3,.7,.3,1),background-color .25s}' +
      '.bg-pad.wide{background:' + CYAN + '}' +
      '.bg-gauge{position:absolute;left:0;bottom:8px;height:2px;background:' + CYAN + ';border-radius:2px;opacity:0;transition:opacity .2s;z-index:3}' +
      '.bg-ball{position:absolute;left:0;top:0;border-radius:50%;background:' + CYAN + ';will-change:transform;z-index:5}' +
      '.bg-ball::after{content:"";position:absolute;left:30%;top:28%;width:28%;height:28%;margin:-14% 0 0 -14%;border-radius:50%;background:rgba(255,255,255,.45)}' +
      '.bg-ball.pierce{box-shadow:0 0 0 3px rgba(19,181,234,.25),0 0 14px 4px rgba(19,181,234,.55)}' +
      '.bg-tr{position:absolute;left:0;top:0;border-radius:50%;background:' + CYAN + ';pointer-events:none;z-index:4}' +
      '.bg-ring{position:absolute;border:2px solid ' + CYAN + ';border-radius:50%;pointer-events:none;z-index:6}' +
      '.bg-flash{position:absolute;inset:-8px;background:radial-gradient(ellipse at center,rgba(19,181,234,.22),rgba(19,181,234,.06) 70%,transparent);pointer-events:none;opacity:0;z-index:1;border-radius:16px}' +
      '.bg-pop{position:absolute;left:50%;top:50%;font:800 ' + (mob ? 40 : 64) + 'px/1 Pretendard,system-ui,sans-serif;letter-spacing:-.04em;color:' + CYAN + ';text-shadow:0 0 18px rgba(19,181,234,.55),0 0 2px rgba(19,181,234,.9);white-space:nowrap;pointer-events:none;z-index:1;opacity:0}' +
      '.bg-pop.combo{color:' + NAVY + ';text-shadow:0 0 16px rgba(19,181,234,.45)}.bg-pop.combo em{font-style:normal;color:' + CYAN + '}' +
      '.bg-sp{position:absolute;left:0;top:0;font:700 13px/1 "JetBrains Mono",ui-monospace,monospace;color:' + CYAN + ';pointer-events:none;white-space:nowrap;z-index:6}' +
      '.bg-cf{position:fixed;inset:0;pointer-events:none;z-index:90}';
    document.head.appendChild(st);

    // ---- 판 크기: 보이는 화면에 맞춤 ----
    function fitH() {
      var top = floor.getBoundingClientRect().top + window.scrollY, act = document.querySelector('.nf-a'), ah = act ? act.offsetHeight + 18 : 60;
      var h = window.innerHeight - top - ah - (mob ? 16 : 28);
      floor.style.setProperty('height', Math.max(mob ? 380 : 430, Math.min(mob ? 560 : 620, h)) + 'px', 'important');
    }
    fitH();

    // ---- HUD ----
    var hud = document.createElement('div'); hud.className = 'bg-hud';
    hud.innerHTML = '<div class="bg-lv"></div><div class="bg-msg"></div><div class="bg-sc"><span>TIME <b class="bg-t">0.0s</b></span><span>BEST <b class="bg-bt">—</b></span></div>';
    floor.appendChild(hud);
    var lvBox = hud.querySelector('.bg-lv'), msgEl = hud.querySelector('.bg-msg'), tEl = hud.querySelector('.bg-t'), btEl = hud.querySelector('.bg-bt');
    var best = 0; try { best = parseFloat(localStorage.getItem(KEY)) || 0; } catch (e) {}
    var showBest = function () { btEl.textContent = best > 0 ? best.toFixed(1) + 's' : '—'; }; showBest();
    var HINT = mob ? '탭해서 <em>발사</em> · 드래그로 바 이동' : '클릭해서 <em>발사</em> · 마우스로 바 이동';
    var say = function (h) { msgEl.innerHTML = h; };
    var lineEl = document.createElement('div'); lineEl.className = 'bg-line'; floor.appendChild(lineEl);
    var flash = document.createElement('div'); flash.className = 'bg-flash'; floor.appendChild(flash);

    // ---- 기하 ----
    var W = 0, H = 0, bricks = [], D = Math.max(9, slot.getBoundingClientRect().width || 11), R = D / 2;
    var PADH = 4, padW0 = mob ? 92 : 128, padW = padW0, padX = 0, padTarget = 0;
    var pad = document.createElement('div'); pad.className = 'bg-pad'; floor.appendChild(pad);
    var gauge = document.createElement('div'); gauge.className = 'bg-gauge'; floor.appendChild(gauge);
    var COLS = mob ? 4 : 5, GAP = mob ? 6 : 10, BH = mob ? 30 : 40, TOP = mob ? 50 : 40;
    function layout() {
      var r = floor.getBoundingClientRect(); W = r.width; H = r.height;
      var bw = (W - GAP * (COLS - 1)) / COLS;
      bricks.forEach(function (b, i) {
        var row = Math.floor(i / COLS), col = i % COLS;
        b.x = col * (bw + GAP); b.y = TOP + row * (BH + GAP); b.w = bw; b.h = BH;
        b.el.style.cssText += ';left:' + b.x + 'px;top:' + b.y + 'px;width:' + bw + 'px;height:' + BH + 'px';
        if (b.ghost) b.ghost.style.cssText += ';left:' + b.x + 'px;top:' + b.y + 'px;width:' + bw + 'px;height:' + BH + 'px';
      });
    }
    function build() {
      bricks.forEach(function (b) { b.el.remove(); if (b.ghost) b.ghost.remove(); }); bricks = [];
      LIST.forEach(function (d, i) {
        var el = document.createElement('div'); el.className = 'bg-b in' + (d.hp ? ' t2' : '') + (d.fx ? ' fx' : '');
        el.style.animationDelay = (i * 0.035) + 's'; el.textContent = d.t; floor.appendChild(el);
        bricks.push({ d: d, el: el, hp: d.hp || 1, alive: true });
      });
      layout();
    }

    // ---- 상태 ----
    var balls = [], lives = 3, MAXL = 5, mode = 'intro', t0 = 0, tPlay = 0, penalty = 0, combo = 0, alive = LIST.length;
    var BASE = mob ? 430 : 540, speedMul = 1, eff = { wide: 0, slow: 0, pierce: 0 }, EFFDUR = { wide: 10, slow: 8, pierce: 5 };
    function drawLives() {
      lvBox.innerHTML = ''; var n = Math.max(3, lives);
      for (var i = 0; i < n; i++) { var e = document.createElement('i'); if (i >= lives) e.className = 'off'; lvBox.appendChild(e); }
    }
    function mkBall(x, y, vx, vy) {
      var el = document.createElement('div'); el.className = 'bg-ball'; el.style.width = el.style.height = D + 'px'; floor.appendChild(el);
      var b = { x: x, y: y, vx: vx, vy: vy, el: el, onPad: false, trail: [] }; balls.push(b); return b;
    }
    function putBall(b) { b.el.style.transform = 'translate(' + (b.x - R).toFixed(1) + 'px,' + (b.y - R).toFixed(1) + 'px)'; }
    function killBall(b) { b.el.remove(); b.trail.forEach(function (t) { t.remove(); }); balls.splice(balls.indexOf(b), 1); }
    function padY() { return H - PADH; }
    function putPad() { pad.style.width = padW + 'px'; pad.style.transform = 'translateX(' + (padX - padW / 2).toFixed(1) + 'px)'; }

    // ---- 연출 ----
    function shake(s) { if (reduce || !floor.animate) return; floor.animate([{ transform: 'translate(0,0)' }, { transform: 'translate(' + s + 'px,' + (-s * 0.6) + 'px)' }, { transform: 'translate(' + (-s) + 'px,' + (s * 0.5) + 'px)' }, { transform: 'translate(' + (s * 0.5) + 'px,0)' }, { transform: 'translate(0,0)' }], { duration: 240, easing: 'ease-out' }); }
    function doFlash(k) { if (reduce || !flash.animate) return; flash.animate([{ opacity: 0 }, { opacity: k || 1, offset: 0.2 }, { opacity: 0 }], { duration: 320, easing: 'ease-out' }); }
    function ringAt(x, y, size, dur) {
      var r = document.createElement('div'); r.className = 'bg-ring'; r.style.width = r.style.height = size + 'px'; r.style.left = (x - size / 2) + 'px'; r.style.top = (y - size / 2) + 'px'; floor.appendChild(r);
      if (!r.animate) { r.remove(); return; }
      r.animate([{ opacity: 0.95, transform: 'scale(.3)' }, { opacity: 0, transform: 'scale(1.6)' }], { duration: dur || 600, easing: 'cubic-bezier(.2,.7,.2,1)' }).onfinish = function () { r.remove(); };
    }
    function pop(html, cls) {
      floor.querySelectorAll('.bg-pop').forEach(function (o) {   // 겹치지 않게: 이전 팝업은 빠르게 빠짐
        if (o.__out) return; o.__out = 1; if (o.getAnimations) o.getAnimations().forEach(function (an) { an.cancel(); });
        if (o.animate) o.animate([{ opacity: 0.9, transform: 'translate(-50%,-50%) scale(1)' }, { opacity: 0, transform: 'translate(-50%,-70%) scale(.9)' }], { duration: 160, fill: 'forwards' }).onfinish = function () { o.remove(); }; else o.remove(); });
      var p = document.createElement('div'); p.className = 'bg-pop' + (cls ? ' ' + cls : ''); p.innerHTML = html; floor.appendChild(p);
      if (!p.animate) { setTimeout(function () { p.remove(); }, 900); return; }
      p.animate([
        { opacity: 0, transform: 'translate(-50%,-50%) scale(.45)' },
        { opacity: 1, transform: 'translate(-50%,-50%) scale(1.15)', offset: 0.18 },
        { opacity: 1, transform: 'translate(-50%,-50%) scale(1)', offset: 0.32 },
        { opacity: 1, transform: 'translate(-50%,-56%) scale(1)', offset: 0.72 },
        { opacity: 0, transform: 'translate(-50%,-80%) scale(.96)' }
      ], { duration: 1050, easing: 'cubic-bezier(.2,.7,.2,1)' }).onfinish = function () { p.remove(); };
    }
    function spark(x, y, txt) {
      var s = document.createElement('div'); s.className = 'bg-sp'; s.textContent = txt; floor.appendChild(s);
      s.style.transform = 'translate(' + x + 'px,' + y + 'px)';
      if (!s.animate) { s.remove(); return; }
      s.animate([{ opacity: 1, transform: 'translate(' + (x - 8) + 'px,' + y + 'px)' }, { opacity: 0, transform: 'translate(' + (x - 8) + 'px,' + (y - 26) + 'px)' }], { duration: 650, easing: 'ease-out' }).onfinish = function () { s.remove(); };
    }
    function confetti() {
      if (reduce) return; var c = document.createElement('canvas'); c.className = 'bg-cf'; c.width = innerWidth; c.height = innerHeight; document.body.appendChild(c);
      var x = c.getContext('2d'), ps = [], fr = floor.getBoundingClientRect();
      for (var i = 0; i < 90; i++) ps.push({ x: fr.left + fr.width / 2, y: fr.top + fr.height * 0.4, vx: (Math.random() - .5) * 900, vy: -Math.random() * 700 - 200, r: 2 + Math.random() * 4, c: Math.random() < .6 ? CYAN : NAVY, l: 1 });
      var last = performance.now();
      (function f(now) { var dt = Math.min(.033, (now - last) / 1000); last = now; x.clearRect(0, 0, c.width, c.height); var any = false;
        ps.forEach(function (p) { p.vy += 1300 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.l -= dt * .55; if (p.l > 0) { any = true; x.globalAlpha = Math.max(0, p.l); x.fillStyle = p.c; x.beginPath(); x.arc(p.x, p.y, p.r, 0, 7); x.fill(); } });
        if (any) requestAnimationFrame(f); else c.remove(); })(last);
    }

    // ---- 효과 ----
    function applyFx(fx, bx, by) {
      pop(FXTXT[fx]); doFlash(1); shake(3); ringAt(bx, by, mob ? 120 : 180, 700);
      if (fx === 'wide') { eff.wide = EFFDUR.wide; padW = padW0 * 1.55; pad.classList.add('wide'); }
      else if (fx === 'slow') { eff.slow = EFFDUR.slow; }
      else if (fx === 'pierce') { eff.pierce = EFFDUR.pierce; balls.forEach(function (b) { b.el.classList.add('pierce'); }); }
      else if (fx === 'life') { lives = Math.min(MAXL, lives + 1); drawLives(); var ls = lvBox.querySelectorAll('i'); if (ls[lives - 1]) ls[lives - 1].classList.add('new'); }
      else if (fx === 'time') { penalty -= 3; tEl.classList.add('minus'); setTimeout(function () { tEl.classList.remove('minus'); }, 900); }
      else if (fx === 'multi') {
        var src = balls.filter(function (b) { return !b.onPad; }); if (!src.length) src = balls.slice(0, 1);
        src.slice(0, 2).forEach(function (b) {
          if (balls.length >= 6) return; var sp = Math.hypot(b.vx, b.vy) || BASE, a = Math.atan2(b.vy, b.vx);
          [-0.45, 0.45].forEach(function (da) { if (balls.length >= 6) return; var nb = mkBall(b.x, b.y, Math.cos(a + da) * sp, Math.sin(a + da) * sp); if (eff.pierce > 0) nb.el.classList.add('pierce'); putBall(nb); });
        });
      }
    }

    // ---- 벽돌 맞음 ----
    function hitBrick(b, ball) {
      b.hp--; combo++;
      b.el.classList.add('hit'); setTimeout(function () { b.el.classList.remove('hit'); }, 110);
      if (b.hp > 0) { b.el.classList.add('cr'); shake(1.5); ringAt(b.x + b.w / 2, b.y + b.h / 2, 60, 420); return; }
      b.alive = false; alive--; var cx = b.x + b.w / 2, cy = b.y + b.h / 2;
      setTimeout(function () { b.el.classList.add('out'); }, 70); setTimeout(function () { b.el.remove(); }, 300);
      ringAt(cx, cy, mob ? 50 : 70, 480);
      if (b.d.href) { var g = document.createElement('a'); g.className = 'bg-g'; g.href = pre + b.d.href; g.innerHTML = b.d.t + ' <span>→</span>'; floor.appendChild(g); b.ghost = g; layout(); setTimeout(function () { g.classList.add('on'); }, 250); }
      speedMul = Math.min(1.45, speedMul + 0.012);   // 맞힐 때마다 아주 조금씩 빨라짐 (20장이라 완만하게)
      if (b.d.fx) applyFx(b.d.fx, cx, cy);
      else if (combo === 3 || combo === 5 || combo === 10 || (combo > 10 && combo % 5 === 0)) { pop('<em>' + combo + '</em> COMBO', 'combo'); doFlash(0.6); }
      else spark(cx, b.y, '+' + combo);
      if (alive === 0) win(ball);
    }

    // ---- 시작 / 진행 ----
    var raf = 0, last = 0;
    function slotLocal() { var s = slot.getBoundingClientRect(), f = floor.getBoundingClientRect(); return { x: s.left + s.width / 2 - f.left, y: s.top + s.height / 2 - f.top }; }
    function ready() {
      mode = 'ready'; combo = 0; var b = balls[0] || mkBall(padX, padY() - R, 0, 0); b.onPad = true; b.vx = b.vy = 0; say(HINT);
    }
    function launch() {
      if (mode !== 'ready') return; balls.forEach(function (b) { if (b.onPad) { var a = (-90 + (Math.random() * 30 - 15)) * Math.PI / 180, sp = BASE * speedMul; b.vx = Math.cos(a) * sp; b.vy = Math.sin(a) * sp; b.onPad = false; } });
      if (!t0) t0 = performance.now(); mode = 'play'; say('');
    }
    function lose() {
      lives--; drawLives(); combo = 0; shake(4); doFlash(0.5);
      eff.wide = eff.slow = eff.pierce = 0; padW = padW0; pad.classList.remove('wide');
      if (lives <= 0) { mode = 'over'; say('아쉬워요! <button type="button">다시 하기</button>'); msgEl.querySelector('button').onclick = restart; pop('GAME OVER', 'combo'); return; }
      pop('앗!', 'combo'); mkBall(padX, padY() - R, 0, 0); ready();
    }
    function win(lastBall) {
      mode = 'win'; var tm = Math.max(0, (performance.now() - t0) / 1000 + penalty);
      var nb = best === 0 || tm < best; if (nb) { best = tm; try { localStorage.setItem(KEY, String(tm)); } catch (e) {} showBest(); }
      pop(nb ? '신기록!' : 'CLEAR!'); doFlash(1); confetti();
      say('클리어 <em>' + tm.toFixed(1) + 's</em>' + (nb ? ' · 최고 기록!' : '') + ' <button type="button">다시 하기</button>'); msgEl.querySelector('button').onclick = restart;
      // 마지막 공 하나가 마침표 자리로 날아가 박힘
      var keep = lastBall && balls.indexOf(lastBall) >= 0 ? lastBall : balls[0];
      balls.slice().forEach(function (b) { if (b !== keep) killBall(b); });
      if (!keep) { slot.classList.add('on'); return; }
      var s = slotLocal(), x0 = keep.x, y0 = keep.y, T = 0.9, st0 = performance.now(), apex = Math.min(y0, s.y) - 120, yc = 2 * apex - 0.5 * (y0 + s.y);
      keep.el.classList.remove('pierce');
      (function fly(now) { var t = Math.min(1, (now - st0) / 1000 / T), u = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        keep.x = x0 + (s.x - x0) * u; keep.y = (1 - t) * (1 - t) * y0 + 2 * t * (1 - t) * yc + t * t * s.y; putBall(keep);
        if (t < 1) requestAnimationFrame(fly); else { killBall(keep); slot.classList.add('on'); ringAt(s.x, s.y, 60, 700); } })(st0);
    }
    function restart() {
      balls.slice().forEach(killBall); bricks.forEach(function (b) { if (b.ghost) b.ghost.remove(); });
      floor.querySelectorAll('.bg-g').forEach(function (g) { g.remove(); });
      lives = 3; penalty = 0; t0 = 0; speedMul = 1; alive = LIST.length; eff = { wide: 0, slow: 0, pierce: 0 }; padW = padW0; pad.classList.remove('wide');
      tEl.textContent = '0.0s'; drawLives(); slot.classList.remove('on'); build(); mkBall(padX, padY() - R, 0, 0); ready();
    }

    // ---- 물리 ----
    function step(dt) {
      // 효과 시간
      ['wide', 'slow', 'pierce'].forEach(function (k) { if (eff[k] > 0) { eff[k] -= dt; if (eff[k] <= 0) { eff[k] = 0; if (k === 'wide') { padW = padW0; pad.classList.remove('wide'); } if (k === 'pierce') balls.forEach(function (b) { b.el.classList.remove('pierce'); }); } } });
      var gk = eff.pierce > 0 ? 'pierce' : eff.wide > 0 ? 'wide' : eff.slow > 0 ? 'slow' : '';
      if (gk) { var gw = padW * (eff[gk] / EFFDUR[gk]); gauge.style.opacity = 1; gauge.style.width = gw + 'px'; gauge.style.transform = 'translateX(' + (padX - gw / 2) + 'px)'; } else gauge.style.opacity = 0;
      // 바
      padX += (padTarget - padX) * Math.min(1, dt * 18); padX = Math.max(padW / 2, Math.min(W - padW / 2, padX)); putPad();
      if (mode === 'play' && t0) tEl.textContent = Math.max(0, (performance.now() - t0) / 1000 + penalty).toFixed(1) + 's';
      var slowK = eff.slow > 0 ? 0.68 : 1;
      for (var i = balls.length - 1; i >= 0; i--) {
        var b = balls[i];
        if (b.onPad) { b.x = padX; b.y = padY() - R; putBall(b); continue; }
        if (mode !== 'play') continue;
        var sp = BASE * speedMul * slowK, cur = Math.hypot(b.vx, b.vy) || 1; b.vx *= sp / cur; b.vy *= sp / cur;
        var n = Math.max(1, Math.ceil(sp * dt / (R * 0.8))), h = dt / n, gone = false;
        for (var k = 0; k < n && !gone; k++) {
          b.x += b.vx * h; b.y += b.vy * h;
          if (b.x < R) { b.x = R; b.vx = Math.abs(b.vx); } if (b.x > W - R) { b.x = W - R; b.vx = -Math.abs(b.vx); }
          if (b.y < R + 24) { b.y = R + 24; b.vy = Math.abs(b.vy); }
          // 바
          var py = padY();
          if (b.vy > 0 && b.y + R >= py && b.y + R <= py + PADH + 10 && b.x >= padX - padW / 2 - R && b.x <= padX + padW / 2 + R) {
            var off = Math.max(-1, Math.min(1, (b.x - padX) / (padW / 2))), a = (-90 + off * 62) * Math.PI / 180;
            b.vx = Math.cos(a) * sp; b.vy = Math.sin(a) * sp; b.y = py - R; combo = 0;
            if (pad.animate) pad.animate([{ height: '4px' }, { height: '2px', offset: 0.3 }, { height: '4px' }], { duration: 160 });
          }
          if (b.y - R > H + 4) { gone = true; break; }
          // 벽돌
          for (var j = 0; j < bricks.length; j++) {
            var q = bricks[j]; if (!q.alive) continue;
            var nx = Math.max(q.x, Math.min(b.x, q.x + q.w)), ny = Math.max(q.y, Math.min(b.y, q.y + q.h)), dx = b.x - nx, dy = b.y - ny;
            if (dx * dx + dy * dy > R * R) continue;
            if (eff.pierce > 0 && !q.d.hp) { if (!q.__pt || performance.now() - q.__pt > 120) { q.__pt = performance.now(); q.hp = 1; hitBrick(q, b); } continue; }
            if (Math.abs(dx) > Math.abs(dy)) { b.vx = dx > 0 ? Math.abs(b.vx) : -Math.abs(b.vx); b.x = dx > 0 ? q.x + q.w + R : q.x - R; }
            else { b.vy = dy > 0 ? Math.abs(b.vy) : -Math.abs(b.vy); b.y = dy > 0 ? q.y + q.h + R : q.y - R; }
            if (Math.abs(b.vy) < sp * 0.22) b.vy = (b.vy < 0 ? -1 : 1) * sp * 0.22;   // 거의 수평으로 갇히지 않게
            hitBrick(q, b); break;
          }
          if (mode !== 'play') break;
        }
        if (gone) { killBall(b); if (!balls.length && mode === 'play') lose(); continue; }
        putBall(b);
        // 관통 중 빛꼬리
        if (b.el.classList.contains('pierce') && !reduce) {
          var tr = document.createElement('div'); tr.className = 'bg-tr'; tr.style.width = tr.style.height = D + 'px'; tr.style.transform = 'translate(' + (b.x - R) + 'px,' + (b.y - R) + 'px)'; floor.appendChild(tr);
          if (tr.animate) tr.animate([{ opacity: 0.45, transform: tr.style.transform + ' scale(1)' }, { opacity: 0, transform: tr.style.transform + ' scale(.3)' }], { duration: 260 }).onfinish = function () { this.effect.target.remove(); }; else tr.remove();
        }
      }
    }
    function loop(now) { var dt = Math.min(0.033, (now - last) / 1000); last = now; if (!document.hidden) step(dt); raf = requestAnimationFrame(loop); }

    // ---- 조작 ----
    window.addEventListener('mousemove', function (e) { var r = floor.getBoundingClientRect(); padTarget = e.clientX - r.left; });
    floor.addEventListener('mousedown', function (e) { if (e.target.closest && e.target.closest('a,button')) return; launch(); });
    window.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { padTarget = padX - 90; e.preventDefault(); } else if (e.key === 'ArrowRight') { padTarget = padX + 90; e.preventDefault(); }
      else if (e.key === ' ') { launch(); e.preventDefault(); }
    });
    var tmove = function (e) { var r = floor.getBoundingClientRect(), t = e.touches[0]; padTarget = t.clientX - r.left; if (e.cancelable) e.preventDefault(); };
    floor.addEventListener('touchstart', function (e) { if (e.target.closest && e.target.closest('a,button')) return; tmove(e); if (mode === 'ready') launch(); }, { passive: false });
    floor.addEventListener('touchmove', tmove, { passive: false });
    window.addEventListener('resize', function () { fitH(); layout(); });

    // ---- 인트로: 제목 끝 마침표가 톡 떨어져 바 위에 올라탐 ----
    build(); drawLives(); layout(); padX = padTarget = W / 2; putPad(); say('');
    // 제목 끝 마침표에 잠깐 앉아 있다가 → 통 떨어져 바닥 선 위에서 통통 → 선이 양끝에서 줄어들며 바가 됨
    var s0 = slotLocal(), intro = mkBall(s0.x, s0.y, 0, 0); putBall(intro);
    var G = 2000, ivx = 0, ivy = 0, iph = 'perch', itt = 0, ilast = performance.now(), cx = 0;
    pad.style.transition = 'none';
    function lineAt(k) { var w = W - (W - padW0) * k; pad.style.width = w + 'px'; pad.style.height = (1 + (PADH - 1) * k) + 'px'; pad.style.transform = 'translateX(' + ((cx - padW0 / 2) * k).toFixed(1) + 'px)'; }
    lineAt(0);
    (function introLoop(now) {
      var h = Math.min(0.033, (now - ilast) / 1000); ilast = now; itt += h;
      if (iph === 'perch') { if (itt > (reduce ? 0.2 : 0.9)) { iph = 'drop'; itt = 0; ivx = 40; ivy = -130; } }
      else if (iph === 'drop') {
        ivy += G * h; intro.x += ivx * h; intro.y += ivy * h;
        var ly = H - 1 - R;
        if (ivy > 0 && intro.y >= ly) { intro.y = ly; if (ivy > 200) { ivy = -ivy * 0.38; ivx *= 0.6; if (intro.el.animate) intro.el.animate([{ borderRadius: '50%', scale: '1.25 .8' }, { scale: '1 1' }], { duration: 160 }); }
          else { ivy = ivx = 0; cx = Math.max(padW0 / 2, Math.min(W - padW0 / 2, intro.x)); iph = 'shrink'; itt = 0; } }
      } else if (iph === 'shrink') {
        var u = Math.min(1, itt / 0.6), e = 1 - Math.pow(1 - u, 3); lineAt(e);
        intro.x += (cx - intro.x) * Math.min(1, h * 12); intro.y = H - 1 - R - (PADH - 1) * e;
        if (u >= 1) { pad.style.height = ''; pad.style.transition = ''; padX = padTarget = cx; putPad(); ready(); last = performance.now(); raf = requestAnimationFrame(loop); return; }
      }
      putBall(intro); requestAnimationFrame(introLoop);
    })(ilast);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 60); }); else setTimeout(init, 60);
})();
