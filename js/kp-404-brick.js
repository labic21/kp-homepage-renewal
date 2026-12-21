/* 404.html 벽돌깨기 게임 */
/* 날리지포인트 F — 404: 길을 잃은 점 · 벽돌깨기
   처음엔 "페이지예요" 끝 마침표 → 톡 떨어져 검은 선 위로 → 선이 쭉 줄어들어 바(패들)가 됨 → 점이 공.
   위에 벽돌 10장 = 사이트 메뉴·키워드. 깨면 길이 열림: 메뉴 벽돌은 깨진 자리에 점선 링크로 남아 누르면 그 페이지로.
   - 조작: 마우스를 좌우로 움직이면 바가 따라옴(화면 어디서든) · ← → 키 · 터치 드래그 (버튼 호버 조작은 없음)
   - '프로젝트 문의' 벽돌은 두 번 맞아야 깨짐 · 'AI' 벽돌 = 바 확장 캡슐 · '클라우드' 벽돌 = 공 느려짐 캡슐
   - 바 가장자리에 맞힐수록 비스듬히 · 연속으로 깨면 콤보 · 목숨 3개(시안 점) · 맞힐 때마다 공이 조금씩 빨라짐
   - 다 깨면 점이 포물선으로 마침표 자리로 돌아가 박힘 + 꽃가루 + 기록. 최고 기록은 localStorage
   - '홈으로' 클릭: 언제든 점이 제자리로 돌아간 뒤 홈으로 · ?win=1 → 자동 플레이(발표용)
   - prefers-reduced-motion 이면 마침표가 제자리 */
