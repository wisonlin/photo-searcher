// Mirror PhotoExportSettings.dimensions for the public iPhone presets.
// Use numbers only. No file picker, form submission, storage or requests.
(() => {
  const limits = [1200, 1600, 2400];
  const fmt = n => n.toLocaleString('en-US');
  const size = (w, h) => fmt(w) + ' × ' + fmt(h) + ' px';

  function resize(w, h, limit) {
    const scale = Math.min(1, limit / Math.max(w, h));
    return { x: Math.max(1, Math.round(w * scale)), y: Math.max(1, Math.round(h * scale)) };
  }

  // Keep the kind of limit when switching tools, never put personal dimensions in a URL.
  const startMinimum = new URLSearchParams(location.search).get('rule') === 'minimum';
  function linkTools(minimum) {
    const link = document.querySelector('a[data-size-link]');
    if (!link) return;
    const url = new URL(link.href);
    if (minimum) url.searchParams.set('rule', 'minimum');
    else url.searchParams.delete('rule');
    link.href = url.href;
  }

  // A club can ask that an image actually touch one edge of its projection box.
  // Test the app presets as exported, including pixel rounding, before suggesting a custom size.
  function edgeAdvice({x, y}, maxW, maxH, copies) {
    if (x < maxW && y < maxH) {
      return 'The original falls short on both sides. Look for a higher-resolution photo.';
    }
    const onEdge = p => p.x <= maxW && p.y <= maxH && (p.x === maxW || p.y === maxH);
    if (onEdge({x, y})) return size(x, y) + '. The original already reaches a limit.';
    const preset = copies.findIndex(onEdge);
    if (preset >= 0) {
      const copy = copies[preset];
      return size(copy.x, copy.y) + '. Choose ' + fmt(limits[preset]) + ' px in PhotoSearcher.';
    }
    const scale = Math.min(maxW / x, maxH / y);
    return size(Math.max(1, Math.round(x * scale)), Math.max(1, Math.round(y * scale))) +
      '. Use a custom resize tool with proportions locked.';
  }

  function pixels(field) {
    const s = field.value.trim();
    const n = /^(?:[0-9]+|[0-9]{1,3}(?:,[0-9]{3})+)$/.test(s)
      ? Number(s.replace(/,/g, '')) : 0;
    const valid = n > 0 && n <= 999999;
    field.setAttribute('aria-invalid', String(!valid));
    return valid ? n : 0;
  }

  function shortfall({x, y}, width, height) {
    const missing = [];
    if (x < width) missing.push(fmt(width - x) + ' px too narrow');
    if (y < height) missing.push(fmt(height - y) + ' px too short');
    return missing.join(' and ');
  }

  // A listing can require both sides to meet a minimum, even in portrait orientation.
  function minimumAdvice(originals, options, width, height) {
    const fits = p => p.x >= width && p.y >= height;
    const gaps = originals.map((p, i) => {
      const gap = shortfall(p, width, height);
      return gap ? (i ? 'B' : 'A') + ' is ' + gap + '.' : '';
    }).filter(Boolean);
    if (gaps.length) {
      return {
        title: gaps.length === 2 ? 'Both originals fall short' : 'One original falls short',
        why: gaps.join(' '), output: originals,
        tip: 'These are the original sizes. Choose a larger source for each photo that falls short.'
      };
    }
    const first = options.findIndex(pair => pair.every(fits));
    if (first < 0) {
      return {
        title: 'Keep the originals', output: originals,
        why: 'Both originals meet the minimum, but no single export preset works for both.',
        tip: 'Check any file size limit separately before uploading.'
      };
    }
    const output = options[first];
    const changed = output.some((p, i) => p.x !== originals[i].x || p.y !== originals[i].y);
    if (!changed) {
      return {
        title: 'Both originals fit', output: originals,
        why: 'You can keep both photos at their original dimensions.',
        tip: 'No shared preset reduces either photo while keeping both large enough.'
      };
    }
    let why = 'Both originals meet the minimum. These are the smallest copies you can make together with the presets.';
    if (first > 0) {
      const prev = options[first - 1];
      const i = prev.findIndex(p => !fits(p));
      why = 'At ' + fmt(limits[first - 1]) + ' px, ' + (i ? 'B' : 'A') + ' would be ' +
        size(prev[i].x, prev[i].y) + ', below the minimum of ' + size(width, height) + '.';
    }
    return {
      title: 'Choose the ' + fmt(limits[first]) + ' px preset', why, output, preset: limits[first],
      tip: 'These copies meet both minimums. Keep the originals if you want the most detail.'
    };
  }

  function setupPair(form) {
    const part = id => document.getElementById('pair-' + id);
    const inputs = Array.from(form.querySelectorAll('input'));
    const presets = form.querySelectorAll('[data-box]');
    const shots = document.querySelectorAll('.fit-shots > div');
    const rule = part('rule');
    const boxes = {maximum: [[1600, 1200], [1920, 1080]], minimum: [[1200, 800], [1024, 683]]};
    const saved = {maximum: boxes.maximum[0], minimum: boxes.minimum[0]};
    let mode = 'maximum';

    function applyMode(value) {
      saved[mode] = [inputs[0].value, inputs[1].value];
      mode = value;
      linkTools(mode === 'minimum');
      const prefix = mode === 'minimum' ? 'Min' : 'Max';
      part('width').textContent = prefix + ' width (px)';
      part('height').textContent = prefix + ' height (px)';
      part('edge').hidden = mode === 'minimum';
      [inputs[0].value, inputs[1].value] = saved[mode];
      presets.forEach((button, i) => {
        const box = boxes[mode][i];
        button.dataset.box = box.join(',');
        button.textContent = box.map(fmt).join(' × ');
      });
    }

    function showExport(preset) {
      part('actions').hidden = !preset;
      if (preset) part('preset').textContent = fmt(preset) + ' px';
    }

    function refresh() {
      const values = inputs.map(pixels);
      const [maxW, maxH, w1, h1, w2, h2] = values;
      const headline = part('result');
      const why = part('why');
      const separate = part('separate');
      presets.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.box === [maxW, maxH].join(','))));
      part('details').hidden = values.includes(0);
      if (values.includes(0)) {
        headline.textContent = 'Check the highlighted dimensions';
        why.textContent = 'Use whole numbers from 1 to 999,999 pixels.';
        return;
      }
      const originals = [{x: w1, y: h1}, {x: w2, y: h2}];
      const options = limits.map(limit => originals.map(({x, y}) => resize(x, y, limit)));
      if (mode === 'minimum') {
        const result = minimumAdvice(originals, options, maxW, maxH);
        headline.textContent = result.title;
        why.textContent = result.why;
        separate.textContent = result.tip;
        showExport(result.preset);
        showCopies(result.output, values, Math.max(...result.output.map(p => p.x)),
          Math.max(...result.output.map(p => p.y)));
        return;
      }
      const fits = ({x, y}) => x <= maxW && y <= maxH;
      // Smaller caps always fit when a larger cap does.
      const counts = originals.map((_, i) => options.filter(pair => fits(pair[i])).length);
      const count = Math.min(...counts);
      const unchanged = originals.every(fits);
      const names = ['A', 'B'];
      let output;
      showExport(!count || unchanged ? null : limits[count - 1]);
      if (unchanged) {
        headline.textContent = 'Both originals fit';
        why.textContent = 'You can keep both photos at their original dimensions.';
        output = originals;
        separate.textContent = 'Check any file size limit separately before submitting.';
      } else if (!count) {
        headline.textContent = 'No shared preset fits';
        const custom = [];
        let other = '';
        output = originals.map(({x, y}, i) => {
          if (fits({x, y})) {
            other = 'Keep ' + names[i] + ' at its original size.';
            return {x, y};
          }
          if (counts[i]) {
            const best = counts[i] - 1;
            other = 'Export ' + names[i] + ' separately at ' + fmt(limits[best]) + ' px in PhotoSearcher.';
            return options[best][i];
          }
          custom.push(names[i]);
          const long = Math.max(x, y);
          return resize(x, y, Math.floor(Math.min(maxW * long / x, maxH * long / y)));
        });
        why.textContent = 'Even the 1,200 px setting is too large for ' + custom.join(' and ') +
          '. Use a custom resize tool for ' + (custom.length === 2 ? 'both photos.' : 'that photo.');
        separate.textContent = other || 'Use the dimensions shown for each photo when resizing separately.';
      } else {
        headline.textContent = 'Use ' + fmt(limits[count - 1]) + ' px for both';
        output = options[count - 1];
        const next = options[count];
        if (next) {
          const i = next.findIndex(o => !fits(o));
          const {x, y} = next[i];
          why.textContent = 'With a ' + fmt(limits[count]) + ' px long edge, ' + names[i] + ' would be ' +
            (y > maxH ? fmt(y - maxH) + ' px too tall.' : fmt(x - maxW) + ' px too wide.');
        } else {
          why.textContent = 'Both photos fit at the largest long-edge setting in PhotoSearcher.';
        }
        const larger = [];
        originals.forEach(({x, y}, i) => {
          const best = counts[i] - 1;
          const copy = options[best][i];
          if (fits({x, y}) && Math.max(x, y) > limits[best]) {
            larger.push('Keep the original of ' + names[i] + ' for ' + size(x, y) + '.');
          } else if (copy.x > output[i].x || copy.y > output[i].y) {
            larger.push('Export ' + names[i] + ' separately at ' + fmt(limits[best]) +
              ' px to keep more detail (' + size(copy.x, copy.y) + ').');
          }
        });
        separate.textContent = larger.join(' ') || 'Separate exports with these presets won’t give you larger copies.';
      }
      showCopies(output, values, maxW, maxH);
      originals.forEach((original, i) => {
        const advice = part('edge' + (i + 1));
        if (advice) advice.textContent = edgeAdvice(original, maxW, maxH, options.map(pair => pair[i]));
      });
    }

    function showCopies(output, values, maxW, maxH) {
      shots.forEach((shot, i) => {
        const {x, y} = output[i];
        const boundary = shot.querySelector('.fit-boundary');
        const frame = shot.querySelector('.fit-frame');
        // Centre the figure even for narrow limits. Never distort the sample photo.
        boundary.style.aspectRatio = maxW + ' / ' + maxH;
        boundary.style.width = Math.min(100, 125 * maxW / maxH) + '%';
        frame.style.width = x / maxW * 100 + '%';
        frame.style.height = y / maxH * 100 + '%';
        frame.querySelector('img').hidden = [2 + i * 2, 3 + i * 2].some(j =>
          values[j] !== Number(inputs[j].defaultValue));
        shot.querySelector('strong span').textContent = size(x, y);
      });
    }

    if (rule) {
      rule.value = startMinimum ? 'minimum' : 'maximum';
      applyMode(rule.value);
      rule.addEventListener('change', () => {
        applyMode(rule.value);
        refresh();
      });
    }
    form.addEventListener('input', e => { if (e.target !== rule) refresh(); });
    presets.forEach(button => button.addEventListener('click', () => {
      [inputs[0].value, inputs[1].value] = button.dataset.box.split(',');
      refresh();
    }));
    part('reset').addEventListener('click', () => {
      inputs.forEach(input => { input.value = input.defaultValue; });
      [inputs[0].value, inputs[1].value] = boxes[mode][0];
      refresh();
    });
    refresh();
    part('fallback').hidden = true;
    form.hidden = false;
  }

  const pair = document.getElementById('pair-fields');
  if (pair) return setupPair(pair);
  const byId = part => document.getElementById('px-' + part);
  const controls = byId('controls');
  if (!controls) return;
  const rule = byId('rule');
  const width = byId('w'), height = byId('h');
  const minimumBox = byId('min-box');
  if (startMinimum && minimumBox) rule.value = 'min-box';

  function update() {
    const lower = rule.value === 'min-box';
    const box = rule.value === 'box' || lower;
    const minimum = rule.value === 'min' || lower;
    byId('box').hidden = rule.value !== 'box';
    if (minimumBox) minimumBox.hidden = !lower;
    byId('limit').hidden = box;
    linkTools(lower);
    const [w, h] = [pixels(width), pixels(height)];
    const prefix = lower ? 'min-' : 'max-';
    const limitW = box && pixels(byId(prefix + 'w'));
    const limitH = box && pixels(byId(prefix + 'h'));
    const edge = !box && pixels(byId('long'));
    const valid = w && h && (box ? limitW && limitH : edge);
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
    function fits(x, y) {
      if (lower) return x >= limitW && y >= limitH;
      if (box) return x <= limitW && y <= limitH;
      return minimum ? Math.max(x, y) >= edge : Math.max(x, y) <= edge;
    }
    const choices = limits.map(limit => {
      const { x, y } = resize(w, h, limit);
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
      if (lower) {
        const gap = shortfall({x: w, y: h}, limitW, limitH);
        result.textContent = gap ? 'This photo is too small' : 'Keep the original size';
        detail.textContent = gap ? 'The original is ' + gap + '. Choose a larger photo.'
          : 'The original meets both minimums. Even the 2,400 px copy would be ' +
            shortfall(choices[choices.length - 1], limitW, limitH) + '.';
      } else if (minimum) {
        result.textContent = original < edge ? 'This photo is too small' : 'Keep the original size';
        detail.textContent = original < edge
          ? 'The long edge is ' + fmt(original) + ' px. Choose a photo at least ' + fmt(edge) + ' px on its longer side.'
          : 'Your photo meets the minimum. The largest Batch Export setting is 2,400 px, which is below it.';
      } else {
        const max = box ? Math.floor(Math.min(limitW * original / w, limitH * original / h)) : edge;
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
        ? ' is the smallest preset that fits.'
        : ' is the largest preset that fits.');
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
