/* company.html 페이지 동작 (원본 최종 시안 company.html의 컴포넌트 로직을 일반 스크립트로 변환) */
(function () {
class Page {
  componentDidMount() { try { const wmt = document.getElementById('k2-wmt'), wm = document.getElementById('k2-wm'); let wa = null, on = false, wT = 0, lastY = window.scrollY || 0, dir = 1, snapping = false, snT = 0;
  const op = () => parseFloat(getComputedStyle(wmt).opacity) || 0.2;
  const PEAK = () => (window.__kpAntPC ? (window.__kpWmDone && !window.__kpWmDim ? 0.9 : 0.2) : 0.9);   // PC 이스터에그: 개미가 점을 가져다 놓기 전엔 30%
  const anim = (show) => { window.__kpWmOn = !!show; if (!wmt || !wmt.animate) return; const cur = op(); if (wa) { wa.cancel(); wa = null; }
    if (show && window.__kpAntPC) { wa = wmt.animate([{ opacity: cur }, { opacity: PEAK() }], { duration: 800, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'forwards' }); return; }
    if (show) { const up = Math.max(0, 1 - cur), d = Math.max(260, Math.round(800 * Math.min(1, up / 0.8))); const now = Date.now(), flash = cur < 0.5 && (now - wT) > 1500; if (flash) wT = now;
      const fr = flash ? [{ opacity: cur, easing: 'cubic-bezier(.4,.6,.6,1)' }, { opacity: 1, offset: 0.68, easing: 'linear' }, { opacity: 1, offset: 0.74, easing: 'cubic-bezier(.5,0,1,1)' }, { opacity: 0.9, offset: 0.92 }, { opacity: 0.9 }] : [{ opacity: cur }, { opacity: 0.9 }];
      wa = wmt.animate(fr, { duration: flash ? d : Math.max(300, Math.round(900 * Math.abs(0.9 - cur) / 0.7)), easing: flash ? 'linear' : 'cubic-bezier(.16,1,.3,1)', fill: 'forwards' }); }
    else { const d = Math.max(300, Math.round(2400 * Math.min(1, Math.max(0, cur - 0.2) / 0.7))); wa = wmt.animate([{ opacity: cur }, { opacity: 0.2 }], { duration: d, easing: 'cubic-bezier(.45,0,.55,1)', fill: 'forwards' }); } };
  const scrub = (t) => { if (!wmt || !wmt.animate) return; const cur = op(); if (wa) { wa.cancel(); wa = null; } wa = wmt.animate([{ opacity: cur }, { opacity: t }], { duration: 220, easing: 'ease-out', fill: 'forwards' }); };
  const maxY = () => Math.max(document.documentElement.scrollHeight, document.body.scrollHeight) - Math.max(document.documentElement.clientHeight || 0, window.innerHeight || 0);   // 휴대폰은 주소창이 숨으면 innerHeight만 커짐
  this.k2Sc = () => { if (!wm) return; const y = window.scrollY || 0; if (Math.abs(y - lastY) >= 2) { dir = y > lastY ? 1 : -1; lastY = y; }
    const toEnd = maxY() - y;
    if (toEnd <= 4) { if (!on) { on = true; anim(true); } } else if (on) { const k = Math.min(1, toEnd / 260); scrub(PEAK() - (PEAK() - 0.2) * k); if (k >= 1) { on = false; anim(false); } }
    clearTimeout(snT); snT = setTimeout(snap, 220); };
  // 덜 열리거나 덜 닫힌 채 멈추지 않게: 붙이는 중이면 미뤘다가, 끝난 뒤에도 한 번 더 확인 (도중에 휠을 건드리면 부드러운 스크롤이 끊김)
  const snap = () => { clearTimeout(snT); if (snapping) { snT = setTimeout(snap, 150); return; } const H = wm.offsetHeight, m = maxY(), te = m - (window.scrollY || 0);
    if (te > 2 && te < H - 2) { snapping = true; window.scrollTo({ top: dir > 0 ? m : m - H, behavior: 'smooth' }); setTimeout(() => { snapping = false; clearTimeout(snT); snT = setTimeout(snap, 220); }, 700); } };
  window.addEventListener('scroll', this.k2Sc, { passive: true });
  window.addEventListener('resize', this.k2Sc, { passive: true });   // 다 내린 뒤에 주소창이 숨는 경우
} catch (e) {}
try { const k2 = document.querySelector('.k2'), dot = document.getElementById('k2-dot'), svg = document.querySelector('.k2-svg');
  // PC: 선이 바뀌는 단어(잇는·담는·여는)를 한 바퀴 감고 시안닷으로 — 위쪽은 글자 뒤, 아래쪽은 글자 앞으로 지나감
  const LP = { pts: null }, TH = { speed: 3.3, freq: 0.58, freqX: 0.44, damp: 3.1, soft: 0.2, force: 4, side: 1.36, sway: 2.32 };
  const loopGeo = (sl, ex, ey, rd) => { const r = k2.querySelector('.k2-r'), em = parseFloat(getComputedStyle(r).fontSize); let x = 0, y = 0, e = r; while (e && e !== k2) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; }
    const cx = x - sl + r.offsetWidth / 2 - em * 0.03, cy = y + em * 0.52, X = ex + rd * 0.6, p = (a, b) => [cx + a * em, cy + b * em];
    const S = [[-20, ey - em * 1.35], [cx * 0.42, ey - em * 0.72], p(-3.0, 0.42), p(-1.75, 0.52),   // 들어오는 선
      p(-0.75, 0.60), p(0.99, 0.42), p(1.0, -0.08),      // 단어 아래 → 오른쪽
      p(1.01, -0.42), p(0.55, -0.55), p(0.02, -0.53),    // 위로 (글자 뒤)
      p(-0.55, -0.51), p(-1.02, -0.26), p(-1.0, 0.05),   // 왼쪽
      p(-0.98, 0.40), p(-0.35, 0.60), p(0.75, 0.60),     // 다시 아래
      [cx + em * 1.55, cy + em * 0.60], [X - em * 0.55, ey + em * 0.13], [X, ey]];
    const raw = []; for (let i = 0; i + 3 < S.length; i += 3) for (let k = i ? 1 : 0; k <= 80; k++) { const t = k / 80, w = 1 - t, a = w * w * w, b = 3 * w * w * t, c = 3 * w * t * t, d = t * t * t; raw.push([a * S[i][0] + b * S[i + 1][0] + c * S[i + 2][0] + d * S[i + 3][0], a * S[i][1] + b * S[i + 1][1] + c * S[i + 2][1] + d * S[i + 3][1]]); }
    let P = raw; const even = (Q, n) => { const L = [0]; for (let i = 1; i < Q.length; i++) L.push(L[i - 1] + Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1])); const T = L[L.length - 1], o = []; let j = 1; for (let i = 0; i <= n; i++) { const g = T * i / n; while (j < Q.length - 1 && L[j] < g) j++; const f = (g - L[j - 1]) / ((L[j] - L[j - 1]) || 1); o.push([Q[j - 1][0] + (Q[j][0] - Q[j - 1][0]) * f, Q[j - 1][1] + (Q[j][1] - Q[j - 1][1]) * f]); } o.T = T; return o; };
    P = even(P, 420); for (let q = 0; q < 14; q++) { const O = P.map((v) => v.slice()); for (let i = 2; i < P.length - 2; i++) for (let c = 0; c < 2; c++) O[i][c] = (P[i - 1][c] + P[i][c] * 2 + P[i + 1][c]) / 4; P = O; } P = even(P, 420);   // 마디 없이 매끈하게
    const step = P.T / 420; let top = 0, ty = 1e9; P.forEach((v, i) => { if (i > 100 && Math.abs(v[0] - cx) < em && v[1] < ty) { ty = v[1]; top = i; } });
    LP.pts = P.map((v, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(420, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [v[0], v[1], -(b[1] - a[1]) / l, (b[0] - a[0]) / l, i * step]; });
    LP.s0 = top * step; LP.T = P.T; LP.em = em; LP.cx = cx; LP.cy = cy; SM.uy = null;
    const c2 = document.getElementById('k2-cr2'); if (c2) { c2.setAttribute('x', cx - em * 1.3); c2.setAttribute('width', em * 2.6); c2.setAttribute('y', cy); }
    const c1 = document.getElementById('k2-cr'), gf = document.getElementById('k2-pgf'); if (c1) { c1.setAttribute('x', -9999); c1.setAttribute('width', 9999 + cx - em * 1.29); } if (gf) gf.style.display = 'none';   // 단어 앞까지는 선 전체가 글자 앞 — 중간에 앞뒤가 바뀌어 끊겨 보이지 않게
    return 'M ' + LP.pts.map((v) => v[0].toFixed(1) + ' ' + v[1].toFixed(1)).join(' L '); };
  // 실처럼 움직이게: 선을 421개 점으로 보고 장력·복원력·감쇠를 계산. 단어가 굴러 올라갈 때 닿는 아래 가닥이 먼저 끌리고, 위쪽은 조금 늦게 따라오며 힘이 선을 타고 퍼짐
  const SM = { uy: null, last: 0, acc: 0 };
  const simReset = () => { const n = LP.pts.length; ['uy', 'vy', 'ux', 'vx', 'tm'].forEach((k) => { SM[k] = new Float64Array(n); }); SM.last = 0; SM.acc = 0;
    SM.w = LP.pts.map((v) => { const q = Math.min(1, Math.max(0, (Math.abs(v[4] - LP.s0) - LP.em * 2.9) / (LP.em * 1.8))); return 1 - q * q * (3 - 2 * q); });
    SM.lo = LP.pts.map((v) => { const q = Math.min(1, Math.max(0, 0.5 + (v[1] - LP.cy) / LP.em)); return q * q * (3 - 2 * q); }); };
  const pull = (t) => t <= 0 ? 0 : (t / 0.11) * Math.exp(1 - t / 0.11);   // 글자가 빠르게 올라가는 순간의 힘
  // 한쪽이 먼저 당겨지고 반대쪽이 늦게 따라와서 좌우로 쏠렸다 넘어오고 살짝 기욺. 방향은 단어마다 번갈아 바뀜
  const simStep = (dt, b) => { const n = LP.pts.length, h = LP.T / (n - 1), em = LP.em, c2 = Math.pow(em * TH.speed / h, 2), D = TH.damp, dir = SM.dir || 1, vis = TH.soft, M = SM.tm;
    for (let ax = 0; ax < 2; ax++) { const U = ax ? SM.ux : SM.uy, V = ax ? SM.vx : SM.vy, K = Math.pow(Math.PI * 2 * (ax ? TH.freqX : TH.freq), 2), Dm = ax ? D * 0.78 : D;
      for (let i = 1; i < n - 1; i++) { const w = SM.w[i]; let F = 0; if (w > 0 && b > 0 && b < 2) { const lo = SM.lo[i], dx = Math.max(-1.2, Math.min(1.2, (LP.pts[i][0] - LP.cx) / em)), f = pull(b - 0.11 * (1 + dir * dx * 0.85));   // 당기는 쪽부터 차례로
            F = ax ? w * em * (TH.side * dx * f + dir * TH.sway * (0.45 + 0.75 * (1 - lo)) * pull(b - 0.06) - dir * TH.sway * 0.55 * lo * pull(b - 0.34)) : -w * em * TH.force * (lo - (1 - lo) * 0.12) * f; }
        V[i] += dt * (c2 * (U[i - 1] - 2 * U[i] + U[i + 1]) - K * U[i] - Dm * V[i] + F); }
      for (let k = 0; k < 3; k++) { for (let i = 1; i < n - 1; i++) M[i] = V[i] + vis * (V[i - 1] - 2 * V[i] + V[i + 1]); for (let i = 1; i < n - 1; i++) V[i] = M[i]; }
      for (let i = 1; i < n - 1; i++) U[i] += dt * V[i]; } };
  const loopFrame = (now) => { const e0 = Math.min(1, (now - WV.t0) / 1800), ramp = e0 * e0 * (3 - 2 * e0), em = LP.em, DT = 1 / 240; if (!SM.uy || SM.uy.length !== LP.pts.length) simReset();
    if (WV.bT !== SM.bT) { SM.bT = WV.bT; SM.dir = SM.dir === 1 ? -1 : 1; }
    const el = SM.last ? Math.min(0.1, (now - SM.last) / 1000) : 0; SM.last = now; SM.acc += el; while (SM.acc >= DT) { SM.acc -= DT; simStep(DT, (now - WV.bT) / 1000 - SM.acc); }
    const X = LP.pts[LP.pts.length - 1][0], A = 4.5 * ramp * em / 104, t = now / 1000, ph = t * Math.PI * 2 / 6.5;
    const tl = 0.026 * ramp * Math.sin(t * 0.72 + 2), sx = em * 0.028 * ramp * Math.sin(t * 0.83 + 0.6), wb = 0.022 * ramp;   // 평소에도 고리가 좌우로 천천히 떠다니며 모양이 조금씩 바뀜
    return 'M ' + LP.pts.map((v, i) => { const u = Math.min(1, Math.max(0, v[0] / X)), env = Math.pow(Math.sin(Math.PI * Math.min(1, u * 1.02)), 1.1), w = SM.w[i], dx = v[0] - LP.cx, dy = v[1] - LP.cy, near = w * Math.max(0, 1 - Math.pow(dx / (em * 2.6), 2)), rr = wb * Math.cos(2 * Math.atan2(dy * 1.9, dx) - t * 1.05);
      return (v[0] + SM.ux[i] + near * (sx + dx * rr - dy * tl)).toFixed(2) + ' ' + (v[1] + A * env * Math.sin(Math.PI * 2 * 1.35 * u - ph) + SM.uy[i] + near * (dy * rr * 1.6 + dx * tl)).toFixed(2); }).join(' L '); };
  const geo = () => { if (!k2 || !dot || !svg) return null; let ox = 0, oy = 0, e = dot; while (e && e !== k2) { ox += e.offsetLeft; oy += e.offsetTop; e = e.offsetParent; } if (e !== k2) { const kr = k2.getBoundingClientRect(), dr = dot.getBoundingClientRect(); ox = dr.left - kr.left; oy = dr.top - kr.top; } const W = svg.getBoundingClientRect().width, rd = dot.offsetWidth / 2, ex = ox + rd - (svg.getBoundingClientRect().left - k2.getBoundingClientRect().left), ey = oy + rd; const sl = svg.getBoundingClientRect().left - k2.getBoundingClientRect().left; const w1 = document.getElementById('k2-w1'), cr = document.getElementById('k2-cr'); if (w1 && cr) { let wx = 0, q = w1; while (q && q !== k2) { wx += q.offsetLeft; q = q.offsetParent; } cr.setAttribute('x', wx - sl - 2); cr.setAttribute('width', w1.offsetWidth + 4); }
    if (!W || !isFinite(ey)) return null;   // 아직 레이아웃 전(폭 0)이면 그리지 않음
    if (W < 700) { const gf = document.getElementById('k2-pgf'); if (gf) gf.style.display = ''; LP.pts = null; const T = 2, H = ey - T, X0 = -sl, VW = k2.offsetWidth, P = (x, y) => (X0 + (+x) * VW / W).toFixed(1) + ' ' + (+y).toFixed(1); return 'M ' + P(-40, T) + ' C ' + P(W * 0.256, T + H * 0.26) + ' ' + P(W * 0.564, T + H * 0.464) + ' ' + P(W * 0.769, T + H * 0.612) + ' C ' + P(W * 0.885, T + H * 0.694) + ' ' + P(W * 0.744, ey) + ' ' + (ex + rd * 0.6).toFixed(1) + ' ' + ey; }
    return loopGeo(sl, ex, ey, rd); };
  const WV = { P: null, on: false, t0: 0, bT: -1e9, raf: 0,
    parse: (d) => { const n = (d.match(/-?\d+(?:\.\d+)?/g) || []).map(Number); return n.length > 60 ? n : n.length >= 8 ? (() => { const S = []; let p = [n[0], n[1]]; for (let i = 2; i + 5 < n.length; i += 6) { const q = [n[i + 4], n[i + 5]]; S.push([p, [n[i], n[i + 1]], [n[i + 2], n[i + 3]], q]); p = q; } return S; })() : null; } };
  const wavePaths = () => ['k2-p', 'k2-pg', 'k2-pf', 'k2-pgf', 'k2-pf2'].map((id) => document.getElementById(id)).filter(Boolean);
  const waveFrame = (now) => { WV.raf = 0; if (!WV.on || !WV.P) return;
    if (!document.hidden) { const kr = k2.getBoundingClientRect(); if (kr.bottom > 0 && kr.top < window.innerHeight) {
      if (LP.pts && svg.getBoundingClientRect().width >= 700) { const dd = loopFrame(now); wavePaths().forEach((p) => p.setAttribute('d', dd)); WV.raf = requestAnimationFrame(waveFrame); return; }
      const P = WV.P, mob = svg.getBoundingClientRect().width < 700, ramp = Math.min(1, (now - WV.t0) / 1800), e0 = ramp * ramp * (3 - 2 * ramp);
      const since = now - WV.bT, bump = since < 0 ? 0 : Math.min(1, since / 260) * Math.exp(-Math.max(0, since - 260) / 900);
      const A = (mob ? 9 : 5) * e0 + (mob ? 17 : 22) * bump, ph = (now / 1000) * (Math.PI * 2 / 6.5) + bump * 1.2;
      let d = ''; const N = 96;
      // 모바일: 선이 크게 꺾이는 고리 부분은 파동을 줄여 각이 생기지 않게
      let uc = -9; if (mob) { let mx = -1e9; const ns = P.length; for (let i = 0; i <= N; i++) { const u = i / N, sg = Math.min(ns - 1, Math.floor(u * ns)), t = u * ns - sg, w = 1 - t, Q = P[sg], x = w * w * w * Q[0][0] + 3 * w * w * t * Q[1][0] + 3 * w * t * t * Q[2][0] + t * t * t * Q[3][0]; if (x > mx) { mx = x; uc = u; } } }
      for (let i = 0; i <= N; i++) { const u = i / N, v = 1 - u; const ns = P.length, sg = Math.min(ns - 1, Math.floor(u * ns)), t = u * ns - sg, w = 1 - t, Q = P[sg]; const x = w * w * w * Q[0][0] + 3 * w * w * t * Q[1][0] + 3 * w * t * t * Q[2][0] + t * t * t * Q[3][0]; const y0 = w * w * w * Q[0][1] + 3 * w * w * t * Q[1][1] + 3 * w * t * t * Q[2][1] + t * t * t * Q[3][1];
        const env = Math.pow(Math.sin(Math.PI * Math.min(1, u * 1.04)), 1.4), off = A * env * (1 - 0.9 * Math.exp(-Math.pow((u - uc) / 0.16, 2))) * Math.sin(Math.PI * 2 * (mob ? 0.8 : 1.35) * u - ph);
        let nx = 0, ny = 1; if (mob) { const dx = 3 * w * w * (Q[1][0] - Q[0][0]) + 6 * w * t * (Q[2][0] - Q[1][0]) + 3 * t * t * (Q[3][0] - Q[2][0]), dy = 3 * w * w * (Q[1][1] - Q[0][1]) + 6 * w * t * (Q[2][1] - Q[1][1]) + 3 * t * t * (Q[3][1] - Q[2][1]), dl = Math.hypot(dx, dy) || 1; nx = -dy / dl; ny = dx / dl; }
        d += (i ? ' L ' : 'M ') + (x + nx * off).toFixed(1) + ' ' + (y0 + ny * off).toFixed(1); }
      wavePaths().forEach((p) => p.setAttribute('d', d)); } }
    WV.raf = requestAnimationFrame(waveFrame); };
  const isMob = () => svg.getBoundingClientRect().width < 700;
  const signal = () => { try { const base = document.getElementById('k2-p'); let sp = document.getElementById('k2-ps'); if (!sp) { sp = document.createElementNS('http://www.w3.org/2000/svg', 'path'); sp.setAttribute('id', 'k2-ps'); sp.setAttribute('class', 'k2-p sig'); svg.appendChild(sp); }
      sp.setAttribute('d', base.getAttribute('d')); const L = sp.getTotalLength(), seg = 56; sp.style.strokeDasharray = seg + ' ' + (L + seg);
      if (sp.animate) { const a = sp.animate([{ strokeDashoffset: seg, opacity: 0 }, { opacity: 1, offset: 0.12 }, { opacity: 1, offset: 0.86 }, { strokeDashoffset: -L, opacity: 0 }], { duration: 1300, easing: 'cubic-bezier(.45,0,.2,1)', fill: 'forwards' }); a.onfinish = () => { if (dot.animate) dot.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.6)' }, { transform: 'scale(1)' }], { duration: 420, easing: 'ease-out' }); }; } } catch (e) {} };
  const waveStart = () => { if (WV.on) return; WV.on = true; WV.t0 = performance.now(); wavePaths().forEach((p) => { if (p.getAnimations) p.getAnimations().forEach((a) => a.cancel()); p.style.strokeDasharray = 'none'; p.style.strokeDashoffset = 0; }); if (!WV.raf) WV.raf = requestAnimationFrame(waveFrame); };
  this.k2Wave = WV;
  const set = (anim) => { const d = geo(); if (!d) return; WV.P = WV.parse(d); ['k2-p', 'k2-pg', 'k2-pf', 'k2-pgf', 'k2-pf2'].forEach((id) => { const p = document.getElementById(id); if (!p) return; if (p.getAnimations) p.getAnimations().forEach((a) => a.cancel()); p.setAttribute('d', d); if (WV.on) { p.style.strokeDasharray = 'none'; p.style.strokeDashoffset = 0; return; } const L = p.getTotalLength(); p.style.strokeDasharray = L;
    if (anim && p.animate) { p.style.strokeDashoffset = L; p.animate([{ strokeDashoffset: L }, { strokeDashoffset: 0 }], { duration: isMob() ? 1600 : 2300, delay: 500, easing: isMob() ? 'cubic-bezier(.55,.05,.25,1)' : 'cubic-bezier(.45,.05,.35,1)', fill: 'forwards' }); } else p.style.strokeDashoffset = 0; }); };
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rs = k2.querySelector('.k2-rs'); let idx = 0;
  const roll = () => { if (!rs) return; idx++; rs.style.transform = 'translateY(' + (-idx * 1.02) + 'em)'; WV.bT = performance.now();
    if (idx === 3) this.k2T3 = setTimeout(() => { rs.style.transition = 'none'; rs.style.transform = 'translateY(0)'; idx = 0; void rs.offsetWidth; rs.style.transition = ''; }, 1100);
    this.k2T2 = setTimeout(roll, 7000); };
  const start = () => { if (reduce) { k2.classList.add('k2-lit'); return; } set(true); this.k2T1 = setTimeout(() => { k2.classList.add('k2-lit'); this.k2T4 = setTimeout(waveStart, 700); }, isMob() ? 2100 : 2700); this.k2T2 = setTimeout(roll, 5000); };
  const fr = document.fonts && document.fonts.load ? Promise.race([document.fonts.load('700 100px Pretendard'), new Promise((r) => setTimeout(r, 1200))]) : Promise.resolve();
  fr.then(() => requestAnimationFrame(() => setTimeout(start, 60)));
  let k2W = window.innerWidth; this.k2Rs = () => { if (window.innerWidth === k2W) return; k2W = window.innerWidth; set(false); };   // 폭이 바뀔 때만 (모바일 주소창 접힘에는 다시 그리지 않음)
  window.addEventListener('resize', this.k2Rs);
} catch (e) {}
try { const pc = document.querySelector('.pwc'); if (pc) { const go = () => { pc.classList.remove('on'); void pc.offsetWidth; pc.classList.add('on'); }; if (window.IntersectionObserver) { this.pwIO = new IntersectionObserver((es) => { es.forEach((e) => { if (e.isIntersecting) go(); else pc.classList.remove('on'); }); }, { threshold: 0.4 }); this.pwIO.observe(pc); } else go(); } } catch (e) {} this.navInit = () => { try { const nav = document.querySelector('.f-nav'); if (!nav) return; let ind = nav.querySelector('.f-ind'); if (!ind) { ind = document.createElement('span'); ind.className = 'f-ind'; nav.appendChild(ind); } const cur = nav.querySelector('a.cur'); const put = (a, anim) => { if (!a) { ind.style.opacity = '0'; return; } if (!anim) { const t = ind.style.transition; ind.style.transition = 'none'; ind.style.left = a.offsetLeft + 'px'; ind.style.width = a.offsetWidth + 'px'; void ind.offsetWidth; ind.style.transition = t; } else { ind.style.left = a.offsetLeft + 'px'; ind.style.width = a.offsetWidth + 'px'; } ind.style.opacity = '1'; }; put(cur, false); this.navOver = (e) => { const a = e.target.closest && e.target.closest('.f-nav a'); if (a) put(a, ind.style.opacity === '1'); }; this.navOut = () => put(cur, true); nav.addEventListener('mouseover', this.navOver); nav.addEventListener('mouseleave', this.navOut); this.navEl = nav; } catch (e) {} }; this.navInit(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { const n = document.querySelector('.f-nav a.cur'); if (n) { const i = document.querySelector('.f-ind'); if (i) { i.style.left = n.offsetLeft + 'px'; i.style.width = n.offsetWidth + 'px'; } } });     try { const root = document.querySelector('.p-root'), det = document.getElementById('p-det'), pl = null; if (root && det) {
      const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
      const YR = ['2026', '2021', '2021', '2021', '2016', '2025'];
      const SEL = [].slice.call(document.querySelectorAll('.p-grid .p-item')).map((a, k) => { const m = a.querySelectorAll('.p-meta span'); return { el: a, cat: m[1].textContent, title: a.querySelector('h3').textContent, client: a.querySelector('.p-cl').textContent, desc: a.querySelector('p').textContent, img: a.querySelector('img').getAttribute('src'), year: YR[k] || '2023', sel: true }; });
      const IMG = {}; SEL.forEach((x) => { if (!IMG[x.cat]) IMG[x.cat] = x.img; }); IMG.Public = IMG.Video; IMG.Research = IMG.Industry;
      const EX = [['Messaging', 'KT 비즈메시지 통합 관리자', 'KT', '2025', '비즈메시지 발송 · 통계 · 정산을 한 화면에서 관리하는 운영 도구'], ['Video', '화상회의 COCOcall 고도화', '날리지포인트', '2025', '대규모 회의와 녹화 · 자막을 지원하는 화상회의 서비스'], ['Education', '온라인 화상영어 플랫폼', 'YBM NET', '2024', '1:1 원어민 화상 수업과 학습 이력을 관리하는 플랫폼'], ['Public', '원격 화상민원 시스템', '행정안전부', '2024', '방문 없이 화상으로 민원 상담을 받는 공공 서비스'], ['Mobility', '커넥티드카 보안관제 대시보드', 'KT', '2024', '차량 보안 이벤트를 실시간으로 탐지 · 대응하는 관제 화면'], ['Education', '온라인 학습관리 시스템', '해법에듀', '2023', '학생별 진도와 성취도를 관리하는 학습관리 시스템'], ['Public', '비대면 상담 플랫폼', '중소벤처기업부', '2023', '소상공인 대상 화상 컨설팅 예약 · 상담 플랫폼'], ['Device', '디바이스 원격관리 솔루션', 'KT ds', '2023', '현장 단말의 상태 확인과 원격 제어를 지원하는 관리 솔루션'], ['Video', '화상 교육 플랫폼', '강남구', '2022', '구민 대상 온라인 강좌를 운영하는 화상 교육 서비스'], ['Messaging', '대량 발송 SMS · LMS 게이트웨이', 'KT', '2022', '대용량 문자 발송을 안정적으로 처리하는 메시지 게이트웨이'], ['Education', '라이브 강의 서비스', '내신닷컴', '2022', '실시간 강의와 다시보기를 제공하는 학습 서비스'], ['Public', '업무 포털 구축', '한국원자력환경공단', '2021', '전사 업무와 문서를 통합한 사내 포털'], ['Research', '연구 데이터 관리 시스템', 'KDI', '2021', '연구 자료의 수집 · 검색 · 공유를 지원하는 데이터 시스템'], ['Education', '디지털 교과서 뷰어', '천재교과서', '2020', '수업용 디지털 교과서를 위한 멀티 디바이스 뷰어'], ['Video', '원격 의료 상담 솔루션', '날리지포인트', '2020', '의료진과 환자를 잇는 보안 화상 상담 솔루션'], ['Mobility', '차량 진단 데이터 수집 플랫폼', '현대자동차', '2019', '차량 진단 데이터를 수집 · 분석하는 플랫폼'], ['Messaging', '알림 메시지 플랫폼', 'LG U+', '2018', '서비스 알림을 채널별로 발송하는 메시지 플랫폼'], ['Public', '기관 통합 홈페이지 구축', '행정안전부', '2017', '여러 기관 사이트를 하나로 묶은 통합 홈페이지']].map((r) => ({ cat: r[0], title: r[1], client: r[2], year: r[3], desc: r[4], img: IMG[r[0]] || IMG.Video }));
      const ALL = SEL; ALL.forEach((x, k) => { x.no = String(k + 1).padStart(2, '0'); x.id = 'p' + x.no; });
      SEL.forEach((x) => x.el.setAttribute('href', '#' + x.id));
      const STACK = { Video: ['WebRTC', 'Media Server', 'React', 'Node.js'], Education: ['WebRTC', 'Streaming', 'Android · iOS', 'Monitoring'], Mobility: ['OTA', 'Campaign Manager', 'Security', 'Kafka'], Messaging: ['RCS', 'SMS · MMS · LMS', 'Spring', 'Redis'], Device: ['MDM', 'Agent', 'Dashboard', 'Java'], Industry: ['RFID · QR', 'Tracking', 'Web · Mobile', 'MySQL'], Public: ['전자정부 프레임워크', '보안 인증', 'Web', 'Oracle'], Research: ['Data Pipeline', 'Search', 'Web', 'PostgreSQL'] };
      const CATS = ['전체', 'Video', 'Education', 'Messaging', 'Mobility', 'Device', 'Industry', 'Public', 'Research']; const PER = 10; const st = { cat: '전체', q: '', pg: 1 };
      const chev = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0B0F1A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
      const list = (scroll) => { const all = ALL.filter((p) => (st.cat === '전체' || p.cat === st.cat) && (!st.q || (p.title + p.client).toLowerCase().includes(st.q.toLowerCase()))); const pages = Math.max(1, Math.ceil(all.length / PER)); if (st.pg > pages) st.pg = pages; const rows = all.slice((st.pg - 1) * PER, st.pg * PER);
        pl.innerHTML = '<div class="pl-hd"><div class="f-mono"><span style="color:#13B5EA">All Projects</span> — 전체 프로젝트</div></div>'
          + '<div class="pl-tool"><span class="f-mono">Total ' + String(all.length).padStart(2, '0') + '</span><form class="pl-form" id="pl-f"><div class="pl-sel"><select id="pl-cat">' + CATS.map((c) => '<option value="' + c + '"' + (c === st.cat ? ' selected' : '') + '>' + (c === '전체' ? '전체 분야' : c) + '</option>').join('') + '</select>' + chev + '</div><input class="pl-in" id="pl-q" placeholder="프로젝트명 · 고객사 검색" value="' + esc(st.q) + '"><button class="pl-btn" type="submit">검색</button></form></div>'
          + '<table class="pl-tbl"><thead><tr><th class="c-no f-mono">No.</th><th class="c-cat f-mono">Field</th><th class="f-mono">Project</th><th class="c-cl f-mono">Client</th><th class="c-yr f-mono">Year</th></tr></thead><tbody>'
          + (rows.length ? rows.map((p) => '<tr data-id="' + p.id + '"><td class="c-no num">' + p.no + '</td><td class="c-cat cat">' + p.cat + '</td><td><span class="pl-t">' + esc(p.title) + '</span></td><td class="c-cl cl">' + esc(p.client) + '</td><td class="c-yr num">' + p.year + '</td></tr>').join('') : '<tr><td colspan="5" class="pl-empty">검색 결과가 없습니다.</td></tr>')
          + '</tbody></table>' + (pages > 1 ? '<nav class="pl-pg"><button data-pg="' + (st.pg - 1) + '"' + (st.pg === 1 ? ' disabled' : '') + ' aria-label="이전">←</button>' + Array.from({ length: pages }, (_, k) => '<button data-pg="' + (k + 1) + '" class="' + (k + 1 === st.pg ? 'on' : '') + '">' + String(k + 1).padStart(2, '0') + '</button>').join('') + '<button data-pg="' + (st.pg + 1) + '"' + (st.pg === pages ? ' disabled' : '') + ' aria-label="다음">→</button></nav>' : '');
        document.getElementById('pl-f').onsubmit = (e) => { e.preventDefault(); st.cat = document.getElementById('pl-cat').value; st.q = document.getElementById('pl-q').value.trim(); st.pg = 1; list(true); };
        document.getElementById('pl-cat').onchange = (e) => { st.cat = e.target.value; st.q = document.getElementById('pl-q').value.trim(); st.pg = 1; list(true); };
        pl.querySelectorAll('.pl-pg button[data-pg]').forEach((b) => { b.onclick = () => { st.pg = +b.getAttribute('data-pg'); list(true); }; });
        pl.querySelectorAll('tr[data-id]').forEach((tr) => { tr.onclick = () => go(tr.getAttribute('data-id')); });
        if (scroll) { const y = pl.getBoundingClientRect().top + window.scrollY - 120; window.scrollTo(0, y); } };
      const toList = () => { try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} root.classList.remove('det'); window.scrollTo(0, 0); };
      const go = (id) => { try { history.replaceState(null, '', '#' + id); } catch (e) {} show(id); };
      const show = (id) => { const i = ALL.findIndex((x) => x.id === id); if (i < 0) { root.classList.remove('det'); return; } const p = ALL[i], pv = ALL[(i - 1 + ALL.length) % ALL.length], nx = ALL[(i + 1) % ALL.length]; const tags = STACK[p.cat] || ['기획', '설계', '개발', '운영'];
        det.innerHTML = '<button class="pd-back" data-list><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>목록으로</button>'
          + '<div class="pd-hd"><div><div class="pd-meta f-mono"><span>NO. ' + p.no + '</span><span>' + esc(p.cat) + '</span><span>' + esc(p.client) + '</span><span>' + p.year + '</span></div><h1>' + esc(p.title) + '</h1></div><p>' + esc(p.desc) + '</p></div>'
          + '<div class="pd-img"><img src="' + p.img + '" alt=""></div>'
          + '<div class="pd-body"><ul class="pd-info"><li><span>고객사</span><span>' + esc(p.client) + '</span></li><li><span>분야</span><span>' + esc(p.cat) + '</span></li><li><span>수행 연도</span><span>' + p.year + '</span></li><li><span>수행 범위</span><span>기획 · 디자인 · 개발 · 운영</span></li><li><span>형태</span><span>구축 및 유지운영</span></li></ul>'
          + '<div class="pd-txt"><h2>과제</h2><p>' + esc(p.client) + '의 ' + esc(p.title) + ' 프로젝트는 많은 사용자가 동시에 쓰는 서비스로, 안정성과 사용 편의성을 함께 확보하는 것이 핵심 과제였습니다. 기존 구조의 한계를 분석하고, 운영 데이터를 기준으로 개선 우선순위를 정했습니다.</p>'
          + '<h2>해결</h2><p>' + esc(p.desc) + '를 목표로 핵심 기능을 독립된 구조로 나누고, 장애가 전체로 번지지 않도록 설계했습니다. 기획 · 디자인 · 개발이 같은 지표를 보고 일하며 화면과 시스템을 함께 다듬었습니다.</p>'
          + '<h2>결과</h2><p>서비스 안정성과 응답 속도가 개선됐고, 운영팀은 같은 인력으로 더 많은 요청을 처리할 수 있게 됐습니다. 지금도 날리지포인트가 직접 운영하며 기능을 확장하고 있습니다.</p>'
          + '<div class="pd-tags">' + tags.map((t) => '<span>' + esc(t) + '</span>').join('') + '</div></div></div>'
          + '<div class="pd-pn"><button class="pv" data-go="' + pv.id + '"><img src="' + pv.img + '" alt=""><span><span class="f-mono">← Prev</span><b>' + esc(pv.title) + '</b></span></button><button class="ls" data-list><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>목록</button><button class="nx" data-go="' + nx.id + '"><span><span class="f-mono">Next →</span><b>' + esc(nx.title) + '</b></span><img src="' + nx.img + '" alt=""></button></div>';
        root.classList.remove('det'); void root.offsetWidth; root.classList.add('det');
        det.querySelectorAll('[data-list]').forEach((b) => { b.onclick = toList; });
        det.querySelectorAll('[data-go]').forEach((b) => { b.onclick = () => go(b.getAttribute('data-go')); });
        window.scrollTo(0, 0); };
      SEL.forEach((x) => { x.el.addEventListener('click', (e) => { e.preventDefault(); go(x.id); }); });
      if (location.hash && /^#p\d+/.test(location.hash)) show(location.hash.slice(1));
    } } catch (e) {}
  }
  componentWillUnmount() { clearTimeout(this.k2T4); if (this.k2Wave) { this.k2Wave.on = false; cancelAnimationFrame(this.k2Wave.raf); } if (this.k2Sc) window.removeEventListener('scroll', this.k2Sc); clearTimeout(this.k2T1); clearTimeout(this.k2T2); clearTimeout(this.k2T3); if (this.k2Rs) window.removeEventListener('resize', this.k2Rs); if (this.pwIO) this.pwIO.disconnect(); if (this.navEl) { this.navEl.removeEventListener('mouseover', this.navOver); this.navEl.removeEventListener('mouseleave', this.navOut); } }
}
  var page = new Page();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { page.componentDidMount(); }); else page.componentDidMount();
})();
