(function () {
  if (window.__tssChatLoaded) return;
  window.__tssChatLoaded = true;

  var WEBHOOK = 'https://dylan-tss.app.n8n.cloud/webhook/dfdd5bcb-7e22-4c54-aaca-b2a725b67b61/chat';
  var BOT_NAME = 'Conner';
  var PHONE = '908-561-4800';
  var EMAIL = 'info@trafficsafetyservice.com';
  var WELCOME = [
    "Hi, I'm " + BOT_NAME + ", Traffic Safety Service's AI shopping assistant.",
    'I can help you find the right products, check rentals, or put together a quote right away. What are you working on?'
  ];
  var CHIPS = ['Request a quote', 'Equipment rentals', 'Lane closure services', 'WATERCADE barriers'];

  /* ---------- per-visit storage (cleared when the tab closes) ---------- */
  function sGet(k) { try { return window.sessionStorage.getItem(k); } catch (e) { return null; } }
  function sSet(k, v) { try { window.sessionStorage.setItem(k, v); } catch (e) {} }
  function newId() {
    try { if (window.crypto && crypto.randomUUID) return crypto.randomUUID(); } catch (e) {}
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      var r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16);
    });
  }
  var sessionId = sGet('tss_chat_sid');
  if (!sessionId) { sessionId = newId(); sSet('tss_chat_sid', sessionId); }
  var log = [];
  try { log = JSON.parse(sGet('tss_chat_log') || '[]') || []; } catch (e) { log = []; }
  function saveLog() { sSet('tss_chat_log', JSON.stringify(log.slice(-40))); }

  var mq = window.matchMedia ? window.matchMedia('(max-width: 640px)') : { matches: false };
  function isMobile() { return mq.matches; }

  /* ---------- Conner ---------- */
  var CONE_ID = 0;
  function cone(cls) {
    var g = 'tssConeGrad' + (CONE_ID++);
    return '<svg class="cone ' + (cls || '') + '" viewBox="0 0 100 116" aria-hidden="true">' +
      '<defs><linearGradient id="' + g + '" x1="0" x2="1" y1="0" y2="0">' +
      '<stop offset="0" stop-color="#e85a00"/><stop offset=".45" stop-color="#ff7d1a"/><stop offset="1" stop-color="#d94f00"/>' +
      '</linearGradient></defs>' +
      '<rect x="9" y="97" width="82" height="13" rx="4" fill="#26292e"/>' +
      '<rect x="9" y="97" width="82" height="4" rx="2" fill="#3a3f46"/>' +
      '<path d="M44 9 Q50 3 56 9 L84 98 L16 98 Z" fill="url(#' + g + ')"/>' +
      '<path d="M39.7 21 L60.3 21 L63 30 L37 30 Z" fill="#f4f6f8"/>' +
      '<path d="M22.7 80 L77.3 80 L80.3 90 L19.7 90 Z" fill="#f4f6f8"/>' +
      '<path d="M34 42.5 Q40 39.5 45 42" stroke="#7a2a00" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<path d="M55 42 Q60 39.5 66 42.5" stroke="#7a2a00" stroke-width="2" fill="none" stroke-linecap="round"/>' +
      '<g class="eye"><circle cx="40" cy="51" r="7" fill="#fff"/><circle cx="41" cy="52" r="3.8" fill="#1f2933"/><circle cx="42.4" cy="50.4" r="1.3" fill="#fff"/></g>' +
      '<g class="eye"><circle cx="60" cy="51" r="7" fill="#fff"/><circle cx="61" cy="52" r="3.8" fill="#1f2933"/><circle cx="62.4" cy="50.4" r="1.3" fill="#fff"/></g>' +
      '<ellipse cx="31.5" cy="63" rx="4.2" ry="2.6" fill="#ffb199" opacity=".8"/>' +
      '<ellipse cx="68.5" cy="63" rx="4.2" ry="2.6" fill="#ffb199" opacity=".8"/>' +
      '<g class="mouth"><path d="M40.5 62 Q50 75 59.5 62 Z" fill="#5b1d06"/><path d="M45 68 Q50 71.5 55 68 Q50 65.8 45 68 Z" fill="#ff8f86"/></g>' +
      '</svg>';
  }

  /* ---------- styles ---------- */
  var css = '' +
    ':host{all:initial}' +
    '*{box-sizing:border-box;margin:0;padding:0}' +
    '.wrap{--red:#b60606;--red-dark:#930404;--ink:#141619;--ink-2:#22252a;--steel:#5b6068;--muted:#8a9099;--line:#e8eaed;--soft:#f4f5f7;' +
      'font-family:"Archivo Variable","Archivo",system-ui,-apple-system,"Segoe UI",Roboto,Helvetica,Arial,sans-serif;color:var(--ink);font-size:14.5px;line-height:1.5;-webkit-font-smoothing:antialiased;-webkit-tap-highlight-color:transparent}' +
    'button,textarea{font-family:inherit}' +

    '.head-cone .eye,.launch-cone .eye{transform-box:fill-box;transform-origin:center;animation:blink 6s infinite}' +
    '.cone .mouth{transform-box:fill-box;transform-origin:50% 0}' +
    '.talking .mouth{animation:talk .22s ease-in-out infinite alternate}' +
    '@keyframes blink{0%,95%,100%{transform:scaleY(1)}97%{transform:scaleY(.1)}}' +
    '@keyframes talk{from{transform:scaleY(.35)}to{transform:scaleY(1.15)}}' +
    '@keyframes pop{from{opacity:0;transform:translateY(12px) scale(.985)}to{opacity:1;transform:none}}' +
    '@keyframes msg{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:none}}' +
    '@keyframes dot{0%,80%,100%{opacity:.3}40%{opacity:1}}' +
    '@keyframes ring{0%{box-shadow:0 0 0 0 rgba(60,207,110,.45)}70%{box-shadow:0 0 0 6px rgba(60,207,110,0)}100%{box-shadow:0 0 0 0 rgba(60,207,110,0)}}' +

    /* launcher: a quiet dark pill */
    '.launcher{position:fixed;right:24px;bottom:24px;height:56px;padding:0 20px 0 6px;display:flex;align-items:center;gap:11px;border:0;border-radius:999px;cursor:pointer;' +
      'background:var(--ink);color:#fff;box-shadow:0 1px 0 rgba(255,255,255,.08) inset,0 14px 34px -10px rgba(20,22,25,.55),0 2px 6px rgba(20,22,25,.18);z-index:2147483000;transition:transform .2s ease,background .2s ease}' +
    '.launcher:hover{transform:translateY(-2px);background:var(--ink-2)}' +
    '.launcher:focus-visible{outline:2px solid #f0c040;outline-offset:3px}' +
    '.lav{width:44px;height:44px;border-radius:50%;background:radial-gradient(circle at 50% 35%,#fff 0%,#eceef1 100%);display:grid;place-items:center;overflow:hidden;flex:none}' +
    '.lav .cone{width:30px;height:35px;margin-top:6px}' +
    '.ltx{font-size:15px;font-weight:600;font-variation-settings:"wght" 640;letter-spacing:-.01em;white-space:nowrap}' +
    '.lai{font-size:10px;font-weight:700;letter-spacing:.08em;padding:3px 7px;border-radius:6px;border:1px solid rgba(240,192,64,.7);color:#f0c040}' +
    '.launcher .x{display:none;width:20px;height:20px;stroke:#fff;stroke-width:2.2;fill:none}' +
    '.open .launcher{width:56px;padding:0;justify-content:center}' +
    '.open .launcher .lav,.open .launcher .ltx,.open .launcher .lai{display:none}.open .launcher .x{display:block}' +

    '.teaser{position:fixed;right:24px;bottom:92px;width:280px;background:#fff;color:var(--ink);border-radius:18px;padding:16px 38px 16px 18px;border:1px solid var(--line);' +
      'box-shadow:0 20px 44px -14px rgba(20,22,25,.3);font-size:14px;line-height:1.45;z-index:2147483000;cursor:pointer;animation:pop .35s ease both;color:var(--steel)}' +
    '.teaser b{display:block;font-size:15px;color:var(--ink);margin-bottom:4px;font-variation-settings:"wght" 680}' +
    '.teaser .tag{display:none}' +
    '.teaser .cta{display:inline-block;margin-top:10px;font-size:13.5px;font-weight:600;color:var(--red)}' +
    '.teaser .tx{position:absolute;top:8px;right:8px;width:26px;height:26px;border:0;background:none;color:var(--muted);font-size:18px;cursor:pointer;border-radius:50%}' +
    '.teaser .tx:hover{background:var(--soft);color:var(--ink)}' +
    '.open .teaser{display:none}' +
    ':host([data-lift]) .launcher{bottom:96px}' +
    ':host([data-lift]) .teaser{bottom:164px}' +
    ':host([data-quiet]) .teaser{display:none!important}' +
    ':host([data-lift]) .panel{bottom:166px;height:min(660px,calc(100vh - 190px))}' +

    '.backdrop{display:none}' +

    '.panel{position:fixed;right:24px;bottom:94px;width:400px;height:min(660px,calc(100vh - 120px));background:#fff;border-radius:22px;overflow:hidden;border:1px solid rgba(20,22,25,.08);' +
      'box-shadow:0 40px 80px -24px rgba(20,22,25,.4),0 8px 24px -8px rgba(20,22,25,.12);display:none;flex-direction:column;z-index:2147483001}' +
    '.open .panel{display:flex;animation:pop .3s cubic-bezier(.2,.8,.2,1) both}' +

    '.head{position:relative;background:var(--ink);color:#fff;padding:18px 16px 18px 18px;display:flex;align-items:center;gap:13px;flex:none}' +
    '.avatar{position:relative;width:46px;height:46px;border-radius:50%;background:radial-gradient(circle at 50% 35%,#fff 0%,#e9ebee 100%);display:grid;place-items:center;flex:none}' +
    '.avatar .cone{width:31px;height:36px;margin-top:6px}' +
    '.avatar:after{content:"";position:absolute;right:0;bottom:1px;width:11px;height:11px;border-radius:50%;background:#3ccf6e;border:2px solid var(--ink);animation:ring 2.4s infinite}' +
    '.who{flex:1;min-width:0}' +
    '.ai{display:inline-block;vertical-align:2px;margin-left:7px;font-size:9.5px;font-weight:700;letter-spacing:.08em;padding:2px 6px;border-radius:5px;border:1px solid rgba(240,192,64,.7);color:#f0c040}' +
    '.name{font-size:16.5px;font-weight:650;font-variation-settings:"wght" 680;letter-spacing:-.01em;line-height:1.2}' +
    '.sub{font-size:12.5px;color:rgba(255,255,255,.55);margin-top:3px}' +
    '.status{display:none}' +
    '.hbtn{width:34px;height:34px;border-radius:50%;border:0;background:transparent;color:rgba(255,255,255,.7);cursor:pointer;display:grid;place-items:center;flex:none;transition:background .2s,color .2s}' +
    '.hbtn:hover{background:rgba(255,255,255,.1);color:#fff}' +
    '.hbtn svg{width:18px;height:18px;stroke:currentColor;stroke-width:2.2;fill:none}' +

    '.msgs{flex:1;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;background:#fff;padding:22px 16px 12px;display:flex;flex-direction:column;gap:8px;scrollbar-width:thin;scrollbar-color:#d6d9dd transparent}' +
    '.row{display:flex;gap:9px;align-items:flex-end;animation:msg .22s ease both}' +
    '.row.restored{animation:none}' +
    '.row.user{justify-content:flex-end}' +
    '.row + .row:not(.grouped){margin-top:4px}' +
    '.mini{width:28px;height:28px;border-radius:50%;background:var(--soft);display:grid;place-items:center;flex:none;overflow:hidden}' +
    '.mini .cone{width:19px;height:22px;margin-top:4px}' +
    '.row.grouped .mini{visibility:hidden}' +
    '.bubble{max-width:82%;padding:11px 14px;border-radius:18px;font-size:14.5px;line-height:1.55;overflow-wrap:anywhere}' +
    '.bot .bubble{background:var(--soft);color:var(--ink);border-bottom-left-radius:6px}' +
    '.user .bubble{background:var(--ink);color:#fff;border-bottom-right-radius:6px}' +
    '.bubble p+p,.bubble p+ul,.bubble ul+p{margin-top:8px}' +
    '.bubble ul{padding-left:18px}.bubble li+li{margin-top:4px}' +
    '.bubble strong{font-weight:650}' +
    '.bubble a{color:var(--red);font-weight:600;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:3px}' +
    '.user .bubble a{color:#fff}' +
    '.typing .bubble{display:flex;gap:5px;padding:15px 16px}' +
    '.typing .bubble span{width:6px;height:6px;border-radius:50%;background:var(--steel);animation:dot 1.2s infinite}' +
    '.typing .bubble span:nth-child(2){animation-delay:.15s}.typing .bubble span:nth-child(3){animation-delay:.3s}' +
    '.chips{display:flex;flex-wrap:wrap;gap:7px;padding:8px 0 4px 37px}' +
    '.chip{border:1px solid var(--line);background:#fff;color:var(--ink);font-size:13px;font-weight:550;font-variation-settings:"wght" 580;padding:8px 13px;border-radius:999px;cursor:pointer;transition:border-color .2s,background .2s}' +
    '.chip:hover{border-color:var(--ink);background:var(--soft)}' +

    '.compose{margin:6px 14px 0;padding:6px 6px 6px 16px;border:1px solid var(--line);border-radius:999px;background:#fff;display:flex;gap:8px;align-items:flex-end;flex:none;transition:border-color .2s,box-shadow .2s}' +
    '.compose:focus-within{border-color:#c4c8ce;box-shadow:0 0 0 4px rgba(20,22,25,.05)}' +
    '.compose textarea{flex:1;resize:none;border:0;background:transparent;padding:9px 0;font-size:14.5px;color:var(--ink);line-height:1.4;max-height:110px;outline:none;-webkit-appearance:none;appearance:none}' +
    '.compose textarea::placeholder{color:var(--muted)}' +
    '.send{width:38px;height:38px;border-radius:50%;border:0;background:var(--red);color:#fff;cursor:pointer;display:grid;place-items:center;flex:none;transition:background .2s,opacity .2s}' +
    '.send:hover{background:var(--red-dark)}.send:disabled{opacity:.3;cursor:default;background:var(--ink)}' +
    '.send svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}' +
    '.foot{font-size:11.5px;color:var(--muted);text-align:center;padding:10px 14px 12px;background:#fff;flex:none}' +
    '.foot a{color:var(--steel);text-decoration:none;font-weight:600}.foot a:hover{color:var(--ink)}' +

    '@media (max-width:640px){' +
      '.launcher{right:16px;bottom:16px;height:54px;padding:0;width:54px;justify-content:center}' +
      '.launcher .ltx,.launcher .lai{display:none}' +
      '.lav{width:46px;height:46px}' +
      '.open .launcher{display:none}' +
      '.teaser{right:16px;bottom:82px;width:min(280px,calc(100vw - 32px))}' +
      '.backdrop{display:block;position:fixed;inset:0;background:rgba(20,22,25,.5);opacity:0;pointer-events:none;transition:opacity .25s ease;z-index:2147483000}' +
      '.open .backdrop{opacity:1;pointer-events:auto}' +
      '.panel{display:flex;left:0;right:0;bottom:0;width:100%;height:85vh;border-radius:22px 22px 0 0;border:0;box-shadow:0 -10px 40px rgba(20,22,25,.25);' +
        'transform:translate3d(0,105%,0);visibility:hidden;transition:transform .3s cubic-bezier(.2,.8,.2,1),visibility 0s linear .3s;will-change:transform}' +
      '.open .panel{animation:none;transform:translate3d(0,0,0);visibility:visible;transition:transform .3s cubic-bezier(.2,.8,.2,1),visibility 0s}' +
      '.head{padding:20px 14px 16px 16px}' +
      '.head:before{content:"";position:absolute;top:7px;left:50%;width:36px;height:4px;margin-left:-18px;border-radius:2px;background:rgba(255,255,255,.25)}' +
      '.msgs{padding:18px 12px 10px}' +
      '.bubble{max-width:86%;font-size:15px}' +
      '.chip{font-size:14px;padding:9px 14px}' +
      '.compose{margin:6px 10px 0}' +
      '.compose textarea{font-size:16px}' +
      '.foot{padding-bottom:calc(10px + env(safe-area-inset-bottom))}' +
      '.kb .foot{display:none}.kb .compose{margin-bottom:8px}' +
    '}' +
    '@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}';

  /* ---------- build ---------- */
  var host = document.createElement('div');
  host.id = 'tss-chat-assistant';
  document.body.appendChild(host);
  var root = host.attachShadow ? host.attachShadow({ mode: 'open' }) : host;

  root.innerHTML = '<style>' + css + '</style>' +
    '<div class="wrap">' +
      '<div class="teaser" role="button" tabindex="0"><b>Hi, I\'m ' + BOT_NAME + '<span class="tag">AI</span></b>Ask about equipment, rentals, lane closures or a quote.<br><span class="cta">Start a chat &rarr;</span><button class="tx" aria-label="Dismiss">&times;</button></div>' +
      '<div class="backdrop"></div>' +
      '<section class="panel" role="dialog" aria-label="Chat with ' + BOT_NAME + '">' +
        '<header class="head">' +
          '<div class="avatar">' + cone('head-cone') + '</div>' +
          '<div class="who"><div class="name">' + BOT_NAME + ' <span class="ai">AI</span></div><div class="sub">TSS AI assistant &middot; Replies in seconds</div>' +
          '<div class="status"><i></i>Online now &middot; Instant answers</div></div>' +
          '<button class="hbtn close" aria-label="Minimize chat"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
        '</header>' +
        '<div class="msgs" aria-live="polite"></div>' +
        '<form class="compose"><textarea rows="1" placeholder="Ask about products, rentals or a quote..." aria-label="Message" enterkeyhint="send"></textarea>' +
          '<button class="send" type="submit" aria-label="Send" disabled><svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button></form>' +
        '<div class="foot">Prefer a person? Call <a href="tel:+19085614800">' + PHONE + '</a></div>' +
      '</section>' +
      '<button class="launcher" aria-label="Chat with ' + BOT_NAME + '"><span class="lav">' + cone('launch-cone') + '</span><span class="ltx">Ask ' + BOT_NAME + '</span><span class="lai">AI</span>' +
        '<svg class="x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
    '</div>';

  var $ = function (s) { return root.querySelector(s); };
  var wrap = $('.wrap'), panel = $('.panel'), msgs = $('.msgs'), ta = $('textarea'), sendBtn = $('.send'), headCone = $('.head-cone');
  var started = false, busy = false, talkTimer = null;
  ta.placeholder = isMobile() ? 'Type a message...' : 'Ask about products, rentals or a quote...';

  /* ---------- text rendering ---------- */
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function inline(s) {
    s = esc(s);
    s = s.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
    s = s.replace(/(^|[\s(])(https?:\/\/[^\s<)]+)/g, '$1<a href="$2" target="_blank" rel="noopener">$2</a>');
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    return s;
  }
  function md(text) {
    var lines = String(text || '').split(/\r?\n/), out = '', list = null, para = [];
    function flushPara() { if (para.length) { out += '<p>' + para.join('<br>') + '</p>'; para = []; } }
    function flushList() { if (list) { out += '<ul>' + list.join('') + '</ul>'; list = null; } }
    lines.forEach(function (l) {
      var m = l.match(/^\s*(?:[-*•]|\d+[.)])\s+(.*)$/);
      if (m) { flushPara(); (list = list || []).push('<li>' + inline(m[1]) + '</li>'); }
      else if (!l.trim()) { flushPara(); flushList(); }
      else { flushList(); para.push(inline(l)); }
    });
    flushPara(); flushList();
    return out;
  }

  /* ---------- messages ---------- */
  function talk(ms) {
    headCone.classList.add('talking');
    clearTimeout(talkTimer);
    if (ms) talkTimer = setTimeout(function () { headCone.classList.remove('talking'); }, ms);
  }
  function scroll() { msgs.scrollTop = msgs.scrollHeight; }
  function addMsg(who, text, restored) {
    var last = msgs.lastElementChild;
    var cont = last && last.classList.contains('row') && last.classList.contains(who) && !last.classList.contains('typing');
    if (cont) last.classList.add('grouped');
    var row = document.createElement('div');
    row.className = 'row ' + who + (restored ? ' restored' : '');
    row.innerHTML = (who === 'bot' ? '<div class="mini">' + cone() + '</div>' : '') +
      '<div class="bubble">' + (who === 'bot' ? md(text) : esc(text).replace(/\n/g, '<br>')) + '</div>';
    msgs.appendChild(row);
    if (!restored) { log.push({ w: who, t: text }); saveLog(); }
    scroll();
    return row;
  }
  function addChips() {
    var c = document.createElement('div');
    c.className = 'chips';
    CHIPS.forEach(function (t) {
      var b = document.createElement('button');
      b.type = 'button'; b.className = 'chip'; b.textContent = t;
      b.onclick = function () { send(t); };
      c.appendChild(b);
    });
    msgs.appendChild(c); scroll();
  }
  function showTyping() {
    var row = document.createElement('div');
    row.className = 'row bot typing';
    row.innerHTML = '<div class="mini">' + cone('talking') + '</div><div class="bubble"><span></span><span></span><span></span></div>';
    msgs.appendChild(row); scroll();
    return row;
  }
  function post(body) {
    body.sessionId = sessionId;
    return fetch(WEBHOOK, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.text(); })
      .then(function (t) { try { return JSON.parse(t); } catch (e) { return { output: t }; } });
  }
  function replyText(d) {
    if (Array.isArray(d)) d = d[0] || {};
    return (d && (d.output || d.text || d.message || (d.data && d.data.output))) || '';
  }

  function welcome(i) {
    i = i || 0;
    if (i >= WELCOME.length) { addChips(); return; }
    talk(900);
    setTimeout(function () { addMsg('bot', WELCOME[i]); welcome(i + 1); }, i ? 650 : 250);
  }
  function start() {
    if (started) return;
    started = true;
    if (!log.length) return welcome();
    log.forEach(function (m) { addMsg(m.w, m.t, true); });
    var userSpoke = log.some(function (m) { return m.w === 'user'; });
    if (!userSpoke) addChips();
    scroll();
  }

  function send(text) {
    text = (text || '').trim();
    if (!text || busy) return;
    busy = true;
    var chips = root.querySelector('.chips'); if (chips) chips.remove();
    addMsg('user', text);
    ta.value = ''; resize(); sendBtn.disabled = true;
    var typing = showTyping();
    talk();
    post({ action: 'sendMessage', chatInput: text }).then(function (d) {
      typing.remove();
      var out = replyText(d) || "Sorry, I didn't catch that. Could you rephrase?";
      addMsg('bot', out);
      talk(Math.min(4000, 600 + out.length * 18));
    }).catch(function () {
      typing.remove();
      addMsg('bot', "Sorry, I'm having trouble connecting right now. Please call " + PHONE + ' or email ' + EMAIL + '.');
      talk(1500);
    }).then(function () {
      busy = false; sendBtn.disabled = !ta.value.trim();
      if (!isMobile()) ta.focus();
    });
  }
  function resize() { ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight, 110) + 'px'; }

  /* ---------- phone: keep the sheet above the keyboard, stop the page scrolling behind ---------- */
  var locked = false, lockY = 0, saved = null;
  function lockPage() {
    if (locked || !isMobile()) return;
    locked = true;
    lockY = window.pageYOffset || document.documentElement.scrollTop || 0;
    var b = document.body.style;
    saved = { position: b.position, top: b.top, left: b.left, right: b.right, width: b.width, overflow: b.overflow };
    b.position = 'fixed'; b.top = (-lockY) + 'px'; b.left = '0'; b.right = '0'; b.width = '100%'; b.overflow = 'hidden';
  }
  function unlockPage() {
    if (!locked) return;
    locked = false;
    var b = document.body.style;
    b.position = saved.position; b.top = saved.top; b.left = saved.left; b.right = saved.right; b.width = saved.width; b.overflow = saved.overflow;
    window.scrollTo(0, lockY);
  }
  var fitFrame = null;
  function fit() {
    if (fitFrame) return;
    fitFrame = requestAnimationFrame(function () {
      fitFrame = null;
      if (!isMobile() || !wrap.classList.contains('open')) {
        panel.style.height = ''; panel.style.bottom = ''; wrap.classList.remove('kb');
        return;
      }
      var vv = window.visualViewport;
      var ih = window.innerHeight;
      var vh = vv ? vv.height : ih;
      var top = vv ? vv.offsetTop : 0;
      var keyboard = ih - vh > 120;
      wrap.classList.toggle('kb', keyboard);
      panel.style.height = Math.round(keyboard ? vh : vh * 0.85) + 'px';
      panel.style.bottom = Math.max(0, Math.round(ih - vh - top)) + 'px';
      scroll();
    });
  }
  if (window.visualViewport) {
    window.visualViewport.addEventListener('resize', fit);
    window.visualViewport.addEventListener('scroll', fit);
  }
  window.addEventListener('resize', fit);
  window.addEventListener('orientationchange', fit);
  ta.addEventListener('focus', function () { setTimeout(fit, 50); setTimeout(fit, 350); });
  ta.addEventListener('blur', function () { setTimeout(fit, 50); setTimeout(fit, 350); });

  /* ---------- open / close ---------- */
  function open() {
    wrap.classList.add('open');
    sSet('tss_chat_open', '1');
    hideTeaser();
    lockPage();
    fit();
    start();
    if (!isMobile()) setTimeout(function () { ta.focus(); }, 250);
  }
  function close() {
    wrap.classList.remove('open', 'kb');
    sSet('tss_chat_open', '0');
    ta.blur();
    unlockPage();
    fit();
  }
  function hideTeaser() { var t = $('.teaser'); if (t) t.remove(); sSet('tss_chat_teaser', '1'); }

  $('.launcher').onclick = function () { wrap.classList.contains('open') ? close() : open(); };
  $('.close').onclick = close;
  $('.backdrop').onclick = close;
  $('.compose').onsubmit = function (e) { e.preventDefault(); send(ta.value); };
  ta.addEventListener('input', function () { resize(); sendBtn.disabled = busy || !ta.value.trim(); });
  ta.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(ta.value); } });
  root.addEventListener('keydown', function (e) { if (e.key === 'Escape' && wrap.classList.contains('open')) close(); });
  if (mq.addEventListener) mq.addEventListener('change', function () { if (wrap.classList.contains('open')) { isMobile() ? lockPage() : unlockPage(); } fit(); });

  var teaser = $('.teaser');
  teaser.style.display = 'none';
  teaser.onclick = function (e) { if (e.target.classList.contains('tx')) { e.stopPropagation(); hideTeaser(); return; } open(); };

  /* returning to another page mid-visit: on desktop reopen the chat if it was open */
  if (sGet('tss_chat_open') === '1' && log.length && !isMobile()) {
    open();
  } else if (!sGet('tss_chat_teaser') && !log.length) {
    setTimeout(function () {
      if (wrap.classList.contains('open') || !$('.teaser')) return;
      teaser.style.display = '';
      var lc = $('.launch-cone'); lc.classList.add('talking');
      setTimeout(function () { lc.classList.remove('talking'); }, 1600);
    }, 2500);
  }

  /* public API for site tools: TSSChat.open(), TSSChat.ask("question") */
  window.TSSChat = {
    open: function () { if (!wrap.classList.contains('open')) open(); },
    ask: function (text) { if (!wrap.classList.contains('open')) open(); setTimeout(function () { send(text); }, 400); }
  };
})();
