/* 날리지포인트 F — 개발자센터 타이틀: 시안닷 통통 연결
   '우'의 'ㅇ' 왼쪽 안에서 점이 빼꼼 → 두리번 → 튕겨 나와 → 아래 구분선(바닥)으로 떨어지고 → 통통통 튀며 '상' 아래까지 굴러가
   → 몸을 낮췄다가 뛰어올라 제자리('상' 옆)에 착지 → 발광(kp-dotlight의 링 + 맥박)
   - 처음 들어올 때 1회 · prefers-reduced-motion 이면 점은 그냥 켜진 상태
   - 위치는 실제 글자(캔버스로 'ㅇ' 구멍 측정)와 구분선에서 계산 → PC·모바일 어느 폭이든 맞음
   - 마크업: <h1 class="dv-h">브라<span class="kpb-u">우</span>저 …영<span class="kpb-s">상</span><i class="dv-dot"></i></h1> */
(function () {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var h1 = document.querySelector('.dv-h'), dot = h1 && h1.querySelector('.dv-dot'), U = h1 && h1.querySelector('.kpb-u'), S = h1 && h1.querySelector('.kpb-s');
  var floorEl = document.querySelector('.dv-rows');
  if (!h1 || !dot || !U || !S || !floorEl) return;
  window.__kpDevBounce = true;                       // kp-dotlight: 이 점은 착지 후에만 켬
  var root = document.documentElement;
  var st = document.createElement('style');
  st.textContent =
    'html.kpb-wait .dv-dot{visibility:hidden}' +
    '.kpb-fly{position:absolute;left:0;top:0;z-index:40;pointer-events:none;will-change:transform}' +
    '.kpb-fly>i{display:block;width:100%;height:100%;border-radius:50%;background:#13B5EA;transform-origin:50% 100%;will-change:transform}';
  document.head.appendChild(st);
  root.classList.add('kpb-wait');
  var finished = false;
  function finish() {
    if (finished) return; finished = true;
    root.classList.remove('kpb-wait');
    if (window.__kpLight) window.__kpLight('glow');
  }

  // 'ㅇ' 구멍 중심: 캔버스에 같은 글꼴로 '우'를 그려 맨 위 덩어리(ㅇ)의 가운데를 찾음
  function holeCenter() {
    var cs = getComputedStyle(h1), fs = parseFloat(cs.fontSize), K = 3, W = Math.ceil(fs * 1.6 * K), H = Math.ceil(fs * 1.6 * K);
    var c = document.createElement('canvas'); c.width = W; c.height = H; var x = c.getContext('2d');
    x.font = cs.fontWeight + ' ' + (fs * K) + 'px ' + cs.fontFamily; x.textBaseline = 'alphabetic'; x.fillStyle = '#000';
    var base = Math.round(fs * 1.2 * K); x.fillText('우', 0, base);
    var d = x.getImageData(0, 0, W, H).data, row = function (y) { var n = 0, a = W, b = -1; for (var i = 0; i < W; i++) if (d[(y * W + i) * 4 + 3] > 100) { n++; if (i < a) a = i; if (i > b) b = i; } return [n, a, b]; };
    var y0 = -1, y1 = -1, xa = W, xb = -1;
    for (var y = 0; y < H; y++) { var r = row(y); if (r[0]) { if (y0 < 0) y0 = y; xa = Math.min(xa, r[1]); xb = Math.max(xb, r[2]); y1 = y; } else if (y0 >= 0) break; }
    if (y0 < 0) return null;
    // DOM 기준선: '우' 뒤에 0 크기 표식을 넣어 기준선 y를 잼
    var m = document.createElement('i'); m.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline'; U.appendChild(m);
    var mb = m.getBoundingClientRect(), ub = U.getBoundingClientRect(); U.removeChild(m);
    // 구멍 안쪽 경계: ㅇ 가운데 줄에서 첫 획이 끝나는 곳(il) ~ 마지막 획이 시작되는 곳(ir)
    var ym = Math.round((y0 + y1) / 2), il = -1, ir = -1, ink = function (i) { return d[(ym * W + i) * 4 + 3] > 100; };
    for (var i = xa; i <= xb; i++) if (!ink(i) && ink(i - 1)) { il = i; break; }
    for (var j = xb; j >= xa; j--) if (!ink(j) && ink(j + 1)) { ir = j; break; }
    if (il < 0 || ir <= il) { il = (xa + xb) / 2 - 1; ir = il + 2; }
    var ox = ub.left + window.scrollX, oy = mb.top + window.scrollY, X = function (v) { return ox + v / K; }, Y = function (v) { return oy + (v - base) / K; };
    return { x: X((il + ir) / 2), y: Y((y0 + y1) / 2), il: X(il), ir: X(ir), ol: X(xa), ot: Y(y0), ow: (xb - xa + 1) / K, oh: (y1 - y0 + 1) / K };
  }

  // 점이 부딪히거나 튀어나갈 때 글자도 살짝 반응 (포트폴리오 핀볼과 같은 물리 규칙)
  var nudge = function (el, dx, dy) { if (el && el.animate) el.animate([{ transform: 'translate(0,0)' }, { transform: 'translate(' + dx + 'px,' + dy + 'px)', offset: 0.25 }, { transform: 'translate(0,0)' }], { duration: 220, easing: 'cubic-bezier(.2,.8,.2,1)' }); };
  function run() {
    if (finished) return;
    U.style.display = 'inline-block'; S.style.display = 'inline-block';
    var hc; try { hc = holeCenter(); } catch (e) { hc = null; }
    if (!hc) { finish(); return; }
    root.classList.remove('kpl-wait');   // kp-dotlight 대기 상태(scale .55)를 풀고 재야 최종 점 크기·위치가 정확함 (점은 kpb-wait로 아직 숨김)
    var fs = parseFloat(getComputedStyle(h1).fontSize), em = fs;
    var db = dot.getBoundingClientRect(), D = db.width, R = D / 2;
    var tx = db.left + window.scrollX + R, ty = db.top + window.scrollY + R;                     // 최종 자리(점 중심)
    var sb = S.getBoundingClientRect(), sx = sb.left + window.scrollX + sb.width * 0.5;           // '상' 아래
    var floorY = floorEl.getBoundingClientRect().top + window.scrollY - R;                       // 바닥 위 점 중심
    var fly = document.createElement('div'); fly.className = 'kpb-fly'; fly.style.width = fly.style.height = D + 'px';
    var core = document.createElement('i'); fly.appendChild(core); document.body.appendChild(fly);
    // 흰 점: 구르는 게 보이도록 회전 표식 (가로로 움직인 거리 / 반지름 = 회전각)
    var spin = document.createElement('b'); spin.style.cssText = 'position:absolute;left:0;top:0;width:100%;height:100%;will-change:transform';
    var mk = document.createElement('b'); mk.style.cssText = 'position:absolute;left:30%;top:28%;width:28%;height:28%;margin:-14% 0 0 -14%;border-radius:50%;background:rgba(255,255,255,.45)';
    spin.appendChild(mk); core.style.position = 'relative'; core.appendChild(spin);
    var ang = 0, lastX = null;
    var put = function (x, y, kx, ky, op) {
      fly.style.transform = 'translate(' + (x - R).toFixed(2) + 'px,' + (y - R).toFixed(2) + 'px)';
      core.style.transform = 'scale(' + kx.toFixed(3) + ',' + ky.toFixed(3) + ')'; fly.style.opacity = op;
      if (lastX !== null) ang += (x - lastX) / R; lastX = x; spin.style.transform = 'rotate(' + ang.toFixed(3) + 'rad)';
    };
    // ---- 경로 계획 ----
    var hop = 0.34 * em, fallH = floorY - (hc.y - hop), tFall = 0.52, g = 2 * fallH / (tFall * tFall);
    var vUp = Math.sqrt(2 * g * hop), tUp = vUp / g;                       // 튀어 오르는 시간
    var Dx = sx - hc.x, xFallEnd = hc.x + Dx * 0.12;                         // 떨어지며 살짝 오른쪽으로
    var bh = [fallH * 0.26, fallH * 0.095, fallH * 0.035], bt = bh.map(function (h) { return 2 * Math.sqrt(2 * h / g); });
    var xBounceEnd = hc.x + Dx * 0.4, tBounce = bt[0] + bt[1] + bt[2];
    var rollDist = Math.abs(sx - xBounceEnd), tRoll = 0.5 + rollDist / (3.6 * em), over = Math.min(D * 0.35, rollDist * 0.08);   // AI 인사이트와 같은 구르기 속도
    var segs = [], T = 0, add = function (d, f) { segs.push({ a: T, d: d, f: f }); T += d; };
    var eo = function (t) { return 1 - Math.pow(1 - t, 3); }, eio = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
    // 1) 빼꼼 — 'ㅇ' 왼쪽 획 뒤에 숨어 있다가 반쯤 고개를 내밀고, 두리번 살피다가, 움찔 물러났다 튕겨 나옴
    //    점은 h1 글자 '뒤'(z -1)에 있고 ㅇ 바깥 타원으로 잘려서, 획에 가린 부분은 안 보임
    var hb = h1.getBoundingClientRect(), hx = hb.left + window.scrollX, hy = hb.top + window.scrollY;
    h1.style.position = 'relative'; h1.style.isolation = 'isolate';
    var pk = document.createElement('div'); pk.className = 'kpb-peek';
    pk.style.cssText = 'position:absolute;z-index:-1;overflow:hidden;border-radius:50%;pointer-events:none;left:' + (hc.ol - hx) + 'px;top:' + (hc.ot - hy) + 'px;width:' + hc.ow + 'px;height:' + hc.oh + 'px';
    var pd = document.createElement('i'); pd.style.cssText = 'position:absolute;left:0;top:0;width:' + D + 'px;height:' + D + 'px;border-radius:50%;background:#13B5EA;will-change:transform';
    pk.appendChild(pd); h1.appendChild(pk);
    var peek = function (x, y, kx, ky) { pd.style.transform = 'translate(' + (x - R - hc.ol).toFixed(2) + 'px,' + (y - R - hc.ot).toFixed(2) + 'px) scale(' + kx.toFixed(3) + ',' + ky.toFixed(3) + ')'; };
    var il = hc.il, cy = hc.y, xHid = il - R * 1.05, xHalf = il + R * 0.1, xMore = il + R * 0.8, lerp = function (a, b, t) { return a + (b - a) * t; };
    add(0.30, function (t) { peek(lerp(xHid, xHalf, eo(t)), cy, 1, 1); });                                   // 빼꼼
    add(0.30, function (t) { peek(xHalf, cy, 1, 1); });                                                      // 가만히
    add(0.22, function (t) { var u = eio(t); peek(lerp(xHalf, xMore, u), cy - R * 0.28 * u, 1, 1); });        // 쭉 내밀어 위쪽 살핌
    add(0.20, function (t) { peek(xMore, cy - R * 0.28, 1, 1); });
    add(0.22, function (t) { var u = eio(t); peek(xMore - R * 0.15 * u, lerp(cy - R * 0.28, cy + R * 0.18, u), 1, 1); });   // 아래쪽 살핌
    add(0.18, function (t) { peek(xMore - R * 0.15, cy + R * 0.18, 1, 1); });
    add(0.14, function (t) { var u = eio(t); peek(lerp(xMore - R * 0.15, il + R * 0.25, u), lerp(cy + R * 0.18, cy, u), 1 - 0.18 * u, 1 + 0.12 * u); });   // 움찔 물러남
    add(0.10, function (t) { var u = t * t; peek(lerp(il + R * 0.25, hc.x, u), cy, 1 + 0.2 * u, 1 - 0.15 * u); });          // 튕겨 나가기 직전 가운데로
    // 이 뒤부터는 글자 위로 날아다니는 점이 이어받음
    // 2) 톡 튀어나와 바닥으로 낙하 (마지막 살짝 늘어남)
    var tA = tUp + tFall, NUD = Math.max(1, em * 0.025), popped = false;
    add(tA, function (t) { if (!popped) { popped = true; nudge(U, 0, -NUD); } if (pk.parentNode) pk.remove(); var tt = t * tA, y = hc.y - vUp * tt + 0.5 * g * tt * tt, x = hc.x + (xFallEnd - hc.x) * (tt / tA), v = Math.abs(-vUp + g * tt) / (g * tFall);
      var k = 1 + 0.16 * Math.min(1, v); put(x, Math.min(y, floorY), 1 / k, k, 1); });
    // 3) 통통통 — 튀는 동안 오른쪽으로, 닿을 때마다 찌그러짐
    var bx0 = xFallEnd;
    add(tBounce, function (t) { var tt = t * tBounce, x = bx0 + (xBounceEnd - bx0) * (tt / tBounce), acc = 0, y = floorY, kx = 1, ky = 1;
      for (var i = 0; i < 3; i++) { if (tt <= acc + bt[i]) { var u = tt - acc, v0 = Math.sqrt(2 * g * bh[i]); y = floorY - (v0 * u - 0.5 * g * u * u);
          var near = Math.min(u, bt[i] - u), sq = Math.max(0, 1 - near / 0.07) * (0.32 - i * 0.08); kx = 1 + sq; ky = 1 - sq; break; } acc += bt[i]; }
      put(x, Math.min(y, floorY), kx, ky, 1); });
    // 4) 데구루루 굴러 '상' 아래에서 멈춤
    add(tRoll, function (t) { var x; if (t < 0.82) x = xBounceEnd + (sx + over - xBounceEnd) * eio(t / 0.82); else { var u = (t - 0.82) / 0.18; x = sx + over - over * u * u * (3 - 2 * u); } put(x, floorY, 1, 1, 1); });   // 가속 → 감속 → 살짝 지나쳤다 되굴러 멈춤
    // 5) 몸을 낮춤
    add(0.16, function (t) { var s = eio(t) * 0.26; put(sx, floorY, 1 + s, 1 - s, 1); });
    // 6) 점프 → 제자리 (포물선, 올라갈 때 늘어남)
    var apex = Math.min(floorY, ty) - 0.42 * em, yc = 2 * apex - 0.5 * (floorY + ty), tJ = 0.5;
    add(tJ, function (t) { var u = eio(Math.min(1, t)) * 0.35 + t * 0.65, x = sx + (tx - sx) * u, y = (1 - t) * (1 - t) * floorY + 2 * t * (1 - t) * yc + t * t * ty;
      var k = t < .5 ? 1 + 0.14 * (1 - t * 2) : 1; put(x, y, 1 / k, k, 1); });
    // 7) 착지 — 살짝 눌렸다 복원
    var landed = false;
    add(0.18, function (t) { if (!landed) { landed = true; nudge(S, 0, NUD); } var s = Math.sin(Math.PI * t) * 0.2; put(tx, ty, 1 + s, 1 - s, 1); mk.style.opacity = (1 - t).toFixed(2); });   // 착지하며 흰 점은 스르륵 사라짐(제자리 점과 같아짐)
    var t0 = 0, raf = 0;
    var tick = function (now) {
      if (!t0) t0 = now; var e = (now - t0) / 1000;
      for (var i = 0; i < segs.length; i++) { var s = segs[i]; if (e < s.a + s.d) { s.f(Math.max(0, (e - s.a) / s.d)); raf = requestAnimationFrame(tick); return; } }
      fly.remove(); if (pk.parentNode) pk.remove(); finish();
    };
    put(hc.x, hc.y, 1, 1, 0); peek(xHid, cy, 1, 1); raf = requestAnimationFrame(tick);
    var abort = function () { cancelAnimationFrame(raf); if (fly.parentNode) fly.remove(); if (pk.parentNode) pk.remove(); finish(); };
    window.addEventListener('resize', abort, { once: true });
    document.addEventListener('visibilitychange', function () { if (document.hidden) abort(); }, { once: true });
  }
  var go = function () { setTimeout(run, 1050); };   // 타이틀 올라오는 등장(1s)이 끝난 뒤
  var ready = function () { (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(go); };
  if (document.readyState === 'complete') ready(); else window.addEventListener('load', ready);
  setTimeout(function () { if (!finished && !document.querySelector('.kpb-fly')) finish(); }, 7000);   // 안전장치
})();
