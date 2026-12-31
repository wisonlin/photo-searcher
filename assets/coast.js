(() => {
  const sample = document.querySelector('.coast');
  const grid = sample.querySelector('.coast-grid');
  const count = sample.querySelector('output');
  const ja = document.documentElement.lang === 'ja';
  const trio = sample.querySelector('.coast-trio');
  const status = trio?.querySelector('[role=status]');
  const fallback = trio?.querySelector('input');
  let selectedURL;

  // Use the original JPEGs from the static exercise, never the incoming URL.
  const demo = new URL('demo/', document.currentScript.src);
  const saveOne = trio?.querySelector('[data-save-one]');
  const saveThree = trio?.querySelector('[data-save-three]');
  const share = saveThree?.querySelector('button');
  let ready;
  async function prepareTrio(picks, url) {
    if (!share || !navigator.share || !navigator.canShare || demo.origin !== location.origin) return;
    const urls = picks.map(item => item.nextElementSibling.src);
    if (new Set(urls).size !== 3 || !urls.every(src =>
      src.startsWith(demo.href) && /^(coast|shore)\/(beach|cafe)-\d{2}\.jpg$/.test(src.slice(demo.href.length)))) return;
    const files = await Promise.all(urls.map(async src => {
      const res = await fetch(src, { mode: 'same-origin', cache: 'force-cache', redirect: 'error' });
      const image = await res.blob();
      if (!res.ok || !image.size || image.type !== 'image/jpeg') throw new Error('Invalid sample');
      return new File([image], src.split('/').pop(), { type: image.type });
    }));
    if (selectedURL !== url || !navigator.canShare({ files })) return;
    ready = files;
    saveThree.hidden = false;
    saveOne.hidden = true;
  }
  share?.addEventListener('click', async () => {
    if (!ready || share.disabled) return;
    const files = ready;
    share.disabled = true;
    try {
      await navigator.share({ files });
    } catch (error) {
      if (ready === files && error.name !== 'AbortError') {
        saveThree.hidden = true;
        saveOne.hidden = false;
      }
    } finally {
      share.disabled = false;
    }
  });

  function showTrio(picks) {
    if (!trio) return;
    ready = null;
    if (saveThree) saveThree.hidden = true;
    if (saveOne) saveOne.hidden = false;
    status.textContent = '';
    fallback.hidden = true;
    fallback.value = '';
    selectedURL = null;
    trio.hidden = picks.length !== 3;
    const hint = sample.querySelector('[data-trio-hint]');
    const extra = picks.length - 3;
    hint.hidden = !trio.hidden;
    if (extra > 0) {
      hint.textContent = ja ? 'あと' + extra + '枚のチェックを外すと、3枚になります。'
        : 'Uncheck ' + extra + ' more to keep three.';
    } else if (extra < 0) {
      hint.textContent = ja ? 'あと' + (-extra) + '枚選ぶと、3枚になります。'
        : 'Choose ' + (-extra) + ' more to make three.';
    }
    const strip = trio.querySelector('.coast-strip');
    strip.replaceChildren();
    if (trio.hidden) return;

    // Only use the static sample grid. Never copy incoming parameters or
    // construct an image URL from the address bar.
    const day = sample.querySelector('button[data-set][aria-pressed=true]').dataset.set;
    const url = new URL(document.querySelector('link[rel=canonical]').href);
    url.searchParams.set('ps_from', ja ? 'trio_ja' : 'trio_en');
    url.hash = ['picks', day, ...picks.map(item => item.dataset.shot)].join('-');
    selectedURL = url.href;
    for (const item of picks) {
      const preview = item.nextElementSibling.cloneNode();
      preview.alt = item.getAttribute('aria-label');
      strip.append(preview);
    }
    // Preparing files can fail offline. Individual long-press saving still works.
    prepareTrio(picks, selectedURL).catch(() => {});
  }

  trio?.querySelector('[data-copy-trio]').addEventListener('click', async () => {
    const url = selectedURL;
    if (!url) return;
    try {
      await navigator.clipboard.writeText(url);
      if (url === selectedURL) status.textContent = ja ? 'リンクをコピーしました。' : 'Link copied.';
    } catch {
      if (url !== selectedURL) return;
      fallback.value = url;
      fallback.hidden = false;
      fallback.select();
      status.textContent = ja ? 'このリンクをコピーしてください。' : 'Copy the link below.';
    }
  });

  function showCount() {
    const picks = Array.from(grid.querySelectorAll('input:checked'));
    count.textContent = ja ? picks.length + '枚を選択中' : picks.length + ' selected';
    showTrio(picks);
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
  function restoreTrio() {
    const match = /^#picks-(beach|cafe|weekend)-([bc]\d{2})-([bc]\d{2})-([bc]\d{2})$/.exec(location.hash);
    if (!trio || !match) return false;
    const day = buttons.find(button => button.dataset.set === match[1]);
    if (!day) return false;
    const ids = new Set(match.slice(2));
    const available = Array.from(sets.get(day.dataset.set).querySelectorAll('input[data-shot]'));
    if (ids.size !== 3 || available.filter(item => ids.has(item.dataset.shot)).length !== 3) return false;
    openSet(day);
    grid.querySelectorAll('input').forEach(item => { item.checked = ids.has(item.dataset.shot); });
    showCount();
    sample.scrollIntoView({block: 'start'});
    return true;
  }
  days.hidden = false;
  window.addEventListener('hashchange', restoreTrio);
  // Old English pins point to the original weekend challenge.
  if (!restoreTrio() && location.hash !== '#pick-three') {
    const beach = days.querySelector('[data-set="beach"]');
    if (beach && beach !== buttons[0]) openSet(beach);
  }
})();
