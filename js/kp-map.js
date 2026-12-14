/* KnowledgePoint — 지도 보기 레이어 (PC 모달 / 모바일 바텀시트) */
(function () {
  var ADDR = '서울시 서초구 사임당로10길 3, 501호 (서초동, 원진빌딩)';
  var ADDR_HTML = '서울시 서초구 사임당로10길 3, 501호<br>(서초동, 원진빌딩)';
  var Q = '서울 서초구 사임당로10길 3';
  var enc = encodeURIComponent(Q);
  var LINKS = {
    naver: 'https://map.naver.com/p/search/' + enc,
    kakao: 'https://map.kakao.com/link/search/' + enc,
    tmap: 'tmap://search?name=' + encodeURIComponent('원진빌딩 서초동')
  };

  var MAP_SVG = '<svg viewBox="0 0 560 420" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" aria-label="날리지포인트 위치 약도"><rect x="-200" y="-50" width="960" height="520" fill="#E4E7EC"/><path d="M221.1 128.5 L349.6 119.8 L349.6 187.1 L233.5 234.7Z" fill="#DCE3DF"/><text x="288.4" y="167.5" text-anchor="middle" dominant-baseline="central" font-size="10.5" fill="#7C8695" font-family="Pretendard,system-ui,sans-serif">서울교육대학교</text><g stroke="#F4F5F8" stroke-width="6" stroke-linecap="round" fill="none"><path d="M266.8 225.4 L266.8 245.8"/></g><g stroke="#FFFFFF" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M-165.5 149.6 L-153.2 146.2 L-140.8 142.8 L-128.5 139.4 L-116.1 136.0 L-103.8 132.6 L-91.4 129.2 L-79.1 125.8 L-66.7 122.4 L-54.4 119.1 L-42.0 115.7 L-29.6 112.3 L-17.3 108.9 L-4.9 105.5 L7.4 102.1 L19.8 98.7 L32.1 95.3 L44.5 91.9 L56.8 88.5 L69.2 85.1 L81.5 81.7 L93.9 78.3 L106.2 74.9 L118.6 71.5 L130.9 68.1 L143.3 64.7 L155.6 61.3 L168.0 57.9 L180.4 54.5 L192.7 51.1 L205.1 47.7 L217.4 44.3 L229.8 40.9 L242.1 37.5 L254.5 34.1 L266.8 30.7 L279.2 27.3 L291.5 23.9 L303.9 20.5 L316.2 17.1 L328.6 13.7 L340.9 10.3 L353.3 6.9 L365.6 3.6 L378.0 0.2 L390.4 -3.2 L402.7 -6.6 L415.1 -10.0 L427.4 -13.4 L439.8 -16.8 L452.1 -20.2 L464.5 -23.6 L476.8 -27.0 L489.2 -30.4 L501.5 -33.8 L513.9 -37.2 L526.2 -40.6 L538.6 -44.0 L550.9 -47.4 L563.3 -50.8 L575.6 -54.2 L588.0 -57.6 L600.4 -61.0 L612.7 -64.4 L625.1 -67.8 L637.4 -71.2 L649.8 -74.6 L662.1 -78.0 L674.5 -81.4 L686.8 -84.8 L699.2 -88.2 L711.5 -91.6 L723.9 -95.0 L736.2 -98.4 L748.6 -101.8 L760.9 -105.2 L773.3 -108.6 L785.6 -111.9 L798.0 -115.3 L810.4 -118.7" stroke-width="16"/><path d="M-165.5 411.0 L-153.2 405.9 L-140.8 400.7 L-128.5 395.5 L-116.1 390.3 L-103.8 385.1 L-91.4 379.9 L-79.1 374.7 L-66.7 369.5 L-54.4 364.4 L-42.0 359.2 L-29.6 354.0 L-17.3 348.8 L-4.9 343.6 L7.4 338.4 L19.8 333.2 L32.1 328.0 L44.5 322.8 L56.8 317.7 L69.2 312.5 L81.5 307.3 L93.9 302.1 L106.2 296.9 L118.6 291.7 L130.9 286.5 L143.3 281.3 L155.6 276.2 L168.0 271.0 L180.4 265.8 L192.7 260.6 L205.1 255.4 L217.4 250.2 L229.8 245.0 L242.1 239.8 L254.5 234.6 L266.8 229.5 L279.2 224.3 L291.5 219.1 L303.9 213.9 L316.2 208.7 L328.6 203.5 L340.9 198.3 L353.3 193.1 L365.6 188.0 L378.0 182.8 L390.4 177.6 L402.7 172.4 L415.1 167.2 L427.4 162.0 L439.8 156.8 L452.1 151.6 L464.5 146.4 L476.8 141.3 L489.2 136.1 L501.5 130.9 L513.9 125.7 L526.2 120.5 L538.6 115.3 L550.9 110.1 L563.3 104.9 L575.6 99.8 L588.0 94.6 L600.4 89.4 L612.7 84.2 L625.1 79.0 L637.4 73.8 L649.8 68.6 L662.1 63.4 L674.5 58.2 L686.8 53.1 L699.2 47.9 L711.5 42.7 L723.9 37.5 L736.2 32.3 L748.6 27.1 L760.9 21.9 L773.3 16.7 L785.6 11.5 L798.0 6.4 L810.4 1.2" stroke-width="13"/><path d="M-165.5 519.2 L-153.2 515.1 L-140.8 511.1 L-128.5 507.0 L-116.1 502.9 L-103.8 498.8 L-91.4 494.8 L-79.1 490.7 L-66.7 486.6 L-54.4 482.5 L-42.0 478.5 L-29.6 474.4 L-17.3 470.3 L-4.9 466.2 L7.4 462.2 L19.8 458.1 L32.1 454.0 L44.5 449.9 L56.8 445.8 L69.2 441.8 L81.5 437.7 L93.9 433.6 L106.2 429.5 L118.6 425.5 L130.9 421.4 L143.3 417.3 L155.6 413.2 L168.0 409.2 L180.4 405.1 L192.7 401.0 L205.1 396.9 L217.4 392.9 L229.8 388.8 L242.1 384.7 L254.5 380.6 L266.8 376.5 L279.2 372.5 L291.5 368.4 L303.9 364.3 L316.2 360.2 L328.6 356.2 L340.9 352.1 L353.3 348.0 L365.6 343.9 L378.0 339.9 L390.4 335.8 L402.7 331.7 L415.1 327.6 L427.4 323.6 L439.8 319.5 L452.1 315.4 L464.5 311.3 L476.8 307.2 L489.2 303.2 L501.5 299.1 L513.9 295.0 L526.2 290.9 L538.6 286.9 L550.9 282.8 L563.3 278.7 L575.6 274.6 L588.0 270.6 L600.4 266.5 L612.7 262.4 L625.1 258.3 L637.4 254.3 L649.8 250.2 L662.1 246.1 L674.5 242.0 L686.8 237.9 L699.2 233.9 L711.5 229.8 L723.9 225.7 L736.2 221.6 L748.6 217.6 L760.9 213.5 L773.3 209.4 L785.6 205.3 L798.0 201.3 L810.4 197.2" stroke-width="13"/><path d="M182.8 -67.9 L183.2 -65.3 L183.6 -62.2 L184.1 -58.6 L184.6 -54.7 L185.2 -50.5 L185.9 -46.0 L186.5 -41.2 L187.2 -36.1 L187.9 -30.9 L188.7 -25.5 L189.5 -19.9 L190.2 -14.3 L191.0 -8.6 L191.8 -2.8 L192.6 3.0 L193.4 8.7 L194.2 14.4 L194.9 19.9 L195.7 25.4 L196.4 30.6 L197.1 35.7 L197.7 40.6 L198.3 45.1 L198.9 49.4 L199.4 53.4 L199.9 57.3 L200.4 61.1 L200.8 64.7 L201.3 68.1 L201.7 71.5 L202.1 74.8 L202.5 78.0 L202.8 81.2 L203.2 84.2 L203.5 87.3 L203.9 90.3 L204.3 93.4 L204.6 96.4 L205.0 99.4 L205.3 102.5 L205.7 105.6 L206.1 108.8 L206.5 112.0 L206.9 115.3 L207.3 118.7 L207.8 122.3 L208.3 125.9 L208.8 129.7 L209.3 133.6 L209.8 137.7 L210.3 141.9 L210.9 146.2 L211.4 150.6 L211.9 155.1 L212.5 159.6 L213.1 164.2 L213.6 168.9 L214.2 173.6 L214.8 178.3 L215.4 183.0 L216.0 187.7 L216.6 192.3 L217.3 197.0 L217.9 201.5 L218.6 206.0 L219.2 210.5 L219.9 214.8 L220.6 219.1 L221.3 223.2 L222.1 227.2 L222.8 231.0 L223.6 234.7 L224.4 238.2 L225.2 241.7 L226.0 244.9 L226.8 248.1 L227.7 251.2 L228.6 254.2 L229.5 257.1 L230.4 260.0 L231.3 262.7 L232.2 265.5 L233.2 268.1 L234.1 270.8 L235.1 273.4 L236.1 276.0 L237.0 278.5 L238.0 281.1 L239.0 283.7 L240.0 286.3 L240.9 288.9 L241.9 291.5 L242.9 294.2 L243.9 297.0 L244.9 299.8 L245.8 302.6 L246.8 305.5 L247.8 308.4 L248.8 311.3 L249.8 314.2 L250.8 317.0 L251.8 319.9 L252.8 322.8 L253.8 325.6 L254.8 328.5 L255.9 331.4 L256.9 334.3 L257.9 337.2 L258.9 340.1 L260.0 343.0 L261.0 346.0 L262.0 349.0 L263.0 352.0 L264.0 355.1 L265.0 358.2 L266.0 361.3 L267.0 364.5 L268.0 367.7 L269.0 371.0 L269.9 374.3 L270.9 377.7 L271.9 381.4 L272.9 385.2 L273.9 389.1 L274.9 393.2 L276.0 397.4 L277.0 401.6 L278.1 406.0 L279.1 410.3 L280.2 414.6 L281.2 419.0 L282.2 423.2 L283.2 427.5 L284.2 431.6 L285.1 435.6 L286.0 439.5 L286.9 443.3 L287.7 446.8 L288.5 450.2 L289.2 453.4 L289.9 456.3 L290.5 458.9 L291.0 461.2 L291.5 463.2" stroke-width="18"/></g><g font-family="JetBrains Mono,ui-monospace,monospace" font-size="9" fill="#9AA2B1" letter-spacing=".06em" text-anchor="middle" dominant-baseline="central"><text x="130.9" y="68.1" transform="rotate(-15.38 130.9 68.1)">서초대로</text><text x="210.9" y="146.2" transform="rotate(82.96 210.9 146.2)">반포대로</text><text x="340.9" y="198.3" transform="rotate(-22.78 340.9 198.3)">사임당로</text><text x="365.6" y="343.9" transform="rotate(-18.26 365.6 343.9)">효령로</text></g><g stroke="#11B5E4" stroke-width="2" stroke-dasharray="1 5" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M216.5 85.8 L216.8 88.8 L217.2 91.8 L217.5 94.9 L217.9 97.9 L218.2 100.9 L218.6 104.0 L219.0 107.2 L219.4 110.4 L219.8 113.7 L220.2 117.1 L220.7 120.6 L221.2 124.2 L221.7 128.0 L222.2 132.0 L222.7 136.1 L223.2 140.3 L223.8 144.6 L224.3 149.0 L224.9 153.5 L225.4 158.1 L226.0 162.7 L226.5 167.3 L227.1 172.0 L227.7 176.6 L228.3 181.3 L228.9 186.0 L229.5 190.6 L230.1 195.2 L230.8 199.7 L231.4 204.1 L232.1 208.5 L232.8 212.8 L233.4 216.9 L234.1 220.9 L234.9 224.8 L235.6 228.5 L236.3 232.0 L237.0 235.3 L237.8 238.6 L238.6 241.7 L239.4 244.7 L240.2 247.6 L241.0 250.5 L241.5 252.0 L246.4 250.0 L258.7 244.8 L266.8 239.6 L266.8 245.8"/><path d="M271.2 335.8 L271.2 335.8 L270.2 332.8 L269.1 329.9 L268.1 327.0 L267.1 324.1 L266.1 321.3 L265.0 318.4 L264.0 315.6 L263.0 312.7 L262.0 309.9 L261.0 307.1 L260.1 304.2 L259.1 301.4 L258.1 298.5 L257.2 295.6 L256.1 292.7 L255.1 289.8 L254.1 287.1 L253.1 284.3 L252.1 281.7 L251.1 279.1 L250.2 276.5 L249.2 273.9 L248.2 271.4 L247.3 268.8 L246.3 266.3 L245.4 263.8 L244.5 261.2 L243.6 258.6 L242.7 255.9 L241.9 253.2 L241.5 252.0"/></g><g font-family="Pretendard,system-ui,sans-serif"><g id="kpm-st1" data-y="49.4"><circle cx="198.9" cy="49.4" r="10" fill="#0B0F1A"/><circle cx="198.9" cy="49.4" r="4" fill="#fff"/><text class="kpm-stn" x="216.9" y="49.4" dominant-baseline="central" font-size="15" font-weight="700" fill="#0B0F1A" paint-order="stroke" stroke="#fff" stroke-width="3">교대역</text><g class="kpm-lnb"><circle r="10" fill="#00A84D"/><text class="kpm-num" data-cy="0" y="0" font-size="11.5" font-weight="700" fill="#fff" text-anchor="middle">2</text></g><g class="kpm-lnb"><circle r="10" fill="#EF7C1C"/><text class="kpm-num" data-cy="0" y="0" font-size="11.5" font-weight="700" fill="#fff" text-anchor="middle">3</text></g></g><g id="kpm-st2" data-y="375.4"><circle cx="270.2" cy="375.4" r="10" fill="#0B0F1A"/><circle cx="270.2" cy="375.4" r="4" fill="#fff"/><text class="kpm-stn" x="288.2" y="375.4" dominant-baseline="central" font-size="15" font-weight="700" fill="#0B0F1A" paint-order="stroke" stroke="#fff" stroke-width="3">남부터미널역</text><g class="kpm-lnb"><circle r="10" fill="#EF7C1C"/><text class="kpm-num" data-cy="0" y="0" font-size="11.5" font-weight="700" fill="#fff" text-anchor="middle">3</text></g></g><circle cx="216.5" cy="85.8" r="11" fill="#0B0F1A"/><text class="kpm-num" data-cy="85.8" x="216.5" y="85.8" font-size="10" font-weight="700" fill="#fff" text-anchor="middle" letter-spacing="-.02em">13</text><circle cx="271.2" cy="335.8" r="11" fill="#0B0F1A"/><text class="kpm-num" data-cy="335.8" x="271.2" y="335.8" font-size="11" font-weight="700" fill="#fff" text-anchor="middle" letter-spacing="-.02em">1</text></g><circle class="kpm-pulse" cx="266.8" cy="245.8" r="10" fill="#11B5E4" opacity=".25"/><circle cx="266.8" cy="245.8" r="7" fill="#11B5E4" stroke="#fff" stroke-width="2.5"/><g font-family="Pretendard,system-ui,sans-serif"><rect id="kpm-ofr" x="288.8" y="224.8" width="100" height="42" rx="7" fill="#0B0F1A"/><text id="kpm-oft1" x="299.8" y="239.3" dominant-baseline="central" font-size="11.5" font-weight="700" fill="#fff">날리지포인트</text><text id="kpm-oft2" x="299.8" y="253.8" dominant-baseline="central" font-size="9.5" fill="#B8C0CC">원진빌딩 5층</text></g></svg>';

  var ICON_COPY = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>';
  var ICON_OUT = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17 17 7M8 7h9v9"/></svg>';

  var CSS =
    '.kpm{position:fixed;inset:0;z-index:9000;display:flex;align-items:center;justify-content:center;opacity:0;pointer-events:none;transition:opacity .3s ease}' +
    '.kpm.on{opacity:1;pointer-events:auto}' +
    '.kpm-bg{position:absolute;inset:0;background:rgba(11,15,26,.48);backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px)}' +
    '.kpm-card{position:relative;width:min(880px,calc(100vw - 80px));background:#F6F7F9;border-radius:16px;overflow:hidden;display:grid;grid-template-columns:1fr 372px;box-shadow:0 30px 80px rgba(11,15,26,.28);transform:translateY(16px) scale(.985);transition:transform .45s cubic-bezier(.16,1,.3,1);font-family:Pretendard,system-ui,sans-serif;color:#0B0F1A}' +
    '.kpm.on .kpm-card{transform:none}' +
    '.kpm-map{position:relative;min-height:470px;background:#ECEEF2}.kpm-map svg{position:absolute;inset:0;width:100%;height:100%;display:block}' +
    '.kpm-pulse{transform-origin:266.8px 245.8px;animation:kpmP 2.4s ease-out infinite}@keyframes kpmP{0%{transform:scale(1);opacity:.35}100%{transform:scale(3.2);opacity:0}}' +
    '.kpm-in{padding:36px 32px 32px;display:flex;flex-direction:column}' +
    '.kpm-lb{font-family:"JetBrains Mono",ui-monospace,monospace;font-size:12px;letter-spacing:.12em;color:#11B5E4}' +
    '.kpm-t{margin:10px 0 0;font-size:26px;font-weight:700;letter-spacing:-.04em;line-height:1.2}' +
    '.kpm-ad{margin-top:20px;font-size:17px;line-height:1.6;font-weight:500}' +
    '.kpm-cp{margin-top:12px;align-self:flex-start;display:inline-flex;align-items:center;gap:6px;height:32px;padding:0 12px;border:1px solid #D4D8E0;border-radius:16px;background:#fff;font:500 13px Pretendard,system-ui,sans-serif;color:#0B0F1A;cursor:pointer}' +
    '.kpm-cp.ok{border-color:#11B5E4;color:#0891B8}' +
    '.kpm-ul{list-style:none;margin:26px 0 0;padding:0;border-top:1px solid #E1E4EA}' +
    '.kpm-ul li{display:flex;align-items:center;gap:12px;padding:13px 0;border-bottom:1px solid #E1E4EA;font-size:14px}' +
    '.kpm-ul .k{width:66px;flex:none;font-family:"JetBrains Mono",ui-monospace,monospace;font-size:12px;letter-spacing:.08em;color:#6B7385}' +
    '.kpm-lns{display:inline-flex;width:46px;flex:none;gap:4px;justify-content:flex-end;margin-right:6px}.kpm-ln{display:block;flex:none}' +
    '.kpm-btns{margin-top:auto;padding-top:28px;display:grid;grid-template-columns:1fr 1fr;gap:8px}' +
    '.kpm-btns a{display:flex;align-items:center;justify-content:center;gap:6px;height:44px;border-radius:10px;background:#0B0F1A;color:#fff;font-size:14px;font-weight:600;text-decoration:none}' +
    '.kpm-btns a.sub{background:#fff;color:#0B0F1A;border:1px solid #D4D8E0}' +
    '.kpm-btns a.tm{display:none}' +
    '.kpm-x{position:absolute;top:14px;right:14px;width:36px;height:36px;border:0;border-radius:50%;background:rgba(255,255,255,.9);cursor:pointer;display:flex;align-items:center;justify-content:center;z-index:2}' +
    '.kpm-hd{display:none}' +
    'html.kpm-lock,html.kpm-lock body{overflow:hidden}' +
    '@media (max-width:640px){' +
    '.kpm{align-items:flex-end}' +
    '.kpm-card{width:100%;grid-template-columns:1fr;border-radius:20px 20px 0 0;transform:translateY(100%);transition:transform .5s cubic-bezier(.16,1,.3,1);max-height:92svh;overflow:auto}' +
    '.kpm-hd{display:block;position:absolute;top:8px;left:50%;width:40px;height:4px;margin-left:-20px;border-radius:2px;background:rgba(11,15,26,.22);z-index:2}' +
    '.kpm-map{min-height:0;height:min(calc(100vw * 0.906),460px)}' +   // always the whole map (both stations); on short phones the sheet scrolls
    '.kpm-in{padding:20px 20px calc(16px + env(safe-area-inset-bottom))}' +
    '.kpm-t{margin-top:6px;font-size:22px}.kpm-ad{margin-top:10px;font-size:16px}.kpm-cp{margin-top:10px}.kpm-ul{margin-top:16px}.kpm-ul li{padding:10px 0;font-size:13.5px}' +
    '.kpm-btns{padding-top:16px;grid-template-columns:1fr 1fr 1fr}.kpm-btns a{height:46px;font-size:13.5px}.kpm-btns a.tm{display:flex}' +
    '.kpm-btns a svg{display:none}' +
    '.kpm-x{top:10px;right:10px;width:32px;height:32px}' +
    '}';

  function build() {
    var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    var el = document.createElement('div');
    el.className = 'kpm'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); el.setAttribute('aria-label', '오시는 길');
    el.innerHTML =
      '<div class="kpm-bg"></div>' +
      '<div class="kpm-card"><i class="kpm-hd"></i>' +
      '<button class="kpm-x" aria-label="닫기"><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0B0F1A" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button>' +
      '<div class="kpm-map">' + MAP_SVG + '</div>' +
      '<div class="kpm-in">' +
      '<div class="kpm-lb">LOCATION</div>' +
      '<h3 class="kpm-t">오시는 길</h3>' +
      '<div class="kpm-ad">' + ADDR_HTML + '</div>' +
      '<button class="kpm-cp" type="button">' + ICON_COPY + '<span>주소 복사</span></button>' +
      '<ul class="kpm-ul">' +
      '<li><span class="k">SUBWAY</span><span class="kpm-lns"><svg class="kpm-ln" width="21" height="21" viewBox="-10.5 -10.5 21 21"><circle r="10.5" fill="#00A84D"/><text class="kpm-num" data-cy="0" y="0" font-size="11.5" font-weight="700" fill="#fff" text-anchor="middle" font-family="Pretendard,system-ui,sans-serif">2</text></svg><svg class="kpm-ln" width="21" height="21" viewBox="-10.5 -10.5 21 21"><circle r="10.5" fill="#EF7C1C"/><text class="kpm-num" data-cy="0" y="0" font-size="11.5" font-weight="700" fill="#fff" text-anchor="middle" font-family="Pretendard,system-ui,sans-serif">3</text></svg></span><span>교대역 13번 출구</span></li>' +
      '<li><span class="k"></span><span class="kpm-lns"><svg class="kpm-ln" width="21" height="21" viewBox="-10.5 -10.5 21 21"><circle r="10.5" fill="#EF7C1C"/><text class="kpm-num" data-cy="0" y="0" font-size="11.5" font-weight="700" fill="#fff" text-anchor="middle" font-family="Pretendard,system-ui,sans-serif">3</text></svg></span><span>남부터미널역 1번 출구</span></li>' +
      '<li><span class="k">PARKING</span><span>주차 가능</span></li>' +
      '</ul>' +
      '<div class="kpm-btns">' +
      '<a class="sub" href="' + LINKS.naver + '" target="_blank" rel="noopener">네이버지도 ' + ICON_OUT + '</a>' +
      '<a class="sub" href="' + LINKS.kakao + '" target="_blank" rel="noopener">카카오맵 ' + ICON_OUT + '</a>' +
      '<a class="sub tm" href="' + LINKS.tmap + '">티맵</a>' +
      '</div></div></div>';
    document.body.appendChild(el);

    var _cv = document.createElement('canvas').getContext('2d');
    function inkOff(txt, fs, fam) { _cv.font = '700 ' + fs + 'px ' + fam; var m = _cv.measureText(txt); return { a: m.actualBoundingBoxAscent, d: m.actualBoundingBoxDescent, fa: m.fontBoundingBoxAscent, fd: m.fontBoundingBoxDescent }; }
    function centerDigits() {
      try {
        el.querySelectorAll('.kpm-num').forEach(function (t) {
          var fs = parseFloat(t.getAttribute('font-size')), o = inkOff(t.textContent, fs, 'Pretendard, system-ui, sans-serif');
          t.removeAttribute('dominant-baseline'); t.setAttribute('y', (+t.getAttribute('data-cy') + (o.a - o.d) / 2).toFixed(2));
        });
      } catch (e) {}
    }
    function layoutMap() {
      centerDigits();
      try {
        ['kpm-st1', 'kpm-st2'].forEach(function (id) {
          var g = el.querySelector('#' + id); if (!g) return;
          var t = g.querySelector('.kpm-stn'), bb = t.getBBox(), cy = +g.getAttribute('data-y'), x = bb.x + bb.width + 16;
          g.querySelectorAll('.kpm-lnb').forEach(function (b) { b.setAttribute('transform', 'translate(' + x + ' ' + cy + ')'); x += 23; });
        });
        var r = el.querySelector('#kpm-ofr'), t1 = el.querySelector('#kpm-oft1').getBBox(), t2 = el.querySelector('#kpm-oft2').getBBox();
        var w = Math.ceil(Math.max(t1.width, t2.width) + 24), rx = +r.getAttribute('x'), cx = rx + w / 2; r.setAttribute('width', w); ['#kpm-oft1', '#kpm-oft2'].forEach(function (q) { var t = el.querySelector(q); t.setAttribute('x', cx); t.setAttribute('text-anchor', 'middle'); });
      } catch (e) {}
    }
    layoutMap(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(layoutMap);
    var lastFocus = null;
    var svg = el.querySelector('.kpm-map svg');
    function fitMap() { svg.setAttribute('viewBox', window.innerWidth <= 640 ? '38 0 446 404' : '0 0 560 420'); }
    fitMap(); window.addEventListener('resize', fitMap);
    function open() { fitMap(); layoutMap(); lastFocus = document.activeElement; el.classList.add('on'); document.documentElement.classList.add('kpm-lock'); setTimeout(function () { el.querySelector('.kpm-x').focus(); }, 50); }
    function close() { el.classList.remove('on'); document.documentElement.classList.remove('kpm-lock'); if (lastFocus && lastFocus.focus) lastFocus.focus(); }
    el.querySelector('.kpm-bg').addEventListener('click', close);
    el.querySelector('.kpm-x').addEventListener('click', close);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && el.classList.contains('on')) close(); });

    var cp = el.querySelector('.kpm-cp'), cpT = cp.querySelector('span'), tmr;
    cp.addEventListener('click', function () {
      function done() { cp.classList.add('ok'); cpT.textContent = '복사됨'; clearTimeout(tmr); tmr = setTimeout(function () { cp.classList.remove('ok'); cpT.textContent = '주소 복사'; }, 1800); }
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(ADDR).then(done, fallback); } else { fallback(); }
      } catch (e) { fallback(); }
      function fallback() { var t = document.createElement('textarea'); t.value = ADDR; t.style.position = 'fixed'; t.style.opacity = '0'; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); } catch (e) {} document.body.removeChild(t); done(); }
    });

    // swipe down to close (mobile)
    var card = el.querySelector('.kpm-card'), y0 = null;
    card.addEventListener('touchstart', function (e) { if (card.scrollTop <= 0) y0 = e.touches[0].clientY; }, { passive: true });
    card.addEventListener('touchend', function (e) { if (y0 !== null && e.changedTouches[0].clientY - y0 > 80) close(); y0 = null; }, { passive: true });

    document.addEventListener('click', function (e) {
      var a = e.target.closest && e.target.closest('a[data-kp-map], a[href*="map.naver.com"]');
      if (!a || el.contains(a)) return;
      e.preventDefault(); open();
    }, true);
    window.kpMapOpen = open;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build); else build();
})();
