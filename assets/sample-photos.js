// Prepare only the exercise's public example photos. Never open a picker or infer a save.
(() => {
  // Each include prepares its own files, even when two exercises share a guide.
  const scope = document.currentScript.closest('[data-exercise]') || document;
  const panel = scope.querySelector('.sample-save:not([data-copy-chat])');
  const pictures = scope.querySelectorAll('[data-samples] img');
  if (!panel) return;
  const base = new URL('demo/', document.currentScript.src);
  const groups = [
    ['bags/blue-front.jpg', 'bags/blue-back.jpg', 'bags/green-front.jpg', 'bags/green-back.jpg'],
    ['tram-crop.jpg', 'tram-street.jpg'],
    ['ball/catch.jpg', 'ball/jump.jpg'],
    ['ball/message.jpg'],
    ['ball/message.jpg', 'ball/catch.jpg', 'ball/jump.jpg'],
    ['shore/six-photos.png', 'shore/beach-13.jpg', 'shore/beach-05.jpg'],
    ['shore/beach-00.jpg', 'shore/beach-03.jpg', 'shore/beach-08.jpg'],
    ['shore/beach-03.jpg', 'shore/beach-13.jpg', 'shore/beach-15.jpg'],
    ['shore/beach-00.jpg', 'shore/beach-03.jpg', 'shore/beach-08.jpg', 'tram-street.jpg'],
    ['shore/beach-03.jpg', 'shore/beach-08.jpg', 'shore/beach-15.jpg'],
    ['midnight/cocoa.jpg', 'midnight/lighthouse.jpg', 'shore/beach-15.jpg', 'shore/beach-08.jpg', 'shore/beach-03.jpg'],
    ['seattle/sample-wheel.jpg', 'seattle/sample-coffee.jpg', 'seattle/sample-barista.jpg', 'seattle/sample-flowers.jpg', 'seattle/sample-sunflowers.jpg', 'seattle/sample-pastries.jpg'],
    ['visit/visit-barista.jpg', 'visit/visit-pastries.jpg', 'visit/visit-wheel.jpg', 'visit/visit-flowers.jpg', 'visit/visit-terrace.jpg'],
    Array.from({ length: 8 }, (_, i) => 'month/sample-' + (i + 1) + '.jpg'),
    ['midnight/cocoa.jpg', 'midnight/lighthouse.jpg', 'midnight/gold.jpg', 'midnight/pink.jpg']
  ];
  const matched = groups.find(group => group.length === pictures.length &&
    group.every((path, i) => pictures[i].src === new URL(path, base).href));
  if (base.origin !== location.origin || !matched) return;

  async function prepare(path) {
    const url = new URL(path, base);
    const response = await fetch(url, { mode: 'same-origin', cache: 'force-cache', redirect: 'error' });
    const image = await response.blob();
    const type = path.endsWith('.png') ? 'image/png' : 'image/jpeg';
    if (!response.ok || !image.size || image.type !== type) throw new Error('No sample');
    // Keep the capture date in the original EXIF metadata.
    return new File([image], url.pathname.split('/').pop(), { type });
  }

  // Copy only the published mock chat. Safari needs a PNG and the write
  // has to run inside the tap. Prepare locally without reading the clipboard.
  async function prepareCopy(control, file) {
    const image = await createImageBitmap(file);
    const canvas = document.createElement('canvas');
    canvas.width = image.width;
    canvas.height = image.height;
    try {
      canvas.getContext('2d').drawImage(image, 0, 0);
    } finally {
      image.close();
    }
    const png = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
    if (!png || png.type !== 'image/png') return;
    const button = control.querySelector('button');
    const hint = control.querySelector('[role="status"]');
    button.addEventListener('click', async () => {
      if (button.disabled) return;
      button.disabled = true;
      try {
        await navigator.clipboard.write([new ClipboardItem({ 'image/png': png })]);
        hint.textContent = 'Copied. In PhotoSearcher, tap By Photo, then the clipboard.';
      } catch {
        hint.textContent = panel.hidden
          ? 'Couldn’t copy directly. Touch and hold the picture and choose Copy.'
          : 'Couldn’t copy directly. Try the share sheet below.';
      } finally {
        button.disabled = false;
      }
    });
    panel.querySelector('button').textContent = 'Or use the share sheet';
    control.hidden = false;
  }

  async function enable() {
    const direct = matched.length === 1 && matched[0] === 'ball/message.jpg' &&
      window.isSecureContext && window.ClipboardItem && navigator.clipboard?.write &&
      scope.querySelector('[data-copy-chat]');
    const share = navigator.share && navigator.canShare;
    if (!direct && !share) return;
    const files = await Promise.all(matched.map(prepare));
    if (direct) prepareCopy(direct, files[0]).catch(() => { direct.hidden = true; });
    if (!share || !navigator.canShare({ files })) return;
    const button = panel.querySelector('button');
    const hint = panel.querySelector('[role="status"]');
    const original = Array.from(hint.childNodes);
    button.addEventListener('click', async () => {
      if (button.disabled) return;
      hint.replaceChildren(...original);
      button.disabled = true;
      try {
        await navigator.share({ files });
      } catch (error) {
        if (error.name !== 'AbortError') {
          hint.textContent = panel.dataset.error ||
            'The share sheet couldn’t open. Save the photos one at a time below.';
        }
      } finally {
        button.disabled = false;
      }
    });
    panel.hidden = false;
  }

  const load = () => enable().catch(() => { panel.hidden = true; });
  // Let the large screenshot reach the browser cache before preparing the share sheet.
  function afterPreview() {
    if (pictures[0].complete) load();
    else pictures[0].addEventListener('load', load, { once: true });
  }
  if (scope.tagName === 'DETAILS' && !scope.open) {
    scope.addEventListener('toggle', afterPreview, { once: true });
  } else if (scope !== document && location.hash === '#from-still' && 'IntersectionObserver' in window) {
    // Don't move the linked video exercise by inserting the photo controls above it.
    const nearby = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        nearby.disconnect();
        afterPreview();
      }
    }, { rootMargin: '400px 0px' });
    nearby.observe(scope);
  } else {
    afterPreview();
  }
})();
