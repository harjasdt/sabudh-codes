/* Slide engine shared by every video page (copied from evals/shared): tabs, step reveal, keyboard, theme. */
(function () {
  var tabs = Array.prototype.slice.call(document.querySelectorAll('section.tab'));
  var tabBar = document.getElementById('tabs');
  var dots = document.getElementById('dots');
  var key = 'slides_' + location.pathname.split('/').pop();
  var cur = 0;
  var revealed = tabs.map(function () { return 0; });
  var stepsOf = tabs.map(function (t) { return Array.prototype.slice.call(t.querySelectorAll('.step')); });

  tabs.forEach(function (t, i) {
    var b = document.createElement('button');
    b.innerHTML = '<b>' + (i + 1) + '</b>' + t.getAttribute('data-title');
    b.addEventListener('click', function () { go(i); });
    tabBar.appendChild(b);
    dots.appendChild(document.createElement('i'));
  });

  function paint() {
    tabs.forEach(function (t, i) {
      t.classList.toggle('active', i === cur);
      tabBar.children[i].setAttribute('aria-selected', i === cur);
      dots.children[i].className = i === cur ? 'on' : '';
    });
    stepsOf[cur].forEach(function (s, k) { s.classList.toggle('show', k < revealed[cur]); });
    try { localStorage.setItem(key, cur); } catch (e) {}
  }
  function go(i) { cur = Math.max(0, Math.min(tabs.length - 1, i)); paint(); window.scrollTo(0, 0); }
  function next() {
    if (revealed[cur] < stepsOf[cur].length) {
      revealed[cur]++; paint();
      var r = stepsOf[cur][revealed[cur] - 1].getBoundingClientRect();
      if (r.bottom > window.innerHeight - 80) window.scrollBy({ top: r.bottom - window.innerHeight + 110, behavior: 'smooth' });
    } else if (cur < tabs.length - 1) { go(cur + 1); }
  }
  function prev() {
    if (revealed[cur] > 0) { revealed[cur]--; paint(); }
    else if (cur > 0) { go(cur - 1); }
  }
  document.getElementById('next').addEventListener('click', next);
  document.getElementById('prev').addEventListener('click', prev);
  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var tag = (e.target && e.target.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    if (e.key === 'ArrowRight' || e.key === 'PageDown' || (e.key === ' ' && tag !== 'BUTTON')) { e.preventDefault(); next(); }
    else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); prev(); }
    else if (e.key >= '1' && e.key <= '9') { go(parseInt(e.key, 10) - 1); }
    else if (e.key === 'a' || e.key === 'A') { document.body.classList.toggle('showall'); }
    else if (e.key === 'r' || e.key === 'R') { revealed[cur] = 0; paint(); window.scrollTo(0, 0); }
    else if (e.key === 't' || e.key === 'T') { toggleTheme(); }
  });
  function toggleTheme() {
    var root = document.documentElement;
    var dark = root.getAttribute('data-theme') === 'dark' ||
      (!root.getAttribute('data-theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    root.setAttribute('data-theme', dark ? 'light' : 'dark');
  }
  var themeBtn = document.getElementById('themeBtn');
  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);
  paint();
})();
