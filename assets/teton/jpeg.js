(() => {
  const el = name => document.getElementById('jpeg-' + name);
  const mb = el('mb'), edge = el('edge'), chooser = el('files'), list = el('list');
  const assets = new URL('.', document.currentScript.src);
  // Two real JPEG copies at each export setting. Only these examples have previews.
  const examples = [
    {name: 'Road · 1,600 px', bytes: 591460, width: 1067, height: 1600, sample: 'road.webp'},
    {name: 'River · 1,600 px', bytes: 698935, width: 1600, height: 1067, sample: 'bend.webp'},
    {name: 'Road · 1,200 px', bytes: 342389, width: 800, height: 1200, sample: 'road.webp'},
    {name: 'River · 1,200 px', bytes: 404520, width: 1200, height: 800, sample: 'bend.webp'}
  ];
  let batch = examples, version = 0;
  const number = n => n.toLocaleString('en-US');

  // Read only the stored frame dimensions. Long side is independent of EXIF rotation.
  function dimensions(data, complete) {
    if (data.byteLength < 4 || data.getUint16(0) !== 0xffd8) return null;
    let i = 2, frame = null;
    while (i < data.byteLength && data.getUint8(i) === 0xff) {
      while (i < data.byteLength && data.getUint8(i) === 0xff) i++;
      if (i + 3 > data.byteLength) break;
      const marker = data.getUint8(i++);
      if (marker === 0xd9) break;
      const length = data.getUint16(i);
      if (length < 2 || i + length > data.byteLength) break;
      if (marker === 0xda) {
        if (!frame || length < 8 || length !== 6 + 2 * data.getUint8(i + 2)) break;
        // A complete small file must contain an end marker after the scan starts.
        if (complete) {
          for (let j = i + length + 1; j + 1 < data.byteLength; j++) {
            if (data.getUint16(j) === 0xffd9) return frame;
          }
          break;
        }
        return frame;
      }
      if ([0xc0, 0xc1, 0xc2].includes(marker)) {
        if (length < 11 || length !== 8 + 3 * data.getUint8(i + 7)) break;
        const height = data.getUint16(i + 3), width = data.getUint16(i + 5);
        if (!width || !height || frame) break;
        frame = {width, height};
      }
      i += length;
    }
    return null;
  }

  async function inspect(file) {
    const result = {name: file.name, bytes: file.size};
    if (!/\.jpe?g$/i.test(file.name)) return {...result, warning: 'Export a .jpg or .jpeg copy'};
    try {
      const data = new DataView(await file.slice(0, 256 * 1024).arrayBuffer());
      const frame = dimensions(data, file.size === data.byteLength);
      if (frame) return {...result, ...frame};
    } catch { /* An inaccessible file is never counted as a match. */ }
    return {...result, warning: 'Couldn’t confirm JPEG dimensions. Check in Files.'};
  }

  function paint() {
    const size = mb.value.trim().replace(/^\./, '0.'), pixels = edge.value.trim();
    const validSize = !size || (/^\d{1,6}([.]\d{1,6})?$/.test(size) && +size > 0);
    const validPixels = !pixels || (/^\d{1,7}$/.test(pixels) && +pixels > 0);
    mb.setAttribute('aria-invalid', !validSize);
    edge.setAttribute('aria-invalid', !validPixels);
    list.replaceChildren();
    const heading = el('result');
    if (!batch) return;
    const demo = batch === examples;
    el('scope').textContent = demo ? 'Example files' : 'Your files';
    el('explain').hidden = !demo;
    if (!validSize || !validPixels || (!pixels && !size)) {
      heading.textContent = !validSize ? 'Enter a positive size in MB, such as 0.6.' :
        !validPixels ? 'Enter whole pixels, such as 1200.' : 'Enter at least one limit.';
      return;
    }
    const max = Math.round(Number(size) * 1000000);
    let fits = 0;
    for (const file of batch) {
      const reasons = [];
      if (file.warning) reasons.push(file.warning);
      if (size && file.bytes >= max) reasons.push('Reduce by at least ' + number(file.bytes - max + 1) +
        (file.bytes === max ? ' byte' : ' bytes'));
      const long = Math.max(file.width, file.height);
      if (pixels && long > Number(pixels)) reasons.push(number(long - Number(pixels)) + ' px over');
      const row = document.createElement('li');
      if (file.sample) {
        const img = new Image();
        img.src = new URL(file.sample, assets);
        img.alt = '';
        row.append(img);
      }
      const words = document.createElement('div');
      const title = document.createElement('bdi'), facts = document.createElement('small');
      title.textContent = file.name;
      facts.textContent = (file.width ? number(file.width) + ' × ' + number(file.height) + ' px · ' : '') +
        number(file.bytes) + ' bytes';
      const verdict = document.createElement('strong');
      if (reasons.length) row.className = 'needs-check';
      else fits++;
      verdict.textContent = reasons.length ? reasons.join(' · ') : 'Fits';
      words.append(title, facts, verdict);
      row.append(words);
      list.append(row);
    }
    heading.textContent = fits + ' of ' + batch.length + (fits === 1 ? ' fits' : ' fit');
  }

  function reset() {
    version++;
    chooser.value = '';
    mb.value = '3';
    edge.value = '1200';
    batch = examples;
    paint();
  }
  chooser.addEventListener('change', async () => {
    const files = Array.from(chooser.files);
    chooser.value = '';
    if (!files.length) return;
    const run = ++version;
    batch = null;
    list.replaceChildren();
    el('scope').textContent = 'Your files';
    el('explain').hidden = true;
    if (files.length > 24) {
      el('result').textContent = 'Choose up to 24 files. None checked.';
      return;
    }
    el('result').textContent = 'Checking ' + files.length + (files.length === 1 ? ' file…' : ' files…');
    const current = [];
    for (const file of files) {
      current.push(await inspect(file));
      if (run !== version) return;
    }
    batch = current;
    paint();
  });
  for (const input of [mb, edge]) input.addEventListener('input', paint);
  el('reset').addEventListener('click', reset);
  window.addEventListener('pagehide', reset);
  reset();
  el('controls').hidden = false;
  el('panel').hidden = false;
})();
