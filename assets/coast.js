(() => {
  const sample = document.querySelector('.coast');
  const grid = sample.querySelector('.coast-grid');
  const count = sample.querySelector('output');
  function showCount() {
    const total = grid.querySelectorAll('input:checked').length;
    count.textContent = document.documentElement.lang === 'ja' ? total + '枚を選択中' : total + ' selected';
  }
  function choose(all) {
    grid.querySelectorAll('input').forEach(item => {
      item.checked = all || item.hasAttribute('data-role');
    });
    showCount();
  }
  sample.addEventListener('change', showCount);
  sample.querySelector('[data-example-picks]').addEventListener('click', () => choose(false));
  sample.querySelector('[data-reset-picks]').addEventListener('click', () => choose(true));
  window.addEventListener('pageshow', showCount);
  showCount();
  count.parentElement.hidden = false;

  // The original grid is also the fallback for readers without scripts.
  const days = sample.querySelector('.coast-days');
  const dialog = sample.querySelector('dialog');
  if (!days || !dialog?.showModal) return;
  const buttons = Array.from(days.querySelectorAll('button'));
  const sets = new Map([[buttons[0].dataset.set, grid.cloneNode(true)]]);
  for (const sheet of sample.querySelectorAll('template')) {
    sets.set(sheet.dataset.set, sheet.content);
  }
  function openSet(button) {
    const next = sets.get(button.dataset.set);
    grid.replaceChildren(...next.cloneNode(true).children);
    buttons.forEach(b => b.setAttribute('aria-pressed', b === button));
    sample.querySelector('strong[data-scene]').textContent = button.dataset.scene;
    document.querySelector('[data-coast-note]').textContent = button.dataset.note;
    choose(true);
  }
  let pending;
  dialog.addEventListener('submit', event => {
    if (event.submitter?.value === 'change' && pending) openSet(pending);
  });
  for (const button of buttons) {
    button.addEventListener('click', () => {
      if (button.getAttribute('aria-pressed') === 'true') return;
      if (!grid.querySelector('input:not(:checked)')) return openSet(button);
      pending = button;
      button.focus({ preventScroll: true });
      dialog.showModal();
    });
  }
  // Old English pins point to the original weekend challenge.
  if (location.hash !== '#pick-three') {
    const beach = days.querySelector('[data-set="beach"]');
    if (beach && beach !== buttons[0]) openSet(beach);
  }
  days.hidden = false;
})();
