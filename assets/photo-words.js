// Upgrade the printable exercise in place. All six answers stay on this page.
(() => {
  const board = document.querySelector('.word-board')
  const panel = board.querySelector('.clue-panel')
  const sheet = board.querySelector('.clue-sheet')
  const clues = [...sheet.querySelectorAll('[data-answer]')]
  const round = panel.querySelector('#round')
  const prompt = panel.querySelector('#clue')
  const result = panel.querySelector('#result')
  const advance = panel.querySelector('#advance')
  let current = 0

  const pictures = [...board.querySelectorAll('[data-letter]')].map(item => {
    const button = document.createElement('button')
    button.type = 'button'
    const letter = item.dataset.letter
    button.setAttribute('aria-label', letter + '. ' + item.querySelector('img').alt)
    button.setAttribute('aria-describedby', 'clue')
    button.append(...item.childNodes)
    item.append(button)
    button.addEventListener('click', () => {
      if (!advance.hidden) return
      const {answer, hint, detail} = clues[current].dataset
      pictures.forEach(pic => pic.classList.remove('retry'))
      if (letter !== answer) {
        button.classList.add('retry')
        result.textContent = letter + ' · Try again. ' + hint
        result.scrollIntoView({block:'nearest'})
        return
      }
      button.classList.add('match')
      const last = current === clues.length - 1
      result.textContent = letter + ' is right. ' + detail + (last ? ' All six found!' : '')
      pictures.forEach(pic => {
        pic.setAttribute('aria-disabled', 'true')
        pic.tabIndex = pic === button ? 0 : -1
      })
      advance.textContent = last ? 'Start again' : 'Next clue →'
      advance.hidden = false
      advance.focus({preventScroll:true})
      if (board.getBoundingClientRect().height <= window.innerHeight) {
        board.scrollIntoView({block:'nearest'})
      } else {
        advance.scrollIntoView({block:'nearest'})
      }
    })
    return button
  })

  function show() {
    round.textContent = 'Clue ' + (current + 1) + ' of ' + clues.length
    prompt.textContent = clues[current].textContent
    result.textContent = ''
    advance.hidden = true
    pictures.forEach(button => {
      button.classList.remove('match', 'retry')
      button.removeAttribute('aria-disabled')
      button.tabIndex = 0
    })
  }
  advance.addEventListener('click', () => {
    current = (current + 1) % clues.length
    show()
    prompt.focus({preventScroll: true})
    if (board.getBoundingClientRect().top < 0) board.scrollIntoView({block:'start'})
  })
  show()
  sheet.hidden = true
  panel.hidden = false
})()
