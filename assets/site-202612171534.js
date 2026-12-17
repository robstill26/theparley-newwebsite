// the parley — small progressive enhancements (the site works without JS)
(function () {
  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  // Carousels: scroll-snap track with prev/next buttons and dots
  document.querySelectorAll('[data-carousel]').forEach(function (root) {
    var track = root.querySelector('.carousel-track');
    var slides = Array.prototype.slice.call(track.children);
    var dotsWrap = root.querySelector('.carousel-dots');
    var current = 0;

    function go(i) {
      current = (i + slides.length) % slides.length;
      track.scrollTo({ left: slides[current].offsetLeft, behavior: 'smooth' });
    }

    var dots = slides.map(function (slide, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', 'Show slide ' + (i + 1) + ' of ' + slides.length);
      b.addEventListener('click', function () { go(i); });
      dotsWrap.appendChild(b);
      return b;
    });

    function sync() {
      var i = Math.round(track.scrollLeft / track.clientWidth);
      current = Math.max(0, Math.min(slides.length - 1, i));
      dots.forEach(function (d, j) { d.setAttribute('aria-current', j === current ? 'true' : 'false'); });
    }

    var t;
    track.addEventListener('scroll', function () { clearTimeout(t); t = setTimeout(sync, 60); });
    root.querySelector('.prev').addEventListener('click', function () { go(current - 1); });
    root.querySelector('.next').addEventListener('click', function () { go(current + 1); });
    sync();
  });


  // Governance build-up: each step adds a layer, autoplays like the original slideshow
  document.querySelectorAll('[data-build]').forEach(function (root) {
    var labels = ['your teams', 'your drivers', 'your process', 'your tool'];
    var label = root.querySelector('.build-label');
    var dotsWrap = root.querySelector('.carousel-dots');
    var step = 0, timer = null;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var dots = labels.map(function (l, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', 'Show ' + l);
      b.addEventListener('click', function () { show(i); restart(); });
      dotsWrap.appendChild(b);
      return b;
    });
    function show(i) {
      step = (i + labels.length) % labels.length;
      root.setAttribute('data-step', step);
      label.textContent = labels[step];
      dots.forEach(function (d, j) { d.setAttribute('aria-current', j === step ? 'true' : 'false'); });
    }
    function restart() {
      clearInterval(timer);
      if (!reduce) timer = setInterval(function () { show(step + 1); }, 3200);
    }
    root.querySelector('.prev').addEventListener('click', function () { show(step - 1); restart(); });
    root.querySelector('.next').addEventListener('click', function () { show(step + 1); restart(); });
    root.addEventListener('mouseenter', function () { clearInterval(timer); });
    root.addEventListener('mouseleave', restart);
    show(0);
    restart();
  });

  // Footer year
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
