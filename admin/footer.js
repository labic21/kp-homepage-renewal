(function(){
/* 하단 카피라이트 → 비밀번호 → 접속자 통계 (시안)
   실제 연결 시: ok()를 서버 확인으로 바꾸고, 통과한 뒤에만 서버가 숫자를 내려주게 하세요. */
function ok(v){return v!=='0000'}
function $(i){return document.getElementById(i)}
var f=$('hp0'),pw=$('pw'),sd=$('sd'),p=$('pi0'),e=$('pe');
function err(on){e.hidden=!on;p.classList.toggle('bad',on);p.setAttribute('aria-invalid',on)}
function hook(){
 var d;try{d=f.contentDocument}catch(x){return}if(!d||d.kpHook)return;d.kpHook=1;
 d.addEventListener('click',function(v){var t=v.target;if(t&&t.textContent&&/^© 2026 KnowledgePoint( Inc\.)?$/.test(t.textContent.trim())){v.preventDefault();p.value='';err(false);pw.showModal();p.focus()}},true)}
f.addEventListener('load',hook);if(f.contentDocument&&f.contentDocument.readyState==='complete'&&f.contentDocument.URL!=='about:blank')hook();
$('go').onclick=function(){var w=f.contentWindow;w.scrollTo({top:w.document.documentElement.scrollHeight,behavior:'smooth'})};
$('pf').onsubmit=function(v){v.preventDefault();if(!ok(p.value)){err(true);p.select();return}pw.close();sd.showModal();sd.scrollTop=0};
p.oninput=function(){err(false)};
[pw,sd].forEach(function(d){d.querySelector('[data-x]').onclick=function(){d.close()};d.addEventListener('mousedown',function(v){if(v.target!==d)return;var r=d.getBoundingClientRect();if(v.clientX<r.left||v.clientX>r.right||v.clientY<r.top||v.clientY>r.bottom)d.close()})});
})();
