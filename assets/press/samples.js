// Only share the two fixed sets of public park samples. Never read local files.
(() => {
  if (!navigator.canShare || !navigator.share || !window.IntersectionObserver) return;
  const base = new URL('../yellowstone/', document.currentScript.src);
  if (base.origin !== location.origin) return;
  const scenes = ['snow', 'graze', 'bison'];

  async function read(name) {
    const type = name.endsWith('.jpg') ? 'image/jpeg' : 'video/mp4';
    const response = await fetch(new URL(name, base), { mode: 'same-origin', redirect: 'error' });
    if (!response.ok) throw new Error('Sample unavailable');
    const file = await response.blob();
    if (file.type !== type || !file.size) throw new Error('Invalid media');
    return new File([file], name, { type });
  }

  function setup(panel) {
    const button = panel.querySelector('button');
    const hint = panel.querySelector('[role="status"]');
    if (!button || !hint) return;
    const fallback = hint.textContent;
    const names = panel.hasAttribute('data-timed-clips')
      ? scenes.map(id => 'timed-' + id + '.mp4')
      : scenes.flatMap(id => [id + '.jpg', id + '.mp4']);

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
      hint.textContent = hint.dataset.ready || 'Choose the save option in the share sheet, or open the files individually.';
      button.hidden = false;
    }
    const load = () => prepare().catch(() => { /* Individual links still work. */ });
    const disclosure = panel.closest('details');
    if (disclosure) {
      // Don't fetch the clips until the reader asks for the sample set.
      function onOpen() {
        if (!disclosure.open) return;
        disclosure.removeEventListener('toggle', onOpen);
        load();
      }
      disclosure.addEventListener('toggle', onOpen);
      onOpen();
      return;
    }
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(e => e.isIntersecting)) return;
      observer.disconnect();
      load();
    });
    observer.observe(panel);
  }

  document.querySelectorAll('#bison-samples .files, [data-wildlife-files], [data-timed-clips]').forEach(setup);
})();
