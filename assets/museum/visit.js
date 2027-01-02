(() => {
  const root = document.querySelector('.visit-grid');
  const scope = root.querySelector('.visit-menu');
  const choices = [...root.querySelectorAll('figure')];
  const windows = [...scope.querySelectorAll('button')];
  const message = root.querySelector('.visit-response');
  const initial = message.textContent.trim();
  const explain = (card) => {
    for (const item of choices) item.querySelector('button').setAttribute('aria-pressed', String(item === card));
    const paragraph = document.getElementById(card.dataset.report).cloneNode(true);
    paragraph.removeAttribute('id');
    if (card.dataset.report !== 'stacks') paragraph.append(' Pick another photo.');
    message.replaceChildren(paragraph);
  };
  for (const item of choices) {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-pressed', 'false');
    const caption = document.createElement('span');
    caption.textContent = item.querySelector('figcaption').textContent;
    button.append(item.querySelector('img'), caption);
    item.replaceChildren(button);
    button.addEventListener('click', () => explain(item));
  }
  for (const button of windows) {
    button.addEventListener('click', () => {
      const nearby = button.dataset.min === '30';
      for (const control of windows) control.setAttribute('aria-pressed', String(control === button));
      for (const item of choices) {
        item.hidden = nearby && Math.abs(Number(item.dataset.minute) - 610) > 30;
        item.querySelector('button').setAttribute('aria-pressed', 'false');
      }
      scope.querySelector('p').textContent = nearby ? '2 photos' : '3 photos';
      message.textContent = nearby ? '9:40 to 10:40 am. Look for shadows on snow in the two remaining photos.' : initial;
    });
  }
  message.textContent = initial;
  scope.hidden = false;
})();
