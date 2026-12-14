// Keep the measured values in the HTML for offline readers and search engines.
(() => {
  const chart = document.querySelector('.benchmark');
  const filters = chart.querySelector('.methods');
  const caption = chart.querySelector('figcaption');
  const notes = {
    'All methods': caption.textContent,
    'Rolling forecast': 'ARIMA predicted the next reading using only observations available up to that point.',
    'Random split': 'Four models used the same random 80/20 split. Random forest had the lowest error in this group.',
    'Reused windows': 'Training and evaluation used the same windows. These scores do not measure performance on unseen dates.'
  };
  const buttons = filters.querySelectorAll('button');
  buttons.forEach(button => button.addEventListener('click', () => {
    const method = button.textContent;
    buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    chart.querySelectorAll('li').forEach(row => {
      row.hidden = method !== 'All methods' && row.dataset.method !== method;
    });
    caption.textContent = notes[method];
  }));
  filters.hidden = false;
})();
