(function() {
  'use strict';

  /* ─── CONFIG ─── */
  const RAW_URL = 'https://gist.githubusercontent.com/cleitongbr/7e8bf89ddeab2d14a0988142d17a7ff9/raw/gistfile1.txt';

  const PROXIES = [
    u => 'https://api.allorigins.win/raw?url=' + encodeURIComponent(u),
    u => 'https://corsproxy.io/?' + encodeURIComponent(u)
  ];

  /* ─── PAGES ─── */
  const PAGES = {
    social: 'page/Social.html',
    sites:  'page/Sites.html',
    config: 'page/Config.html'
  };

  /* ─── ICONS ─── */
  const ICONS = {
    sun: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
    moon: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    x: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M18 6L6 18M6 6l12 12"/></svg>',
    lock: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>',
    unlock: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/></svg>',
    bell: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>',
    check: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
    arrow: '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>'
  };

  /* ─── I18N ─── */
  const i18n = {
    pt: {
      menu:'Menu', social:'Meu Social', sites:'Sites', config:'Configurações',
      saved_cookie:'Configurações salvas em cookies',
      social_title:'Meu <span class="hl-orange">Social</span>',
      social_desc:'Links para minhas redes.',
      config_title:'Configurações', config_desc:'Preferências salvas em cookies no seu navegador.',
      refresh:'Atualizar', loading:'Carregando…',
      error_title:'Não foi possível carregar',
      error_network:'Sem conexão com a internet.',
      error_network_detail:'Verifique sua conexão de rede e tente novamente.',
      error_cors:'O servidor bloqueou a solicitação (política CORS).',
      error_cors_detail:'O servidor não permite requisições diretas do navegador. Tente novamente ou acesse o link manualmente.',
      error_empty:'Resposta vazia do servidor.', error_empty_detail:'O servidor retornou conteúdo vazio. Tente novamente.',
      error_http:'Erro HTTP do servidor.', error_generic:'Ocorreu um erro ao carregar o conteúdo.',
      theme:'Tema', theme_desc:'Escolha entre modo escuro e claro.', dark:'Escuro', light:'Claro',
      language:'Idioma', language_desc:'Escolha o idioma da interface.',
      unlock_btn:'Liberar', unlock_btn_sub:'Inscrever',
      unlock_state_locked:'Bloqueado', unlock_state_unlocked:'Liberado',
      modal_wait:'Aguarde para liberar', modal_sub:'Inscrever no canal',
      modal_checking:'Verificando inscrição...', modal_ready:'Link liberado!',
      modal_open:'Abrir link', modal_subscribed:'Inscrito',
      open:'Abrir',
      info:'Info', info_title:'Informações',
      info_updated:'Atualizado',
      info_ago:'atrás',
      info_today:'hoje',
      connected:'conectado com sucesso'
    },
    en: {
      menu:'Menu', social:'My Social', sites:'Sites', config:'Settings',
      saved_cookie:'Settings saved in cookies',
      social_title:'My <span class="hl-orange">Social</span>',
      social_desc:'Links to my networks.',
      config_title:'Settings', config_desc:'Preferences saved in cookies in your browser.',
      refresh:'Refresh', loading:'Loading…',
      error_title:'Could not load',
      error_network:'No internet connection.',
      error_network_detail:'Check your network connection and try again.',
      error_cors:'The server blocked the request (CORS policy).',
      error_cors_detail:'The server does not allow direct browser requests. Try again or access the link manually.',
      error_empty:'Empty server response.', error_empty_detail:'The server returned empty content. Try again.',
      error_http:'Server HTTP error.', error_generic:'An error occurred while loading content.',
      theme:'Theme', theme_desc:'Choose between dark and light mode.', dark:'Dark', light:'Light',
      language:'Language', language_desc:'Choose the interface language.',
      unlock_btn:'Unlock', unlock_btn_sub:'Subscribe',
      unlock_state_locked:'Locked', unlock_state_unlocked:'Unlocked',
      modal_wait:'Wait to unlock', modal_sub:'Subscribe to channel',
      modal_checking:'Checking subscription...', modal_ready:'Link unlocked!',
      modal_open:'Open link', modal_subscribed:'Subscribed',
      open:'Open',
      info:'Info', info_title:'Information',
      info_updated:'Updated',
      info_ago:'ago',
      info_today:'today',
      connected:'connected successfully'
    }
  };

  /* ─── SOCIALS ─── */
  const SOCIALS = [
    { name:'YouTube', desc:'Nothing vids.', url:'https://www.youtube.com/@cleitongbr', icon:'youtube' },
    { name:'Instagram', desc:'No profile, no Reels.', url:'https://www.instagram.com/cleitongbr', icon:'instagram' },
    { name:'GitHub', desc:'Just free websites lol.', url:'https://github.com/cleitongbr', icon:'github' },
    { name:'Discord', desc:'Join the community.', url:'#', icon:'discord' },
    { name:'Telegram', desc:"I'm quitting.", url:'https://t.me/Cleitongbr', icon:'telegram' },
    { name:'Roblox Profile', desc:'Check my games & creations.', url:'https://www.roblox.com/pt/users/4177549347/profile', icon:'roblox' },
    { name:'Roblox Group', desc:'Exclusive content & events.', url:'https://www.roblox.com/pt/communities/316494174/ByCleit#!/about', icon:'roblox' },
    { name:'TikTok', desc:'Follow me! ty.', url:'https://www.tiktok.com/@cleitgbr', icon:'tiktok' },
    { name:'Reddit', desc:'Just nothing.', url:'https://www.reddit.com/user/cleitongbr/', icon:'reddit' },
    { name:'Twitter (X)', desc:"Don't talk to me.", url:'https://x.com/cleitongbr_', icon:'x' },
    { name:'Bluesky', desc:'Find me on Bluesky.', url:'https://bsky.app/profile/cleitongbr.bsky.social', icon:'bluesky' },
    { name:'Donate (Pix)', desc:'Support my work via Pix.', url:'https://pixgg.com/cleitongbr', icon:'pix' }
  ];

  /* ─── COOKIES ─── */
  function setCookie(n,v,d){d=d||365;const dt=new Date();dt.setTime(dt.getTime()+d*864e5);document.cookie=n+'='+encodeURIComponent(v)+';expires='+dt.toUTCString()+';path=/;SameSite=Lax'}
  function getCookie(n){const m=document.cookie.match(new RegExp('(?:^|; )'+n+'=([^;]*)'));return m?decodeURIComponent(m[1]):null}

  /* ═══════════ LINK CRYPTO (XOR + base64 URL-safe) ═══════════ */
  const LINK_KEY = 'CleitonGbr#2026@SiteKey$v1';

  function xorBytes(bytes, keyBytes) {
    const out = new Uint8Array(bytes.length);
    for (let i = 0; i < bytes.length; i++) {
      out[i] = bytes[i] ^ keyBytes[i % keyBytes.length];
    }
    return out;
  }

  function encryptLink(url) {
    const urlBytes = new TextEncoder().encode(url);
    const keyBytes = new TextEncoder().encode(LINK_KEY);
    const enc = xorBytes(urlBytes, keyBytes);
    let bin = '';
    for (let i = 0; i < enc.length; i++) bin += String.fromCharCode(enc[i]);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function decryptLink(enc) {
    try {
      let b64 = enc.replace(/-/g, '+').replace(/_/g, '/');
      while (b64.length % 4) b64 += '=';
      const bin = atob(b64);
      const bytes = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      const keyBytes = new TextEncoder().encode(LINK_KEY);
      const dec = xorBytes(bytes, keyBytes);
      return new TextDecoder().decode(dec);
    } catch (e) {
      return null;
    }
  }

  function decryptAttrs(root) {
    const ATTRS = ['href', 'src', 'data-url', 'data-channel', 'data-video'];
    ATTRS.forEach(attr => {
      root.querySelectorAll('[' + attr + '^="enc:" i]').forEach(el => {
        const raw = el.getAttribute(attr);
        const enc = raw.slice(4);
        const real = decryptLink(enc);
        if (real) {
          el.setAttribute(attr, real);
          if (attr === 'href' && el.tagName === 'A') {
            if (!el.hasAttribute('target')) el.setAttribute('target', '_blank');
            if (!el.hasAttribute('rel'))    el.setAttribute('rel', 'noopener');
          }
        } else {
          console.warn('[decrypt] falhou:', raw);
          el.removeAttribute(attr);
        }
      });
    });
  }

  window.encLink  = (url) => 'enc:' + encryptLink(url);
  window.encLinks = (urls) => urls.map(u => 'enc:' + encryptLink(u));

  /* ─── REFS ─── */
  const menuBtn    = document.getElementById('menuBtn');
  const menuClose  = document.getElementById('menuClose');
  const sidebar    = document.getElementById('sidebar');
  const overlay    = document.getElementById('overlay');
  const themeBtn   = document.getElementById('themeBtn');
  const langBtn    = document.getElementById('langBtn');
  const progress   = document.getElementById('progress');
  const pageContent = document.getElementById('pageContent');
  const lockerModal = document.getElementById('lockerModal');
  const lockerModalBody = document.getElementById('lockerModalBody');
  const toastEl    = document.getElementById('toast');

  /* ─── STATE ─── */
  let currentView = 'social';
  let lastRawHtml = '';
  let cachedSitesHtml = null;
  let updateDate = null;
  let theme = getCookie('theme') || 'dark';
  let lang  = getCookie('lang')  || 'pt';

  /* ═══════════ TOKEN ROTATIVO (1s, sem reload) ═══════════ */
  const TOKEN_KEY = 'ct_token';
  const TOKEN_LEN = 48;
  const TOKEN_ROTATE_MS = 180;

  let tokenTimer = null;
  let tokenPaused = false;

  function randomToken(len = TOKEN_LEN) {
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
    let out = '';
    if (window.crypto && crypto.getRandomValues) {
      const arr = new Uint32Array(len);
      crypto.getRandomValues(arr);
      for (let i = 0; i < len; i++) out += chars[arr[i] % chars.length];
    } else {
      for (let i = 0; i < len; i++) out += chars[Math.floor(Math.random() * chars.length)];
    }
    return out;
  }

  function isValidToken(t) {
    return typeof t === 'string' && t.length === TOKEN_LEN && /^[a-z0-9]+$/.test(t);
  }

  function currentToken() {
    return sessionStorage.getItem(TOKEN_KEY) || '';
  }

  function writeTokenToUrl(token) {
    const url = new URL(location.href);
    url.searchParams.set('t', token);
    history.replaceState(history.state, '', url);
  }

  function rotateToken() {
    if (lockerModal && lockerModal.classList.contains('open')) return;
    const t = randomToken();
    sessionStorage.setItem(TOKEN_KEY, t);
    writeTokenToUrl(t);
  }

  function resolveToken() {
    const url = new URL(location.href);
    let t = url.searchParams.get('t');

    if (isValidToken(t)) {
      sessionStorage.setItem(TOKEN_KEY, t);
      return t;
    }

    t = sessionStorage.getItem(TOKEN_KEY);
    if (isValidToken(t)) {
      writeTokenToUrl(t);
      return t;
    }

    t = randomToken();
    sessionStorage.setItem(TOKEN_KEY, t);
    writeTokenToUrl(t);
    return t;
  }

  function startTokenRotation() {
    stopTokenRotation();
    tokenTimer = setInterval(() => {
      if (tokenPaused) return;
      rotateToken();
    }, TOKEN_ROTATE_MS);
  }

  function stopTokenRotation() {
    if (tokenTimer) {
      clearInterval(tokenTimer);
      tokenTimer = null;
    }
  }

  document.addEventListener('visibilitychange', () => {
    tokenPaused = document.hidden;
    if (!document.hidden) rotateToken();
  });

  window.addEventListener('pagehide', stopTokenRotation);
  window.addEventListener('beforeunload', stopTokenRotation);

  /* ─── PARSE DATA DO RAW ─── */
  function parseUpdateDate(html){
    if (!html) return null;
    const m = html.match(/<!--\s*updated\s*:\s*([0-9T:\-Z.+]+)\s*-->/i);
    if (!m) return null;
    const d = new Date(m[1]);
    return isNaN(d.getTime()) ? null : d;
  }

  function formatDate(d){
    if (!d) return '';
    const pad = n => String(n).padStart(2, '0');
    return pad(d.getDate()) + '/' + pad(d.getMonth() + 1) + '/' + d.getFullYear() +
           ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  }

  function getRelativeTime(){
    if (!updateDate) return '';
    const now = new Date();
    const diffMs = now.getTime() - updateDate.getTime();
    if (diffMs < 0) return i18n[lang].info_today;
    const mins = Math.floor(diffMs / 60000);
    if (mins < 1)  return i18n[lang].info_today;
    if (mins < 60) return mins + ' min ' + i18n[lang].info_ago;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return hours + ' hour ' + i18n[lang].info_ago;
    const days = Math.floor(hours / 24);
    if (days === 0) return i18n[lang].info_today;
    if (days === 1) return '1 day ' + i18n[lang].info_ago;
    if (days < 30)  return days + ' day ' + i18n[lang].info_ago;
    const months = Math.floor(days / 30);
    if (months === 1) return '1 month ' + i18n[lang].info_ago;
    if (months < 12)  return months + ' month ' + i18n[lang].info_ago;
    const years = Math.floor(months / 12);
    return years + ' year ' + i18n[lang].info_ago;
  }

  /* ─── THEME ─── */
  function applyTheme(t){
    theme = t;
    document.documentElement.setAttribute('data-theme', t);
    setCookie('theme', t);
    themeBtn.innerHTML = t === 'dark' ? ICONS.sun : ICONS.moon;
    document.querySelectorAll('[data-theme-set]').forEach(b =>
      b.classList.toggle('active', b.dataset.themeSet === t));
  }
  themeBtn.addEventListener('click', () => applyTheme(theme === 'dark' ? 'light' : 'dark'));

  /* ─── LANG ─── */
  function applyLang(l){
    lang = l;
    document.documentElement.lang = l === 'pt' ? 'pt-BR' : 'en';
    setCookie('lang', l);
    langBtn.textContent = l === 'pt' ? 'EN' : 'PT';

    document.querySelectorAll('[data-i18n]').forEach(el => {
      const k = el.getAttribute('data-i18n');
      if (i18n[l] && i18n[l][k] !== undefined) el.textContent = i18n[l][k];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(el => {
      const k = el.getAttribute('data-i18n-html');
      if (i18n[l] && i18n[l][k] !== undefined) el.innerHTML = i18n[l][k];
    });
    document.querySelectorAll('[data-lang-set]').forEach(b =>
      b.classList.toggle('active', b.dataset.langSet === l));

    renderSocials();
  }
  langBtn.addEventListener('click', () => applyLang(lang === 'pt' ? 'en' : 'pt'));

  /* ─── SIDEBAR ─── */
  function openMenu(){sidebar.classList.add('open');overlay.classList.add('open');menuBtn.classList.add('active');menuBtn.setAttribute('aria-expanded','true');sidebar.setAttribute('aria-hidden','false')}
  function closeMenu(){sidebar.classList.remove('open');overlay.classList.remove('open');menuBtn.classList.remove('active');menuBtn.setAttribute('aria-expanded','false');sidebar.setAttribute('aria-hidden','true')}
  menuBtn.addEventListener('click', () => sidebar.classList.contains('open') ? closeMenu() : openMenu());
  menuClose.addEventListener('click', closeMenu);
  overlay.addEventListener('click', closeMenu);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && sidebar.classList.contains('open')) closeMenu();
  });

  /* ─── ROUTER SEM RELOAD ─── */
  function buildUrl(view) {
    const url = new URL(location.href);
    const t = currentToken() || resolveToken();
    url.searchParams.set('t', t);
    if (view && view !== 'social') url.searchParams.set('v', view);
    else url.searchParams.delete('v');
    return url;
  }

  function navigate(view, { push = true } = {}) {
    if (!PAGES[view]) return;
    if (push) {
      history.pushState({ view }, '', buildUrl(view));
    }
    renderView(view);
  }

  async function renderView(name) {
    if (!PAGES[name]) return;
    closeMenu();
    closeModal();
    hideToast();
    currentView = name;

    document.querySelectorAll('.sidebar__item').forEach(i =>
      i.classList.toggle('active', i.dataset.view === name));

    try {
      const res = await fetch(PAGES[name], { cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      pageContent.innerHTML = await res.text();
    } catch (err) {
      pageContent.innerHTML =
        '<div class="sites-state sites-state--error">' +
          '<h2>' + i18n[lang].error_title + '</h2>' +
          '<p>' + i18n[lang].error_generic + ' [' + err.message + ']</p>' +
        '</div>';
      return;
    }

    applyLang(lang);
    applyTheme(theme);

    if (name === 'social') renderSocials();
    if (name === 'sites')  setupSitesView();

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  window.addEventListener('popstate', (e) => {
    const view = (e.state && e.state.view) ||
                 new URL(location.href).searchParams.get('v') ||
                 'social';
    renderView(view);
  });

  /* ─── DELEGATION ─── */
  document.addEventListener('click', e => {
    const tBtn = e.target.closest('[data-theme-set]');
    if (tBtn) { applyTheme(tBtn.dataset.themeSet); return; }
    const lBtn = e.target.closest('[data-lang-set]');
    if (lBtn) { applyLang(lBtn.dataset.langSet); return; }
    const vBtn = e.target.closest('[data-view]');
    if (vBtn) { e.preventDefault(); navigate(vBtn.dataset.view); }
  });

  /* ─── SOCIALS ─── */
  function renderSocials(){
    const grid = document.getElementById('socialsGrid');
    if (!grid) return;
    grid.innerHTML = SOCIALS.map(s => {
      const t = s.url !== '#' ? ' target="_blank" rel="noopener"' : '';
      return '<a class="social-card" href="' + s.url + '"' + t + '>' +
        '<div class="social-card__icon"><img src="https://cdn.simpleicons.org/' + s.icon + '/white" alt="' + s.name + '"></div>' +
        '<div class="social-card__name">' + s.name + '</div>' +
        '<div class="social-card__desc">' + s.desc + '</div>' +
        '<div class="social-card__link">' + i18n[lang].open + ' ' + ICONS.arrow + '</div></a>';
    }).join('');
  }

  /* ─── PROGRESS ─── */
  function progressStart(){progress.classList.remove('done');progress.classList.add('loading')}
  function progressDone(){progress.classList.remove('loading');progress.classList.add('done');setTimeout(()=>progress.classList.remove('done'),600)}
  function progressFail(){progress.classList.remove('loading')}

  /* ─── TOAST ─── */
  let toastTimer = null;
  function showToast(msg){
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    if (toastTimer) { clearTimeout(toastTimer); toastTimer = null; }
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
      toastTimer = null;
    }, 3000);
  }
  function hideToast(){
    if (!toastEl) return;
    if (toastTimer) { clearTimeout(toastTimer); toastTimer = null; }
    toastEl.classList.remove('show');
  }

  /* ─── SITES VIEW ─── */
  function setupSitesView(){
    const refreshBtn = document.getElementById('refreshSites');
    const retryBtn   = document.getElementById('retrySites');
    const infoBtn    = document.getElementById('infoBtn');

    if (infoBtn) {
      infoBtn.hidden = !(cachedSitesHtml && updateDate);
      infoBtn.addEventListener('click', showInfoPopup);
    }

    if (refreshBtn) refreshBtn.addEventListener('click', () => {
      closeModal();
      cachedSitesHtml = null;
      lastRawHtml = '';
      updateDate = null;
      loadSites();
    });
    if (retryBtn) retryBtn.addEventListener('click', () => {
      cachedSitesHtml = null;
      lastRawHtml = '';
      updateDate = null;
      loadSites();
    });

    if (cachedSitesHtml) {
      const content = document.getElementById('sitesContent');
      const loading = document.getElementById('sitesLoading');
      const error   = document.getElementById('sitesError');
      if (error) error.hidden = true;
      if (loading) loading.hidden = true;
      if (content) {
        renderSitesContent(cachedSitesHtml);
        content.hidden = false;
      }
      if (infoBtn) infoBtn.hidden = !updateDate;
    } else {
      loadSites();
    }
  }

  /* ─── RAW LOADER ─── */
  async function loadSites(){
    const loading = document.getElementById('sitesLoading');
    const error   = document.getElementById('sitesError');
    const content = document.getElementById('sitesContent');
    const infoBtn = document.getElementById('infoBtn');
    if (!content) return;

    content.hidden = true;
    if (error) error.hidden = true;
    if (loading) loading.hidden = false;
    if (infoBtn) infoBtn.hidden = true;
    progressStart();

    const url = RAW_URL + '?_=' + Date.now();
    let lastError = null;

    try {
      const res = await fetch(url, { method: 'GET', headers: { 'Accept': 'text/plain, */*' } });
      if (!res.ok) throw new Error('HTTP ' + res.status + ' ' + res.statusText);
      const text = await res.text();
      if (!text || !text.trim()) throw new Error('Empty response');
      finishSitesSuccess(text, content, loading);
      return;
    } catch (e) { lastError = e; console.warn('[fetch direto] falhou:', e.message); }

    for (let i = 0; i < PROXIES.length; i++) {
      try {
        const res = await fetch(PROXIES[i](url), { method: 'GET', headers: { 'Accept': 'text/plain, */*' } });
        if (!res.ok) throw new Error('HTTP ' + res.status + ' ' + res.statusText);
        const text = await res.text();
        if (!text || !text.trim()) throw new Error('Empty response');
        finishSitesSuccess(text, content, loading);
        return;
      } catch (e) { lastError = e; console.warn('[proxy ' + i + '] falhou:', e.message); }
    }

    progressFail();
    if (loading) loading.hidden = true;
    showSitesError(lastError);
  }

  function finishSitesSuccess(text, content, loading){
    cachedSitesHtml = text;
    lastRawHtml = text;
    updateDate = parseUpdateDate(text);
    renderSitesContent(text);
    progressDone();
    if (loading) loading.hidden = true;
    content.hidden = false;
    const infoBtn = document.getElementById('infoBtn');
    if (infoBtn) infoBtn.hidden = !updateDate;
    showToast(i18n[lang].connected);
  }

  function renderSitesContent(html){
    const content = document.getElementById('sitesContent');
    if (!content) return;
    const clean = html.replace(/<!--\s*updated\s*:[^>]*-->/i, '');
    content.innerHTML = clean;

    content.querySelectorAll('script').forEach(old => {
      const ns = document.createElement('script');
      Array.from(old.attributes).forEach(a => ns.setAttribute(a.name, a.value));
      ns.textContent = old.textContent;
      old.parentNode.replaceChild(ns, old);
    });

    decryptAttrs(content);
    setupLockers();
  }

  function showSitesError(err){
    const msg = (err && err.message) || 'Unknown error';
    const isNet  = /Failed to fetch|NetworkError|ERR_INTERNET_DISCONNECTED|ERR_NAME_NOT_RESOLVED/i.test(msg);
    const isCors = /CORS|Cross-Origin|blocked/i.test(msg);
    const isEmpty= /Empty response/i.test(msg);
    const isHttp = /HTTP \d+/i.test(msg);

    const error       = document.getElementById('sitesError');
    const errorMsg    = document.getElementById('sitesErrorMsg');
    const errorDetail = document.getElementById('sitesErrorDetail');
    const loading     = document.getElementById('sitesLoading');
    if (!error) return;

    let title, detail;
    if (isNet)        { title = i18n[lang].error_network; detail = i18n[lang].error_network_detail + ' [' + msg + ']'; }
    else if (isCors)  { title = i18n[lang].error_cors;    detail = i18n[lang].error_cors_detail    + ' [' + msg + ']'; }
    else if (isEmpty) { title = i18n[lang].error_empty;   detail = i18n[lang].error_empty_detail   + ' [' + msg + ']'; }
    else if (isHttp)  { title = i18n[lang].error_http;    detail = '[' + msg + ']'; }
    else              { title = i18n[lang].error_generic; detail = '[' + msg + ']'; }

    if (errorMsg)    errorMsg.textContent = title;
    if (errorDetail) errorDetail.textContent = detail;
    error.hidden = false;
    if (loading) loading.hidden = true;
  }

  /* ─── INFO POPUP ─── */
  function showInfoPopup(){
    if (!lastRawHtml || !updateDate) return;
    const relative = getRelativeTime();
    const html =
      '<button class="modal__close" data-close aria-label="Fechar">' + ICONS.x + '</button>' +
      '<h2 class="modal__title">' + i18n[lang].info_title + '</h2>' +
      '<div class="info-meta">' +
        '<span class="info-eyebrow">' + i18n[lang].info_updated + '</span>' +
        '<span class="info-date">' + formatDate(updateDate) + '</span>' +
        '<span class="info-relative">(' + relative + ')</span>' +
      '</div>';
    lockerModalBody.innerHTML = html;
    lockerModalBody.querySelector('[data-close]').addEventListener('click', closeModal);
    lockerModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  /* ═══════════ LOCKERS ═══════════ */
  function setupLockers(){
    const content = document.getElementById('sitesContent');
    if (!content) return;
    content.querySelectorAll('.locker').forEach(locker => {
      if (locker.dataset.initialized === '1') return;
      locker.dataset.initialized = '1';

      const type    = locker.dataset.locker || 'time';
      const url     = locker.dataset.url || '';
      const icon    = locker.dataset.icon || 'googlechrome';
      const title   = locker.dataset.title || 'Link bloqueado';
      const desc    = locker.dataset.desc || 'Clique para liberar';
      const seconds = parseInt(locker.dataset.seconds || '5', 10);
      const channel = locker.dataset.channel || '';
      const video   = locker.dataset.video || '';

      const btnLabel = type === 'sub'
        ? ICONS.bell + ' ' + i18n[lang].unlock_btn_sub
        : ICONS.lock + ' ' + i18n[lang].unlock_btn + ' (' + seconds + 's)';

      locker.classList.add('locker');
      locker.innerHTML =
        '<div class="locker__icon"><img src="https://cdn.simpleicons.org/' + icon + '/white" alt="' + title + '" onerror="this.src=\'https://cdn.simpleicons.org/googlechrome/white\'"></div>' +
        '<div class="locker__title">' + title + '</div>' +
        '<div class="locker__desc">' + desc + '</div>' +
        '<div class="locker__state locker__state--locked" data-state>' + ICONS.lock + ' ' + i18n[lang].unlock_state_locked + '</div>' +
        '<button class="locker__btn" data-unlock type="button">' + btnLabel + '</button>';

      locker.querySelector('[data-unlock]').addEventListener('click', () =>
        openLockerModal({ type, url, seconds, channel, video, title, desc, locker }));
    });
  }

  function buildVideoEmbed(url){
    if (/youtube\.com\/watch\?v=/.test(url)) {
      const id = url.match(/v=([^&]+)/)[1];
      return '<iframe src="https://www.youtube.com/embed/' + id + '?autoplay=1&mute=1&playsinline=1" allowfullscreen allow="autoplay; encrypted-media"></iframe>';
    }
    if (/youtu\.be\//.test(url)) {
      const id = url.match(/youtu\.be\/([^?]+)/)[1];
      return '<iframe src="https://www.youtube.com/embed/' + id + '?autoplay=1&mute=1&playsinline=1" allowfullscreen allow="autoplay; encrypted-media"></iframe>';
    }
    if (/youtube\.com\/embed\//.test(url)) {
      return '<iframe src="' + url + '" allowfullscreen allow="autoplay; encrypted-media"></iframe>';
    }
    if (/\.(mp4|webm|ogg)(\?|$)/i.test(url)) {
      return '<video controls autoplay muted playsinline src="' + url + '"></video>';
    }
    return '<iframe src="' + url + '" allowfullscreen></iframe>';
  }

  let modalTimerInterval = null;

  function openLockerModal(cfg){
    const { type, url, seconds, channel, video, title, desc, locker } = cfg;
    let html = '<button class="modal__close" data-close aria-label="Fechar">' + ICONS.x + '</button>';
    html += '<h2 class="modal__title">' + title + '</h2>';
    html += '<p class="modal__subtitle">' + desc + '</p>';
    if (video) html += '<div class="modal__video">' + buildVideoEmbed(video) + '</div>';
    html += '<div data-locker-body></div>';
    lockerModalBody.innerHTML = html;
    lockerModalBody.querySelector('[data-close]').addEventListener('click', closeModal);

    const body = lockerModalBody.querySelector('[data-locker-body]');

    if (type === 'sub') {
      body.innerHTML =
        '<button class="modal__sub-btn" data-sub type="button">' + ICONS.bell + ' ' + i18n[lang].modal_sub + '</button>' +
        '<div class="modal__status" data-status></div>';
      const subBtn = body.querySelector('[data-sub]');
      const status = body.querySelector('[data-status]');
      subBtn.addEventListener('click', () => {
        if (subBtn.classList.contains('subscribed')) return;
        subBtn.classList.add('subscribed');
        subBtn.innerHTML = ICONS.check + ' ' + i18n[lang].modal_subscribed;
        status.textContent = i18n[lang].modal_checking;
        if (channel) window.open(channel, '_blank', 'noopener');
        setTimeout(() => {
          status.textContent = i18n[lang].modal_ready;
          status.classList.add('modal__status--ready');
          revealLink(url, locker);
        }, 2200);
      });
    } else {
      body.innerHTML =
        '<div class="modal__timer" data-timer>' + seconds + '</div>' +
        '<div class="modal__timer-label">' + i18n[lang].modal_wait + '</div>';
      const timerEl = body.querySelector('[data-timer]');
      let remaining = seconds;
      if (modalTimerInterval) clearInterval(modalTimerInterval);
      modalTimerInterval = setInterval(() => {
        remaining--;
        if (remaining <= 0) {
          clearInterval(modalTimerInterval); modalTimerInterval = null;
          revealLink(url, locker);
        } else timerEl.textContent = remaining;
      }, 1000);
    }
    lockerModal.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function revealLink(url, locker){
    const body = lockerModalBody.querySelector('[data-locker-body]');
    if (!body) return;
    body.innerHTML =
      '<div class="modal__status modal__status--ready">' + i18n[lang].modal_ready + '</div>' +
      '<a class="modal__link" href="' + url + '" target="_blank" rel="noopener">' + i18n[lang].modal_open + ' ' + ICONS.arrow + '</a>';
    if (locker) {
      const stateEl = locker.querySelector('[data-state]');
      const btnEl   = locker.querySelector('[data-unlock]');
      if (stateEl) {
        stateEl.innerHTML = ICONS.unlock + ' ' + i18n[lang].unlock_state_unlocked;
        stateEl.classList.remove('locker__state--locked');
        stateEl.classList.add('locker__state--unlocked');
      }
      if (btnEl && url) {
        btnEl.outerHTML = '<a class="locker__btn locker__btn--unlocked" href="' + url + '" target="_blank" rel="noopener">' + ICONS.unlock + ' ' + i18n[lang].modal_open + '</a>';
      }
    }
  }

  function closeModal(){
    if (modalTimerInterval) { clearInterval(modalTimerInterval); modalTimerInterval = null; }
    lockerModal.classList.remove('open');
    lockerModalBody.innerHTML = '';
    document.body.style.overflow = '';
  }
  lockerModal.addEventListener('click', e => { if (e.target === lockerModal) closeModal(); });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && lockerModal.classList.contains('open')) closeModal();
  });

  /* ─── INTRO ─── */
  function runIntro() {
    const intro = document.getElementById('intro');
    if (!intro) return;

    const brand = intro.querySelector('.intro__brand');
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      intro.remove();
      return;
    }

    let finished = false;
    const timers = [];

    const cleanup = () => {
      if (finished) return;
      finished = true;
      timers.forEach((id) => clearTimeout(id));
      intro.removeEventListener('transitionend', onBrandEnd);
      intro.remove();
    };

    const rafId = requestAnimationFrame(() => {
      timers.push(
        setTimeout(() => {
          if (!brand) {
            intro.classList.add('hide');
            timers.push(setTimeout(cleanup, 950));
            return;
          }

          brand.classList.add('move');

          timers.push(
            setTimeout(() => {
              intro.classList.add('hide');
            }, 850)
          );
        }, 950)
      );
    });

    const onBrandEnd = (event) => {
      if (event.target === intro && event.propertyName === 'opacity') {
        cleanup();
      }
    };

    intro.addEventListener('transitionend', onBrandEnd);
    timers.push(setTimeout(cleanup, 3800));

    return () => {
      cancelAnimationFrame(rafId);
      cleanup();
    };
  }

  /* ─── INIT ─── */
  async function init() {
    applyTheme(theme);
    applyLang(lang);
    runIntro();

    resolveToken();
    startTokenRotation();

    const url = new URL(location.href);
    const initialView = PAGES[url.searchParams.get('v')] ? url.searchParams.get('v') : 'social';

    history.replaceState({ view: initialView }, '', buildUrl(initialView));
    await renderView(initialView);
  }
  init();

  console.log('%c Cleitongbr %c v6.4 ',
    'background:#FF5826;color:#0B0B0B;padding:4px 12px;border-radius:4px 0 0 4px;font-weight:700;',
    'background:#0B0B0B;color:#D0F53A;padding:4px 12px;border-radius:0 4px 4px 0;font-family:monospace;');
  console.log('%c 🔐 encLink(url) e encLinks([urls]) disponíveis no console.',
    'color:#D0F53A;font-family:monospace;font-size:12px;');
})();
