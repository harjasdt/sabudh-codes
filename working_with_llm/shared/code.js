/* Tiny syntax highlighter for slide code blocks.
   <pre data-hl> = Python, <pre data-hl="json"> = JSON. Also exposes window.hl / window.hlJSON for dynamic code. */
(function () {
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
  function run(src, re, cls) {
    var out = '', last = 0, m;
    re.lastIndex = 0;
    while ((m = re.exec(src))) {
      out += esc(src.slice(last, m.index));
      out += '<span class="' + cls(m) + '">' + esc(m[0]) + '</span>';
      last = re.lastIndex;
    }
    return out + esc(src.slice(last));
  }
  var PY = /(#.*$)|("""[\s\S]*?"""|f?"[^"\n]*"|f?'[^'\n]*')|(\b(?:from|import|def|return|while|if|for|in|not|break|async|await|True|False|None|class|with|as|lambda)\b)|(@[\w.]+)|(\b[A-Za-z_]\w*(?=\())/gm;
  function hl(src) { return run(src, PY, function (m) { return m[1] ? 'c' : m[2] ? 's' : m[3] ? 'k' : 'f'; }); }
  var JS = /("(?:\\.|[^"\\\n])*")(\s*:)?|(-?\b\d+(?:\.\d+)?\b)|\b(true|false|null)\b/g;
  function hlJSON(o) {
    var s = typeof o === 'string' ? o : JSON.stringify(o, null, 2);
    return run(s, JS, function (m) { return m[1] ? (m[2] ? 'f' : 's') : m[3] ? 'n' : 'k'; });
  }
  window.hl = hl; window.hlJSON = hlJSON;
  Array.prototype.forEach.call(document.querySelectorAll('pre[data-hl]'), function (p) {
    var t = p.textContent.replace(/^\n/, '').replace(/\s+$/, '');
    p.innerHTML = p.getAttribute('data-hl') === 'json' ? hlJSON(t) : hl(t);
  });
})();