(function () {
  if (window.__kp404b) return; window.__kp404b = true;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var NAVY = '#0B0F1A', CYAN = '#13B5EA', G = 2000, DEG = Math.PI / 180;
  // 점검 중 페이지(data-mode="maint"): 점검 키워드 벽돌 · 링크 없음 · 문구만 다름
  var MAINT = [
    { t: '서버' }, { t: '데이터베이스' }, { t: '보안 패치' }, { t: '백업' }, { t: '레거시', hp: 2 },
    { t: '캐시' }, { t: 'AI', pw: 'wide' }, { t: '로그' }, { t: '클라우드', pw: 'slow' }, { t: '배포' }
  ];
  var BRICKS = [
    { t: '개발자센터', href: 'developer.html' }, { t: 'AI 인사이트', href: 'insight.html' }, { t: '포트폴리오', href: 'portfolio.html' },
    { t: '날리지포인트', href: 'company.html' }, { t: '프로젝트 문의', href: 'contact.html', hp: 2 },
    { t: '자동화' }, { t: 'AI', pw: 'wide' }, { t: 'SI' }, { t: '클라우드', pw: 'slow' }, { t: 'UX' }
  ];

  function init() {
    var floor = document.getElementById('nf-floor'), slot = document.querySelector('.nf-slot'), home = document.getElementById('nf-home'), ask = document.querySelector('.nf-a .ct-ghost');
    if (!floor || !slot || !home) return setTimeout(init, 120);
    if (reduce) { slot.classList.add('on'); return; }
    var mob = window.innerWidth <= 640, demo = /[?&]win=1/.test(location.search);
    var maint = floor.getAttribute('data-mode') === 'maint', LIST = maint ? MAINT : BRICKS, KEY = maint ? 'kpmaint:best' : 'kp404b:best';

    var st = document.createElement('style');
    st.textContent =
      '.nf-floor{border-bottom-color:transparent!important;height:' + (mob ? 400 : 340) + 'px!important;margin-top:' + (mob ? 24 : 24) + 'px!important;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:none;-webkit-tap-highlight-color:transparent}' +
      '.nf-a{margin-top:28px!important}' +
      '.nb-hud{position:absolute;left:0;right:0;top:0;height:22px;display:flex;align-items:center;justify-content:space-between;font-family:"JetBrains Mono",ui-monospace,monospace;font-size:12px;letter-spacing:.06em;color:#6B7385;pointer-events:none}' +
      '.nb-lv{display:flex;align-items:center;gap:6px}.nb-lv i{width:9px;height:9px;border-radius:50%;background:' + CYAN + ';transition:transform .3s,opacity .3s}.nb-lv i.off{opacity:.18;transform:scale(.7)}' +
      '.nb-msg{position:absolute;left:50%;transform:translateX(-50%);font-family:Pretendard,system-ui,sans-serif;font-size:' + (mob ? 13 : 15) + 'px;font-weight:600;letter-spacing:-.02em;color:' + NAVY + ';white-space:nowrap;transition:opacity .25s}.nb-msg em{font-style:normal;color:' + CYAN + '}' +
      (mob ? '.nb-msg{top:28px}' : '') + '.nb-msg.pop{animation:nbPop .45s cubic-bezier(.3,.7,.3,1)}@keyframes nbPop{0%{transform:translateX(-50%) scale(.7)}60%{transform:translateX(-50%) scale(1.1)}100%{transform:translateX(-50%) scale(1)}}' +
      '.nb-sc{display:flex;gap:14px;align-items:center}.nb-sc b{font-weight:600;color:' + NAVY + ';font-variant-numeric:tabular-nums;font-size:13px}' +
      '.nb-b{position:absolute;box-sizing:border-box;display:flex;align-items:center;justify-content:center;border:1.5px solid ' + NAVY + ';border-radius:10px;background:#fff;color:' + NAVY + ';font:600 ' + (mob ? 12 : 14) + 'px/1 Pretendard,system-ui,sans-serif;letter-spacing:-.02em;white-space:nowrap;transition:transform .18s,background .2s,color .2s,opacity .3s;will-change:transform}' +
      '.nb-b.t2{background:' + NAVY + ';color:#fff}.nb-b.t2.cr{background:#4A5263;border-color:#4A5263}' +
      '.nb-b.t2.cr::after{content:"";position:absolute;inset:0;border-radius:9px;background:linear-gradient(115deg,transparent 46%,rgba(255,255,255,.55) 47%,transparent 49%),linear-gradient(60deg,transparent 60%,rgba(255,255,255,.4) 61%,transparent 63%)}' +
      '.nb-b.pw{border-color:' + CYAN + ';color:' + CYAN + '}.nb-b.pw::before{content:"";position:absolute;right:7px;top:7px;width:5px;height:5px;border-radius:50%;background:' + CYAN + ';animation:nbBlink 1.6s ease-in-out infinite}@keyframes nbBlink{50%{opacity:.25}}' +
      '.nb-b.hit{background:' + CYAN + '!important;color:#fff!important;border-color:' + CYAN + '!important}' +
      '.nb-b.in{animation:nbIn .5s cubic-bezier(.3,.7,.3,1) both}@keyframes nbIn{0%{opacity:0;transform:translateY(-14px) scale(.9)}100%{opacity:1;transform:none}}' +
      '.nb-g{position:absolute;box-sizing:border-box;display:flex;align-items:center;justify-content:center;gap:4px;border:1.5px dashed rgba(11,15,26,.22);border-radius:10px;color:#6B7385;font:600 ' + (mob ? 12 : 14) + 'px/1 Pretendard,system-ui,sans-serif;letter-spacing:-.02em;text-decoration:none;white-space:nowrap;opacity:0;transition:opacity .5s .2s,color .25s,border-color .25s,background .25s;pointer-events:auto}' +
      '.nb-g.on{opacity:1}.nb-g:hover{color:#fff;background:#0B0F1A;border-style:solid;border-color:#0B0F1A}.nb-g span{font-size:.9em;display:inline-block;transition:transform .25s}.nb-g:hover span{transform:translateX(3px)}' +   // 사이트 공통: 외곽선 버튼 호버 = 블랙 채움 + 화이트 글자, 화살표 살짝 이동
      '.nb-line{position:absolute;left:0;bottom:0;height:1px;background:' + NAVY + ';border-radius:2px;will-change:transform,width}' +
      '.nb-cap{position:absolute;left:0;top:0;height:20px;padding:0 9px;border-radius:999px;background:' + CYAN + ';color:#fff;font:700 11px/20px "JetBrains Mono",ui-monospace,monospace;letter-spacing:.04em;white-space:nowrap;pointer-events:none}' +
      '.nb-pc{position:absolute;left:0;top:0;pointer-events:none;border-radius:2px}' +
      '.nb-pop{position:absolute;left:0;top:0;font:700 13px/1 "JetBrains Mono",ui-monospace,monospace;color:' + CYAN + ';pointer-events:none;white-space:nowrap}' +
      '.nb-cf{position:fixed;inset:0;pointer-events:none;z-index:90}' +
      '.nb-again{all:unset;cursor:pointer;pointer-events:auto;font-family:Pretendard,system-ui,sans-serif;font-size:13px;font-weight:600;color:' + CYAN + ';margin-left:10px;text-decoration:underline;text-underline-offset:3px}';
    document.head.appendChild(st);

    // mobile: the field fits the visible screen (browser bars eat a lot of height)
    function fitH() { if (!mob) return; floor.style.setProperty('height', Math.max(320, Math.min(400, window.innerHeight - 76)) + 'px', 'important'); }
    fitH();
    // ---- HUD ----
    var hud = document.createElement('div'); hud.className = 'nb-hud';
    hud.innerHTML = '<div class="nb-lv"><i></i><i></i><i></i></div><div class="nb-msg"></div><div class="nb-sc"><span>TIME <b class="nb-t">0.0s</b></span><span>BEST <b class="nb-bt">—</b></span></div>';
    floor.appendChild(hud);
    var lvEls = [].slice.call(hud.querySelectorAll('.nb-lv i')), msgEl = hud.querySelector('.nb-msg'), tEl = hud.querySelector('.nb-t'), btEl = hud.querySelector('.nb-bt');
    var best = 0; try { best = parseFloat(localStorage.getItem(KEY)) || 0; } catch (e) {}
    function showBest() { btEl.textContent = best > 0 ? best.toFixed(1) + 's' : '—'; }
    showBest();
    var msgT = 0, msgHold = false;
    function say(html, dur, pop) { msgEl.innerHTML = html; msgT = dur || 0; msgHold = !dur; if (pop) { msgEl.classList.remove('pop'); void msgEl.offsetWidth; msgEl.classList.add('pop'); } }
    var HINT = mob ? '바를 <em>드래그</em>해서 점을 받아요' : '마우스를 <em>좌우로</em> 움직여 점을 받아요';

    // ---- geometry (floor-local) ----
    var W = 0, H = 0, bricks = [], ghosts = [];
    var D = slot.getBoundingClientRect().width || 11, R = D / 2;
    var PADH = 4, padW0 = mob ? 96 : 132, padW = padW0, padX = 0, padV = 0, padTarget = 0;
    var line = document.createElement('div'); line.className = 'nb-line'; floor.appendChild(line);
    function layout() {
      var r = floor.getBoundingClientRect(); W = r.width; H = r.height;
      var cols = mob ? 4 : 5, gap = mob ? 6 : 12, bh = mob ? 32 : 44, top = mob ? 56 : 46;
      var bw = (W - gap * (cols - 1)) / cols;
      bricks.forEach(function (b, i) {
        var row = Math.floor(i / cols), col = i % cols, inRow = Math.min(cols, LIST.length - row * cols);
        var off = (cols - inRow) * (bw + gap) / 2;
        b.x = off + col * (bw + gap); b.y = top + row * (bh + gap); b.w = bw; b.h = bh;
        b.el.style.left = b.x + 'px'; b.el.style.top = b.y + 'px'; b.el.style.width = bw + 'px'; b.el.style.height = bh + 'px';
        if (b.ghost) { var g = b.ghost.style; g.left = b.x + 'px'; g.top = b.y + 'px'; g.width = bw + 'px'; g.height = bh + 'px'; }
      });
    }
    function build(anim) {
      bricks.forEach(function (b) { b.el.remove(); if (b.ghost) b.ghost.remove(); }); bricks = [];
      LIST.forEach(function (d, i) {
        var el = document.createElement('div'); el.className = 'nb-b' + (d.hp ? ' t2' : '') + (d.pw ? ' pw' : '') + (anim ? ' in' : '');
        if (anim) el.style.animationDelay = (i * 0.05) + 's';
        el.textContent = d.t; floor.appendChild(el);
        bricks.push({ d: d, el: el, hp: d.hp || 1, alive: true, x: 0, y: 0, w: 0, h: 0, ghost: null });
      });
      layout();
    }
    build(false);
    window.addEventListener('resize', function () { fitH(); layout(); padX = Math.max(padW / 2, Math.min(W - padW / 2, padX)); });

    function fp() { var r = floor.getBoundingClientRect(); return { x: r.left + window.scrollX, y: r.top + window.scrollY }; }
    function slotP() { var r = slot.getBoundingClientRect(); return { x: r.left + r.width / 2 + window.scrollX, y: r.top + r.height / 2 + window.scrollY }; }

    // ---- the dot (page coords for perch/fly, floor coords for play) ----
    var dot = document.createElement('div'); dot.className = 'nf-dot'; dot.style.width = dot.style.height = D + 'px';
    var hl = document.createElement('i'); dot.appendChild(hl);
    var ring = document.createElement('div'); ring.className = 'nf-ring';
    document.body.appendChild(dot); document.body.appendChild(ring);

    var bx = 0, by = 0, vx = 0, vy = 0, roll = 0, sq = 1, op = 1, speed = 0, combo = 0, comboT = 0;
    var mode = 'perch', tMode = 0, lives = 3, time = 0, timing = false, touched = false, wideT = 0, slowT = 0, lineK = 0, ended = false, flight = null, caps = [];
    var SP0 = mob ? 330 : 400, SPMAX = mob ? 500 : 600, MAXA = 62 * DEG;
    if (demo) { SP0 *= 1.35; SPMAX *= 1.35; }

    function lives_() { lvEls.forEach(function (el, i) { el.classList.toggle('off', i >= lives); }); }
    function ballSpeed() { return speed * (slowT > 0 ? 0.72 : 1); }
    function setVel(ang) { var s = ballSpeed(); vx = s * Math.sin(ang); vy = -s * Math.cos(ang); }
    function norm() { var s = ballSpeed(), m = Math.hypot(vx, vy) || 1; vx *= s / m; vy *= s / m; if (Math.abs(vy) < s * 0.3) { vy = Math.sign(vy || -1) * s * 0.3; var m2 = Math.hypot(vx, vy); vx *= s / m2; vy *= s / m2; } }

    // ---- effects ----
    function shards(x, y, w, h, color, n) {
      for (var i = 0; i < n; i++) {
        var p = document.createElement('i'), s = 3 + Math.random() * 5; p.className = 'nb-pc';
        p.style.width = s + 'px'; p.style.height = s + 'px'; p.style.background = Math.random() < 0.35 ? CYAN : color; floor.appendChild(p);
        var sx = x + Math.random() * w, sy = y + Math.random() * h, dx = (Math.random() - 0.5) * 140, dy = -40 - Math.random() * 90, rot = (Math.random() - 0.5) * 540;
        if (!p.animate) { p.remove(); continue; }
        p.animate([{ transform: 'translate(' + sx + 'px,' + sy + 'px) rotate(0)', opacity: 1 }, { transform: 'translate(' + (sx + dx) + 'px,' + (sy + dy + 150) + 'px) rotate(' + rot + 'deg)', opacity: 0 }],
          { duration: 650 + Math.random() * 350, easing: 'cubic-bezier(.2,.6,.4,1)' }).onfinish = (function (q) { return function () { q.remove(); }; })(p);
      }
    }
    function popText(txt, x, y) {
      var p = document.createElement('div'); p.className = 'nb-pop'; p.textContent = txt; floor.appendChild(p);
      if (!p.animate) { p.remove(); return; }
      p.animate([{ transform: 'translate(' + x + 'px,' + y + 'px) translateX(-50%) scale(.8)', opacity: 0 }, { transform: 'translate(' + x + 'px,' + (y - 14) + 'px) translateX(-50%) scale(1.1)', opacity: 1, offset: 0.25 }, { transform: 'translate(' + x + 'px,' + (y - 34) + 'px) translateX(-50%) scale(1)', opacity: 0 }],
        { duration: 900, easing: 'ease-out' }).onfinish = function () { p.remove(); };
    }
    function shake(el, amt) { if (el.animate) el.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(' + amt + 'px)' }, { transform: 'translateX(' + (-amt) + 'px)' }, { transform: 'translateX(0)' }], { duration: 220 }); }
    function confetti() {
      var c = document.createElement('canvas'); c.className = 'nb-cf'; var dpr = window.devicePixelRatio || 1;
      c.width = innerWidth * dpr; c.height = innerHeight * dpr; document.body.appendChild(c); var g = c.getContext('2d'); g.scale(dpr, dpr);
      var s = slot.getBoundingClientRect(), P = [], cols = [CYAN, NAVY, '#7FD8F5', '#C5CAD3'];
      function burst(x, y, n, up) { for (var i = 0; i < n; i++) { var a = -Math.PI / 2 + (Math.random() - 0.5) * 2.2, v = up * (0.45 + Math.random() * 0.7); P.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, r: Math.random() * 6.28, vr: (Math.random() - 0.5) * 14, w: 5 + Math.random() * 6, h: 3 + Math.random() * 4, c: cols[i % 4], life: 1.8 + Math.random() * 1.2 }); } }
      burst(s.left, s.top, 90, 900); burst(innerWidth * 0.2, innerHeight, 50, 1200); burst(innerWidth * 0.8, innerHeight, 50, 1200);
      var t0 = performance.now(), lt = t0;
      (function f(now) { var h = Math.min(0.033, (now - lt) / 1000); lt = now; var t = (now - t0) / 1000; g.clearRect(0, 0, innerWidth, innerHeight); var alive = 0;
        P.forEach(function (p) { if (t > p.life) return; alive++; p.vy += 1100 * h; p.vx *= 1 - 1.4 * h; p.vy *= 1 - 0.9 * h; p.x += p.vx * h; p.y += p.vy * h; p.r += p.vr * h;
          g.save(); g.globalAlpha = Math.min(1, (p.life - t) / 0.4); g.translate(p.x, p.y); g.rotate(p.r); g.fillStyle = p.c; g.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); g.restore(); });
        if (alive) requestAnimationFrame(f); else c.remove(); })(t0);
    }

    // ---- bricks ----
    function hitBrick(b) {
      b.hp--; combo++; comboT = 1.6;
      speed = Math.min(SPMAX, speed + (mob ? 10 : 12));
      if (b.hp > 0) {                                          // tough brick cracks first
        b.el.classList.add('cr'); shake(b.el, 3); shards(b.x, b.y, b.w, b.h, '#4A5263', 6); popText(maint ? '끈질기다!' : '쩍!', b.x + b.w / 2, b.y); return;
      }
      b.alive = false; b.el.classList.add('hit');
      var el = b.el; setTimeout(function () { el.style.opacity = '0'; el.style.transform = 'scale(.85)'; setTimeout(function () { el.remove(); }, 300); }, 60);
      shards(b.x, b.y, b.w, b.h, b.d.hp ? '#4A5263' : NAVY, mob ? 10 : 14);
      popText(combo >= 2 ? combo + ' COMBO!' : '+1', b.x + b.w / 2, b.y);
      if (combo >= 3) say('<em>' + combo + '연속!</em> ' + (maint ? '점검이 빨라져요' : '길이 보여요'), 1.2, true);
      if (b.d.href) {                                          // the way opens: a dashed link stays where the brick was
        var g = document.createElement('a'); g.className = 'nb-g'; g.href = b.d.href; g.innerHTML = b.d.t + ' <span>→</span>';
        g.style.left = b.x + 'px'; g.style.top = b.y + 'px'; g.style.width = b.w + 'px'; g.style.height = b.h + 'px';
        floor.appendChild(g); b.ghost = g; requestAnimationFrame(function () { g.classList.add('on'); });
      }
      if (b.d.pw) {                                            // capsule falls from the brick
        var c = document.createElement('div'); c.className = 'nb-cap'; c.textContent = b.d.pw === 'wide' ? 'AI · 바 확장' : '클라우드 · 느리게'; floor.appendChild(c);
        caps.push({ el: c, x: b.x + b.w / 2, y: b.y + b.h / 2, vy: 120, kind: b.d.pw, w: c.offsetWidth });
      }
      if (!bricks.some(function (q) { return q.alive; })) win();
    }

    // ---- flow ----
    function ready(msg) {
      mode = 'ready'; tMode = 0; bx = padX; by = H - PADH - R; vx = vy = 0; op = 1;
      say(msg || HINT, 0);
    }
    function launch() {
      mode = 'play'; tMode = 0; speed = Math.max(speed, SP0); setVel((Math.random() - 0.5) * 40 * DEG + (padV > 60 ? 18 : padV < -60 ? -18 : 0) * DEG);
      if (!timing) { timing = true; } say('', 0); msgHold = false;
    }
    function lose() {
      lives--; lives_(); combo = 0; shake(line, 6);
      shards(Math.max(0, Math.min(W - 20, bx - 10)), H - 6, 20, 4, CYAN, 8);
      if (lives > 0) { say(lives === 1 ? '<em>마지막</em> 점이에요!' : '앗! 다시 받아요', 0, true); mode = 'wait'; tMode = 0; op = 0; }
      else { say(maint ? '서버보다 먼저 지쳤어요 · <em>다시</em> 해볼까요?' : '길이 막혔어요 · <em>다시</em> 찾아볼까요?', 0, true); mode = 'over'; tMode = 0; op = 0; timing = false; }
    }
    function reset() {
      lives = 3; lives_(); time = 0; tEl.textContent = '0.0s'; speed = SP0; wideT = slowT = 0; combo = 0;
      caps.forEach(function (c) { c.el.remove(); }); caps = [];
      bricks.forEach(function (b) { if (b.ghost) b.ghost.remove(); }); build(true);
    }
    function win() {
      timing = false; mode = 'home'; tMode = 0;
      var nb = !demo && (best === 0 || time < best); if (nb) { best = time; showBest(); try { localStorage.setItem(KEY, best.toFixed(1)); } catch (e) {} }
      say((maint ? '다 뚫었어요! <em>' : '길이 열렸어요! 아래에서 갈 곳을 고르세요. <em>') + time.toFixed(1) + 's</em>' + (nb ? ' · 최고 기록!' : (maint && !mob ? ' · 점검도 곧 끝나요' : '')), 0, true);
      var f = fp(); flight = { x0: f.x + bx, y0: f.y + by, T: mob ? 1.3 : 1.0, t0: performance.now(), win: true };
      if (mob && window.scrollY > 0) window.scrollTo({ top: 0, behavior: 'smooth' });   // bring the title back so the dot is seen landing
    }

    // ---- physics ----
    function step(h) {
      tMode += h; if (timing) time += h;
      if (comboT > 0) { comboT -= h; if (comboT <= 0) combo = 0; }
      if (wideT > 0) { wideT -= h; } if (slowT > 0) { slowT -= h; if (slowT <= 0 && mode === 'play') norm(); }
      // paddle
      var wantW = padW0 * (wideT > 0 ? 1.55 : 1); padW += (wantW - padW) * Math.min(1, h * 8);
      if (lineK >= 1) {
      var tgt = padTarget;
      if (demo && (mode === 'play' || mode === 'ready')) tgt = autoTarget();
      else if (ctl.dir) { padTarget = Math.max(padW / 2, Math.min(W - padW / 2, padTarget + ctl.dir * (mob ? 520 : 760) * h)); tgt = padTarget; }
      tgt = Math.max(padW / 2, Math.min(W - padW / 2, tgt));
      var nx = padX + (tgt - padX) * Math.min(1, h * 22); padV = (nx - padX) / h; padX = nx;
      }

      if (mode === 'perch') { var s0 = slotP(); bx = s0.x; by = s0.y; if (tMode > 0.9) { var f0 = fp(); mode = 'drop'; tMode = 0; bx -= f0.x; by -= f0.y; vx = 40; vy = -130; if (mob) { var fr = floor.getBoundingClientRect(), ar = (document.querySelector('.nf-a') || floor).getBoundingClientRect(); var want = window.scrollY + ar.bottom - window.innerHeight + 16, cap = window.scrollY + fr.top - 64, to = Math.min(want, cap); if (to > window.scrollY + 4) window.scrollTo({ top: to, behavior: 'smooth' }); } } }
      else if (mode === 'drop') {                              // falls from the title onto the (still full-width) line
        vy += G * h; bx += vx * h; by += vy * h;
        var ly = H - 1 - R; if (vy > 0 && by >= ly) { by = ly; sq = 1 + Math.min(0.35, vy / 2400); if (vy > 200) { vy = -vy * 0.38; vx *= 0.6; } else { vy = 0; vx = 0; padX = padTarget = bx; mode = 'shrink'; tMode = 0; } }
      } else if (mode === 'shrink') {                           // the line pulls in from both ends and becomes the paddle
        var u = Math.min(1, tMode / 0.6), e = 1 - Math.pow(1 - u, 3); lineK = e;
        by = H - 1 - R - (PADH - 1) * e;
        if (u >= 1) { lineK = 1; ready(); }
      } else if (mode === 'ready') {
        bx = padX; by = H - PADH - R;
        if ((touched || demo) && tMode > (demo ? 0.6 : 0.5)) launch();
      } else if (mode === 'play') {
        bx += vx * h; by += vy * h; roll += Math.hypot(vx, vy) * h / R * Math.sign(vx || 1);
        if (bx < R) { bx = R; vx = Math.abs(vx); } if (bx > W - R) { bx = W - R; vx = -Math.abs(vx); }
        if (by < (mob ? 50 : 26) + R) { by = (mob ? 50 : 26) + R; vy = Math.abs(vy); }
        // paddle
        var pt = H - PADH;
        if (vy > 0 && by + R >= pt && by + R <= pt + 14 && bx >= padX - padW / 2 - R && bx <= padX + padW / 2 + R) {
          var o = Math.max(-1, Math.min(1, (bx - padX) / (padW / 2)));
          setVel(o * MAXA + Math.max(-12, Math.min(12, padV / 60)) * DEG); by = pt - R; sq = 1.25; combo = 0;
        }
        // bricks
        for (var i = 0; i < bricks.length; i++) {
          var b = bricks[i]; if (!b.alive) continue;
          var cx = Math.max(b.x, Math.min(bx, b.x + b.w)), cy = Math.max(b.y, Math.min(by, b.y + b.h)), dx = bx - cx, dy = by - cy;
          if (dx * dx + dy * dy < R * R) {
            var oL = bx + R - b.x, oR = b.x + b.w - (bx - R), oT = by + R - b.y, oB = b.y + b.h - (by - R);
            var mx = Math.min(oL, oR), my = Math.min(oT, oB);
            if (mx < my) { vx = oL < oR ? -Math.abs(vx) : Math.abs(vx); bx += oL < oR ? -mx : mx; }
            else { vy = oT < oB ? -Math.abs(vy) : Math.abs(vy); by += oT < oB ? -my : my; }
            sq = 1.2; hitBrick(b); norm(); break;
          }
        }
        if (by > H + 40) lose();
      } else if (mode === 'wait') { if (tMode > 0.8) { ready(lives === 1 ? '<em>마지막</em> 점이에요!' : null); op = 1; } }
      else if (mode === 'over') { if (tMode > 1.8) { reset(); ready(); op = 1; } }
      else if (mode === 'home') {                              // arc back into the title's period slot
        var uu = Math.min(1, (performance.now() - flight.t0) / 1000 / flight.T), t = uu * flight.T, sc = slotP(), f1 = fp();
        var vy0 = (sc.y - flight.y0 - 0.5 * G * flight.T * flight.T) / flight.T;
        bx = flight.x0 + (sc.x - flight.x0) * uu - f1.x; by = flight.y0 + vy0 * t + 0.5 * G * t * t - f1.y; op = 1;
        if (uu >= 1) { land(sc); return; }
      }
      // capsules
      for (var k = caps.length - 1; k >= 0; k--) {
        var c = caps[k]; c.y += c.vy * h; c.el.style.transform = 'translate(' + (c.x - c.w / 2) + 'px,' + (c.y - 10) + 'px)';
        if (c.y + 10 >= H - PADH && c.y < H && Math.abs(c.x - padX) < padW / 2 + c.w / 2) {
          if (c.kind === 'wide') { wideT = 10; say('<em>AI</em> 덕분에 바가 넓어졌어요', 1.6, true); } else { slowT = 8; norm(); say('<em>클라우드</em> 모드 · 천천히', 1.6, true); }
          popText(c.kind === 'wide' ? 'WIDE!' : 'SLOW', c.x, H - 30); c.el.remove(); caps.splice(k, 1);
        } else if (c.y > H + 30) { c.el.remove(); caps.splice(k, 1); }
      }
      sq += (1 - sq) * Math.min(1, h * 14);
      if (msgT > 0) { msgT -= h; if (msgT <= 0 && !msgHold) { if (mode === 'ready') say(HINT, 0); else msgEl.innerHTML = ''; } }
    }

    // autopilot (발표용): aim the paddle so the dot heads for a remaining brick
    var aimOff = 0, aimFor = null;
    function autoTarget() {
      if (mode !== 'play' || vy <= 0) { aimFor = null; return mode === 'ready' ? padX : bx; }
      var pt = H - PADH - R, t = (pt - by) / vy, lx = bx + vx * t, P = 2 * (W - 2 * R); lx = ((lx - R) % P + P) % P; lx = lx > P / 2 ? P - lx + R : lx + R;
      if (aimFor !== Math.round(t * 10) && t < 0.5) {
        aimFor = Math.round(t * 10);
        var alive = bricks.filter(function (q) { return q.alive; }); if (alive.length) {
          var b = alive[Math.floor(Math.random() * alive.length)], ang = Math.atan2(b.x + b.w / 2 - lx, pt - (b.y + b.h));
          aimOff = Math.max(-0.85, Math.min(0.85, ang / MAXA));
        }
      }
      return lx - aimOff * padW / 2;
    }

    function draw() {
      var f = fp(), pageX, pageY;
      if (mode === 'perch' || mode === 'home') { pageX = mode === 'perch' ? bx : f.x + bx; pageY = mode === 'perch' ? by : f.y + by; }
      else { pageX = f.x + bx; pageY = f.y + by; }
      dot.style.opacity = op; dot.style.transformOrigin = '50% 100%';
      dot.style.transform = 'translate(' + (pageX - R) + 'px,' + (pageY - R) + 'px) scale(' + sq.toFixed(3) + ',' + (2 - sq).toFixed(3) + ')';
      hl.style.transform = 'rotate(' + roll.toFixed(3) + 'rad)';
      var lw = lineK < 1 ? W - (W - padW0) * lineK : padW, lc = lineK < 1 ? padX : padX;
      var left = lineK < 1 ? (0 + (lc - padW0 / 2) * lineK) : padX - padW / 2;
      line.style.width = lw + 'px'; line.style.height = (1 + (PADH - 1) * Math.min(1, lineK)) + 'px';
      line.style.transform = 'translateX(' + left + 'px)';
      if (timing || mode === 'home') tEl.textContent = time.toFixed(1) + 's';
    }
    var last = performance.now(), acc = 0, paused = false;
    function frame(now) {
      if (ended) return;
      var dt = Math.min(0.05, (now - last) / 1000); last = now;
      var r = floor.getBoundingClientRect(); paused = document.hidden || (mode === 'play' && (r.bottom < 0 || r.top > innerHeight));
      if (!paused) { acc += dt; while (acc >= 1 / 240 && !ended) { step(1 / 240); acc -= 1 / 240; } }
      if (!ended) { draw(); requestAnimationFrame(frame); }
    }
    function land(s) {
      var f = fp(); bx = s.x - f.x; by = s.y - f.y; sq = 1; draw();
      var tr = 'translate(' + (s.x - R) + 'px,' + (s.y - R) + 'px) ';
      ring.style.width = ring.style.height = D + 'px'; ring.style.left = (s.x - R) + 'px'; ring.style.top = (s.y - R) + 'px';
      var isWin = flight && flight.win; ended = true;
      var fin = function () {
        slot.classList.add('on'); dot.remove();
        if (isWin) {
          confetti(); if (demo) setTimeout(function () { try { if (window.parent !== window) parent.postMessage({ kpEnd: 1 }, '*'); } catch (e) {} }, 3500);   // 발표용: 모션 끝 알림
          line.style.transition = 'width .9s cubic-bezier(.16,1,.3,1),transform .9s cubic-bezier(.16,1,.3,1),height .9s'; line.style.width = W + 'px'; line.style.height = '1px'; line.style.transform = 'translateX(0)';   // the bar stretches back into the line: the way is clear
          var again = document.createElement('button'); again.className = 'nb-again'; again.type = 'button'; again.textContent = '다시 하기'; msgEl.style.pointerEvents = 'auto'; msgEl.appendChild(again);
          again.onclick = function () { location.replace(location.pathname + (/[?&]game=1/.test(location.search) ? '?game=1' : '')); };   // 숨은 게임 모드는 유지
        } else setTimeout(function () { location.href = home.getAttribute('href'); }, 650);
      };
      if (!dot.animate) { fin(); return; }
      dot.animate([{ transform: tr + 'scale(1,1)' }, { transform: tr + 'scale(1.35,.65)', offset: 0.3 }, { transform: tr + 'scale(.9,1.12)', offset: 0.65 }, { transform: tr + 'scale(1,1)' }], { duration: 420, easing: 'ease-out', fill: 'forwards' }).onfinish = fin;
      ring.animate([{ opacity: 0.9, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(3.4)' }], { duration: 750, delay: 60, easing: 'cubic-bezier(.2,.7,.2,1)' });
    }

    // ---- controls ----
    var ctl = { home: 0, ask: 0, key: 0, dir: 0 };
    function upd() { ctl.dir = ctl.key || (ctl.ask - ctl.home); if (ctl.dir) touched = true; }
    window.addEventListener('mousemove', function (e) {                    // the bar follows the mouse anywhere on the page (left ↔ right)
      if (mode === 'home' || ended) return; var r = floor.getBoundingClientRect(); padTarget = e.clientX - r.left; touched = true; ctl.key = 0; upd();
    });
    floor.addEventListener('mousedown', function () { touched = true; if (mode === 'ready') launch(); });
    window.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { if (ctl.key === 0) padTarget = padX; ctl.key = e.key === 'ArrowLeft' ? -1 : 1; upd(); e.preventDefault(); }
      else if (e.key === ' ' && mode === 'ready') { touched = true; launch(); e.preventDefault(); }
    });
    window.addEventListener('keyup', function (e) { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { ctl.key = 0; upd(); } });
    function tmove(e) { var r = floor.getBoundingClientRect(), t = e.touches[0]; padTarget = t.clientX - r.left; touched = true; e.preventDefault(); }
    floor.addEventListener('touchstart', tmove, { passive: false }); floor.addEventListener('touchmove', tmove, { passive: false });
    floor.addEventListener('contextmenu', function (e) { e.preventDefault(); });

    home.addEventListener('click', function (e) {
      if (ended || mode === 'home') return;
      e.preventDefault(); var f = fp(), s;
      if (mode === 'perch') { s = slotP(); bx = s.x - f.x; by = s.y - f.y; }
      s = slotP(); var x0 = f.x + bx, y0 = f.y + by, T = Math.max(0.7, Math.min(1.0, Math.hypot(s.x - x0, s.y - y0) / 900));
      timing = false; op = 1; flight = { x0: x0, y0: y0, T: T, t0: performance.now(), win: false }; mode = 'home'; tMode = 0;
    });

    window.__nbDbg = function () { return { mode: mode }; };
    lives_(); var s1 = slotP(); bx = s1.x; by = s1.y; padX = padTarget = W / 2; draw(); requestAnimationFrame(frame);
  }
  var start = function () { (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () { setTimeout(init, 500); }); };
  if (document.readyState === 'complete') start(); else window.addEventListener('load', start);
})();
