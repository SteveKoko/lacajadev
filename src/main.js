import { guides, searchGuides } from './guides.js'

const STORAGE_KEY = 'lacajadev-mode'

// El modo inicial lo fija el script en línea del <head> para evitar parpadeos.
const currentMode = () =>
  document.documentElement.getAttribute('data-mode') === 'dark' ? 'dark' : 'light'

function initModeToggle() {
  const buttons = document.querySelectorAll('[data-mode-toggle]')
  const label = () =>
    buttons.forEach((btn) => {
      btn.textContent = currentMode() === 'dark' ? 'Modo claro' : 'Modo oscuro'
    })
  buttons.forEach((btn) =>
    btn.addEventListener('click', () => {
      const next = currentMode() === 'dark' ? 'light' : 'dark'
      document.documentElement.setAttribute('data-mode', next)
      try {
        localStorage.setItem(STORAGE_KEY, next)
      } catch {
        // Ignore storage errors
      }
      label()
    })
  )
  label()
}

function createHit(guide, isFirst) {
  const item = document.createElement('li')
  const link = document.createElement('a')
  link.className = `hit tone-${guide.tone}${isFirst ? ' is-first' : ''}`
  link.href = guide.href
  for (const [tag, text] of [['code', guide.glyph], ['b', guide.name], ['span', guide.hint]]) {
    const el = document.createElement(tag)
    el.textContent = text
    link.append(el)
  }
  item.append(link)
  return item
}

function initFinder() {
  const form = document.querySelector('[data-finder]')
  if (!form) return
  const input = form.querySelector('input')
  const list = form.querySelector('[data-finder-hits]')
  const status = form.querySelector('[data-finder-status]')
  const initialHits = Array.from(list.children)
  const initialStatus = status.textContent
  let typing = 0

  const render = () => {
    const query = input.value.trim()
    if (!query) {
      list.replaceChildren(...initialHits)
      status.textContent = initialStatus
      return
    }
    const found = searchGuides(query)
    list.replaceChildren(...found.slice(0, 4).map((g, i) => createHit(g, i === 0)))
    status.textContent = found.length
      ? `${found.length} de ${guides.length} guías encajan. Pulsa Intro para abrir la primera.`
      : 'Ninguna guía encaja. Prueba con un lenguaje, como Python, o con «terminal» o «IA».'
  }

  input.addEventListener('input', () => {
    clearInterval(typing)
    render()
  })

  form.addEventListener('submit', (event) => {
    event.preventDefault()
    clearInterval(typing)
    render()
    const first = input.value.trim() && list.querySelector('a')
    if (first) window.location.href = first.href
    else input.focus()
  })

  // Flechas: igual que el autocompletado de un editor.
  form.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
    const stops = [input, ...list.querySelectorAll('a')]
    const at = stops.indexOf(document.activeElement)
    if (at < 0) return
    event.preventDefault()
    const next = at + (event.key === 'ArrowDown' ? 1 : -1)
    stops[Math.max(0, Math.min(stops.length - 1, next))].focus()
  })

  document.querySelectorAll('[data-finder-example]').forEach((btn) =>
    btn.addEventListener('click', () => {
      const text = btn.textContent
      clearInterval(typing)
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
        input.value = text
        render()
        return
      }
      let length = 0
      typing = setInterval(() => {
        length += 1
        input.value = text.slice(0, length)
        if (length >= text.length) {
          clearInterval(typing)
          render()
        }
      }, 22)
    })
  )
}

function initCopyButtons() {
  document.querySelectorAll('[data-copy-cmd]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.getAttribute('data-copy-cmd') || ''
      if (!text) return
      try {
        await navigator.clipboard.writeText(text)
        const original = btn.textContent
        btn.textContent = 'Copiado'
        setTimeout(() => {
          btn.textContent = original || 'Copiar'
        }, 1400)
      } catch {
        // Clipboard unavailable
      }
    })
  })
}

// Visor de capturas: amplía la imagen sobre la página, sin cambiar de ruta.
// Sin JavaScript, el enlace sigue abriendo el archivo de la imagen.
function initLightbox() {
  const links = document.querySelectorAll('.tool-shot > a')
  if (!links.length) return

  const dialog = document.createElement('dialog')
  dialog.className = 'lightbox'
  const close = document.createElement('button')
  close.type = 'button'
  close.className = 'lightbox-close'
  close.setAttribute('aria-label', 'Cerrar imagen')
  close.textContent = '×'
  const image = document.createElement('img')
  dialog.append(close, image)
  document.body.append(dialog)

  links.forEach((link) =>
    link.addEventListener('click', (event) => {
      // Ctrl, Mayús o Cmd + clic conservan su función del navegador.
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      event.preventDefault()
      const thumb = link.querySelector('img')
      image.src = link.href
      image.alt = thumb.alt
      image.width = thumb.getAttribute('width')
      image.height = thumb.getAttribute('height')
      dialog.setAttribute('aria-label', thumb.alt)
      dialog.showModal()
    })
  )

  // La X y el fondo cierran; Escape ya lo gestiona <dialog>.
  dialog.addEventListener('click', (event) => {
    if (event.target !== image) dialog.close()
  })
}

