(() => {
  const byId = id => document.getElementById(id)
  const intro = byId('intro'), screens = byId('screens'), recall = byId('recall')
  const images = [...screens.querySelectorAll('img')]
  const message = intro.querySelector('[role=status]')
  const primary = byId('start'), browse = byId('browse')
  const finish = byId('done')
  let timer, waiting = false

  // No analytics, storage or random assignment. An invitation shows one set only.
  if (new URLSearchParams(location.search).get('set') === 'a') {
    images[2].src = './3.webp'
    images[2].alt = 'Search photos in your language. A search for a dog with a tennis ball.'
    byId('email').search = '?subject=First%20impression%20%28A%29'
    byId('example').textContent = 'Or describe what you remember. For example, try “a dog with a tennis ball” to narrow the results.'
    byId('credit').hidden = true
  }

  function show(section, target) {
    for (const element of [intro, screens, recall]) element.hidden = element !== section
    window.scrollTo(0, 0)
    target?.focus({preventScroll: true})
  }
  function ask() {
    clearTimeout(timer)
    timer = undefined
    show(recall, recall.querySelector('h2'))
  }
  function interrupt() {
    if (timer === undefined) return
    clearTimeout(timer)
    timer = undefined
    message.textContent = 'The preview was interrupted. Start again whenever you’re ready.'
    show(intro, intro.querySelector('h1'))
  }
  async function start(timed) {
    if (waiting) return
    waiting = true
    message.textContent = 'Loading three screenshots…'
    try {
      await Promise.all(images.map(img => img.decode()))
    } catch {
      message.textContent = 'One of the screenshots didn’t load. Please reload the page to try again.'
      return
    } finally {
      waiting = false
    }
    if (document.hidden) {
      message.textContent = 'Ready when you are.'
      return
    }
    recall.querySelector('details').open = false
    show(screens, screens)
    if (timed) timer = setTimeout(ask, 5000)
  }
  primary.onclick = () => start(true)
  browse.onclick = byId('again').onclick = () => start(false)
  finish.onclick = ask
  byId('again').hidden = finish.hidden = false
  document.addEventListener('visibilitychange', () => { if (document.hidden) interrupt() })
  window.addEventListener('pagehide', interrupt)
  show(intro)
})()
