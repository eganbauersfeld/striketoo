// Flip-through booklet: arrows, keys, swipe (scroll snap), dots, #pN links.
(function () {
  var book = document.getElementById('book');
  var pages = Array.prototype.slice.call(book.querySelectorAll('.page'));
  var dots = document.getElementById('dots');
  var prev = document.getElementById('prev'), next = document.getElementById('next'), count = document.getElementById('count');
  var n = pages.length, cur = -1;
  dots.innerHTML = pages.map(function (p, i) { return '<button aria-label="Page ' + (i + 1) + ': ' + p.dataset.title + '"></button>'; }).join('');
  var db = Array.prototype.slice.call(dots.children);
  function show(i) {
    if (i === cur) return;
    cur = i;
    count.textContent = (i + 1) + ' / ' + n;
    prev.disabled = i === 0; next.disabled = i === n - 1;
    db.forEach(function (d, j) { d.classList.toggle('on', j === i); });
    pages.forEach(function (p, j) { p.classList.toggle('on', j === i); });
    if (location.hash !== '#p' + (i + 1)) history.replaceState(null, '', '#p' + (i + 1));
  }
  function go(i, instant) {
    i = Math.max(0, Math.min(n - 1, i));
    var smooth = !instant && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    book.scrollTo({ left: pages[i].offsetLeft, behavior: smooth ? 'smooth' : 'auto' });
    show(i);
  }
  prev.addEventListener('click', function () { go(cur - 1); });
  next.addEventListener('click', function () { go(cur + 1); });
  db.forEach(function (d, i) { d.addEventListener('click', function () { go(i); }); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight' || e.key === 'PageDown') { e.preventDefault(); go(cur + 1); }
    if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); go(cur - 1); }
  });
  var timer;
  book.addEventListener('scroll', function () {
    clearTimeout(timer);
    timer = setTimeout(function () { show(Math.round(book.scrollLeft / book.clientWidth)); }, 80);
  }, { passive: true });
  window.addEventListener('resize', function () { book.scrollTo({ left: pages[cur].offsetLeft }); });
  window.addEventListener('hashchange', function () { var m = /^#p(\d+)$/.exec(location.hash); if (m) go(+m[1] - 1); });
  var m = /^#p(\d+)$/.exec(location.hash);
  go(m ? +m[1] - 1 : 0, true);
})();
