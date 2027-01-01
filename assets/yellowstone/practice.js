// The thumbnails also work as direct links when inline playback is unavailable.
(() => {
  const dialog = document.querySelector('dialog.clip-viewer');
  if (!dialog) return;
  const video = dialog.querySelector('video');
  if (!dialog.showModal || !video.canPlayType('video/mp4')) return;

  document.querySelectorAll('.clip-grid a, #from-still .still-play, #duo a[data-frame], #clip-time a[data-frame]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      dialog.querySelector('strong').textContent = link.dataset.title || link.getAttribute('aria-label').replace(/^Play (.)/, (_, c) => c.toUpperCase());
      video.poster = link.dataset.frame || link.querySelector('img').src;
      video.src = link.href;
      dialog.showModal();
      video.play().catch(() => { /* Playback controls remain available. */ });
    });
  });
  dialog.addEventListener('close', () => {
    video.pause();
    video.removeAttribute('src');
    video.load();
  });
})();
