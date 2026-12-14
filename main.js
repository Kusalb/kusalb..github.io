// Navigation, appearance and local time are enhancements to static HTML.
(() => {
  const page = document.documentElement;
  const theme = document.querySelector('.theme');
  function syncTheme() {
    const dark = page.dataset.theme === 'dark';
    theme.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    document.querySelector('meta[name="theme-color"]').content = dark ? '#101c22' : '#f8faf9';
  }
  theme.hidden = false;
  syncTheme();
  theme.addEventListener('click', () => {
    page.dataset.theme = page.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('kb-theme', page.dataset.theme); } catch {}
    syncTheme();
  });

  const menu = document.getElementById('menu');
  const toggle = document.querySelector('.toggle');
  const mobile = matchMedia('(max-width: 800px)');
  function openMenu(open) {
    menu.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (open) menu.querySelector('a').focus({ preventScroll: true });
  }
  toggle.hidden = false;
  toggle.addEventListener('click', () => openMenu(!menu.classList.contains('open')));
  document.addEventListener('click', event => {
    if (!toggle.contains(event.target)) openMenu(false);
  });
  document.addEventListener('focusin', event => {
    if (!event.target.closest('nav')) openMenu(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('open')) {
      openMenu(false);
      toggle.focus();
    }
  });
  mobile.addEventListener('change', () => openMenu(false));
  const links = [...menu.querySelectorAll('a[href^="#"]')];
  const sections = links.map(link => document.querySelector(link.hash));
  if (sections.length) {
    let pending = false;
    function markSection() {
      const current = sections.findIndex(section => {
        const rect = section.getBoundingClientRect();
        return rect.top <= 140 && rect.bottom > 140;
      });
      links.forEach((link, i) => {
        if (current === i) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
      pending = false;
    }
    window.addEventListener('scroll', () => {
      if (!pending) requestAnimationFrame(markSection);
      pending = true;
    }, { passive: true });
    markSection();
  }

  document.getElementById('year').textContent = new Date().getFullYear();
  const clock = document.getElementById('clock');
  if (clock) {
    const time = new Intl.DateTimeFormat('en-AU', {
      timeZone: 'Australia/Adelaide', hour: '2-digit', minute: '2-digit', hour12: false
    });
    function showTime() {
      const now = new Date();
      clock.dateTime = now.toISOString();
      clock.textContent = time.format(now) + ' local';
      clock.hidden = false;
    }
    showTime();
    setInterval(showTime, 15000);
  }

  const filter = document.querySelector('.filter');
  if (filter) {
    const repos = [...document.querySelectorAll('.repos li')];
    const buttons = filter.querySelectorAll('button');
    function select(active) {
      const group = active.textContent;
      buttons.forEach(btn => btn.setAttribute('aria-pressed', String(btn === active)));
      let count = 0;
      repos.forEach(repo => {
        repo.hidden = group !== 'All' && repo.dataset.field !== group;
        if (!repo.hidden) count++;
      });
      filter.querySelector('output').textContent = count + (count === 1 ? ' project' : ' projects');
    }
    buttons.forEach(btn => btn.addEventListener('click', () => select(btn)));
    select(buttons[0]);
    filter.hidden = false;
  }
  function expandCredentials() {
    const panel = document.getElementById('credentials');
    if (panel && location.hash === '#credentials') panel.open = true;
  }
  expandCredentials();
  window.addEventListener('hashchange', expandCredentials);

  const copy = document.querySelector('.copy');
  if (copy && navigator.clipboard) {
    const email = document.querySelector('.email a');
    const status = document.querySelector('.status');
    let reset;
    copy.hidden = false;
    copy.addEventListener('click', async () => {
      clearTimeout(reset);
      try {
        await navigator.clipboard.writeText(email.textContent);
        status.textContent = 'Email copied';
        copy.classList.add('copied');
      } catch {
        status.textContent = 'Select the address to copy it';
      }
      reset = setTimeout(() => {
        status.textContent = '';
        copy.classList.remove('copied');
      }, 2600);
    });
  }
})();
