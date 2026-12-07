/* WMS - recolorea en la tienda/comunidad todo lo que sea azul de Steam (clases con hash) */
(function () {
  if (window.__wmsRecolor) return; if (/^\/(id|profiles)\//.test(location.pathname) && location.hostname.indexOf('steamcommunity') > -1) return; window.__wmsRecolor = true;
  var RAISED = '#1c1a28', GRAD = '#81399a', HOVER = '#b09aff', BORDER = '#8a6fd4', DIM = '#4a3d75';
  function parse(s) { var m = s && s.match(/rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?/); return m ? [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]] : null; }
  function info(s) {
    var c = parse(s); if (!c || c[3] < 0.1) return null;
    var mx = Math.max(c[0], c[1], c[2]), mn = Math.min(c[0], c[1], c[2]), d = mx - mn; if (d < 14) return null;
    var h; if (mx === c[0]) h = ((c[1] - c[2]) / d) % 6; else if (mx === c[1]) h = (c[2] - c[0]) / d + 2; else h = (c[0] - c[1]) / d + 4; h = (h * 60 + 360) % 360;
    if (h < 70 || h > 250) return null;
    return { l: (mx + mn) / 510, a: c[3] };
  }
  function fix(e) {
    if (e.nodeType !== 1 || e.__wms) return; var tag = e.tagName; if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'IMG' || tag === 'VIDEO' || tag === 'SVG') return;
    var cs = getComputedStyle(e), s = e.style, i;
    i = info(cs.color); if (i) s.setProperty('color', HOVER, 'important');
    i = info(cs.backgroundColor); if (i) { s.setProperty('background-color', i.l > 0.45 ? (i.a < 0.6 ? 'rgba(176,154,255,' + i.a + ')' : GRAD) : (i.a < 0.6 ? 'rgba(28,26,40,' + Math.max(i.a, 0.6) + ')' : RAISED), 'important'); if (i.l > 0.45 && i.a >= 0.6) { var tc = parse(cs.color); if (tc && (tc[0] + tc[1] + tc[2]) < 330) s.setProperty('color', '#fff', 'important'); } }
    var bi = cs.backgroundImage; if (bi !== 'none' && bi.indexOf('gradient') > -1 && bi.indexOf('url(') === -1) {
      var found = false, re = /rgba?\([^)]*\)/g, m; while ((m = re.exec(bi))) { if (info(m[0])) { found = true; break; } }
      if (found) { s.setProperty('background-image', 'none', 'important'); if (!parse(cs.backgroundColor) || parse(cs.backgroundColor)[3] < 0.1) s.setProperty('background-color', RAISED, 'important'); }
    }
    ['Top', 'Right', 'Bottom', 'Left'].forEach(function (side) { var v = cs['border' + side + 'Color'], w = parseFloat(cs['border' + side + 'Width']); if (w > 0 && (i = info(v))) s.setProperty('border-' + side.toLowerCase() + '-color', i.l > 0.45 ? BORDER : DIM, 'important'); });
    i = info(cs.outlineColor); if (i && parseFloat(cs.outlineWidth) > 0) s.setProperty('outline-color', BORDER, 'important');
    var fl = cs.fill; if (fl && fl !== 'none' && (i = info(fl))) s.setProperty('fill', HOVER, 'important');
    if (cs.boxShadow !== 'none') { var bm = cs.boxShadow.match(/rgba?\([^)]*\)/); if (bm && info(bm[0])) s.setProperty('box-shadow', 'none', 'important'); }
  }
  function walk(root) { fix(root); var all = root.querySelectorAll ? root.querySelectorAll('*') : []; var i = 0;
    (function chunk() { var t = Math.min(i + 400, all.length); for (; i < t; i++) fix(all[i]); if (i < all.length) setTimeout(chunk, 16); })(); }
  var pending = new Set(), timer = null;
  new MutationObserver(function (ms) { ms.forEach(function (m) { m.addedNodes.forEach(function (n) { if (n.nodeType === 1) pending.add(n); }); });
    if (!timer) timer = setTimeout(function () { var l = Array.from(pending); pending.clear(); timer = null; l.forEach(walk); }, 120); }).observe(document.documentElement, { childList: true, subtree: true });
  function start() { walk(document.body); }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
  document.addEventListener('mouseover', function (ev) { var t = ev.target; if (t && t.nodeType === 1) setTimeout(function () { fix(t); }, 30); }, true);
})();
