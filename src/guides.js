// Catálogo que alimenta el buscador de la portada.
const E = '/editores-de-codigo/'
const I = '/ides/'
const H = '/herramientas/'

export const guides = [
  { href: `${E}visual-studio-code/`, name: 'Visual Studio Code', glyph: 'code .', tone: 'editores', hint: 'Editor adaptable con extensiones', words: 'vscode vs code editor extensiones git terminal ia javascript web microsoft' },
  { href: `${E}cursor/`, name: 'Cursor', glyph: 'Tab', tone: 'editores', hint: 'Editor con IA integrada', words: 'grok build editor ia inteligencia artificial asistente git extensiones' },
  { href: `${E}notepad-plus-plus/`, name: 'Notepad++', glyph: '.txt', tone: 'editores', hint: 'Texto y código en Windows', words: 'notepad editor windows ligero texto sencillo' },
  { href: `${E}vim/`, name: 'Vim', glyph: ':wq', tone: 'editores', hint: 'Edición modal con teclado', words: 'vi editor terminal modal teclado comandos linux' },
  { href: `${E}neovim/`, name: 'Neovim', glyph: 'init.lua', tone: 'editores', hint: 'Inspirado en Vim, muy configurable', words: 'nvim vim lua editor terminal modal teclado configurable complementos' },
  { href: `${E}gnu-nano/`, name: 'GNU nano', glyph: '^X', tone: 'editores', hint: 'Terminal con atajos a la vista', words: 'nano editor terminal sencillo ligero linux atajos' },
  { href: `${E}zed/`, name: 'Zed', glyph: 'zed .', tone: 'editores', hint: 'Rendimiento y colaboración', words: 'editor rapido rendimiento colaboracion equipo ia git' },
  { href: `${E}sublime-text/`, name: 'Sublime Text', glyph: 'subl', tone: 'editores', hint: 'Edición rápida y sobria', words: 'sublime editor ligero rapido texto' },
  { href: `${E}comparativas/`, name: 'Comparativas de editores', glyph: '==', tone: 'editores', hint: 'Enfrenta editores en una tabla', words: 'comparar comparativa comparador diferencias versus elegir mejor tabla editor' },
  { href: `${I}pycharm/`, name: 'PyCharm', glyph: 'def', tone: 'ides', hint: 'IDE para Python', words: 'python ide jetbrains depurar entornos virtuales' },
  { href: `${I}intellij-idea/`, name: 'IntelliJ IDEA', glyph: 'class', tone: 'ides', hint: 'IDE para Java', words: 'java ide jetbrains jdk depurar' },
  { href: `${I}webstorm/`, name: 'WebStorm', glyph: '=>', tone: 'ides', hint: 'IDE para JavaScript', words: 'javascript js web frontend ide jetbrains' },
  { href: `${I}sql-developer/`, name: 'SQL Developer', glyph: 'SELECT', tone: 'ides', hint: 'Bases de datos y consultas SQL', words: 'sql ide oracle base bases datos consultas' },
  { href: `${I}visual-studio/`, name: 'Visual Studio', glyph: 'using', tone: 'ides', hint: 'IDE para C# y .NET', words: 'c# csharp net .net ide microsoft windows' },
  { href: `${H}ia/github-copilot/`, name: 'GitHub Copilot', glyph: '// …', tone: 'ia', hint: 'Sugerencias de código con IA', words: 'copilot ia inteligencia artificial asistente sugerencias autocompletar' },
  { href: `${H}ia/claude-code/`, name: 'Claude Code', glyph: '/init', tone: 'ia', hint: 'Asistente de IA en el terminal', words: 'claude ia inteligencia artificial asistente agente terminal' },
  { href: `${H}ia/ollama/`, name: 'Ollama', glyph: 'run', tone: 'ia', hint: 'Modelos de lenguaje en tu equipo', words: 'ia inteligencia artificial modelos lenguaje llm local locales privado' },
  { href: `${H}git/`, name: 'Git', glyph: 'git add', tone: 'git', hint: 'Historial y colaboración', words: 'control versiones commit rama repositorio historial guardar cambios equipo colaborar' },
  { href: `${H}hosting/`, name: 'Hosting', glyph: 'https://', tone: 'herramientas', hint: 'Publica tu web', words: 'publicar desplegar despliegue web dominio servidor alojamiento subir pagina' },
]

const STOP = new Set('a al algo con de del el en es la las lo los me mi mis para por que quiero necesito busco un una unos y o usar hacer programar trabajar aprender'.split(' '))

const normalize = (text) =>
  text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')

const tokenize = (text) =>
  normalize(text).split(/[^a-z0-9#+.]+/).filter(Boolean)

const index = guides.map((g) => new Set(tokenize(`${g.name} ${g.words}`)))

export function searchGuides(query) {
  const terms = tokenize(query).filter((t) => !STOP.has(t))
  if (!terms.length) return []
  const scores = guides.map(() => 0)
  for (const raw of terms) {
    const term = raw.length > 4 ? raw.replace(/(es|s)$/, '') : raw
    // Coincidencia exacta primero: «java» no debe traer «javascript».
    let hits = index.map((set) => set.has(raw) || set.has(term))
    if (!hits.some(Boolean)) {
      hits = index.map((set) => [...set].some((w) => w.startsWith(term)))
    }
    const count = hits.filter(Boolean).length
    // Los términos raros pesan más que los genéricos («editor»).
    hits.forEach((hit, i) => { if (hit) scores[i] += 1 / Math.sqrt(count) })
  }
  return guides
    .map((guide, i) => ({ guide, score: scores[i] }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .map((r) => r.guide)
}
