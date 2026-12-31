// The thumbnails also work as direct links when inline playback is unavailable.
(() => {
  const gallery = document.getElementById('bison');
  const dialog = gallery.querySelector('dialog');
  const video = dialog.querySelector('video');
  if (!dialog.showModal || !video.canPlayType('video/mp4')) return;

  gallery.querySelectorAll('.clip-grid a').forEach(link => {
    link.addEventListener('click', event => {
      if (event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      dialog.querySelector('strong').textContent = link.getAttribute('aria-label').replace(/^Play (.)/, (_, c) => c.toUpperCase());
      video.poster = link.querySelector('img').src;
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
