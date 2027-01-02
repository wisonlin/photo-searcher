(() => {
  'use strict';
  const get = id => document.getElementById(id);
  const picker = get('clips'), reset = get('restore'), table = get('clip-list');
  const status = get('clip-status'), total = get('clip-total'), title = get('clip-heading');
  const sizeButton = get('biggest'), lengthButton = get('longest');
  const columns = table.closest('table').tHead.rows[0].cells;
  const initial = {title: title.textContent, total: total.textContent, hint: status.textContent};
  const examples = [...table.rows].map((row, index) => ({
    row, index, bytes: Number(row.dataset.bytes), seconds: Number(row.dataset.sec)
  }));
  let rows = examples, byLength = false, active;
  const number = new Intl.NumberFormat('en-US');
  const exact = n => number.format(n) + (n === 1 ? ' byte' : ' bytes');
  function size(n) {
    if (n < 1000) return exact(n);
    if (n < 1e6) return number.format(Math.round(n / 1000)) + ' KB';
    return n < 1e9 ? (n / 1e6).toFixed(2) + ' MB' : (n / 1e9).toFixed(2) + ' GB';
  }
  function clock(seconds) {
    const ms = Math.round(seconds * 1000);
    const two = n => String(n).padStart(2, '0');
    const hours = Math.floor(ms / 3600000);
    const minutes = Math.floor(ms / 60000) % 60;
    const fraction = String(ms % 1000).padStart(3, '0').replace(/0+$/, '');
    return (hours ? hours + ':' + two(minutes) : minutes) + ':' +
      two(Math.floor(ms / 1000) % 60) + (fraction ? '.' + fraction : '');
  }
  function order() {
    const sorted = [...rows].sort((a, b) =>
      (byLength ? (b.seconds ?? -1) - (a.seconds ?? -1) : b.bytes - a.bytes) || a.index - b.index);
    table.replaceChildren(...sorted.map(item => item.row));
    sizeButton.setAttribute('aria-pressed', String(!byLength));
    lengthButton.setAttribute('aria-pressed', String(byLength));
    columns[byLength ? 1 : 2].removeAttribute('aria-sort');
    columns[byLength ? 2 : 1].setAttribute('aria-sort', 'descending');
    if (rows === examples) {
      status.textContent = byLength ? 'Herd runs longest at ten seconds. It has the smallest file.' : initial.hint;
      return;
    }
    const unknown = rows.filter(item => item.seconds === null).length;
    const pending = rows.filter(item => item.seconds === undefined).length;
    status.textContent = (byLength ? 'Longest first.' : 'Largest first.') +
      (pending ? ' Reading durations…' : '') +
      (unknown ? ' Duration unavailable for ' + unknown + (byLength ? ' (shown last).' : '.') : '');
  }
  function showExamples() {
    active?.abort();
    active = null;
    picker.value = '';
    title.textContent = initial.title;
    total.textContent = initial.total;
    rows = examples;
    byLength = false;
    get('clip-credit').hidden = false;
    reset.hidden = true;
    order();
  }
  function fileRow(file, index) {
    const row = document.createElement('tr');
    const name = document.createElement('th');
    const safe = document.createElement('bdi');
    name.scope = 'row';
    safe.textContent = file.name;
    name.append((index + 1) + '. ', safe);
    row.append(name);
    const bytes = row.insertCell();
    bytes.textContent = size(file.size);
    if (file.size >= 1000) {
      const small = document.createElement('small');
      small.textContent = exact(file.size);
      bytes.append(small);
    }
    row.insertCell().textContent = '…';
    return {row, index, bytes: file.size};
  }
  // One temporary media element at a time. No playback or drawing video frames.
  function duration(file, signal) {
    if (!file.size || !URL.createObjectURL) return null;
    return new Promise(resolve => {
      const video = document.createElement('video');
      const url = URL.createObjectURL(file);
      const timer = setTimeout(unavailable, 6000);
      function unavailable() { finish(null); }
      function finish(value) {
        clearTimeout(timer);
        signal.removeEventListener('abort', unavailable);
        video.onloadedmetadata = video.onerror = null;
        video.removeAttribute('src');
        video.load();
        URL.revokeObjectURL(url);
        resolve(value);
      }
      signal.addEventListener('abort', unavailable);
      video.preload = 'metadata';
      video.muted = true;
      video.playsInline = true;
      video.onerror = unavailable;
      video.onloadedmetadata = () => {
        const value = video.duration;
        finish(video.videoWidth && Number.isFinite(value) && value > 0 ? value : null);
      };
      video.src = url;
    });
  }
  picker.addEventListener('change', async () => {
    const files = [...picker.files];
    if (!files.length) return;
    picker.value = '';
    if (files.length > 12 || !files.every(f =>
      f.type.startsWith('video/') || /\.(mp4|mov|m4v)$/i.test(f.name))) {
      status.textContent = 'Choose 1–12 video files together. The current list is unchanged.';
      return;
    }
    active?.abort();
    active = new AbortController();
    const {signal} = active;
    title.textContent = 'Selected files';
    const bytes = files.reduce((sum, file) => sum + file.size, 0);
    total.textContent = files.length + (files.length === 1 ? ' file · ' : ' files · ') + size(bytes) + ' total';
    rows = files.map(fileRow);
    reset.hidden = false;
    get('clip-credit').hidden = true;
    order();
    for (const [i, file] of files.entries()) {
      let seconds = null;
      try { seconds = await duration(file, signal); } catch { /* Size remains usable. */ }
      if (signal.aborted) return;
      rows[i].seconds = seconds;
      rows[i].row.cells[2].textContent = seconds === null ? 'Unknown' : clock(seconds);
      if (byLength || i === rows.length - 1) order();
    }
  });
  reset.addEventListener('click', () => { showExamples(); picker.focus(); });
  sizeButton.addEventListener('click', () => { byLength = false; order(); });
  lengthButton.addEventListener('click', () => { byLength = true; order(); });
  window.addEventListener('pagehide', showExamples);
  document.querySelector('.clip-sort').hidden = false;
  get('clip-controls').hidden = false;
})();
