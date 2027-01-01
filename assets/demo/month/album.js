(() => {
  const album = document.querySelector('#album');
  const samples = document.querySelectorAll('#practice [data-samples] img');
  const photos = album.querySelectorAll('figure[data-alternate]');
  // Use only the dated examples already in this guide, in their original order.
  if (samples.length !== 8 || photos.length !== 3) return;
  const status = album.querySelector('[role=status]');
  for (const card of photos) {
    const image = card.querySelector('img');
    const caption = card.querySelector('figcaption');
    const other = samples[Number(card.dataset.alternate) - 1];
    const options = [
      { src: image.src, name: image.alt, date: caption.textContent },
      { src: other.src, name: other.alt, date: card.dataset.date }
    ];
    const button = document.createElement('button');
    const action = document.createElement('span');
    button.type = 'button';
    card.prepend(button);
    button.append(image, action);
    let current = 0;
    function label() {
      const next = options[1 - current];
      action.textContent = current ? 'Undo' : 'Swap';
      button.setAttribute('aria-label', action.textContent + '. Replace ' + image.alt + ' with ' + next.name + ', ' + next.date);
    }
    label();
    button.addEventListener('click', () => {
      current = 1 - current;
      const pick = options[current];
      image.src = pick.src;
      image.alt = pick.name;
      caption.textContent = pick.date;
      label();
      status.textContent = pick.name + ' · ' + pick.date + '. The other two picks stayed in place.';
    });
  }
  album.querySelector('[data-swap-tip]').hidden = false;
})();
