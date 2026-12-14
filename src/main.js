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
initEditorComparison()
