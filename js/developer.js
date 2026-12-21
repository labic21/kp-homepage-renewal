/* developer.html 페이지 동작 (원본 최종 시안 developer.html의 컴포넌트 로직을 일반 스크립트로 변환) */
(function () {
class Page {
  componentDidMount() { try { const pc = document.querySelector('.pwc'); if (pc) { const go = () => { pc.classList.remove('on'); void pc.offsetWidth; pc.classList.add('on'); }; if (window.IntersectionObserver) { this.pwIO = new IntersectionObserver((es) => { es.forEach((e) => { if (e.isIntersecting) go(); else pc.classList.remove('on'); }); }, { threshold: 0.4 }); this.pwIO.observe(pc); } else go(); } } catch (e) {} this.navInit = () => { try { const nav = document.querySelector('.f-nav'); if (!nav) return; let ind = nav.querySelector('.f-ind'); if (!ind) { ind = document.createElement('span'); ind.className = 'f-ind'; nav.appendChild(ind); } const cur = nav.querySelector('a.cur'); const put = (a, anim) => { if (!a) { ind.style.opacity = '0'; return; } if (!anim) { const t = ind.style.transition; ind.style.transition = 'none'; ind.style.left = a.offsetLeft + 'px'; ind.style.width = a.offsetWidth + 'px'; void ind.offsetWidth; ind.style.transition = t; } else { ind.style.left = a.offsetLeft + 'px'; ind.style.width = a.offsetWidth + 'px'; } ind.style.opacity = '1'; }; put(cur, false); this.navOver = (e) => { const a = e.target.closest && e.target.closest('.f-nav a'); if (a) put(a, ind.style.opacity === '1'); }; this.navOut = () => put(cur, true); nav.addEventListener('mouseover', this.navOver); nav.addEventListener('mouseleave', this.navOut); this.navEl = nav; } catch (e) {} }; this.navInit(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { const n = document.querySelector('.f-nav a.cur'); if (n) { const i = document.querySelector('.f-ind'); if (i) { i.style.left = n.offsetLeft + 'px'; i.style.width = n.offsetWidth + 'px'; } } });     try { const root = document.querySelector('.p-root'), det = document.getElementById('p-det'), pl = null; if (root && det) {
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
  componentWillUnmount() { clearTimeout(this.k2T1); clearTimeout(this.k2T2); clearTimeout(this.k2T3); if (this.k2Rs) window.removeEventListener('resize', this.k2Rs); if (this.pwIO) this.pwIO.disconnect(); if (this.navEl) { this.navEl.removeEventListener('mouseover', this.navOver); this.navEl.removeEventListener('mouseleave', this.navOut); } }
}
  var page = new Page();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { page.componentDidMount(); }); else page.componentDidMount();
})();

// 다운로드 파일 준비 전: 누르면 안내만
(function () {
  var t, el;
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-soon]'); if (!a) return;
    e.preventDefault();
    if (!el) { el = document.createElement('div'); el.className = 'dv-toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.innerHTML = '<b>' + a.querySelector('.dv-t').firstChild.textContent.trim() + '</b> 파일은 준비 중이에요';
    el.classList.add('on'); clearTimeout(t); t = setTimeout(function () { el.classList.remove('on'); }, 2200);
  });
})();