const compareEditors = [
  {
    id: 'vscode',
    name: 'Visual Studio Code',
    href: '/editores-de-codigo/visual-studio-code/',
    features: {
      extensions: true,
      git: true,
      terminal: true,
      ai: true,
      collaboration: false,
      terminalEditor: false,
    },
  },
  {
    id: 'cursor',
    name: 'Cursor',
    href: '/editores-de-codigo/cursor/',
    features: {
      extensions: true,
      git: true,
      terminal: true,
      ai: true,
      collaboration: false,
      terminalEditor: false,
    },
  },
  {
    id: 'notepad-plus-plus',
    name: 'Notepad++',
    href: '/editores-de-codigo/notepad-plus-plus/',
    features: {
      extensions: true,
      git: false,
      terminal: false,
      ai: false,
      collaboration: false,
      terminalEditor: false,
    },
  },
  {
    id: 'vim',
    name: 'Vim',
    href: '/editores-de-codigo/vim/',
    features: {
      extensions: true,
      git: false,
      terminal: true,
      ai: false,
      collaboration: false,
      terminalEditor: true,
    },
  },
  {
    id: 'neovim',
    name: 'Neovim',
    href: '/editores-de-codigo/neovim/',
    features: {
      extensions: true,
      git: false,
      terminal: true,
      ai: false,
      collaboration: false,
      terminalEditor: true,
    },
  },
  {
    id: 'gnu-nano',
    name: 'GNU nano',
    href: '/editores-de-codigo/gnu-nano/',
    features: {
      extensions: false,
      git: false,
      terminal: false,
      ai: false,
      collaboration: false,
      terminalEditor: true,
    },
  },
  {
    id: 'zed',
    name: 'Zed',
    href: '/editores-de-codigo/zed/',
    features: {
      extensions: true,
      git: true,
      terminal: true,
      ai: true,
      collaboration: true,
      terminalEditor: false,
    },
  },
  {
    id: 'sublime-text',
    name: 'Sublime Text',
    href: '/editores-de-codigo/sublime-text/',
    features: {
      extensions: true,
      git: false,
      terminal: false,
      ai: false,
      collaboration: false,
      terminalEditor: false,
    },
  },
]

const compareFeatures = [
  { id: 'extensions', label: 'Extensiones o complementos' },
  { id: 'git', label: 'Integración con Git incluida' },
  { id: 'terminal', label: 'Panel de terminal integrado' },
  { id: 'ai', label: 'Asistencia de IA integrada' },
  { id: 'collaboration', label: 'Colaboración en tiempo real integrada' },
  { id: 'terminalEditor', label: 'Se ejecuta en terminal' },
]

function createCell(tagName, text, className) {
  const cell = document.createElement(tagName)
  cell.textContent = text
  if (className) cell.className = className
  return cell
}

function initEditorComparison() {
  const checkboxes = document.querySelectorAll('[data-compare-editor]')
  const head = document.querySelector('[data-compare-head]')
  const body = document.querySelector('[data-compare-body]')
  const status = document.querySelector('[data-compare-status]')
  if (!checkboxes.length || !head || !body || !status) return

  const render = () => {
    const selectedIds = new Set(
      Array.from(checkboxes)
        .filter((checkbox) => checkbox.checked)
        .map((checkbox) => checkbox.value)
    )
    const selectedEditors = compareEditors.filter((editor) =>
      selectedIds.has(editor.id)
    )
    head.replaceChildren()
    body.replaceChildren()

    const headerRow = document.createElement('tr')
    const editorHeader = createCell('th', 'Editor')
    editorHeader.scope = 'col'
    headerRow.append(editorHeader)
    compareFeatures.forEach((feature) => {
      const header = createCell('th', feature.label)
      header.scope = 'col'
      headerRow.append(header)
    })
    head.append(headerRow)

    selectedEditors.forEach((editor) => {
      const row = document.createElement('tr')
      const editorCell = document.createElement('th')
      editorCell.scope = 'row'
      const link = document.createElement('a')
      link.href = editor.href
      link.textContent = editor.name
      link.className = 'editorial-link'
      editorCell.append(link)
      row.append(editorCell)
      compareFeatures.forEach((feature) => {
        const hasFeature = editor.features[feature.id]
        const cell = document.createElement('td')
        cell.className = hasFeature ? 'feature-yes' : 'feature-no'
        cell.setAttribute('aria-label', hasFeature ? 'Sí' : 'No')
        cell.textContent = hasFeature ? '✓' : '×'
        row.append(cell)
      })
      body.append(row)
    })

    const count = selectedEditors.length
    status.textContent =
      count === 0
        ? 'Selecciona al menos un editor para ver sus características.'
        : `${count} ${count === 1 ? 'editor seleccionado' : 'editores seleccionados'}. ✓ Sí · × No`
  }

  checkboxes.forEach((checkbox) => checkbox.addEventListener('change', render))
  render()
}

initModeToggle()
initCopyButtons()
initLightbox()
initFinder()
initEditorComparison()
