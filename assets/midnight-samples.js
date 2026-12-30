// Only prepare the four public JPEGs already shown in this exercise.
// Keep the single-image instructions usable even if file sharing is unavailable.
(() => {
  const panel = document.querySelector('.sample-save');
  const pictures = document.querySelectorAll('.midnight-set img');
  if (!panel || pictures.length !== 4 || !navigator.share || !navigator.canShare) return;

  async function prepare(picture) {
    const url = new URL(picture.src);
    if (url.origin !== location.origin || !url.pathname.includes('/assets/demo/midnight/')) {
      throw new Error('Unexpected sample URL');
    }
    const response = await fetch(url, { mode: 'same-origin', cache: 'force-cache', redirect: 'error' });
    const jpeg = await response.blob();
    if (!response.ok || !jpeg.size || jpeg.type !== 'image/jpeg') throw new Error('No sample');
    // Keep the capture date in the original EXIF metadata.
    return new File([jpeg], url.pathname.split('/').pop(), { type: jpeg.type });
  }

  async function enable() {
    const files = await Promise.all(Array.from(pictures, prepare));
    if (!navigator.canShare({ files })) return;
    const button = panel.querySelector('button');
    button.addEventListener('click', async () => {
      if (button.disabled) return;
      button.disabled = true;
      try {
        await navigator.share({ files });
      } catch (error) {
        if (error.name !== 'AbortError') {
          panel.querySelector('[role="status"]').textContent =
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
