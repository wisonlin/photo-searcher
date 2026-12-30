// Prepare only the exercise's public example photos. Never open a picker or infer a save.
(() => {
  const panel = document.querySelector('.sample-save');
  const pictures = document.querySelectorAll('[data-samples] img');
  if (!panel || !navigator.share || !navigator.canShare) return;
  const base = new URL('demo/', document.currentScript.src);
  const groups = [
    ['tram-crop.jpg', 'tram-street.jpg'],
    ['shore/beach-00.jpg', 'shore/beach-03.jpg', 'shore/beach-08.jpg'],
    ['shore/beach-03.jpg', 'shore/beach-08.jpg', 'shore/beach-15.jpg'],
    ['midnight/cocoa.jpg', 'midnight/lighthouse.jpg', 'midnight/gold.jpg', 'midnight/pink.jpg']
  ];
  const matched = groups.find(group => group.length === pictures.length &&
    group.every((path, i) => pictures[i].src === new URL(path, base).href));
  if (base.origin !== location.origin || !matched) return;

  async function prepare(path) {
    const url = new URL(path, base);
    const response = await fetch(url, { mode: 'same-origin', cache: 'force-cache', redirect: 'error' });
    const jpeg = await response.blob();
    if (!response.ok || !jpeg.size || jpeg.type !== 'image/jpeg') throw new Error('No sample');
    // Keep the capture date in the original EXIF metadata.
    return new File([jpeg], url.pathname.split('/').pop(), { type: jpeg.type });
  }

  async function enable() {
    const files = await Promise.all(matched.map(prepare));
    if (!navigator.canShare({ files })) return;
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
  if (pictures[0].complete) load();
  else pictures[0].addEventListener('load', load, { once: true });
})();
