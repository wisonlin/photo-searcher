// Copy the displayed practice pin only when asked. No device location or clipboard read.
(() => {
  const pin = document.querySelector('#visit-samples .visit-pin');
  if (!pin || !navigator.clipboard?.writeText) return;
  const copy = pin.querySelector('button');
  const status = pin.querySelector('[role="status"]');
  copy.addEventListener('click', async () => {
    status.textContent = '';
    try {
      await navigator.clipboard.writeText(pin.querySelector('code').textContent);
      status.textContent = 'Copied. Paste in Search by Address.';
    } catch {
      status.textContent = 'Select the numbers above and copy them manually.';
    }
  });
  copy.hidden = false;
})();

// The original JPEG timestamps include the Seattle offset. Convert only these
// three examples, using the browser’s time zone on the day of each shot.
(() => {
  const table = document.querySelector('#visit-time table');
  if (!table) return;
  const times = [...table.querySelectorAll('time')];
  const local = times.map(time => new Date(time.dateTime));
  if (local.some(date => Number.isNaN(date.valueOf()))) return;
  const two = n => String(n).padStart(2, '0');
  local.forEach((date, i) => {
    const cell = times[i].closest('tr').lastElementChild;
    cell.textContent = two(date.getHours()) + ':' + two(date.getMinutes());
    if (date.getDate() !== Number(times[i].dateTime.slice(8, 10))) {
      const day = document.createElement('small');
      day.textContent = date.toLocaleDateString('en-US', {month: 'short', day: 'numeric'});
      cell.append(day);
    }
  });
  table.querySelectorAll('[hidden]').forEach(el => { el.hidden = false; });
})();
