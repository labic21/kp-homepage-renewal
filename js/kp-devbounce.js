/* 날리지포인트 F — 개발자센터 타이틀: 시안닷 핸드셰이크 랠리
   '연'의 'ㅇ' 안에서 점이 빼꼼 → 두리번 → '연'의 ㅇ ↔ '상'의 ㅇ 사이를 랠리 (갈수록 빨라지고 낮아짐, 닿을 때마다 링)
   → 마지막에 '연'에서 힘을 모았다가 스매시 → 멈칫(히트스톱) + 두 ㅇ 동시 충격파 + 불꽃 + 글자 튕김(연결 성공)
   → '상'에서 높이 튀어 올라 제자리에 착지 → 발광(kp-dotlight)
   - 처음 들어올 때 1회 · prefers-reduced-motion 이면 점은 그냥 켜진 상태
   - 위치는 실제 글자(캔버스로 'ㅇ' 구멍 측정)에서 계산 → PC·모바일 어느 폭이든 맞음
   - 마크업: <h1 class="dv-h">브라<span class="kpb-u">우</span>저 …<br>연결되는 영<span class="kpb-s">상</span><i class="dv-dot"></i></h1> ('연'은 스크립트가 감쌈) */
(function () {
  if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var h1 = document.querySelector('.dv-h'), dot = h1 && h1.querySelector('.dv-dot'), U = h1 && h1.querySelector('.kpb-u'), S = h1 && h1.querySelector('.kpb-s');
  var floorEl = document.querySelector('.dv-rows');
  if (!h1 || !dot || !U || !S || !floorEl) return;
  // '연'(둘째 줄 첫 글자)을 span으로 감쌈
  var Yn = null; Array.prototype.slice.call(h1.childNodes).some(function (n) { if (n.nodeType !== 3) return false; var k = n.textContent.indexOf('연'); if (k < 0) return false;
    var after = n.splitText(k); after.splitText(1); var sp = document.createElement('span'); sp.className = 'kpb-y'; sp.textContent = '연'; h1.replaceChild(sp, after); Yn = sp; return true; });
  if (!Yn) return;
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

  // 'ㅇ' 구멍 측정: 캔버스에 같은 글꼴로 글자를 그려 덩어리(빈 줄로 나뉜 부분)를 찾고, 그 안에서 왼쪽부터 '획-빈칸-획'으로 둘러싸인 구멍을 찾음
  //  last면 맨 아래 덩어리(받침 ㅇ, '상'), 아니면 맨 위 덩어리의 왼쪽 ㅇ('연' — 오른쪽 ㅕ와 같은 줄에 있어도 왼쪽 ㅇ만 잡음)
  function holeOf(el, ch, last) {
    var cs = getComputedStyle(h1), fs = parseFloat(cs.fontSize), K = 3, W = Math.ceil(fs * 1.6 * K), H = Math.ceil(fs * 1.6 * K);
    var c = document.createElement('canvas'); c.width = W; c.height = H; var x = c.getContext('2d');
    x.font = cs.fontWeight + ' ' + (fs * K) + 'px ' + cs.fontFamily; x.textBaseline = 'alphabetic'; x.fillStyle = '#000';
    var base = Math.round(fs * 1.2 * K); x.fillText(ch, 0, base);
    var d = x.getImageData(0, 0, W, H).data, ink = function (i, y) { return i >= 0 && i < W && y >= 0 && y < H && d[(y * W + i) * 4 + 3] > 100; };
    var rowN = function (y) { for (var i = 0; i < W; i++) if (ink(i, y)) return true; return false; };
    var blobs = [], cur = null;
    for (var y = 0; y < H; y++) { if (rowN(y)) { if (!cur) { cur = { y0: y, y1: y }; blobs.push(cur); } else cur.y1 = y; } else cur = null; }
    if (!blobs.length) return null;
    var B = last ? blobs[blobs.length - 1] : blobs[0], mid = Math.round((B.y0 + B.y1) / 2), hole = null;
    // 위에서부터 찾음(맨 위 ㅇ이 먼저 걸리게 — '연'은 ㅇ·ㅕ·ㄴ이 한 덩어리라 가운데부터 찾으면 ㄴ 안쪽을 구멍으로 착각). 받침 ㅇ은 가운데부터
    var order = []; if (last) for (var o = 0; o <= (B.y1 - B.y0) / 2; o++) order.push(mid - o, mid + o); else for (var yy = B.y0; yy <= B.y1; yy++) order.push(yy);
    order.some(function (ym) {
      var i = 0; while (i < W && !ink(i, ym)) i++; while (i < W && ink(i, ym)) i++; var il = i; while (i < W && !ink(i, ym)) i++; var ir = i;
      if (il >= W || ir >= W || ir - il < 2) return false;
      var hx = Math.round((il + ir) / 2), t = ym, b = ym; while (t > B.y0 && !ink(hx, t)) t--; while (b < B.y1 && !ink(hx, b)) b++;
      if (!ink(hx, t) || !ink(hx, b)) return false;      // 위아래가 막혀 있어야 구멍
      var hy = Math.round((t + b) / 2), l = hx, r = hx; while (l > 0 && !ink(l, hy)) l--; while (r < W - 1 && !ink(r, hy)) r++;
      var ol = l; while (ol > 0 && ink(ol, hy)) ol--; var orr = r; while (orr < W - 1 && ink(orr, hy)) orr++;
      var ot = t; while (ot > 0 && ink(hx, ot)) ot--; var ob = b; while (ob < H - 1 && ink(hx, ob)) ob++;
      hole = { il: l + 1, ir: r, it: t + 1, ib: b, ol: ol + 1, or: orr, ot: ot + 1, ob: ob }; return true;
    });
    if (!hole) return null;
    var m = document.createElement('i'); m.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline'; el.appendChild(m);
    var mb = m.getBoundingClientRect(), ub = el.getBoundingClientRect(); el.removeChild(m);
    var ox = ub.left + window.scrollX, oy = mb.top + window.scrollY, X = function (v) { return ox + v / K; }, Y = function (v) { return oy + (v - base) / K; };
    return { x: X((hole.il + hole.ir) / 2), y: Y((hole.it + hole.ib) / 2), il: X(hole.il), ir: X(hole.ir), ol: X(hole.ol), ot: Y(hole.ot), ow: (hole.or - hole.ol) / K, oh: (hole.ob - hole.ot) / K };
  }

  // 점이 부딪히거나 튀어나갈 때 글자도 살짝 반응 (포트폴리오 핀볼과 같은 물리 규칙)
  var nudge = function (el, dx, dy) { if (el && el.animate) el.animate([{ transform: 'translate(0,0)' }, { transform: 'translate(' + dx + 'px,' + dy + 'px)', offset: 0.25 }, { transform: 'translate(0,0)' }], { duration: 220, easing: 'cubic-bezier(.2,.8,.2,1)' }); };
  function run() {
    if (finished) return;
    Yn.style.display = 'inline-block'; S.style.display = 'inline-block';
    var hc, hs; try { hc = holeOf(Yn, '연', false); hs = holeOf(S, '상', true); } catch (e) { hc = null; }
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
    // 2) 랠리 — '연'의 ㅇ ↔ '상'의 ㅇ. 글자 위로 포물선, 갈수록 빨라지고 낮아짐
    var NUD = Math.max(1, em * 0.025), A = [hc.x, hc.y], Bp = [hs.x, hs.y], dist = Math.hypot(Bp[0] - A[0], Bp[1] - A[1]);
    var fx = [];   // 링·불꽃 요소 (중단 시 정리)
    var ring = function (x, y, size, w, op, dur) {
      var r = document.createElement('div'); r.style.cssText = 'position:absolute;left:' + (x - size / 2) + 'px;top:' + (y - size / 2) + 'px;width:' + size + 'px;height:' + size + 'px;border-radius:50%;border:' + w + 'px solid #13B5EA;box-sizing:border-box;z-index:39;pointer-events:none';
      document.body.appendChild(r); fx.push(r);
      if (r.animate) r.animate([{ transform: 'scale(.35)', opacity: op }, { transform: 'scale(1)', opacity: 0 }], { duration: dur, easing: 'cubic-bezier(.15,.85,.25,1)', fill: 'forwards' }).onfinish = function () { r.remove(); }; else r.remove();
    };
    var sparks = function (x, y, n, dist0) {
      for (var i = 0; i < n; i++) { var a = (i / n) * Math.PI * 2 + Math.random() * 0.4, dd = dist0 * (0.6 + Math.random() * 0.6), sz = Math.max(2, R * (0.35 + Math.random() * 0.35));
        var p = document.createElement('div'); p.style.cssText = 'position:absolute;left:' + (x - sz / 2) + 'px;top:' + (y - sz / 2) + 'px;width:' + sz + 'px;height:' + sz + 'px;border-radius:50%;background:' + (i % 3 ? '#13B5EA' : '#7FD8F5') + ';z-index:39;pointer-events:none';
        document.body.appendChild(p); fx.push(p);
        if (p.animate) p.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: 'translate(' + (Math.cos(a) * dd).toFixed(1) + 'px,' + (Math.sin(a) * dd).toFixed(1) + 'px) scale(.2)', opacity: 0 }], { duration: 520 + Math.random() * 260, easing: 'cubic-bezier(.1,.8,.3,1)', fill: 'forwards' }).onfinish = (function (q) { return function () { q.remove(); }; })(p); else p.remove(); }
    };
    var pop = function (el, k) { if (el && el.animate) el.animate([{ transform: 'scale(1)' }, { transform: 'scale(' + k + ')', offset: 0.3 }, { transform: 'scale(.97)', offset: 0.65 }, { transform: 'scale(1)' }], { duration: 420, easing: 'cubic-bezier(.2,.8,.2,1)' }); };
    var arcPt = function (P, Q, hgt, u) { var x = P[0] + (Q[0] - P[0]) * u, y = P[1] + (Q[1] - P[1]) * u - 4 * hgt * u * (1 - u); return [x, y]; };
    var NP = 8, ringS = Math.max(hc.ow, hs.ow);
    for (var k = 0; k < NP; k++) (function (k) {
      var P = k % 2 ? Bp : A, Q = k % 2 ? A : Bp, tgt = k % 2 ? Yn : S, dir = Q[0] > P[0] ? 1 : -1, f = k / (NP - 1);
      var dur = 0.56 * Math.pow(0.85, k), hgt = em * (0.75 - 0.5 * f), first = k === 0, hit = false;
      add(dur, function (t) {
        if (first && pk.parentNode) { pk.remove(); nudge(Yn, -NUD, 0); }
        var u = first ? t * t * 0.35 + t * 0.65 : t, pt = arcPt(P, Q, hgt, u), st = 1 + (0.08 + 0.12 * f) * Math.sin(Math.PI * t);   // 빠를수록 더 늘어남
        put(pt[0], pt[1], st, 1 / st, 1);
      });
      // 도착: ㅇ 안에서 탁 — 찌그러지고, 글자 밀림, 링 (갈수록 크고 진하게)
      var hd = 0.07 - 0.02 * f;
      add(hd, function (t) { if (!hit) { hit = true; nudge(tgt, dir * NUD * (1 + f), 0); ring(Q[0], Q[1], ringS * (1.3 + 0.9 * f), 1.5, 0.35 + 0.35 * f, 380); } var q = Math.sin(Math.PI * t) * (0.22 + 0.12 * f); put(Q[0], Q[1], 1 - q, 1 + q * 0.7, 1); });
    })(k);
    // 3) 스매시 — '연'에서 몸을 잔뜩 웅크렸다가(기 모으기) 일직선으로 쾅
    add(0.2, function (t) { var u = eio(t), q = 0.32 * u, wob = Math.sin(t * Math.PI * 6) * 0.6 * u; put(A[0] - R * 0.25 * u + wob, A[1], 1 + q, 1 - q, 1); });
    var smashed = false;
    add(0.11, function (t) { var u = t * t, x = A[0] + (Bp[0] - A[0]) * u, y = A[1] + (Bp[1] - A[1]) * u, st = 1.6; put(x, y, st, 1 / st, 1); });
    // 4) 연결 성공 — 멈칫(히트스톱) → 두 ㅇ 동시 충격파 + 불꽃 + 글자 튕김 + 제목 흔들림
    add(0.1, function (t) { if (!smashed) { smashed = true; put(Bp[0], Bp[1], 0.55, 1.4, 1); } });
    var boomed = false;
    add(0.28, function (t) { if (!boomed) { boomed = true;
        ring(Bp[0], Bp[1], ringS * 4.2, 3, 1, 760); ring(Bp[0], Bp[1], ringS * 2.4, 2, 0.8, 520); ring(A[0], A[1], ringS * 3.2, 2.5, 0.9, 700);
        sparks(Bp[0], Bp[1], 14, em * 1.1); sparks(A[0], A[1], 8, em * 0.7); pop(S, 1.18); pop(Yn, 1.12); nudge(S, NUD * 3, 0);
        if (h1.animate) h1.animate([{ transform: 'translate(0,0)' }, { transform: 'translate(' + (NUD * 3) + 'px,0)', offset: 0.2 }, { transform: 'translate(' + (-NUD * 2) + 'px,0)', offset: 0.45 }, { transform: 'translate(' + NUD + 'px,0)', offset: 0.7 }, { transform: 'translate(0,0)' }], { duration: 300, easing: 'ease-out' }); }
      var q = (1 - t) * 0.25; put(Bp[0], Bp[1], 1 + q, 1 - q, 1); });
    // 5) '상'에서 높이 튀어 올라 제자리로 (포물선, 올라갈 때 늘어남)
    var apex = Math.min(Bp[1], ty) - 0.9 * em, yc = 2 * apex - 0.5 * (Bp[1] + ty), tJ = 0.5;
    add(tJ, function (t) { var x = Bp[0] + (tx - Bp[0]) * t, y = (1 - t) * (1 - t) * Bp[1] + 2 * t * (1 - t) * yc + t * t * ty, k = t < .5 ? 1 + 0.18 * (1 - t * 2) : 1; put(x, y, 1 / k, k, 1); });
    // 6) 착지 — 살짝 눌렸다 복원
    var landed = false;
    add(0.2, function (t) { if (!landed) { landed = true; nudge(S, 0, NUD); ring(tx, ty, D * 3, 1.5, 0.6, 420); } var s2 = Math.sin(Math.PI * t) * 0.22; put(tx, ty, 1 + s2, 1 - s2, 1); mk.style.opacity = (1 - t).toFixed(2); });   // 흰 점은 스르륵 사라짐(제자리 점과 같아짐)
    var t0 = 0, raf = 0;
    var tick = function (now) {
      if (!t0) t0 = now; var e = (now - t0) / 1000;
      for (var i = 0; i < segs.length; i++) { var s = segs[i]; if (e < s.a + s.d) { s.f(Math.max(0, (e - s.a) / s.d)); raf = requestAnimationFrame(tick); return; } }
      fly.remove(); if (pk.parentNode) pk.remove(); finish();
    };
    put(hc.x, hc.y, 1, 1, 0); peek(xHid, cy, 1, 1); raf = requestAnimationFrame(tick);
    var abort = function () { cancelAnimationFrame(raf); if (fly.parentNode) fly.remove(); if (pk.parentNode) pk.remove(); fx.forEach(function (e) { e.remove(); }); finish(); };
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
