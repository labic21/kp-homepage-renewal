/* 날리지포인트 F — 프로젝트 문의 폼 (시안: 전송 미연결, 접수 화면까지만) */
(function () {
  function init() {
    var form = document.getElementById('ct-form');
    if (!form) return setTimeout(init, 120);
    if (form.__kp) return; form.__kp = true;
    var done = document.getElementById('ct-done');
    var cnt = document.getElementById('ct-c');
    var ta = form.querySelector('textarea[name="msg"]');
    var file = document.getElementById('ct-file'), ft = document.getElementById('ct-ft');
    var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (ta && cnt) ta.addEventListener('input', function () { cnt.textContent = ta.value.length; });
    // 개발자센터 '라이선스 발급'에서 넘어오면 분야 · 내용을 미리 채움
    if (/[?&]type=license/.test(location.search)) {
      var ch = form.querySelector('input[name="field"][value="영상 플랫폼"]'); if (ch) ch.checked = true;
      if (ta && !ta.value) { ta.value = 'KnowledgeTalk 4.0 라이선스(인증 키 · 인증 코드) 발급을 신청합니다.\n\n- 사용 목적(테스트 / 상용):\n- 적용할 서비스:'; if (cnt) cnt.textContent = ta.value.length; }
    }
    if (file && ft) file.addEventListener('change', function () {
      var fs = Array.prototype.slice.call(file.files || []);
      if (!fs.length) { ft.textContent = '기획서 · RFP 등 · 최대 20MB'; return; }
      var size = fs.reduce(function (a, f) { return a + f.size; }, 0);
      if (size > 20 * 1024 * 1024) { ft.textContent = '20MB를 넘었어요. 파일을 줄여주세요.'; ft.style.color = '#E5484D'; file.value = ''; return; }
      ft.style.color = '';
      ft.textContent = fs.length === 1 ? fs[0].name : fs[0].name + ' 외 ' + (fs.length - 1) + '개';
    });

    function fieldOk(el) {
      var v = (el.value || '').trim();
      if (el.name === 'email') return EMAIL.test(v);
      if (el.name === 'tel') return v.replace(/[^0-9]/g, '').length >= 8;
      return v.length > 0;
    }
    function mark(el, ok) { var w = el.closest('.ct-f'); if (w) w.classList.toggle('ct-bad', !ok); }
    form.querySelectorAll('.ct-f input, .ct-f textarea').forEach(function (el) {
      el.addEventListener('blur', function () { if (el.value) mark(el, fieldOk(el)); });
      el.addEventListener('input', function () { var w = el.closest('.ct-f'); if (w && w.classList.contains('ct-bad') && fieldOk(el)) w.classList.remove('ct-bad'); });
    });
    form.addEventListener('change', function (e) {
      if (e.target.name === 'field') form.querySelector('.ct-err[data-for="field"]').classList.toggle('on', !form.querySelector('input[name="field"]:checked'));
      if (e.target.name === 'agree') form.querySelector('.ct-err[data-for="agree"]').classList.toggle('on', !e.target.checked);
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var first = null;
      var fieldPicked = !!form.querySelector('input[name="field"]:checked');
      var fe = form.querySelector('.ct-err[data-for="field"]'); fe.classList.toggle('on', !fieldPicked);
      if (!fieldPicked) first = form.querySelector('.ct-chips[data-req]');
      form.querySelectorAll('.ct-f input[required], .ct-f textarea[required]').forEach(function (el) {
        var ok = fieldOk(el); mark(el, ok); if (!ok && !first) first = el;
      });
      var ag = form.querySelector('input[name="agree"]'), ae = form.querySelector('.ct-err[data-for="agree"]');
      ae.classList.toggle('on', !ag.checked); if (!ag.checked && !first) first = ag;
      if (first) {
        var y = first.getBoundingClientRect().top + window.scrollY - 140;
        window.scrollTo({ top: y, behavior: 'smooth' });
        if (first.focus) try { first.focus({ preventScroll: true }); } catch (x) {}
        return;
      }
      var btn = form.querySelector('.ct-send'); btn.disabled = true;
      setTimeout(function () {
        var d = new Date(), p = function (n) { return (n < 10 ? '0' : '') + n; };
        document.getElementById('ct-no').textContent = 'KP-' + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '-' + String(Math.floor(1000 + Math.random() * 9000));
        form.hidden = true; form.style.display = 'none'; done.hidden = false; if (window.__kpDoneLand) window.__kpDoneLand(done);
        var h1 = document.querySelector('.ct-hd') || document.querySelector('.ct-h'), bar = document.querySelector('.f-stick'), off = (bar ? bar.getBoundingClientRect().height : 90) + 28;
        var y = (h1 ? h1.getBoundingClientRect().top : done.getBoundingClientRect().top) + window.scrollY - off;   // the whole title below the header: its '?' dot is about to drop
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }, 600);
    });
    // 시연용: 주소 끝에 ?done=1 → 예시 값을 채워 자동 제출 (접수 완료 장면 바로 보기)
    if (/[?&]done=1/.test(location.search)) setTimeout(function () {
      var c = form.querySelector('input[name="field"]'); if (c) c.checked = true;
      var V = { name: '홍길동', company: '날리지포인트', email: 'demo@knowledgepoint.co.kr', tel: '010-1234-5678', msg: '접수 완료 화면 시연' };
      Object.keys(V).forEach(function (k) { var el = form.querySelector('[name="' + k + '"]'); if (el) el.value = V[k]; });
      var ag = form.querySelector('input[name="agree"]'); if (ag) ag.checked = true;
      form.querySelector('.ct-send').click();
    }, 1500);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
