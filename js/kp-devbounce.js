/* 날리지포인트 F — 개발자센터 타이틀: 시안닷 핸드셰이크 랠리
   '연'의 'ㅇ' 안에서 점이 빼꼼 → 두리번 → 대포처럼 웅크렸다 슝! '상'의 ㅇ 속으로(대포 때만 궤적 점선)
   → '상'에서 떨어져 바닥에 통통 5번 → '연'의 ㅇ 속으로 쏙 → 다시 대포로 슝! '상' 옆 제자리에 착지 → 발광(kp-dotlight)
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
    '.kpb-fly{position:absolute;left:0;top:0;z-index:9;pointer-events:none;will-change:transform}' +
    '.kpb-fly>i{display:block;width:100%;height:100%;border-radius:50%;background:#13B5EA;transform-origin:50% 100%;will-change:transform}';
  document.head.appendChild(st);
  root.classList.add('kpb-wait');
  var finished = false;
  var landRing = false;
  function finish() {
    if (finished) return; finished = true;
    root.classList.remove('kpb-wait');
    if (window.__kpLight) window.__kpLight(landRing ? 'noring' : 'glow');   // 착지 때 이미 물결이 터졌으면 다시 터뜨리지 않음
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
  // 제목이 조금이라도 보이면 false. 한 번 시작한 모션은 스크롤과 상관없이 끝까지 재생함
  function kpOff(el) { var r = el.getBoundingClientRect(); if (!r.height) return true; var sk = document.querySelector('.f-stick'), top = sk ? Math.max(0, sk.getBoundingClientRect().bottom) : 0; return Math.min(r.bottom, innerHeight) - Math.max(r.top, top) < r.height * 0.15; }
  // 폭이 바뀔 때만 cb (모바일은 스크롤로 주소창이 접혀도 resize가 옴 — 그때 모션이 끊기던 것 방지)
  function onWidth(cb) { var w0 = window.innerWidth, f = function () { if (window.innerWidth === w0) return; window.removeEventListener('resize', f); cb(); }; window.addEventListener('resize', f); }
  function run() {
    if (finished) return;
    if (kpOff(h1)) { setTimeout(run, 350); return; }   // 재생 전에 스크롤로 벗어났으면 제목이 다시 보일 때까지 대기 후 한 번 재생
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
    var put = function (x, y, kx, ky, op, dir) {   // dir 이 있으면 그 방향으로 늘림
      fly.style.transform = 'translate(' + (x - R).toFixed(2) + 'px,' + (y - R).toFixed(2) + 'px)';
      var sc = 'scale(' + kx.toFixed(3) + ',' + ky.toFixed(3) + ')';
      core.style.transform = dir == null ? sc : 'rotate(' + dir.toFixed(3) + 'rad) ' + sc + ' rotate(' + (-dir).toFixed(3) + 'rad)'; fly.style.opacity = op;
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
    var ringS = Math.max(hc.ow, hs.ow);
    var arcPt = function (P, Q, hgt, u) { var x = P[0] + (Q[0] - P[0]) * u, y = P[1] + (Q[1] - P[1]) * u - 4 * hgt * u * (1 - u); return [x, y]; };
    // 궤적 점선: 지나간 자리에 작은 점을 남기고, 잠시 뒤 스르륵 사라짐 (최근 궤적만 보임)
    var lastDrop = null, GAPD = Math.max(8, D * 1.15);
    var drop = function (x, y) {
      if (lastDrop && Math.hypot(x - lastDrop[0], y - lastDrop[1]) < GAPD) return; lastDrop = [x, y];
      var sz = Math.max(2.5, R * 0.62), p = document.createElement('div'); p.style.cssText = 'position:absolute;left:' + (x - sz / 2) + 'px;top:' + (y - sz / 2) + 'px;width:' + sz + 'px;height:' + sz + 'px;border-radius:50%;background:#13B5EA;z-index:39;pointer-events:none';
      document.body.appendChild(p); fx.push(p);
      if (p.animate) p.animate([{ opacity: 1 }, { opacity: 1, offset: 0.6 }, { opacity: 0 }], { duration: 1700, fill: 'forwards' }).onfinish = function () { p.remove(); }; else p.remove();
    };
    // 포물선 한 구간: P → Q, 더 높은 쪽보다 h만큼 위가 꼭짓점. 중력 G로 시간 계산 (포트폴리오·인사이트와 같은 물리)
    //  hit: 출발하는 순간 바닥에 닿아 찌그러졌다 펴짐 · 그 뒤엔 속도에 따라 위아래로 살짝 늘어남 · trail: 궤적 점선(대포 때만)
    var G = 22 * em;
    var para = function (P, Q, h, opts) {
      opts = opts || {}; var g = G * (opts.gk || 1), apex = Math.min(P[1], Q[1]) - h, v0 = Math.sqrt(2 * g * Math.max(0.5, P[1] - apex)), t1 = v0 / g, t2 = Math.sqrt(2 * Math.max(0.5, Q[1] - apex) / g), d = t1 + t2, started = false;
      add(d, function (t) { if (!started) { started = true; lastDrop = null; if (opts.start) opts.start(); }
        var tt = t * d, x = P[0] + (Q[0] - P[0]) * t, y = P[1] - v0 * tt + 0.5 * g * tt * tt, kx, ky;
        if (opts.hit && tt < 0.08) { var sq = (1 - tt / 0.08) * (opts.hit); kx = 1 + sq; ky = 1 - sq; }
        else { var v = Math.abs(-v0 + g * tt) / (g * 0.35), st = 1 + (opts.stretch || 0.12) * Math.min(1, v); kx = 1 / st; ky = st; }
        if (opts.grow && tt < 0.16) { var gr = 0.35 + 0.65 * (tt / 0.16); kx *= gr; ky *= gr; }
        put(x, y, kx, ky, 1); if (opts.trail) drop(x, y); });
    };
    // 늦게 꺾이는 포물선(대포 전용): 길고 완만하게 뻗어 70% 지점에서 정점 → 살짝 뜸 → 가파르게 내리꽂음
    var lateArc = function (P, Q, h, opts) {
      var top = Math.min(P[1], Q[1]) - h, H = Math.max(1, P[1] - top), dX = Q[0] - P[0], N = 120;
      var curve = function (k, u) { var w = 1 - u, b0 = w * w * w, b1 = 3 * w * w * u, b2 = 3 * w * u * u, b3 = u * u * u;
        return [b0 * P[0] + b1 * (P[0] + dX * 0.22) + b2 * (P[0] + dX * 0.94) + b3 * Q[0], b0 * P[1] + b1 * (P[1] - H * 0.55 * k) + b2 * (top - H * 0.75 * (k - 1) - H * 0.35 * k) + b3 * Q[1]]; };
      var highest = function (k) { var m = 1e9; for (var i = 0; i <= N; i++) m = Math.min(m, curve(k, i / N)[1]); return m; };
      var lo = 0.3, hi = 3, j; for (j = 0; j < 24; j++) { var mid = (lo + hi) / 2; if (highest(mid) > top) lo = mid; else hi = mid; }
      var pts = [], len = [0], pk = 0, i;
      for (i = 0; i <= N; i++) { pts.push(curve(lo, i / N)); if (i) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); if (pts[i][1] < pts[pk][1]) pk = i; }
      var L = len[N], sp = len[pk] / L, tm = [0];
      var speed = function (f) { if (f < sp) { var u = f / sp; return 0.5 + 1.4 * (1 - u) * (1 - u); } var v = (f - sp) / Math.max(0.01, 1 - sp); return 0.5 + 2.2 * v * v; };
      for (i = 1; i <= N; i++) tm.push(tm[i - 1] + (len[i] - len[i - 1]) / speed((len[i] + len[i - 1]) / 2 / L));
      var at = function (arr, v) { var k = 1; while (k < N && arr[k] < v) k++; return [k, (v - arr[k - 1]) / Math.max(1e-6, arr[k] - arr[k - 1])]; };
      var onLen = function (l) { var c = at(len, l), k = c[0]; return [pts[k - 1][0] + (pts[k][0] - pts[k - 1][0]) * c[1], pts[k - 1][1] + (pts[k][1] - pts[k - 1][1]) * c[1]]; };
      var g = G * (opts.gk || 1), d = 2 * Math.sqrt(2 * H / g) * 1.1, started = false, dotAt = 0;
      var fill = function (l) { while (dotAt <= l) { var q = onLen(dotAt); lastDrop = null; drop(q[0], q[1]); dotAt += GAPD; } };
      add(d, function (t) { if (!started) { started = true; lastDrop = null; dotAt = 0; if (opts.start) opts.start(); }
        var c = at(tm, t * tm[N]), k = c[0], l = len[k - 1] + (len[k] - len[k - 1]) * c[1], xy = onLen(l), nx = onLen(Math.min(L, l + 3)), pv = onLen(Math.max(0, l - 3));
        var st = 1 + (opts.stretch || 0.12) * Math.min(1, Math.max(0, speed(l / L) - 0.5) / 1.6);
        put(xy[0], xy[1], st, 1 / st, 1, Math.atan2(nx[1] - pv[1], nx[0] - pv[0]));
        fill(l); });
      return function () { fill(L); };   // 마지막 프레임과 착지 사이에 빠진 점 채우기
    };
    var floorY = floorEl.getBoundingClientRect().top + window.scrollY - R;
    // 떨어져서 바닥에 통통 5번 → 마지막에 점프해 목표(Q)로. 튈수록 낮아짐
    var bounceTo = function (P, Q, first, spit) {
      var dX = Q[0] - P[0], fr = [spit ? 0.16 : 0.08, 0.3, 0.48, 0.62, 0.74], hh = [0.62, 0.42, 0.28, 0.18], C = fr.map(function (f) { return [P[0] + dX * f, floorY]; });
      para(P, C[0], (spit ? 0.42 : 0.22) * em, { start: first, grow: spit });
      for (var i = 0; i < 4; i++) para(C[i], C[i + 1], hh[i] * em, { hit: 0.3 - i * 0.04 });
      para(C[4], Q, 0.34 * em, { hit: 0.22 });
    };
    // 포구 폭죽: 쏘는 방향(ang)으로 부채꼴(±75°)에 점 22개가 튀어 잠깐 머물렀다 살짝 떨어지며 사라짐
    var muzzle = function (x, y, ang) {
      for (var i = 0; i < 22; i++) { var a = ang + (i / 21 - 0.5) * 2.6 + (Math.random() - 0.5) * 0.25, dd = em * (0.6 + Math.random() * 0.7), sz = Math.max(3.5, R * (0.55 + Math.random() * 0.45));
        var p = document.createElement('div'); p.style.cssText = 'position:absolute;left:' + (x - sz / 2) + 'px;top:' + (y - sz / 2) + 'px;width:' + sz + 'px;height:' + sz + 'px;border-radius:50%;background:' + (i % 3 ? '#13B5EA' : '#7FD8F5') + ';z-index:39;pointer-events:none';
        document.body.appendChild(p); fx.push(p);
        if (p.animate) p.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: 'translate(' + (Math.cos(a) * dd * 0.8).toFixed(1) + 'px,' + (Math.sin(a) * dd * 0.8).toFixed(1) + 'px) scale(1)', opacity: 1, offset: 0.55 }, { transform: 'translate(' + (Math.cos(a) * dd).toFixed(1) + 'px,' + (Math.sin(a) * dd + em * 0.15).toFixed(1) + 'px) scale(.4)', opacity: 0 }], { duration: 650 + Math.random() * 250, easing: 'cubic-bezier(.1,.8,.3,1)', fill: 'forwards' }).onfinish = (function (q) { return function () { q.remove(); }; })(p); else p.remove(); }
    };
    // 대포: Q 자리에서 잔뜩 웅크려 힘을 모았다가 → 슝! 큰 포물선 (궤적 점선 · 발사 반동으로 글자가 뒤로 밀림)
    var cannon = function (P, Q, el, h, before) {
      add(0.32, function (t) { if (before) { before(); before = null; } var u = eio(t), q = 0.3 * u, wob = u > 0.6 ? Math.sin(t * 60) * R * 0.08 : 0; put(P[0] + wob, P[1], 1 + q, 1 - q, 1); });
      var back = Q[0] > P[0] ? -1 : 1;
      return lateArc(P, Q, h, { gk: 1.8, stretch: 0.3, start: function () { nudge(el, back * NUD * 3, 0); ring(P[0], P[1], ringS * 2.4, 2.5, 0.85, 520); muzzle(P[0], P[1], Math.atan2(-1.6, Q[0] > P[0] ? 1 : -1)); } });
    };
    // ① '연'의 ㅇ에서 대포 → '상'의 ㅇ 속으로
    var fill1 = cannon(A, Bp, Yn, 1.2 * em, function () { if (pk.parentNode) pk.remove(); put(A[0], A[1], 1, 1, 1); });
    var inS = false;   // ㅇ에 닿아 살짝 찌그러지며 바로 쏙 들어감
    add(0.1, function (t) { if (!inS) { inS = true; fill1(); nudge(S, NUD * 3.5, NUD);   // 쿵! 글자가 밀리며 찌그러짐 + 충격파 두 겹
      squeeze([[1, 1], [1.13, 0.86], [0.95, 1.06], [1.02, 0.98], [1, 1]], 340); ring(Bp[0], Bp[1], ringS * 2.5, 3, 0.95, 520); ring(Bp[0], Bp[1], ringS * 3.5, 1.5, 0.6, 700); } var q = Math.sin(Math.PI * t) * 0.18; put(Bp[0], Bp[1] + q * R, 1 + q, 1 - q, 1); });
    var sunk = false;
    add(0.14, function (t) { if (!sunk) { sunk = true; nudge(S, NUD, 0); } var k = Math.max(0.01, 1 - t * t); put(Bp[0], Bp[1] + t * R * 0.5, k, k, 1); });
    var squeeze = function (frames, ms) { if (S.animate) S.animate(frames.map(function (v) { return { transform: 'scale(' + v[0] + ',' + v[1] + ')', transformOrigin: '50% 80%' }; }), { duration: ms, easing: 'ease-in-out' }); };
    add(0.42, function () { put(Bp[0], Bp[1], 0.01, 0.01, 0); });   // ㅇ 안에서 잠깐 멈칫
    var puff = false;
    add(0.24, function () { if (!puff) { puff = true; squeeze([[1, 1], [1.07, 0.9], [1.09, 0.88]], 240); } put(Bp[0], Bp[1], 0.01, 0.01, 0); });   // 오므리며 머금기
    // ② '상'이 살짝 뱉어냄 → 바닥에 통통 5번 → 왼쪽으로 와서 '연'의 ㅇ 속으로 쏙
    bounceTo(Bp, A, function () { squeeze([[1.09, 0.88], [0.94, 1.09], [1.02, 0.98], [1, 1]], 320); ring(Bp[0], Bp[1], ringS * 1.4, 1.5, 0.5, 340); }, true);
    var inY = false;
    add(0.12, function (t) { if (!inY) { inY = true; nudge(Yn, -NUD, 0); } var q = Math.sin(Math.PI * t) * 0.2; put(A[0], A[1], 1 + q, 1 - q, 1); });
    // ③ 다시 '연'의 ㅇ에서 대포 → '상' 옆 제자리에 착지
    var fill2 = cannon(A, [tx, ty], Yn, 1.2 * em);
    var landed = false;
    add(0.22, function (t) { if (!landed) { landed = true; fill2(); nudge(S, NUD * 2, 0); landRing = true; var rg = document.createElement('div'); rg.className = 'kpb-land'; rg.style.cssText = 'position:absolute;left:' + (tx - D / 2) + 'px;top:' + (ty - D / 2) + 'px;width:' + D + 'px;height:' + D + 'px;box-sizing:border-box;border-radius:50%;border:1.5px solid #13B5EA;z-index:39;pointer-events:none;opacity:0'; document.body.appendChild(rg); fx.push(rg);   // 인사이트와 똑같은 물결
          if (rg.animate) rg.animate([{ opacity: 0.9, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(3.2)' }], { duration: 700, easing: 'cubic-bezier(.2,.7,.2,1)' }).onfinish = function () { rg.remove(); }; else rg.remove(); } var s2 = Math.sin(Math.PI * t) * 0.26; put(tx, ty, 1 + s2, 1 - s2, 1); mk.style.opacity = (1 - t).toFixed(2); });   // 흰 점은 스르륵 사라짐(제자리 점과 같아짐)
    var t0 = 0, raf = 0;
    var tick = function (now) {
      if (!t0) t0 = now; var e = (now - t0) / 1000;
      for (var i = 0; i < segs.length; i++) { var s = segs[i]; if (e < s.a + s.d) { s.f(Math.max(0, (e - s.a) / s.d)); raf = requestAnimationFrame(tick); return; } }
      fly.remove(); if (pk.parentNode) pk.remove(); finish();
    };
    put(hc.x, hc.y, 1, 1, 0); peek(xHid, cy, 1, 1); raf = requestAnimationFrame(tick);
    var abort = function () { cancelAnimationFrame(raf); if (fly.parentNode) fly.remove(); if (pk.parentNode) pk.remove(); fx.forEach(function (e) { e.remove(); }); finish(); };
    onWidth(abort);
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
