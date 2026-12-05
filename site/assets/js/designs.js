// Fills a design template with the sample content, for the viewer pages only.
// CORE fills the same placeholders with real content. Don't change this file.
(function () {
  var ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return ESC[c]; }); }

  function fill(tpl, data) {
    // <!-- if:name --> ... <!-- /if:name --> stays only when name has a value
    tpl = tpl.replace(/<!--\s*if:([a-z0-9_]+)\s*-->([\s\S]*?)<!--\s*\/if:\1\s*-->/g, function (m, key, inner) {
      return data[key] ? inner : '';
    });
    // {{name}} is escaped text; {{name_html}} is HTML as given
    return tpl.replace(/\{\{\s*([a-z0-9_]+)\s*\}\}/g, function (m, key) {
      if (!Object.prototype.hasOwnProperty.call(data, key)) return m;
      return /_html$/.test(key) ? String(data[key]) : esc(data[key]);
    });
  }

  async function load(name) {
    var bust = '?t=' + Date.now();
    var res = await Promise.all([
      fetch('/templates/' + name + '.html' + bust, { cache: 'no-store' }).then(function (r) { return r.text(); }),
      fetch('/templates/sample.json' + bust, { cache: 'no-store' }).then(function (r) { return r.json(); }),
    ]);
    var sample = res[1] || {};
    var data = Object.assign({}, sample.shared || {}, sample[name] || {});
    var base = location.origin;
    Object.keys(data).forEach(function (k) {
      data[k] = String(data[k] == null ? '' : data[k]).split('{{asset_base}}').join(base);
    });
    data.asset_base = base;
    return fill(res[0], data);
  }

  function fitHeight(frame) {
    try {
      var doc = frame.contentDocument;
      if (!doc || !doc.body) return;
      frame.style.height = '200px';
      frame.style.height = Math.max(doc.documentElement.scrollHeight, doc.body.scrollHeight, 200) + 'px';
    } catch (e) { /* not readable: keep the set height */ }
  }

  window.SeedDesigns = { fill: fill, load: load, fitHeight: fitHeight };
})();
