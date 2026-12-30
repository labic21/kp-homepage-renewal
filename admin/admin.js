/* 날리지포인트 관리자 시안 — 로그인 · AI 인사이트(목록 · 글쓰기 · 상세 · 수정 · 삭제) · 화면 이동
   글 원본은 ../js/insight-posts.js(홈페이지와 같은 파일)를 읽기만 하고, 여기서 바꾼 내용은 이 브라우저의 localStorage에만 저장함.
   실제 개발 시: load() · save()를 서버 호출로 바꾸고, 로그인과 권한 확인은 반드시 서버에서 처리 */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); }, KEY = 'kpadmin:demo', CATS = ['AI 트렌드', '기술 인사이트', '고객사 구축사례'], PER = 10, MB = 1048576;
  var mem = { posts: {}, del: [] }, inn = false, dirty = false, last = '', skip = false, F = { cat: '', q: '', pg: 1 };
  try { mem = Object.assign(mem, JSON.parse(localStorage.getItem(KEY) || '{}')); inn = sessionStorage.getItem(KEY + ':in') === '1'; } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(mem)); return true; } catch (e) { return false; } }
  function load() {
    var o = {}, B = window.KP_INSIGHT_POSTS || {};
    Object.keys(B).forEach(function (n) { o[n] = { no: +n, cat: B[n].cat, date: B[n].date, img: B[n].img ? '../' + B[n].img : '', title: B[n].title, tags: (B[n].tags || []).slice(), body: B[n].body, live: true }; });
    Object.keys(mem.posts).forEach(function (n) { o[n] = Object.assign({}, mem.posts[n], { no: +n, live: !!o[n], mine: true }); });
    mem.del.forEach(function (n) { delete o[n]; });
    return Object.keys(o).map(function (n) { return o[n]; }).sort(function (a, b) { return b.no - a.no; });
  }
  function get(n) { return load().filter(function (p) { return p.no === n; })[0]; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function p2(n) { return (n < 10 ? '0' : '') + n; }
  function stamp() { var d = new Date(); return d.getFullYear() + '.' + p2(d.getMonth() + 1) + '.' + p2(d.getDate()) + ' ' + p2(d.getHours()) + ':' + p2(d.getMinutes()); }
  var tm; function toast(t) { var e = $('#to'); e.textContent = t; e.classList.add('on'); clearTimeout(tm); tm = setTimeout(function () { e.classList.remove('on'); }, 2600); }
  // 확인 창: ask({제목, 설명, 버튼, 위험, 입력칸}) → 확인하면 값(또는 true), 취소하면 null
  function ask(o) { return new Promise(function (ok) { var d = $('#dg'), i = $('input', d), b = $('[value=ok]', d); $('h2', d).textContent = o.t; $('p', d).textContent = o.p || ''; b.textContent = o.b; b.className = 'btn ' + (o.r ? 'r' : 'p'); i.hidden = !o.i; i.value = ''; i.placeholder = o.i || '';
    d.returnValue = ''; d.onclose = function () { ok(d.returnValue === 'ok' ? (o.i ? i.value.trim() : true) : null); }; d.showModal(); (o.i ? i : b).focus(); }); }
  $('#dg input').addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); $('#dg').close('ok'); } });

  // 본문 정리: 허용한 태그·속성만 남김
  var OK = { P: 1, H2: 1, H3: 1, B: 1, STRONG: 1, I: 1, EM: 1, A: 1, UL: 1, OL: 1, LI: 1, BLOCKQUOTE: 1, IMG: 1, TABLE: 1, THEAD: 1, TBODY: 1, TR: 1, TH: 1, TD: 1, PRE: 1, CODE: 1, BR: 1, DIV: 1 };
  function clean(h) {
    var d = new DOMParser().parseFromString(h, 'text/html'), all = [].slice.call(d.body.querySelectorAll('*')).reverse();
    all.forEach(function (e) {
      if (/^(SCRIPT|STYLE|IFRAME|OBJECT|EMBED|SVG|FORM)$/i.test(e.tagName)) return e.remove();
      if (!OK[e.tagName]) { while (e.firstChild) e.parentNode.insertBefore(e.firstChild, e); return e.remove(); }
      [].slice.call(e.attributes).forEach(function (a) { var v = a.value.trim(), keep = (a.name === 'class' && /^i-(lead|ul|src)$/.test(v)) || (e.tagName === 'A' && a.name === 'href' && /^https?:\/\//i.test(v)) || (e.tagName === 'IMG' && (a.name === 'alt' || (a.name === 'src' && /^(data:image\/(png|jpeg);|\.\.\/assets\/|https:\/\/)/i.test(v)))); if (!keep) e.removeAttribute(a.name); });
      if (e.tagName === 'A') { e.target = '_blank'; e.rel = 'noopener'; }
    });
    return d.body.innerHTML.trim();
  }
  function readImg(f) { return new Promise(function (ok, no) {
    if (!f || !/^image\/(png|jpeg)$/.test(f.type)) return no('JPG나 PNG 파일만 올릴 수 있습니다'); if (f.size > 5 * MB) return no('5MB 이하 파일만 올릴 수 있습니다');
    var u = URL.createObjectURL(f), i = new Image(); i.onerror = function () { URL.revokeObjectURL(u); no('이미지를 읽지 못했습니다'); };
    i.onload = function () { var k = Math.min(1, 1600 / i.naturalWidth), c = document.createElement('canvas'), x; c.width = Math.round(i.naturalWidth * k); c.height = Math.round(i.naturalHeight * k); x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(i, 0, 0, c.width, c.height); URL.revokeObjectURL(u); ok(c.toDataURL('image/jpeg', 0.82)); }; i.src = u; }); }
  function pickImg(cb) { var i = document.createElement('input'); i.type = 'file'; i.accept = 'image/png,image/jpeg'; i.onchange = function () { readImg(i.files[0]).then(cb, toast); }; i.click(); }

  // ---- 목록 ----
  function posts() {
    var all = load().filter(function (p) { return (!F.cat || p.cat === F.cat) && (!F.q || p.title.toLowerCase().indexOf(F.q.toLowerCase()) >= 0); }), n = Math.max(1, Math.ceil(all.length / PER)); F.pg = Math.min(F.pg, n);
    var v = $('#v-posts'), rows = all.slice((F.pg - 1) * PER, F.pg * PER), pg = '';
    if (n > 1) { for (var i = 1; i <= n; i++) pg += '<button type="button" data-pg="' + i + '"' + (i === F.pg ? ' class="on" aria-current="page"' : '') + '>' + p2(i) + '</button>'; pg = '<nav class="pg" aria-label="페이지"><button type="button" data-pg="' + (F.pg - 1) + '" aria-label="이전"' + (F.pg === 1 ? ' disabled' : '') + '>←</button>' + pg + '<button type="button" data-pg="' + (F.pg + 1) + '" aria-label="다음"' + (F.pg === n ? ' disabled' : '') + '>→</button></nav>'; }
    v.innerHTML = '<div class="eb"><b>ONM</b> — CONTENTS</div><div class="hd"><h1>AI 인사이트<i>.</i></h1><a class="btn p" href="#new">+ 글쓰기</a></div>' +
      '<form class="tool"><span class="n">TOTAL<b>' + p2(all.length) + '</b></span><select class="in" aria-label="카테고리"><option value="">전체</option>' + CATS.map(function (c) { return '<option' + (c === F.cat ? ' selected' : '') + '>' + c + '</option>'; }).join('') + '</select><input class="in" aria-label="제목 검색" placeholder="제목으로 검색" value="' + esc(F.q) + '"><button class="btn p">검색</button></form>' +
      '<div class="tb"><table><thead><tr><th class="c1">NO.</th><th class="c2">CATEGORY</th><th>TITLE</th><th class="c4">DATE</th></tr></thead><tbody>' +
      (rows.map(function (p) { return '<tr data-no="' + p.no + '"><td class="c1">' + p2(p.no) + '</td><td class="c2">' + esc(p.cat) + '</td><td class="c3"><a href="#post/' + p.no + '">' + esc(p.title) + (p.mine ? '<span class="tag0">' + (p.live ? '수정됨' : '새 글') + '</span>' : '') + '</a></td><td class="c4">' + esc(p.date) + '</td></tr>'; }).join('') || '<tr><td class="none" colspan="4">' + (F.q || F.cat ? '검색 결과가 없습니다.' : '등록된 글이 없습니다.') + '</td></tr>') + '</tbody></table></div>' + pg;
    var f = $('form', v), go = function () { F.cat = $('select', f).value; F.q = $('input', f).value.trim(); F.pg = 1; posts(); };
    f.onsubmit = function (e) { e.preventDefault(); go(); }; $('select', f).onchange = go;
    v.querySelectorAll('[data-pg]').forEach(function (b) { b.onclick = function () { F.pg = +b.dataset.pg; posts(); scrollTo(0, 0); }; });
    v.querySelectorAll('tr[data-no]').forEach(function (r) { r.onclick = function (e) { if (!e.target.closest('a')) location.hash = 'post/' + r.dataset.no; }; });
  }
  function head(t, en, p) {
    var m = p ? '<span>NO. <b>' + p2(p.no) + '</b></span><span>작성 <b>관리자</b> · ' + esc(p.made || p.date) + '</span>' + (p.edit ? '<span>최종 수정 ' + esc(p.edit) + '</span>' : '') + (p.live && !p.mine ? '<a href="../insight.html#a' + p.no + '" target="_blank" rel="noopener">홈페이지에서 보기 ↗</a>' : '<span>이 브라우저에만 저장된 내용입니다</span>') : '<span>NO. <b>새 글</b></span><span>작성 <b>관리자</b></span><span>등록 전</span>';
    return '<div class="bk"><a href="#posts">← 목록으로</a><span class="eb"><b>ONM</b> — CONTENTS — ' + en + '</span></div><h1>' + t + '<i>.</i></h1><div class="mt">' + m + '</div>';
  }
  function row(l, h, id) { return '<div class="rw">' + (id ? '<label for="' + id + '">' : '<span>') + l + (id ? '</label>' : '</span>') + '<div>' + h + '</div></div>'; }

  // ---- 상세 ----
  function detail(p) {
    var v = $('#v-post'), box = function (h, c) { return '<div class="in ' + (c || '') + '" style="background:#F2F3F6;border-color:transparent;display:flex;align-items:center;flex-wrap:wrap;gap:8px;height:auto;min-height:48px;padding-top:8px;padding-bottom:8px">' + h + '</div>'; };
    v.innerHTML = head('글 상세', 'DETAIL', p) + '<div class="fm">' + row('제목', box('<b>' + esc(p.title) + '</b>')) + row('카테고리', box(esc(p.cat), 'w3')) + row('태그', box(p.tags.map(function (t) { return '<span class="tg" style="background:#fff"># ' + esc(t) + '</span>'; }).join('') || '없음')) + row('대표 이미지', p.img ? '<div class="im"><img src="' + esc(p.img) + '" alt="대표 이미지"></div>' : box('없음', 'w3')) + row('게시일', box(esc(p.date), 'w2')) + '</div>' +
      '<div class="ed"><header>본문</header><div class="bd ro"></div></div><div class="ac"><span class="sp"></span><a class="btn l" href="#posts">목록</a><a class="btn p l" href="#edit/' + p.no + '">수정</a></div>';
    $('.bd', v).innerHTML = clean(p.body);
  }

  // ---- 글쓰기 · 수정 ----
  function form(p) {
    var v = $('#v-post'), d = new Date(), S = p ? { img: p.img, tags: p.tags.slice() } : { img: '', tags: [] };
    v.innerHTML = head(p ? '글 수정' : '글쓰기', p ? 'EDIT' : 'NEW', p) + '<form novalidate><div class="fm">' +
      row('제목', '<input class="in" id="f1" maxlength="120" placeholder="제목을 입력하세요"><p class="hp">목록과 상세 제목에 그대로 쓰입니다. 60자 이내 권장. <span id="f1n"></span></p>', 'f1') +
      row('카테고리', '<select class="in w3" id="f2"><option value="">카테고리를 선택하세요</option>' + CATS.map(function (c) { return '<option>' + c + '</option>'; }).join('') + '</select>', 'f2') +
      row('태그', '<div class="in tags"><input id="f3" placeholder="태그를 입력하고 Enter"></div><p class="hp">최대 5개. 홈페이지 상세 상단에 # 태그로 표시됩니다.</p>', 'f3') +
      row('대표 이미지', '<div id="f4"></div><p class="hp">상세 상단과 공유 미리보기에 쓰입니다. 1600×900px(16:9), JPG·PNG 5MB 이하.</p>') +
      row('게시일', '<input class="in w2" id="f5" type="date"><p class="hp">홈페이지 목록·상세에 표시되는 날짜입니다.</p>', 'f5') + '</div>' +
      '<div class="ed"><header>본문<small>이미지는 본문 폭에 맞춰 줄어듭니다</small></header><div class="bd" contenteditable="true" role="textbox" aria-multiline="true" aria-label="본문"></div></div><div id="bde"></div>' +
      '<div class="ac">' + (p ? '<button type="button" class="btn r l" id="dl">삭제</button>' : '') + '<span class="sp"></span><a class="btn l" href="' + (p ? '#post/' + p.no : '#posts') + '">취소</a><button class="btn p l">' + (p ? '저장' : '등록') + '</button></div></form>';
    var bd = $('.bd', v), t = $('#f1'), cnt = function () { $('#f1n').textContent = t.value.length ? '(' + t.value.length + '자)' : ''; }, touch = function () { dirty = true; }, hint = function () { if (!bd.firstChild) bd.innerHTML = '<p><br></p>'; bd.classList.toggle('mt0', !bd.textContent.trim() && bd.children.length < 2 && !$('img,table,li,h2,h3,blockquote,pre', bd)); };
    $('.ed header', v).after($('#tl').content.cloneNode(true));
    if (p) { t.value = p.title; $('#f2').value = p.cat; bd.innerHTML = clean(p.body); }
    hint();
    $('#f5').value = p ? p.date.replace(/\./g, '-') : d.getFullYear() + '-' + p2(d.getMonth() + 1) + '-' + p2(d.getDate()); cnt();
    $('form', v).addEventListener('input', function (e) { touch(); var b = e.target.closest('.bad'); if (b) { b.classList.remove('bad'); var x = b.matches('.ed') ? $('#bde').nextElementSibling : b.nextElementSibling; if (x && x.matches('.er')) x.remove(); } if (e.target === bd) hint(); if (e.target === t) cnt(); });
    // 태그
    var ti = $('#f3'), tw = ti.parentNode, drawT = function () { tw.querySelectorAll('.tg').forEach(function (e) { e.remove(); }); S.tags.forEach(function (g, i) { var s = document.createElement('span'); s.className = 'tg'; s.innerHTML = '# ' + esc(g) + '<button type="button" aria-label="' + esc(g) + ' 삭제">×</button>'; s.lastChild.onclick = function () { S.tags.splice(i, 1); touch(); drawT(); }; tw.insertBefore(s, ti); }); ti.placeholder = S.tags.length >= 5 ? '' : '태그를 입력하고 Enter'; };
    var addT = function () { var g = ti.value.replace(/^[#\s]+/, '').trim(); if (!g) return; if (S.tags.length >= 5) return toast('태그는 5개까지 넣을 수 있습니다'); ti.value = ''; if (S.tags.indexOf(g) < 0) { S.tags.push(g); touch(); drawT(); } };
    ti.onkeydown = function (e) { if (e.isComposing || e.keyCode === 229) return; if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); addT(); } else if (e.key === 'Backspace' && !ti.value && S.tags.length) { S.tags.pop(); touch(); drawT(); } }; ti.onblur = addT; tw.onclick = function (e) { if (e.target === tw) ti.focus(); }; drawT();
    // 대표 이미지
    var iw = $('#f4'), setI = function (u) { S.img = u; touch(); drawI(); }, drawI = function () { if (S.img) { iw.innerHTML = '<div class="im"><img src="' + esc(S.img) + '" alt="대표 이미지"><button type="button" class="btn s">이미지 변경</button><button type="button" class="btn s">삭제</button></div>'; var b = iw.querySelectorAll('button'); b[0].onclick = function () { pickImg(setI); }; b[1].onclick = function () { setI(''); }; }
      else { iw.innerHTML = '<button type="button" class="up"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 16V4M7 9l5-5 5 5M4 20h16"/></svg>이미지 올리기<small>끌어다 놓거나 클릭</small></button>'; iw.firstChild.onclick = function () { pickImg(setI); }; } };
    iw.ondragover = function (e) { e.preventDefault(); iw.firstChild.classList.add('dr'); }; iw.ondragleave = function () { iw.firstChild.classList.remove('dr'); }; iw.ondrop = function (e) { e.preventDefault(); iw.firstChild.classList.remove('dr'); readImg(e.dataTransfer.files[0]).then(setI, toast); }; drawI();
    // 본문 편집
    var tl = $('.tl', v), sel = null, keep = function () { var s = getSelection(); if (s.rangeCount && bd.contains(s.anchorNode)) sel = s.getRangeAt(0).cloneRange(); }, back = function () { bd.focus(); var s = getSelection(); if (sel) { s.removeAllRanges(); s.addRange(sel); } else { s.selectAllChildren(bd); s.collapseToEnd(); } }, X = function (c, a) { document.execCommand(c, false, a); }, blk = function () { return (document.queryCommandValue('formatBlock') || '').toLowerCase(); };
    X('defaultParagraphSeparator', 'p');
    // 표·이미지는 커서가 있는 문단 다음에 직접 넣음 (빈 문단이면 그 자리에) · 목록이 문단 안에 들어가면 밖으로 꺼냄
    var put = function (h) { var n = getSelection().anchorNode, t = document.createElement('div'), after; while (n && n !== bd && n.parentNode !== bd) n = n.parentNode; t.innerHTML = h + '<p><br></p>'; after = t.lastChild; var ref = n && n !== bd ? n : bd.lastChild; while (t.firstChild) { if (ref) { ref.parentNode.insertBefore(t.firstChild, ref.nextSibling); ref = ref.nextSibling; } else ref = bd.appendChild(t.firstChild); } if (n && n !== bd && n.tagName === 'P' && !n.textContent.trim() && !n.querySelector('img')) n.remove(); var s = getSelection(); s.collapse(after, 0); keep(); };
    var lift = function () { bd.querySelectorAll('p>ul,p>ol').forEach(function (l) { var q = l.parentNode, s = getSelection(), a = s.anchorNode, o = s.anchorOffset; q.parentNode.insertBefore(l, q.nextSibling); if (!q.textContent.trim()) q.remove(); if (a && a.isConnected && bd.contains(a)) s.collapse(a, o); }); };
    var mark = function () { if (!v.contains(tl) || !tl.isConnected) return document.removeEventListener('selectionchange', mark); if (!bd.contains(getSelection().anchorNode)) return; keep(); var b = blk(), on = { h2: b === 'h2', h3: b === 'h3', quote: b === 'blockquote', code: b === 'pre', bold: document.queryCommandState('bold') && !/^h/.test(b), italic: document.queryCommandState('italic'), ul: document.queryCommandState('insertUnorderedList'), ol: document.queryCommandState('insertOrderedList') }; tl.querySelectorAll('[data-c]').forEach(function (e) { e.classList.toggle('on', !!on[e.dataset.c]); }); };
    document.addEventListener('selectionchange', mark);
    tl.onmousedown = function (e) { e.preventDefault(); };
    tl.onclick = function (e) { var b = e.target.closest('[data-c]'); if (!b) return; var c = b.dataset.c, F0 = { h2: 'h2', h3: 'h3', quote: 'blockquote', code: 'pre' }; back();
      if (F0[c]) X('formatBlock', blk() === F0[c] ? 'p' : F0[c]); else if (c === 'bold' || c === 'italic') X(c); else if (c === 'ul') { X('insertUnorderedList'); lift(); } else if (c === 'ol') { X('insertOrderedList'); lift(); }
      else if (c === 'table') put('<table><tbody><tr><th>항목</th><th>항목</th><th>항목</th></tr><tr><td><br></td><td><br></td><td><br></td></tr><tr><td><br></td><td><br></td><td><br></td></tr></tbody></table>');
      else if (c === 'img') pickImg(function (u) { back(); put('<img src="' + u + '" alt="">'); touch(); hint(); });
      else if (c === 'link') { var tx = String(getSelection()); ask({ t: '링크 넣기', p: tx ? '선택한 글자에 연결할 주소를 넣어 주세요.' : '넣을 주소를 입력해 주세요.', b: '넣기', i: 'https://' }).then(function (u) { if (!u) return; if (!/^https?:\/\//i.test(u)) u = 'https://' + u; back(); if (tx) X('createLink', u); else X('insertHTML', '<a href="' + esc(u) + '">' + esc(u) + '</a>'); touch(); }); }
      touch(); hint(); mark(); };
    bd.onpaste = function (e) { e.preventDefault(); var x = e.clipboardData.getData('text/plain').replace(/\r/g, ''); if (x.indexOf('\n') < 0) X('insertText', x); else X('insertHTML', x.split(/\n+/).filter(function (l) { return l.trim(); }).map(function (l) { return '<p>' + esc(l) + '</p>'; }).join('')); };
    // 저장
    $('form', v).onsubmit = function (e) { e.preventDefault(); addT(); v.querySelectorAll('.er').forEach(function (x) { x.remove(); }); var first = null, bad = function (el, after, m) { el.classList.add('bad'); after.insertAdjacentHTML('afterend', '<p class="er" role="alert">' + m + '</p>'); first = first || el; };
      if (!t.value.trim()) bad(t, t, '제목을 입력해 주세요.'); if (!$('#f2').value) bad($('#f2'), $('#f2'), '카테고리를 선택해 주세요.'); if (!$('#f5').value) bad($('#f5'), $('#f5'), '게시일을 선택해 주세요.');
      var html = clean(bd.innerHTML); if (!bd.textContent.trim() && !$('img', bd)) bad($('.ed', v), $('#bde'), '본문을 입력해 주세요.');
      if (first) { first.scrollIntoView({ block: 'center' }); (first.matches('.ed') ? bd : first).focus({ preventScroll: true }); return; }
      var no = p ? p.no : Math.max.apply(null, [0].concat(Object.keys(window.KP_INSIGHT_POSTS || {}).map(Number), Object.keys(mem.posts).map(Number))) + 1, old = mem.posts[no];
      mem.posts[no] = { cat: $('#f2').value, date: $('#f5').value.replace(/-/g, '.'), img: S.img, title: t.value.trim(), tags: S.tags, body: html, made: p ? p.made || p.date : stamp(), edit: p ? stamp() : '' };
      if (!save()) { if (old) mem.posts[no] = old; else delete mem.posts[no]; return toast('저장 공간이 부족합니다. 이미지를 줄여 주세요'); }
      dirty = false; toast(p ? '저장했습니다' : '등록했습니다'); location.hash = 'post/' + no; };
    if (p) $('#dl').onclick = function () { ask({ t: '이 글을 삭제할까요?', p: '삭제하면 목록에서 사라집니다. 시안이라 홈페이지의 실제 글은 지워지지 않습니다.', b: '삭제', r: 1 }).then(function (y) { if (!y) return; delete mem.posts[p.no]; if ((window.KP_INSIGHT_POSTS || {})[p.no]) mem.del.push(p.no); save(); dirty = false; toast('삭제했습니다'); location.hash = 'posts'; }); };
    dirty = false;
  }

  // ---- 화면 이동 ----
  function route() {
    var h = location.hash.slice(1), m = /^(post|edit)\/(\d+)$/.exec(h), n = m ? m[1] : h, p = m && get(+m[2]);
    if (skip) { skip = false; return; }
    if (dirty && h !== last) { var to = location.hash; skip = true; location.hash = last; ask({ t: '작성을 그만둘까요?', p: '저장하지 않은 내용은 사라집니다.', b: '나가기', r: 1 }).then(function (y) { if (y) { dirty = false; location.hash = to; } }); return; }
    if (!inn) { $('#login').hidden = false; $('#app').hidden = true; document.title = '관리자 로그인 | 날리지포인트'; last = h; return; }
    if ((m && !p) || !/^(posts|new|stats|post|edit)$/.test(n)) { if (m) toast('없는 글입니다'); location.replace('#posts'); return; }
    last = h; $('#login').hidden = true; $('#app').hidden = false;
    $('#v-posts').hidden = n !== 'posts'; $('#v-stats').hidden = n !== 'stats'; $('#v-post').hidden = !/^(new|post|edit)$/.test(n);
    document.querySelectorAll('[data-m]').forEach(function (a) { var on = a.dataset.m === (n === 'stats' ? 'stats' : 'posts'); a.classList.toggle('on', on); if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (n === 'posts') posts(); else if (n === 'post') detail(p); else if (n === 'edit') form(p); else if (n === 'new') form();
    document.title = { posts: 'AI 인사이트', stats: '접속자 통계', post: '글 상세', edit: '글 수정', new: '글쓰기' }[n] + ' | 날리지포인트 관리자'; scrollTo(0, 0);
  }
  $('#lf').onsubmit = function (e) { e.preventDefault(); this.reset(); inn = true; try { sessionStorage.setItem(KEY + ':in', '1'); } catch (x) {} route(); };
  document.querySelectorAll('[data-out]').forEach(function (b) { b.onclick = function () { var go = function () { dirty = false; inn = false; try { sessionStorage.removeItem(KEY + ':in'); } catch (x) {} history.replaceState(null, '', '#posts'); route(); scrollTo(0, 0); }; if (dirty) ask({ t: '로그아웃할까요?', p: '저장하지 않은 내용은 사라집니다.', b: '로그아웃', r: 1 }).then(function (y) { if (y) go(); }); else go(); }; });
  $('#rs').onclick = function () { ask({ t: '처음 상태로 되돌릴까요?', p: '이 브라우저에서 등록하거나 수정, 삭제한 내용이 모두 지워집니다.', b: '되돌리기', r: 1 }).then(function (y) { if (!y) return; mem = { posts: {}, del: [] }; F = { cat: '', q: '', pg: 1 }; save(); dirty = false; toast('처음 상태로 되돌렸습니다'); if (location.hash === '#posts') route(); else location.hash = 'posts'; }); };
  addEventListener('beforeunload', function (e) { if (dirty) e.preventDefault(); });
  addEventListener('hashchange', route); route();
})();
