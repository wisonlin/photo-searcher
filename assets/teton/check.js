// Mirror PhotoExportSettings.dimensions for the public iPhone presets.
// Use numbers only. No file picker, form submission, storage or requests.
(() => {
  const byId = part => document.getElementById('px-' + part);
  const controls = byId('controls');
  if (!controls) return;
  const rule = byId('rule');
  const fields = ['w', 'h', 'max-w', 'max-h', 'long'].map(byId);
  const [width, height] = fields;
  const fmt = n => n.toLocaleString('en-US');
  const size = (w, h) => fmt(w) + ' × ' + fmt(h) + ' px';

  function pixels(field) {
    const s = field.value.trim();
    const n = /^(?:[0-9]+|[0-9]{1,3}(?:,[0-9]{3})+)$/.test(s)
      ? Number(s.replace(/,/g, '')) : 0;
    const valid = n > 0 && n <= 999999;
    field.setAttribute('aria-invalid', String(!valid));
    return valid ? n : 0;
  }

  function update() {
    const box = rule.value === 'box';
    const minimum = rule.value === 'min';
    byId('box').hidden = !box;
    byId('limit').hidden = box;
    const [w, h, maxW, maxH, edge] = fields.map(pixels);
    const valid = w && h && (box ? maxW && maxH : edge);
    const result = byId('result');
    const detail = byId('detail');
    const rows = controls.querySelector('tbody');
    rows.replaceChildren();
    byId('options').hidden = !valid;
    byId('next').hidden = true;
    result.parentElement.toggleAttribute('data-alert', true);
    if (!valid) {
      result.textContent = 'Check the highlighted dimensions';
      detail.textContent = 'Use whole numbers from 1 to 999,999 pixels.';
      return;
    }

    const original = Math.max(w, h);
    const fits = (x, y) => box ? x <= maxW && y <= maxH :
      minimum ? Math.max(x, y) >= edge : Math.max(x, y) <= edge;
    const choices = [1200, 1600, 2400].map(limit => {
      const scale = Math.min(1, limit / original);
      const x = Math.max(1, Math.round(w * scale));
      const y = Math.max(1, Math.round(h * scale));
      const ok = fits(x, y);
      const row = rows.insertRow();
      const heading = document.createElement('th');
      heading.scope = 'row';
      heading.textContent = fmt(limit);
      row.append(heading);
      row.insertCell().textContent = size(x, y);
      row.insertCell().textContent = ok ? 'Yes' : 'No';
      return { limit, x, y, ok };
    });

    const good = choices.filter(c => c.ok);
    if (!good.length) {
      if (minimum) {
        result.textContent = original < edge ? 'This photo is too small' : 'Keep the original size';
        detail.textContent = original < edge
          ? 'The long edge is ' + fmt(original) + ' px. Choose a photo at least ' + fmt(edge) + ' px on its longer side.'
          : 'Your photo meets the minimum. The largest Batch Export setting is 2,400 px, which is below it.';
      } else {
        const max = box ? Math.floor(Math.min(maxW * original / w, maxH * original / h)) : edge;
        result.textContent = 'No preset fits';
        detail.textContent = 'Use a custom resize tool and set the long edge to ' + fmt(max) + ' px or less.';
      }
      return;
    }

    const pick = minimum ? good[0] : good[good.length - 1];
    const unchanged = pick.limit >= original;
    result.parentElement.removeAttribute('data-alert');
    byId('next').hidden = false;
    if (unchanged) {
      result.textContent = 'The original fits';
      detail.textContent = 'To keep ' + size(w, h) + ' in a numbered copy, choose ' +
        fmt(good.find(c => c.limit >= original).limit) + ' px.';
    } else if (!minimum && fits(w, h)) {
      result.textContent = 'The original fits';
      detail.textContent = 'For a smaller copy, the 2,400 px setting gives ' + size(pick.x, pick.y) + '.';
    } else {
      result.textContent = 'Choose ' + fmt(pick.limit) + ' px';
      detail.textContent = size(pick.x, pick.y) + (minimum
        ? ' is the smallest preset result that meets the minimum.'
        : ' is the largest preset result that fits.');
    }
  }

  controls.addEventListener('input', update);
  rule.addEventListener('change', update);
  byId('swap').addEventListener('click', () => {
    [width.value, height.value] = [height.value, width.value];
    update();
  });
  update();
  controls.hidden = false;
  byId('fallback').hidden = true;
})();
