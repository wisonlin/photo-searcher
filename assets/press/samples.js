// The six public sample files are the entire payload. No picker or upload.
(() => {
  const panel = document.querySelector('#bison-samples .files');
  if (!panel || !navigator.canShare || !navigator.share || !window.IntersectionObserver) return;
  const base = new URL('../yellowstone/', document.currentScript.src);
  if (base.origin !== location.origin) return;
  const button = panel.querySelector('button');
  const hint = panel.querySelector('[role="status"]');
  const fallback = hint.textContent;
  const names = ['snow', 'graze', 'bison'].flatMap(id => [id + '.jpg', id + '.mp4']);

  async function read(name) {
    const type = name.endsWith('.jpg') ? 'image/jpeg' : 'video/mp4';
    const response = await fetch(new URL(name, base), { mode: 'same-origin', redirect: 'error' });
    if (!response.ok) throw new Error('Sample unavailable');
    const file = await response.blob();
    if (file.type !== type || !file.size) throw new Error('Invalid media');
    return new File([file], name, { type });
  }

  async function prepare() {
    const files = await Promise.all(names.map(read));
    if (!navigator.canShare({ files })) return;
    button.addEventListener('click', async () => {
      if (button.disabled) return;
      button.disabled = true;
      try {
        await navigator.share({ files });
      } catch (error) {
        if (error.name !== 'AbortError') {
          button.hidden = true;
          hint.textContent = fallback;
        }
      } finally {
        button.disabled = false;
      }
    });
    hint.textContent = 'Choose the save option in the share sheet, or open the files individually.';
    button.hidden = false;
  }
  const observer = new IntersectionObserver(entries => {
    if (!entries.some(e => e.isIntersecting)) return;
    observer.disconnect();
    prepare().catch(() => { /* Individual links work without the share sheet. */ });
  });
  observer.observe(panel);
})();
