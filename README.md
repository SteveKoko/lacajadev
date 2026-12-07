# La Caja Dev

## Nombre del sitio

La Caja Dev

## Nicho

Recursos y guías para desarrolladores sobre editores de código, entornos de desarrollo integrados (IDEs) y herramientas de programación, incluyendo inteligencia artificial, Git y hosting.

## Integrantes

- Iker Díaz-Maroto Moral
- David García Del Saz
- Adrián García Urbano
- Marcos Antonio Ebere

## Estructura del proyecto

```text
lacajadev/
├── index.html
├── editores-de-codigo/
│   ├── index.html
│   ├── comparativas/
│   │   └── index.html
│   ├── visual-studio-code/
│   │   └── index.html
│   ├── notepad-plus-plus/
│   │   └── index.html
│   ├── vim/
│   │   └── index.html
│   ├── cursor/
│   │   └── index.html
│   ├── neovim/
│   │   └── index.html
│   ├── gnu-nano/
│   │   └── index.html
│   ├── zed/
│   │   └── index.html
│   └── sublime-text/
│       └── index.html
├── ides/
│   ├── index.html
│   ├── pycharm/
│   │   └── index.html
│   ├── intellij-idea/
│   │   └── index.html
│   ├── webstorm/
│   │   └── index.html
│   ├── sql-developer/
│   │   └── index.html
│   └── visual-studio/
│       └── index.html
├── herramientas/
│   ├── index.html
│   ├── ia/
│   │   ├── index.html
│   │   ├── github-copilot/
│   │   │   └── index.html
│   │   ├── claude-code/
│   │   │   └── index.html
│   │   └── ollama/
│   │       └── index.html
│   ├── git/
│   │   └── index.html
│   └── hosting/
│       └── index.html
├── aviso-legal/
│   └── index.html
├── privacidad/
│   └── index.html
├── cookies/
│   └── index.html
├── public/
│   ├── favicon.svg
│   ├── icons.svg
│   └── sitemap.xml
├── src/
│   └── style.css
├── vite.config.js
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## Páginas y responsables

Completar la columna «Responsable» para que coincida exactamente con la Pestaña 03 del mapa de keywords.

| Página | URL | Responsable |
|---|---|---|
| Inicio | `/` | [Completar] |
| Editores de código | `/editores-de-codigo/` | [Completar] |
| Comparativas de editores | `/editores-de-codigo/comparativas/` | [Completar] |
| Visual Studio Code | `/editores-de-codigo/visual-studio-code/` | [Completar] |
| Notepad++ | `/editores-de-codigo/notepad-plus-plus/` | [Completar] |
| Vim | `/editores-de-codigo/vim/` | [Completar] |
| Cursor | `/editores-de-codigo/cursor/` | [Completar] |
| Neovim | `/editores-de-codigo/neovim/` | [Completar] |
| GNU nano | `/editores-de-codigo/gnu-nano/` | [Completar] |
| Zed | `/editores-de-codigo/zed/` | [Completar] |
| Sublime Text | `/editores-de-codigo/sublime-text/` | [Completar] |
| IDEs | `/ides/` | [Completar] |
| PyCharm | `/ides/pycharm/` | [Completar] |
| IntelliJ IDEA | `/ides/intellij-idea/` | [Completar] |
| WebStorm | `/ides/webstorm/` | [Completar] |
| SQL Developer | `/ides/sql-developer/` | [Completar] |
| Visual Studio | `/ides/visual-studio/` | [Completar] |
| Herramientas | `/herramientas/` | [Completar] |
| Inteligencia artificial | `/herramientas/ia/` | [Completar] |
| GitHub Copilot | `/herramientas/ia/github-copilot/` | [Completar] |
| Claude Code | `/herramientas/ia/claude-code/` | [Completar] |
| Ollama | `/herramientas/ia/ollama/` | [Completar] |
| Git | `/herramientas/git/` | [Completar] |
| Hosting | `/herramientas/hosting/` | [Completar] |
| Aviso legal | `/aviso-legal/` | [Completar] |
| Privacidad | `/privacidad/` | [Completar] |
| Cookies | `/cookies/` | [Completar] |

Las páginas legales son borradores y contienen datos pendientes de confirmar. No deben considerarse listas para publicación hasta que el titular y las prácticas reales del sitio hayan sido revisados.

## Desarrollo local

Requisitos: Node.js y npm.

```sh
npm install
npm run dev
```

## Compilación y vista previa

```sh
npm run build
npm run preview
```

Las páginas HTML están declaradas como entradas en `vite.config.js`. El sitemap se encuentra en `public/sitemap.xml` y se copia a la raíz del sitio al compilar.

## Stack del proyecto

- HTML5 semántico
- Vite
- Tailwind CSS
