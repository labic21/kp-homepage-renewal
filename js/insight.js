/* insight.html 페이지 동작 (원본 최종 시안 insight.html의 컴포넌트 로직을 일반 스크립트로 변환) */
(function () {
class Page {
  componentDidMount() { this.navInit = () => { try { const nav = document.querySelector('.f-nav'); if (!nav) return; let ind = nav.querySelector('.f-ind'); if (!ind) { ind = document.createElement('span'); ind.className = 'f-ind'; nav.appendChild(ind); } const cur = nav.querySelector('a.cur'); const put = (a, anim) => { if (!a) { ind.style.opacity = '0'; return; } if (!anim) { const t = ind.style.transition; ind.style.transition = 'none'; ind.style.left = a.offsetLeft + 'px'; ind.style.width = a.offsetWidth + 'px'; void ind.offsetWidth; ind.style.transition = t; } else { ind.style.left = a.offsetLeft + 'px'; ind.style.width = a.offsetWidth + 'px'; } ind.style.opacity = '1'; }; put(cur, false); this.navOver = (e) => { const a = e.target.closest && e.target.closest('.f-nav a'); if (a) put(a, ind.style.opacity === '1'); }; this.navOut = () => put(cur, true); nav.addEventListener('mouseover', this.navOver); nav.addEventListener('mouseleave', this.navOut); this.navEl = nav; } catch (e) {} }; this.navInit(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { const n = document.querySelector('.f-nav a.cur'); if (n) { const i = document.querySelector('.f-ind'); if (i) { i.style.left = n.offsetLeft + 'px'; i.style.width = n.offsetWidth + 'px'; } } });
    const P = [
      { no: 12, cat: '고객사 구축사례', date: '2026.12.01', img: 'assets/fb56b10732fd6ecf1389438202d20de0.jpg', title: '130만 명이 쓰는 밀크T 화상수업, 대규모 접속을 견디는 구조' },
      { no: 11, cat: '고객사 구축사례', date: '2026.11.28', img: 'assets/fe08fe0760143b06da00a394881d4d8e.jpg', title: '차량 OTA 캠페인 관리 시스템 구축기' },
      { no: 10, cat: '기술 인사이트', date: '2026.11.25', img: 'assets/a352dc7ae30815305711ccaadefc63c3.jpg', title: '화상회의의 생산성을 높이는 AI 요약 기술 동향' },
      { no: 9, cat: '고객사 구축사례', date: '2026.11.12', img: 'assets/16e132123c352d1d61619730fbc8582c.jpg', title: 'KT RCS 비즈메시지 플랫폼 고도화 사례' },
      { no: 8, cat: '기술 인사이트', date: '2026.10.30', img: 'assets/3ad2a6f1eb5aaba5941e744a2dbe5b25.jpg', title: '설치 없이 URL 하나로 연결하는 WebRTC 화상상담' },
      { no: 7, cat: '기술 인사이트', date: '2026.10.14', img: 'assets/999f24a8a51353e8f5e66fffb191eb42.jpg', title: '개인 맞춤형 교육을 위한 생성형 AI의 역할' },
      { no: 6, cat: '고객사 구축사례', date: '2026.09.24', img: 'assets/a0f710bb70eeafcaa1527edeec239570.jpg', title: '통신 단말 원격관리(DMS) 운영 자동화 사례' },
      { no: 5, cat: '기술 인사이트', date: '2026.09.03', img: 'assets/7fbc0018cef728cc96b8d31c100fcbdf.jpg', title: '날리지포인트가 설계하는 AI 지능형 협업 모델' },
      { no: 4, cat: '기술 인사이트', date: '2026.08.20', img: 'assets/c57a7a157cd3884a78e17c33504e7349.jpg', title: 'RCS 시대의 브랜드 메시지 UX 설계 원칙' },
      { no: 3, cat: '고객사 구축사례', date: '2026.07.31', img: 'assets/96f1cda62e4c03b62386251526de5e0d.jpg', title: '반도체 가스 용기 추적 관리 시스템 구축기' },
      { no: 2, cat: '기술 인사이트', date: '2026.07.10', img: 'assets/fe08fe0760143b06da00a394881d4d8e.jpg', title: '펌웨어 무결성을 지키는 차량 OTA 배포 구조' },
      { no: 1, cat: '기술 인사이트', date: '2026.06.18', img: 'assets/c57a7a157cd3884a78e17c33504e7349.jpg', title: '화상회의 품질을 좌우하는 네트워크 적응 기술' }];
      const XP = window.KP_INSIGHT_POSTS || {}; Object.keys(XP).map(Number).sort((a, b) => b - a).forEach((n) => { if (!P.some((q) => q.no === n)) P.unshift({ no: n, cat: XP[n].cat, date: XP[n].date, img: XP[n].img, title: XP[n].title }); });
    const TG = { 12: ['WebRTC', '화상수업', '대규모 트래픽'], 11: ['차량 OTA', '모빌리티', 'KT'], 10: ['AI 요약', '화상회의'], 9: ['RCS', '비즈메시지', 'KT'], 8: ['WebRTC', '화상상담'], 7: ['생성형 AI', '에듀테크'], 6: ['DMS', '운영 자동화', 'KT'], 5: ['AI 에이전트', '협업'], 4: ['RCS', 'UX'], 3: ['IoT', '추적 관리'], 2: ['차량 OTA', '보안'], 1: ['WebRTC', '네트워크'] }; Object.keys(XP).forEach((n) => { if (XP[n].tags) TG[n] = XP[n].tags; });
    const PER = 10;
    const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
    const app = document.getElementById('i-app'); if (!app) return;
    const st = { cat: '전체', q: '', view: null, pg: 1 };
    const chev = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0B0F1A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
    const list = () => {
      const all = P.filter((p) => (st.cat === '전체' || p.cat === st.cat) && (!st.q || p.title.toLowerCase().includes(st.q.toLowerCase()))); const pages = Math.max(1, Math.ceil(all.length / PER)); if (st.pg > pages) st.pg = pages; const rows = all.slice((st.pg - 1) * PER, st.pg * PER);
      app.innerHTML = '<div class="i-head"><div><div class="f-mono" style="margin-bottom:24px;color:#0B0F1A"><span style="color:#13B5EA">Insight</span> — Case &amp; Tech</div><h1 class="i-h1">현장에서 쌓은<br>AI 인사이트<i></i></h1></div><p class="i-desc">고객사 구축사례와 기술 인사이트를<br>날리지포인트의 시선으로 정리합니다.</p></div>'
        + '<div class="i-tool"><span class="f-mono i-count">Total ' + String(all.length).padStart(2, '0') + '</span><form class="i-form" id="i-f"><div class="i-sel"><select id="i-cat">' + ['전체', '고객사 구축사례', '기술 인사이트'].map((c) => '<option' + (c === st.cat ? ' selected' : '') + '>' + c + '</option>').join('') + '</select>' + chev + '</div><input class="i-in" id="i-q" placeholder="제목으로 검색" value="' + esc(st.q) + '"><button class="i-btn" type="submit">검색</button></form></div>'
        + '<table class="i-tbl"><thead><tr><th class="c-no f-mono">No.</th><th class="c-cat f-mono">Category</th><th class="f-mono">Title</th><th class="c-date f-mono">Date</th></tr></thead><tbody>'
        + (rows.length ? rows.map((p) => '<tr data-no="' + p.no + '"><td class="c-no num">' + String(p.no).padStart(2, '0') + '</td><td class="c-cat cat">' + p.cat + '</td><td><span class="i-t">' + esc(p.title) + '</span></td><td class="c-date dt">' + p.date + '</td></tr>').join('') : '<tr><td colspan="4" class="i-empty">검색 결과가 없습니다.</td></tr>')
        + '</tbody></table>' + (pages > 1 ? '<nav class="i-pg"><button data-pg="' + (st.pg - 1) + '"' + (st.pg === 1 ? ' disabled' : '') + ' aria-label="이전">←</button>' + Array.from({ length: pages }, (_, k) => '<button data-pg="' + (k + 1) + '" class="' + (k + 1 === st.pg ? 'on' : '') + '">' + String(k + 1).padStart(2, '0') + '</button>').join('') + '<button data-pg="' + (st.pg + 1) + '"' + (st.pg === pages ? ' disabled' : '') + ' aria-label="다음">→</button></nav>' : '');
      document.getElementById('i-f').onsubmit = (e) => { e.preventDefault(); st.cat = document.getElementById('i-cat').value; st.q = document.getElementById('i-q').value.trim(); st.pg = 1; list(); };
      document.getElementById('i-cat').onchange = (e) => { st.cat = e.target.value; st.q = document.getElementById('i-q').value.trim(); st.pg = 1; list(); };
      app.querySelectorAll('.i-pg button[data-pg]').forEach((b) => { b.onclick = () => { st.pg = +b.getAttribute('data-pg'); list(); try { window.scrollTo({ top: 0, behavior: 'instant' }); } catch (e) {} }; });
      app.querySelectorAll('tr[data-no]').forEach((tr) => { tr.onclick = () => detail(+tr.getAttribute('data-no')); });
    };
    const detail = (no) => {
      const i = P.findIndex((p) => p.no === no), p = P[i], nx = P[i - 1], pv = P[i + 1];
      app.innerHTML = '<article class="i-art"><button class="i-back" id="i-back"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>목록으로</button>'
        + '<div class="i-ah"><h1>' + esc(p.title) + '</h1><div class="i-tags">' + (TG[p.no] || []).map((t) => '<span>#&nbsp;' + esc(t) + '</span>').join('') + '</div>'+ '<div class="i-mt"><span class="no">NO. ' + String(p.no).padStart(2, '0') + '</span><span>' + p.cat + '</span><i></i><span>' + p.date + '</span></div></div>'
        + '<div class="i-ab"><img src="' + p.img + '" alt="">'
        + (XP[p.no] && XP[p.no].body ? XP[p.no].body : ''
        + '<p>날리지포인트는 통신 · 영상 · 모빌리티 영역에서 대고객 서비스를 설계하고 운영해 왔습니다. 이 글에서는 프로젝트를 진행하며 마주한 문제와, 이를 해결하기 위해 선택한 기술적 접근을 정리합니다. 수치와 구조는 실제 운영 환경을 기준으로 하되, 고객사 보안 정책에 따라 일부 내용은 일반화해 소개합니다.</p>'
        + '<p>서비스 규모가 커질수록 안정성과 사용자 경험 사이의 균형이 중요해집니다. 우리는 실제 운영 데이터를 기준으로 구조를 단순하게 유지하고, 필요한 곳에만 AI와 자동화를 더하는 방식을 택했습니다. 기능을 늘리기보다 장애가 나지 않는 구조를 먼저 만들고, 그 위에 사용자가 체감하는 개선을 하나씩 쌓아 올렸습니다.</p>'
        + '<h2>문제 정의: 무엇이 병목이었나</h2>'
        + '<p>프로젝트 초기에는 사용량이 특정 시간대에 몰리면서 응답 지연과 접속 실패가 반복됐습니다. 원인을 추적해 보니 단일 구간의 성능 문제라기보다, 인증 · 세션 · 미디어 처리가 한 흐름에 묶여 있어 한 곳의 지연이 전체로 번지는 구조였습니다. 모니터링 지표도 서비스 단위로만 나뉘어 있어 어느 구간이 먼저 흔들리는지 파악하기 어려웠습니다.</p>'
        + '<p>현업 담당자 인터뷰와 운영 로그 분석을 병행해, 사용자가 실제로 불편을 느끼는 지점을 우선순위로 정리했습니다. 그 결과 첫 연결까지 걸리는 시간, 연결 유지율, 장애 발생 시 복구 시간 세 가지를 핵심 지표로 정하고 모든 개선 작업을 이 지표에 연결했습니다.</p>'
        + '<h2>해결 방법: 분리하고, 측정하고, 자동화하다</h2>'
        + '<p>먼저 인증과 세션 관리, 미디어 처리 구간을 독립된 서비스로 분리했습니다. 각 구간이 서로의 장애에 영향을 받지 않도록 큐와 재시도 정책을 두고, 트래픽이 몰리는 시간대에는 자동으로 처리 용량을 늘리도록 구성했습니다. 이 과정에서 기존 기능은 그대로 유지하면서 단계적으로 전환해, 서비스 중단 없이 구조를 바꿀 수 있었습니다.</p>'
        + '<p>다음으로 구간별 지표를 한 화면에서 볼 수 있는 운영 대시보드를 만들었습니다. 지연이 임계값을 넘으면 담당자에게 바로 알림이 가고, 반복되는 장애 패턴은 원인과 조치 이력을 함께 기록해 다음 대응 시간을 줄였습니다. 단순 반복 업무였던 로그 분류와 1차 원인 분석에는 AI 기반 요약을 적용해 운영자의 판단을 돕도록 했습니다.</p>'
        + '<p>사용자 화면도 함께 손봤습니다. 연결이 불안정할 때 무작정 오류를 띄우는 대신 현재 상태와 다음 행동을 안내하고, 재연결은 사용자가 의식하지 않아도 자동으로 이뤄지게 했습니다. 기술적인 개선이 사용자 경험으로 이어지도록 기획 · 디자인 · 개발이 같은 지표를 보고 일한 것이 가장 큰 차이였습니다.</p>'
        + '<h2>결과와 다음 단계</h2>'
        + '<p>전환 이후 피크 시간대 접속 실패율과 첫 연결 시간이 눈에 띄게 줄었고, 장애가 발생해도 영향 범위가 한 구간 안에서 멈추게 됐습니다. 운영팀은 같은 인력으로 더 많은 서비스를 안정적으로 관리할 수 있게 됐고, 고객사는 신규 기능을 더 빠른 주기로 배포할 수 있는 기반을 갖추게 됐습니다.</p>'
        + '<p>날리지포인트는 이 경험을 바탕으로 영상, 메시징, 모빌리티 서비스 전반에 같은 운영 원칙을 적용하고 있습니다. 앞으로는 축적된 운영 데이터를 활용해 장애를 미리 예측하고, 상담 · 요약 · 업무 자동화를 돕는 AI 에이전트로 서비스 운영의 다음 단계를 준비하고 있습니다.</p>'
        + '<p>자세한 구축 사례와 도입 문의는 아래 문의하기를 통해 남겨 주세요. 담당자가 영업일 기준 1일 안에 회신드립니다.</p>')
        + '</div>'
        + '<div class="i-pn"><button id="i-pv"' + (pv ? '' : ' disabled') + '><span class="f-mono">← Prev</span><b>' + (pv ? esc(pv.title) : '이전 글이 없습니다') + '</b></button><button id="i-ls" class="ls"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>목록</button><button id="i-nx"' + (nx ? '' : ' disabled') + '><span class="f-mono">Next →</span><b>' + (nx ? esc(nx.title) : '다음 글이 없습니다') + '</b></button></div></article>';
      const back = () => { list(); try { window.scrollTo({ top: 0, behavior: 'instant' }); } catch (e) { window.scrollTo(0, 0); } }; document.getElementById('i-back').onclick = back; document.getElementById('i-ls').onclick = back;
      if (pv) document.getElementById('i-pv').onclick = () => detail(pv.no);
      if (nx) document.getElementById('i-nx').onclick = () => detail(nx.no);
      try { window.scrollTo({ top: 0, behavior: 'instant' }); } catch (e) {}
    };
    list();
  }
}
  var page = new Page();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { page.componentDidMount(); }); else page.componentDidMount();
})();
