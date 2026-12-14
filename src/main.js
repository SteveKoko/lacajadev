const STORAGE_KEY = 'lacajadev-mode'

function getPreferredMode() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'phosphor' || saved === 'paper') return saved
  } catch {
    // Ignore storage access issues
  }
  return document.documentElement.getAttribute('data-mode') === 'phosphor'
    ? 'phosphor'
    : 'paper'
}

function applyMode(mode) {
  const next = mode === 'phosphor' ? 'phosphor' : 'paper'
  document.documentElement.setAttribute('data-mode', next)
  document.querySelectorAll('[data-mode-toggle]').forEach((btn) => {
    const isPhosphor = next === 'phosphor'
    btn.textContent = isPhosphor ? '[ PAPEL ]' : '[ FÓSFORO ]'
    btn.setAttribute('aria-pressed', String(isPhosphor))
    btn.setAttribute(
      'aria-label',
      isPhosphor ? 'Cambiar a modo papel claro' : 'Cambiar a modo fósforo oscuro'
    )
  })
}

function initModeToggle() {
  applyMode(getPreferredMode())
  document.querySelectorAll('[data-mode-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-mode')
      const next = current === 'phosphor' ? 'paper' : 'phosphor'
      try {
        localStorage.setItem(STORAGE_KEY, next)
      } catch {
        // Ignore storage errors
      }
      applyMode(next)
    })
  })
}

function initCopyButtons() {
  document.querySelectorAll('[data-copy-cmd]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.getAttribute('data-copy-cmd') || ''
      if (!text) return
      try {
        await navigator.clipboard.writeText(text)
        const original = btn.textContent
        btn.textContent = 'COPIADO'
        setTimeout(() => {
          btn.textContent = original || 'COPIAR'
        }, 1400)
      } catch {
        // Clipboard unavailable
      }
    })
  })
}

function initViewToggle() {
  const buttons = document.querySelectorAll('[data-view-btn]')
  if (!buttons.length) return
  const cardsView = document.getElementById('vista-fichas')
  const tableView = document.getElementById('vista-tabla')
  if (!cardsView || !tableView) return

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-view-btn')
      const showTable = target === 'tabla'
      cardsView.classList.toggle('is-hidden', showTable)
      tableView.classList.toggle('is-hidden', !showTable)
      buttons.forEach((item) => {
        const active = item === btn
        item.classList.toggle('is-active', active)
        item.setAttribute('aria-pressed', String(active))
      })
    })
  })
}

initModeToggle()
initCopyButtons()
initViewToggle()
