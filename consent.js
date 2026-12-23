/* Cookie consent + Google Analytics 4. GA loads only after the visitor allows it.
   <script defer src="consent.js" data-ga="G-XXXXXXXXXX" data-host="example.com" data-privacy="privacy.html"></script>
   No valid data-ga: nothing is shown and nothing loads. Off the real domain the banner works, but GA does not load.
   Languages: he, en, de, uk (from <html lang>). The choice is kept in localStorage and can be changed from the footer. */
(function () {
  var me = document.currentScript, GA = me.getAttribute('data-ga') || '';
  if (!/^G-[A-Z0-9]{6,12}$/.test(GA)) return;
  var HOST = me.getAttribute('data-host'), PRIVACY = me.getAttribute('data-privacy') || 'privacy.html', KEY = 'site-consent';
  var T = {
    he: ['עוגיות באתר', 'אנחנו רוצים להשתמש ב-Google Analytics כדי להבין איך משתמשים באתר ולשפר אותו. זה קורה רק אם תאשרו.', 'מדיניות הפרטיות', 'אישור', 'דחייה', 'הגדרות עוגיות'],
    en: ['Cookies on this website', 'We would like to use Google Analytics to understand how this website is used and to improve it. This happens only if you agree. You can change your choice at any time under “Cookie settings”.', 'Privacy Policy', 'Accept', 'Decline', 'Cookie settings'],
    de: ['Cookies auf dieser Website', 'Wir möchten Google Analytics nutzen, um zu verstehen, wie diese Website genutzt wird, und sie zu verbessern. Das geschieht nur mit Ihrer Einwilligung. Sie können Ihre Auswahl jederzeit unter „Cookie-Einstellungen“ ändern.', 'Datenschutz', 'Akzeptieren', 'Ablehnen', 'Cookie-Einstellungen'],
    uk: ['Файли cookie на цьому сайті', 'Ми хотіли б використовувати Google Analytics, щоб розуміти, як користуються сайтом, і покращувати його. Це відбувається лише за вашою згодою. Свій вибір можна будь-коли змінити в «Налаштуваннях cookie».', 'Політика конфіденційності', 'Прийняти', 'Відхилити', 'Налаштування cookie']
  };
  var t = T[(document.documentElement.lang || 'he').slice(0, 2)] || T.en, box = null, opener = null, loaded = false;

  function read() { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } }
  function clearCookies() {
    var h = location.hostname.replace(/^www\./, '');
    document.cookie.split(';').forEach(function (c) {
      var n = c.split('=')[0].trim();
      if (/^_ga/.test(n)) ['', ';domain=' + h, ';domain=.' + h].forEach(function (d) { document.cookie = n + '=;max-age=0;path=/' + d; });
    });
  }
  function apply(c) {
    var ok = !!(c && c.analytics), live = location.hostname.replace(/^www\./, '') === HOST;
    window['ga-disable-' + GA] = !ok;
    if (!ok) { if (c) clearCookies(); return; }
    if (loaded || !live) return;
    loaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', GA, { allow_google_signals: false, allow_ad_personalization_signals: false });
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA;
    document.head.appendChild(s);
  }
  function choose(ok) {
    var c = { v: 1, analytics: ok, time: new Date().toISOString() };
    try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {}
    apply(c);
    box.remove(); box = null;
    if (opener) { opener.focus(); opener = null; }
  }
  function button(text, ok) {
    var b = document.createElement('button');
    b.type = 'button'; b.className = 'ck__btn'; b.textContent = text;
    b.addEventListener('click', function () { choose(ok); });
    return b;
  }
  function open(focus) {
    if (box) return;
    box = document.createElement('section');
    box.className = 'ck';
    box.setAttribute('aria-labelledby', 'ck-title');
    var h = document.createElement('h2'), p = document.createElement('p'), a = document.createElement('a'), row = document.createElement('div');
    h.id = 'ck-title'; h.className = 'ck__title'; h.textContent = t[0];
    p.className = 'ck__text'; p.textContent = t[1] + ' ';
    a.href = PRIVACY; a.textContent = t[2]; p.appendChild(a);
    row.className = 'ck__row'; row.appendChild(button(t[3], true)); row.appendChild(button(t[4], false));
    box.appendChild(h); box.appendChild(p); box.appendChild(row);
    document.body.appendChild(box);
    if (focus) row.firstChild.focus();
  }
  function footerLink() {
    var links = document.querySelectorAll('footer a[href$="privacy.html"], [class*="footer"] a[href$="privacy.html"]'), a = links[links.length - 1], b = document.createElement('button');
    b.type = 'button'; b.textContent = t[5]; b.className = 'ck__open' + (a && a.className ? ' ' + a.className : '');
    b.addEventListener('click', function () { opener = b; open(true); });
    if (a && a.parentElement.tagName === 'LI') {
      var li = document.createElement('li');
      li.className = a.parentElement.className; li.appendChild(b);
      a.parentElement.insertAdjacentElement('afterend', li);
    } else if (a) a.insertAdjacentElement('afterend', b);
    else (document.querySelector('main') || document.body).appendChild(b);
  }
  var css = document.createElement('style');
  css.textContent =
    '.ck{position:fixed;z-index:110;bottom:20px;left:0;right:0;margin-inline:auto;box-sizing:border-box;width:min(560px,calc(100vw - 180px));padding:18px 20px;border-radius:16px;border:1px solid #c3ccd8;background:#fff;color:#0f2244;box-shadow:0 24px 60px -20px rgba(15,34,68,.5);font-family:inherit;text-align:start}' +
    '.ck__title{margin:0 0 6px;font-size:18px;line-height:1.3;font-weight:700;color:#0f2244}' +
    '.ck__text{margin:0 0 14px;font-size:15px;line-height:1.55;color:#2c3a52}.ck__text a{color:#1f56a8;text-decoration:underline}' +
    '.ck__row{display:grid;grid-template-columns:1fr 1fr;gap:10px}' +
    '.ck__btn{min-height:46px;padding:8px 14px;border:0;border-radius:10px;background:#0f2244;color:#fff;font:inherit;font-size:16px;font-weight:700;cursor:pointer}.ck__btn:hover{background:#1f56a8}' +
    '.ck__btn:focus-visible,.ck a:focus-visible{outline:3px solid #1f56a8;outline-offset:3px}' +
    '.ck__open{padding:0;border:0;background:none;font:inherit;color:inherit;text-align:start;cursor:pointer;min-height:24px}.ck__open:hover{text-decoration:underline}' +
    '@media(max-width:767px){.ck{width:calc(100vw - 24px);bottom:84px;padding:14px 16px}.ck__title{font-size:17px}.ck__text{font-size:14.5px;margin-bottom:12px}}' +
    '@media(max-height:480px){.ck{bottom:8px}}';
  document.head.appendChild(css);
  function start() { footerLink(); var c = read(); apply(c); if (!c) open(false); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
