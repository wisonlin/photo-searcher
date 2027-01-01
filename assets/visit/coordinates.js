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
