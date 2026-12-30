(function(){
/* 날리지포인트 관리자 — 접속자 통계 (일별 24시간 · 월별 1~31일)
   ===== 데이터: 실제 연결 시 hoursOf(date)만 서버 응답으로 바꾸면 됩니다 =====
   hoursOf(날짜) → 0~23시 접속자 수 24개. 아직 지나지 않은 시간은 null.
   지금 숫자는 모두 화면 확인용 예시입니다. */
var FIRST=new Date(2026,11,1);
var DEC=[96,112,121,108,41,38,118,126,131,122,109,44,40,135,142,149,151,138,52,47,144,158,163,120,33,39,45,182,194,156,88];
var SHAPE=[1,0,0,1,0,1,2,5,9,16,21,18,9,14,19,20,17,14,8,5,4,5,3,2];
function rnd(n){var x=Math.sin(n*12.9898+4.1)*43758.5453;return x-Math.floor(x)}
function key(d){return d.getFullYear()*10000+(d.getMonth()+1)*100+d.getDate()}
function total(d){if(d.getFullYear()===2026&&d.getMonth()===11)return DEC[d.getDate()-1];var k=key(d),we=d.getDay()%6===0||k%10000===101;return Math.round((we?38:128)+rnd(k)*(we?16:52))}
function hoursOf(d){
 var k=key(d),t=total(d),w=SHAPE.map(function(v,i){return k===20261229?v:v*(.75+rnd(k+i*7)*.5)}),s=w.reduce(add,0),r=w.map(function(v){return Math.floor(v/s*t)}),left=t-r.reduce(add,0);
 w.map(function(v,i){return[v/s*t-r[i],i]}).sort(function(a,b){return b[0]-a[0]}).slice(0,left).forEach(function(e){r[e[1]]++});
 if(k===20261229)r=SHAPE.slice();
 var n=now();if(key(n)===k)r=r.map(function(v,i){return i>n.getHours()?null:v});
 return r}
/* ===== 화면 ===== */
function add(a,b){return a+(b||0)}
function now(){var n=new Date();return n<new Date(2026,11,30)?new Date(2026,11,30,16):n}
function $(i){return document.getElementById(i)}
function p2(n){return(n<10?'0':'')+n}
function f(n){return n.toLocaleString('ko-KR')}
function day(d,n){return new Date(d.getFullYear(),d.getMonth(),d.getDate()+n)}
var W='일월화수목금토',mode='d',cur=new Date(2026,11,29);
function kv(a){$('kv').innerHTML=a.map(function(e){return'<dl><dt>'+e[0]+'</dt><dd>'+e[1]+'</dd></dl>'}).join('')}
function chart(v,o){
 var mx=Math.max.apply(null,v.map(function(x){return x||0})),pk=mx?v.indexOf(mx):-1,pl=$('pl');pl.innerHTML='';
 v.forEach(function(x,i){var c=document.createElement(o.click&&x!=null?'button':'div');c.className='col'+(i===pk?' pk':'')+(x===0?' zero':'');
  if(x!=null){c.innerHTML='<span class="v">'+f(x)+'</span>'+(x?'<span class="b" style="height:'+Math.max(1,x/mx*92)+'%;animation-delay:'+i*10+'ms"></span>':'');c.title=o.name(i)+' '+f(x)+'명';if(o.click){c.type='button';c.setAttribute('aria-label',o.name(i)+' '+f(x)+'명, 시간대별 보기');c.onclick=function(){o.click(i)}}else{c.setAttribute('role','img');c.setAttribute('aria-label',c.title)}}
  pl.appendChild(c)});
 $('ax').innerHTML=v.map(function(_,i){return'<span class="'+(o.we(i)?'we ':'')+(o.skip(i)?'sk':'')+'">'+o.ax(i)+'</span>'}).join('');return pk}
function draw(){
 var n=now(),y=cur.getFullYear(),m=cur.getMonth(),D=mode==='d';
 $('mD').setAttribute('aria-pressed',D);$('mM').setAttribute('aria-pressed',!D);
 var pi=$('pi');pi.type=D?'date':'month';pi.min=D?'2026-12-01':'2026-12';pi.max=n.getFullYear()+'-'+p2(n.getMonth()+1)+(D?'-'+p2(n.getDate()):'');pi.value=y+'-'+p2(m+1)+(D?'-'+p2(cur.getDate()):'');pi.setAttribute('aria-label',D?'날짜 선택':'월 선택');
 $('nw').textContent=D?'오늘':'이번 달';$('pv').setAttribute('aria-label',D?'이전 날':'이전 달');$('nx').setAttribute('aria-label',D?'다음 날':'다음 달');
 if(D){
  var h=hoursOf(cur),t=h.reduce(add,0),today=key(cur)===key(n);
  $('pt').textContent=y+'.'+p2(m+1)+'.'+p2(cur.getDate())+' ('+W[cur.getDay()]+')';$('lb').textContent=(m+1)+'월 '+cur.getDate()+'일 접속자';$('tt').textContent=f(t);
  $('pv').disabled=key(cur)<=key(FIRST);$('nx').disabled=today;
  var pk=chart(h,{name:function(i){return i+'시'},ax:p2,we:function(){return false},skip:function(i){return i%3}}),a=[];
  if(key(cur)>key(FIRST)){var p=hoursOf(day(cur,-1)).filter(function(_,i){return h[i]!=null}).reduce(add,0),d=t-p;a.push([today?'어제 같은 시간보다':'전날보다',(d>0?'+':d<0?'−':'')+f(Math.abs(d))+'명'])}
  if(pk>=0)a.push(['가장 많은 시간',pk+'시 · '+f(h[pk])+'명']);kv(a);$('hp').textContent=today?'시간대별 접속자 수 (지금까지) · 오늘 숫자는 나중에 바뀔 수 있습니다':'시간대별 접속자 수 (0~23시)';
 }else{
  var L=new Date(y,m+1,0).getDate(),v=[];for(var i=1;i<=L;i++){var x=new Date(y,m,i);v.push(key(x)>key(n)?null:hoursOf(x).reduce(add,0))}
  var c=v.filter(function(x){return x!=null}).length,s=v.reduce(add,0);
  $('pt').textContent=y+'.'+p2(m+1);$('lb').textContent=(m+1)+'월 접속자 합계';$('tt').textContent=f(s);
  $('pv').disabled=y===2026&&m===11;$('nx').disabled=y===n.getFullYear()&&m===n.getMonth();
  var q=chart(v,{name:function(i){return(m+1)+'월 '+(i+1)+'일'},ax:function(i){return i+1},we:function(i){return new Date(y,m,i+1).getDay()%6===0},skip:function(i){return i&&(i+1)%5},click:function(i){cur=new Date(y,m,i+1);mode='d';draw();$('mD').focus({preventScroll:true})}});
  kv([['하루 평균',f(Math.round(s/c))+'명'],['가장 많은 날',(m+1)+'월 '+(q+1)+'일 · '+f(v[q])+'명']]);$('hp').textContent='날짜를 누르면 그날의 시간대별 접속자 수로 이동합니다';
 }}
function clamp(d){var n=now();return d<FIRST?new Date(FIRST):d>n?new Date(n.getFullYear(),n.getMonth(),n.getDate()):d}
function move(k){if(mode==='d')cur=clamp(day(cur,k));else cur=clamp(new Date(cur.getFullYear(),cur.getMonth()+k,1));draw()}
$('mD').onclick=function(){mode='d';draw()};$('mM').onclick=function(){mode='m';draw()};
$('pv').onclick=function(){move(-1)};$('nx').onclick=function(){move(1)};$('nw').onclick=function(){cur=clamp(now());draw()};
$('pi').onclick=function(){try{this.showPicker()}catch(e){}};
$('pi').onchange=function(){var a=this.value.split('-');if(a.length<2)return draw();cur=clamp(new Date(+a[0],a[1]-1,+(a[2]||1)));draw()};
draw();
})();
