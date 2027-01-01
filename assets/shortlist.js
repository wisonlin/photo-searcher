(() => {
  const sample = document.querySelector('.shortlist');
  const picks = Array.from(sample.querySelectorAll('.shortlist-grid button'));
  const bikes = picks.pop();
  const count = sample.querySelector('[role=status] strong');
  const hint = sample.querySelector('[role=status] span');
  const start = hint.textContent;
  const reset = sample.querySelector('.shortlist-row button');
  const feedback = sample.querySelector('p');
  let omitted;

  // Keep the samples in their original order. Only the replacement goes last.
  for (const pick of picks) {
    pick.addEventListener('click', () => {
      omitted = pick;
      pick.hidden = true;
      picks.forEach(item => { item.disabled = true; });
      reset.disabled = false;
      count.textContent = '19 selected';
      hint.textContent = 'Tap + to add the bikes at the end.';
      bikes.hidden = false;
      bikes.focus();
    });
  }

  bikes.addEventListener('click', () => {
    bikes.disabled = true;
    bikes.removeAttribute('aria-label');
    count.textContent = '20 selected';
    hint.textContent = 'The bikes are last. The other 19 stayed in order.';
    feedback.hidden = false;
    reset.focus();
  });

  const addLabel = bikes.getAttribute('aria-label');
  reset.addEventListener('click', () => {
    bikes.hidden = true;
    bikes.disabled = false;
    bikes.setAttribute('aria-label', addLabel);
    picks.forEach(item => { item.disabled = false; });
    omitted.hidden = false;
    feedback.hidden = true;
    count.textContent = '20 selected';
    hint.textContent = start;
    reset.disabled = true;
    omitted.focus();
  });

  sample.hidden = false;

  const film = document.getElementById('share-film');
  film?.addEventListener('toggle', () => {
    if (!film.open) film.querySelector('video').pause();
  });

  // Show the matching simulator screen beside the exercise on wide displays.
  const screens = document.querySelector('.walk-steps');
  if (screens && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver(([entry]) => {
      screens.classList.toggle('show-shortlist', entry.isIntersecting);
    });
    observer.observe(sample);
    const example = document.getElementById('share-example');
    if (example) {
      const pair = new IntersectionObserver(([entry]) => {
        screens.classList.toggle('show-pair', entry.isIntersecting);
      });
      pair.observe(example);
    }
  }
})();
