/* 날리지포인트 — 라이선스 발급 신청 모드 (contact.html?type=license)
   개발자센터 '라이선스 발급'에서 들어오면 같은 문의 폼을 라이선스 신청용으로 바꿈.
   전송 연결 시: form[data-to] 주소로 보내면 됨 (일반 문의 maverick@ · 라이선스 ivypark@) */
(function () {
  if (!/[?&]type=license/.test(location.search)) return;
  var $ = function (s) { return document.querySelector(s); };
  var form = $('#ct-form'); if (!form) return;
  document.documentElement.classList.add('ct-lic');
  form.setAttribute('data-to', 'ivypark@knowledgepoint.co.kr');
  var hid = document.createElement('input'); hid.type = 'hidden'; hid.name = 'type'; hid.value = 'license'; form.appendChild(hid);
  document.title = '라이선스 발급 신청 — 날리지포인트';
  // 메뉴 표시: 개발자센터 하위로
  var sg = $('.f-sign'); if (sg) sg.removeAttribute('aria-current');
  var dv = $('.f-nav a[href="developer.html"]'); if (dv) { dv.classList.add('cur'); dv.setAttribute('aria-current', 'page'); }

  // 머리말
  var eb = $('.ct-hd .f-mono'); if (eb) eb.innerHTML = '<span style="color:#13B5EA">Developer</span> — License Request';
  var h = $('.ct-h'), q = h && h.querySelector('.ct-q');
  if (h && q) { h.textContent = ''; h.appendChild(document.createTextNode('라이선스를')); h.appendChild(document.createElement('br')); h.appendChild(document.createTextNode('발급받으시나요')); h.appendChild(q); }
  var d = $('.ct-desc'); if (d) d.innerHTML = 'KnowledgeTalk 4.0 인증 키 · 인증 코드를<br>발급해 드려요. 확인 후 <b>영업일 1일 안에</b><br class="ct-b2"> 발급 메일을 보내드릴게요.';

  // 01 사용 목적 (기존 문의 분야 자리 · 필수 검사 그대로 씀)
  var secs = form.querySelectorAll('.ct-sec');
  var s1 = secs[0];
  s1.querySelector('legend').innerHTML = '<span class="ct-n">01</span>사용 목적<em>택 1</em>';
  s1.querySelector('.ct-chips').innerHTML = ['테스트', '상용'].map(function (v) { return '<label class="ct-chip"><input type="radio" name="field" value="라이선스 · ' + v + '"><span>' + v + ' 라이선스</span></label>'; }).join('');
  s1.querySelector('.ct-err').textContent = '사용 목적을 골라주세요.';
  // 예산 · 희망 일정은 숨김
  form.querySelectorAll('.ct-two').forEach(function (e) { e.hidden = true; e.style.display = 'none'; });
  // 번호 다시 매김: 02 연락처 · 03 신청 내용
  var nIn = form.querySelector('.ct-sec-in .ct-n'); if (nIn) nIn.textContent = '02';
  var last = secs[secs.length - 1];
  last.querySelector('legend').innerHTML = '<span class="ct-n">03</span>적용할 서비스';
  var ta = form.querySelector('textarea[name="msg"]'); if (ta) ta.placeholder = '서비스명, 도메인(URL), 예상 사용자 수를 적어주세요.';
  var ter = last.querySelector('.ct-ta .ct-err'); if (ter) ter.textContent = '적용할 서비스를 입력해주세요.';
  var fl = form.querySelector('.ct-file'); if (fl) fl.style.display = 'none';
  var send = form.querySelector('.ct-send'); if (send && send.firstChild && send.firstChild.nodeType === 3) send.firstChild.textContent = '신청 보내기';

  // 접수 완료
  var dh = $('#ct-done h2'); if (dh && dh.firstChild) dh.firstChild.textContent = '신청이 접수됐어요';
  var dp = $('#ct-done > p'); if (dp) dp.innerHTML = '영업일 기준 1일 안에 인증 키 발급 메일을 보내드릴게요.<br>문의는 <a href="mailto:ivypark@knowledgepoint.co.kr">ivypark@knowledgepoint.co.kr</a>로 주세요.';
  var da = $('#ct-done .ct-ghost'); if (da) { da.href = 'developer.html'; da.textContent = '개발자센터로'; }

  // 오른쪽 안내
  var m = $('.ct-aside .ct-mail'); if (m) { m.href = 'mailto:ivypark@knowledgepoint.co.kr'; m.textContent = 'ivypark@knowledgepoint.co.kr'; }
  var st = $('.ct-aside .ct-steps'); if (st) st.innerHTML = '<li><span>01</span>신청 접수</li><li><span>02</span>확인 · 발급<em>영업일 1일 내</em></li><li><span>03</span>인증 키 · 코드 메일 발송</li><li><span>04</span>연동 시작</li>';
})();
