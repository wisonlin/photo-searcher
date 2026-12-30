(() => {
  const sample = document.querySelector('.coast');
  const items = Array.from(sample.querySelectorAll('input'));
  const count = sample.querySelector('output');
  function showCount() {
    count.textContent = items.filter(item => item.checked).length + ' selected';
  }
  function choose(all) {
    items.forEach(item => { item.checked = all || item.hasAttribute('data-role'); });
    showCount();
  }
  sample.addEventListener('change', showCount);
  sample.querySelector('[data-example-picks]').addEventListener('click', () => choose(false));
  sample.querySelector('[data-reset-picks]').addEventListener('click', () => choose(true));
  window.addEventListener('pageshow', showCount);
  showCount();
  count.parentElement.hidden = false;
})();
