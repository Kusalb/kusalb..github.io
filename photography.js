(() => {
  const header = document.getElementById('site-header');
  const progress = document.getElementById('progress-bar');
  const menu = document.getElementById('nav-links');
  const toggle = document.getElementById('menu-button');
  const filters = document.querySelector('.filters');
  const works = [...document.querySelectorAll('.work')];
  const viewer = document.getElementById('lightbox');
  const picture = document.getElementById('lightbox-image');
  let index = 0;
  let pending = false;

  function updateHeader() {
    const y = Math.max(0, window.scrollY);
    const length = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    header.classList.toggle('scrolled', y > 40);
    progress.style.transform = 'scaleX(' + Math.min(1, y / length) + ')';
    pending = false;
  }

  function setMenu(open) {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (open) menu.querySelector('a').focus({ preventScroll: true });
  }
  toggle.hidden = false;
  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  document.addEventListener('click', event => {
    if (!toggle.contains(event.target)) setMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      setMenu(false);
      toggle.focus();
    }
  });
  document.addEventListener('focusin', event => {
    if (!header.contains(event.target)) setMenu(false);
  });
  window.addEventListener('scroll', () => {
    if (!pending) requestAnimationFrame(updateHeader);
    pending = true;
  }, { passive: true });
  window.addEventListener('resize', updateHeader);
  filters.hidden = false;
  filters.querySelectorAll('button').forEach(filter => {
    filter.addEventListener('click', () => {
      filters.querySelectorAll('button').forEach(btn => {
        btn.classList.toggle('active', btn === filter);
        btn.setAttribute('aria-pressed', String(btn === filter));
      });
      const category = filter.dataset.filter;
      works.forEach(work => {
        work.hidden = category !== 'all' && work.dataset.category !== category;
      });
      updateHeader();
    });
  });

  function visibleWorks() {
    return works.filter(work => !work.hidden);
  }
  function show(offset) {
    const items = visibleWorks();
    index = (index + items.length + offset) % items.length;
    const work = items[index];
    picture.alt = work.querySelector('img').alt;
    picture.src = work.querySelector('a').href;
    document.getElementById('lightbox-title').textContent = work.querySelector('strong').textContent;
    document.getElementById('lightbox-detail').textContent = work.querySelector('figcaption span').textContent;
    document.getElementById('lightbox-count').textContent = (index + 1) + ' / ' + items.length;
    viewer.querySelectorAll('.lightbox-nav').forEach(btn => { btn.hidden = items.length < 2; });
  }
  works.forEach(work => {
    work.querySelector('a').addEventListener('click', event => {
      if (!viewer.showModal || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      index = visibleWorks().indexOf(work);
      show(0);
      viewer.showModal();
      document.body.classList.add('lightbox-open');
    });
  });
  document.getElementById('lightbox-prev').addEventListener('click', () => show(-1));
  document.getElementById('lightbox-next').addEventListener('click', () => show(1));
  document.getElementById('lightbox-close').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer || event.target.classList.contains('lightbox-stage')) viewer.close();
  });
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(-1);
    if (event.key === 'ArrowRight') show(1);
  });
  viewer.addEventListener('close', () => {
    picture.removeAttribute('src');
    document.body.classList.remove('lightbox-open');
  });
  document.getElementById('year').textContent = new Date().getFullYear();
  updateHeader();
})();
