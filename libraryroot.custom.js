(function () {
  if (window.__wmsBanner) return;
  window.__wmsBanner = true;

  var KEY = 'wms_oneshot_banner_dismissed';
  var APPID = 2915460;
  try { if (localStorage.getItem(KEY) === '1') return; } catch (e) {}

  var T = {
    kicker: 'WMS THEME',
    title: 'Inspired by OneShot: World Machine Edition',
    text: 'The colors and style of this theme come from the World Machine.',
    owned: 'Go to the game',
    store: 'View in store',
    close: 'Do not show again'
  };

  function ctx() { try { if (window.opener && window.opener.SteamClient) return window.opener; } catch (e) {} return window; }
  function openURL(u) {
    var w = ctx();
    try { if (w.SteamClient && w.SteamClient.URL) { w.SteamClient.URL.ExecuteSteamURL(u); return; } } catch (e) {}
    try { window.location.href = u; } catch (e) {}
  }
  function owned() {
    try { var st = ctx().appStore; var o = st && st.GetAppOverviewByAppID(APPID); return !!(o && (o.BIsOwned ? o.BIsOwned() : o.local_per_client_data || o.size_on_disk !== undefined)); } catch (e) { return false; }
  }

  function css() {
    if (document.getElementById('wms-banner-style')) return;
    var s = document.createElement('style');
    s.id = 'wms-banner-style';
    s.textContent = [
      '#wms-oneshot-banner{position:relative;display:flex;align-items:center;gap:18px;margin:14px 24px 6px;padding:14px 52px 14px 18px;',
      'background:transparent;',
      'border:1px solid #4a3d75;box-shadow:inset 3px 0 0 #b09aff;color:#d8d0f0;font-family:inherit;animation:wmsBannerIn .35s ease-out}',
      '@keyframes wmsBannerIn{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}',
      '#wms-oneshot-banner .wms-b-icon{flex:0 0 auto;width:44px;height:44px;display:flex;align-items:center;justify-content:center;',
      'background:#0a0a12;border:1px solid #8a6fd4;box-shadow:0 0 14px rgba(176,154,255,.35)}',
      '#wms-oneshot-banner .wms-b-icon svg{width:26px;height:26px}',
      '#wms-oneshot-banner .wms-b-body{flex:1 1 auto;min-width:0}',
      '#wms-oneshot-banner .wms-b-kicker{font-size:10px;letter-spacing:.18em;color:#8a6fd4;margin-bottom:2px}',
      '#wms-oneshot-banner .wms-b-title{font-size:15px;color:#fff;margin-bottom:3px}',
      '#wms-oneshot-banner .wms-b-text{font-size:12px;color:#6a628f}',
      '#wms-oneshot-banner .wms-b-go{flex:0 0 auto;cursor:pointer;padding:8px 16px;font-size:13px;color:#fff;background:#81399a;',
      'border:1px solid #b09aff;transition:background .15s,box-shadow .15s;white-space:nowrap}',
      '#wms-oneshot-banner .wms-b-go:hover{background:#9446b0;box-shadow:0 0 12px rgba(176,154,255,.5)}',
      '#wms-oneshot-banner .wms-b-x{position:absolute;top:8px;right:8px;width:26px;height:26px;cursor:pointer;display:flex;',
      'align-items:center;justify-content:center;color:#6a628f;border:1px solid transparent;transition:color .15s,border-color .15s,background .15s}',
      '#wms-oneshot-banner .wms-b-x:hover{color:#fff;border-color:#4a3d75;background:#1c1a28}',
      '#wms-oneshot-banner .wms-b-x svg{width:12px;height:12px}'
    ].join('');
    document.head.appendChild(s);
  }

  function build() {
    var b = document.createElement('div');
    b.id = 'wms-oneshot-banner';
    b.innerHTML =
      '<div class="wms-b-icon"><svg viewBox="0 0 24 24" fill="none" stroke="#b09aff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z" fill="rgba(176,154,255,.18)"/>' +
      '<path d="M12 7v3M10.5 8.5h3" stroke="#fff"/></svg></div>' +
      '<div class="wms-b-body"><div class="wms-b-kicker"></div><div class="wms-b-title"></div><div class="wms-b-text"></div></div>' +
      '<div class="wms-b-go" role="button" tabindex="0"></div>' +
      '<div class="wms-b-x" role="button" tabindex="0"><svg viewBox="0 0 12 12" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M2 2l8 8M10 2l-8 8"/></svg></div>';
    b.querySelector('.wms-b-kicker').textContent = T.kicker;
    b.querySelector('.wms-b-title').textContent = T.title;
    b.querySelector('.wms-b-text').textContent = T.text;
    var go = b.querySelector('.wms-b-go');
    var isOwned = owned();
    go.textContent = isOwned ? T.owned : T.store;
    go.addEventListener('click', function () {
      openURL(isOwned ? 'steam://nav/games/details/' + APPID : 'steam://store/' + APPID);
    });
    var x = b.querySelector('.wms-b-x');
    x.title = T.close;
    x.addEventListener('click', function () {
      try { localStorage.setItem(KEY, '1'); } catch (e) {}
      dismissed = true;
      b.remove();
      if (obs) obs.disconnect();
    });
    return b;
  }

  var dismissed = false, obs = null, queued = false;
  function place() {
    queued = false;
    try { if (localStorage.getItem(KEY) === '1') dismissed = true; } catch (e) {}
    if (dismissed) { var old = document.getElementById('wms-oneshot-banner'); if (old) old.remove(); return; }
    var scroller = document.querySelector('.CejrUD0B-k8-._4jbG0oe2QO4- > .xOfwJtO8ewM-');
    var cur = document.getElementById('wms-oneshot-banner');
    if (!scroller) { if (cur) cur.remove(); return; }
    if (cur && cur.parentElement === scroller && scroller.firstElementChild === cur) return;
    if (cur) cur.remove();
    css();
    scroller.insertBefore(build(), scroller.firstChild);
  }

  function start() {
    place();
    obs = new MutationObserver(function () { if (!queued) { queued = true; requestAnimationFrame(place); } });
    obs.observe(document.body, { childList: true, subtree: true });
  }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
