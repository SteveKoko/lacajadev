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

Los responsables deben coincidir con la columna «Responsable» de la Pestaña 03 del mapa de keywords.

| Página | URL | Responsable |
|---|---|---|
| Inicio | `/` | Iker |
| Editores de código | `/editores-de-codigo/` | David |
| Comparativas de editores | `/editores-de-codigo/comparativas/` | Iker |
| Visual Studio Code | `/editores-de-codigo/visual-studio-code/` | Adrián |
| Notepad++ | `/editores-de-codigo/notepad-plus-plus/` | David |
| Vim | `/editores-de-codigo/vim/` | Iker |
| Cursor | `/editores-de-codigo/cursor/` | Marcos |
| Neovim | `/editores-de-codigo/neovim/` | Adrián |
| GNU nano | `/editores-de-codigo/gnu-nano/` | Adrián |
| Zed | `/editores-de-codigo/zed/` | Marcos |
| Sublime Text | `/editores-de-codigo/sublime-text/` | Adrián |
| IDEs | `/ides/` | Marcos |
| PyCharm | `/ides/pycharm/` | Iker |
| IntelliJ IDEA | `/ides/intellij-idea/` | Marcos |
| WebStorm | `/ides/webstorm/` | Adrián |
| SQL Developer | `/ides/sql-developer/` | David |
| Visual Studio | `/ides/visual-studio/` | David |
| Herramientas | `/herramientas/` | Adrián |
| Inteligencia artificial | `/herramientas/ia/` | David |
| GitHub Copilot | `/herramientas/ia/github-copilot/` | David |
| Claude Code | `/herramientas/ia/claude-code/` | Marcos |
| Ollama | `/herramientas/ia/ollama/` | Iker |
| Git | `/herramientas/git/` | Marcos |
| Hosting | `/herramientas/hosting/` | Iker |
| Aviso legal | `/aviso-legal/` | Iker |
| Privacidad | `/privacidad/` | Marcos |
| Cookies | `/cookies/` | David |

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
