/* 날리지포인트 F — 개발자센터 타이틀: 시안닷 핸드셰이크
   '우'의 'ㅇ' 안에서 점이 빼꼼 → 두리번 → '상'의 'ㅇ'으로 날아가 핑퐁 (갈수록 빨라짐, 지나간 자리에 점선 신호)
   → 세 번째 도착에서 점선이 실선으로 쭉 이어지며 두 'ㅇ'이 함께 반짝(연결 성공) → '상' 옆 제자리로 톡 → 발광(kp-dotlight)
   - 처음 들어올 때 1회 · prefers-reduced-motion 이면 점은 그냥 켜진 상태
   - 위치는 실제 글자(캔버스로 'ㅇ' 구멍 측정)에서 계산 → PC·모바일 어느 폭이든 맞음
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

  // 'ㅇ' 구멍 측정: 캔버스에 같은 글꼴로 글자를 그려 덩어리(빈 줄로 나뉜 부분)를 찾음 — last면 맨 아래 덩어리(받침 ㅇ), 아니면 맨 위
  function holeOf(el, ch, last) {
    var cs = getComputedStyle(h1), fs = parseFloat(cs.fontSize), K = 3, W = Math.ceil(fs * 1.6 * K), H = Math.ceil(fs * 1.6 * K);
    var c = document.createElement('canvas'); c.width = W; c.height = H; var x = c.getContext('2d');
    x.font = cs.fontWeight + ' ' + (fs * K) + 'px ' + cs.fontFamily; x.textBaseline = 'alphabetic'; x.fillStyle = '#000';
    var base = Math.round(fs * 1.2 * K); x.fillText(ch, 0, base);
    var d = x.getImageData(0, 0, W, H).data, row = function (y) { var n = 0, a = W, b = -1; for (var i = 0; i < W; i++) if (d[(y * W + i) * 4 + 3] > 100) { n++; if (i < a) a = i; if (i > b) b = i; } return [n, a, b]; };
    var blobs = [], cur = null;
    for (var y = 0; y < H; y++) { var r = row(y); if (r[0]) { if (!cur) { cur = { y0: y, y1: y, xa: r[1], xb: r[2] }; blobs.push(cur); } else { cur.y1 = y; cur.xa = Math.min(cur.xa, r[1]); cur.xb = Math.max(cur.xb, r[2]); } } else cur = null; }
    if (!blobs.length) return null;
    var B = last ? blobs[blobs.length - 1] : blobs[0], y0 = B.y0, y1 = B.y1, xa = B.xa, xb = B.xb;
    // DOM 기준선: 글자 뒤에 0 크기 표식을 넣어 기준선 y를 잼
    var m = document.createElement('i'); m.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline'; el.appendChild(m);
    var mb = m.getBoundingClientRect(), ub = el.getBoundingClientRect(); el.removeChild(m);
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
    var hc, hs; try { hc = holeOf(U, '우', false); hs = holeOf(S, '상', true); } catch (e) { hc = null; }
    if (!hc || !hs) { finish(); return; }
    root.classList.remove('kpl-wait');   // kp-dotlight 대기 상태(scale .55)를 풀고 재야 최종 점 크기·위치가 정확함 (점은 kpb-wait로 아직 숨김)
    var fs = parseFloat(getComputedStyle(h1).fontSize), em = fs;
    var db = dot.getBoundingClientRect(), D = db.width, R = D / 2;
    var tx = db.left + window.scrollX + R, ty = db.top + window.scrollY + R;                     // 최종 자리(점 중심)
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
    // 2) 핸드셰이크 핑퐁 — '우'의 ㅇ ↔ '상'의 ㅇ. 갈 때는 위로, 올 때는 아래로 살짝 휘어 렌즈 모양 궤적. 갈수록 빨라짐
    var NUD = Math.max(1, em * 0.025), A = [hc.x, hc.y], Bp = [hs.x, hs.y], dist = Math.hypot(Bp[0] - A[0], Bp[1] - A[1]);
    var bend = Math.min(0.9 * em, dist * 0.16), nX = -(Bp[1] - A[1]) / dist, nY = (Bp[0] - A[0]) / dist; if (nY > 0) { nX = -nX; nY = -nY; }   // 위쪽을 향하는 법선
    var ctrl = function (sgn) { return [(A[0] + Bp[0]) / 2 + nX * bend * sgn, (A[1] + Bp[1]) / 2 + nY * bend * sgn]; };
    var qb = function (P, Q, C, t) { var u = 1 - t; return [u * u * P[0] + 2 * u * t * C[0] + t * t * Q[0], u * u * P[1] + 2 * u * t * C[1] + t * t * Q[1]]; };
    var NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('style', 'position:absolute;left:0;top:0;width:' + document.documentElement.scrollWidth + 'px;height:' + document.documentElement.scrollHeight + 'px;z-index:39;pointer-events:none;overflow:visible');
    document.body.appendChild(svg);
    var trail = [], lastDrop = null, GAPD = Math.max(7, D * 1.1);
    var drop = function (x, y) {   // 점선 신호: 지나간 자리에 작은 점
      if (lastDrop && Math.hypot(x - lastDrop[0], y - lastDrop[1]) < GAPD) return; lastDrop = [x, y];
      var c = document.createElementNS(NS, 'circle'); c.setAttribute('cx', x.toFixed(1)); c.setAttribute('cy', y.toFixed(1)); c.setAttribute('r', Math.max(1.2, R * 0.28).toFixed(2)); c.setAttribute('fill', '#13B5EA'); c.setAttribute('opacity', '0.55'); svg.appendChild(c); trail.push(c);
    };
    var hitSq = function (tt, dir) { var q = Math.max(0, 1 - tt / 0.07) * 0.3; return q; };
    var passes = [0.62, 0.5, 0.4, 0.32, 0.27], from = A, to = Bp;
    passes.forEach(function (dur, k) {
      var P = k % 2 ? Bp : A, Q = k % 2 ? A : Bp, C = ctrl(k % 2 ? -1 : 1), tgt = k % 2 ? U : S, dir = Q[0] > P[0] ? 1 : -1, hit = false, first = k === 0;
      add(dur, function (t) {
        if (first && pk.parentNode) { pk.remove(); nudge(U, -NUD, 0); }
        var u = first ? t * t * 0.4 + t * 0.6 : eio(t) * 0.25 + t * 0.75, pt = qb(P, Q, C, u);
        var lp = Math.min(t, 1 - t) * dur, st = lp < 0.07 ? 1 : 1 + 0.12 * Math.min(1, lp / 0.15);   // 날아가는 중엔 진행 방향으로 살짝 늘어남
        put(pt[0], pt[1], st, 1 / st, 1); drop(pt[0], pt[1]);
        if (t >= 1 && !hit) { hit = true; }
      });
      // 도착: ㅇ 안에서 탁 — 찌그러지고 글자가 살짝 밀림
      add(0.1, function (t) { if (!this.f2) { this.f2 = 1; nudge(tgt, dir * NUD, 0); ring(Q[0], Q[1], k === passes.length - 1 ? 0 : 1); lastDrop = null; } var q = Math.sin(Math.PI * t) * 0.28; put(Q[0], Q[1], 1 - q, 1 + q * 0.7, 1); }.bind({}));
    });
    // 링: ㅇ 둘레가 반짝 (연결 신호)
    function ring(x, y, small) {
      var rr = Math.max(hs.ow, hc.ow) * 0.55, c = document.createElementNS(NS, 'circle'); c.setAttribute('cx', x); c.setAttribute('cy', y); c.setAttribute('r', rr); c.setAttribute('fill', 'none'); c.setAttribute('stroke', '#13B5EA'); c.setAttribute('stroke-width', small ? 1.2 : 2); svg.appendChild(c); c.style.transformOrigin = x + 'px ' + y + 'px'; c.style.transformBox = 'view-box';
      if (c.animate) c.animate([{ transform: 'scale(.6)', opacity: small ? 0.5 : 0.9 }, { transform: 'scale(' + (small ? 1.4 : 2.2) + ')', opacity: 0 }], { duration: small ? 380 : 700, easing: 'cubic-bezier(.2,.8,.2,1)' }).onfinish = function () { c.remove(); };
      else c.remove();
    }
    // 3) 연결 성공 — 점선이 실선으로 쭉 이어지고 두 ㅇ이 함께 반짝, 선은 스르륵 사라짐
    var line = null, len = 0, connected = false;
    add(0.5, function (t) {
      if (!connected) { connected = true; ring(A[0], A[1], 0); ring(Bp[0], Bp[1], 0); nudge(U, 0, -NUD); nudge(S, 0, -NUD);
        var C = ctrl(1); line = document.createElementNS(NS, 'path'); line.setAttribute('d', 'M' + A[0] + ' ' + A[1] + ' Q' + C[0] + ' ' + C[1] + ' ' + Bp[0] + ' ' + Bp[1]); line.setAttribute('fill', 'none'); line.setAttribute('stroke', '#13B5EA'); line.setAttribute('stroke-width', Math.max(1.5, R * 0.4)); line.setAttribute('stroke-linecap', 'round'); svg.appendChild(line);
        len = line.getTotalLength ? line.getTotalLength() : dist; line.style.strokeDasharray = len; line.style.strokeDashoffset = len; }
      var u = eo(Math.min(1, t / 0.45)); line.style.strokeDashoffset = (len * (1 - u)).toFixed(1);
      trail.forEach(function (c, i) { c.setAttribute('opacity', (0.55 * (1 - u)).toFixed(2)); });
      var q = Math.sin(Math.PI * Math.min(1, t * 2)) * 0.18; put(Bp[0], Bp[1], 1 + q, 1 + q, 1);
    });
    add(0.35, function (t) { if (line) line.style.opacity = (1 - t).toFixed(2); put(Bp[0], Bp[1], 1, 1, 1); });
    // 4) '상'의 ㅇ에서 톡 튀어나와 제자리로 (포물선, 올라갈 때 늘어남)
    var apex = Math.min(Bp[1], ty) - 0.5 * em, yc = 2 * apex - 0.5 * (Bp[1] + ty), tJ = 0.42, jumped = false;
    add(tJ, function (t) { if (!jumped) { jumped = true; nudge(S, 0, NUD); }
      var x = Bp[0] + (tx - Bp[0]) * t, y = (1 - t) * (1 - t) * Bp[1] + 2 * t * (1 - t) * yc + t * t * ty, k = t < .5 ? 1 + 0.14 * (1 - t * 2) : 1; put(x, y, 1 / k, k, 1); });
    // 5) 착지 — 살짝 눌렸다 복원
    add(0.18, function (t) { var s = Math.sin(Math.PI * t) * 0.2; put(tx, ty, 1 + s, 1 - s, 1); mk.style.opacity = (1 - t).toFixed(2); });   // 흰 점은 스르륵 사라짐(제자리 점과 같아짐)
    var t0 = 0, raf = 0;
    var tick = function (now) {
      if (!t0) t0 = now; var e = (now - t0) / 1000;
      for (var i = 0; i < segs.length; i++) { var s = segs[i]; if (e < s.a + s.d) { s.f(Math.max(0, (e - s.a) / s.d)); raf = requestAnimationFrame(tick); return; } }
      fly.remove(); if (pk.parentNode) pk.remove(); svg.remove(); finish();
    };
    put(hc.x, hc.y, 1, 1, 0); peek(xHid, cy, 1, 1); raf = requestAnimationFrame(tick);
    var abort = function () { cancelAnimationFrame(raf); if (fly.parentNode) fly.remove(); if (pk.parentNode) pk.remove(); if (svg.parentNode) svg.remove(); finish(); };
    window.addEventListener('resize', abort, { once: true });
    document.addEventListener('visibilitychange', function () { if (document.hidden) abort(); }, { once: true });
  }
  var go = function () { setTimeout(function () {   // 타이틀 올라오는 등장(1s)이 끝난 뒤 — 아직 움직이는 중이면 끝날 때까지 기다렸다가 잼(위치가 어긋나지 않게)
    var hd = h1.closest('.dv-hd'), an = hd && hd.getAnimations ? hd.getAnimations() : [];
    if (an.length) Promise.all(an.map(function (x) { return x.finished; })).then(run, run); else run();
  }, 1050); };
  var ready = function () { (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(go); };
  if (document.readyState === 'complete') ready(); else window.addEventListener('load', ready);
  setTimeout(function () { if (!finished && !document.querySelector('.kpb-fly')) finish(); }, 9000);   // 안전장치
})();
