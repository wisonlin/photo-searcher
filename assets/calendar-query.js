(() => {
  const panel = document.querySelector('.calendar-query');
  if (!panel) return;
  const [month, day] = panel.querySelectorAll('select');
  const query = panel.querySelector('output');
  const copy = panel.querySelector('button');
  const message = panel.querySelector('[role="status"]');
  const hints = message.dataset;

  function update() {
    // A recurring day may be Feb 29. Never silently replace a chosen 31st.
    const lastDay = new Date(Date.UTC(2000, month.selectedIndex + 1, 0)).getUTCDate();
    if (Number(day.value) > lastDay) day.value = '';
    for (const option of day.options) {
      if (option.value) option.disabled = Number(option.value) > lastDay;
    }
    query.value = day.value ? month.value + ' ' + day.value : '';
    copy.disabled = !day.value;
    message.textContent = day.value ? '' : hints.missing;
  }

  copy.addEventListener('click', async () => {
    const text = query.value;
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      if (text === query.value) message.textContent = hints.copied;
    } catch {
      if (text === query.value) message.textContent = hints.manual;
    }
  });
  panel.addEventListener('change', update);
  window.addEventListener('pageshow', update);
  update();
  panel.hidden = false;
})();
