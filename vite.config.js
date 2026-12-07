import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    rolldownOptions: {
      input: {
        home: resolve(import.meta.dirname, 'index.html'),
        editores: resolve(import.meta.dirname, 'editores-de-codigo/index.html'),
        comparativas: resolve(import.meta.dirname, 'editores-de-codigo/comparativas/index.html'),
        visualStudioCode: resolve(import.meta.dirname, 'editores-de-codigo/visual-studio-code/index.html'),
        notepadPlusPlus: resolve(import.meta.dirname, 'editores-de-codigo/notepad-plus-plus/index.html'),
        vim: resolve(import.meta.dirname, 'editores-de-codigo/vim/index.html'),
        cursor: resolve(import.meta.dirname, 'editores-de-codigo/cursor/index.html'),
        neovim: resolve(import.meta.dirname, 'editores-de-codigo/neovim/index.html'),
        gnuNano: resolve(import.meta.dirname, 'editores-de-codigo/gnu-nano/index.html'),
        zed: resolve(import.meta.dirname, 'editores-de-codigo/zed/index.html'),
        sublimeText: resolve(import.meta.dirname, 'editores-de-codigo/sublime-text/index.html'),
        ides: resolve(import.meta.dirname, 'ides/index.html'),
        pycharm: resolve(import.meta.dirname, 'ides/pycharm/index.html'),
        intellijIdea: resolve(import.meta.dirname, 'ides/intellij-idea/index.html'),
        webstorm: resolve(import.meta.dirname, 'ides/webstorm/index.html'),
        sqlDeveloper: resolve(import.meta.dirname, 'ides/sql-developer/index.html'),
        visualStudio: resolve(import.meta.dirname, 'ides/visual-studio/index.html'),
        herramientas: resolve(import.meta.dirname, 'herramientas/index.html'),
        ia: resolve(import.meta.dirname, 'herramientas/ia/index.html'),
        githubCopilot: resolve(import.meta.dirname, 'herramientas/ia/github-copilot/index.html'),
        claudeCode: resolve(import.meta.dirname, 'herramientas/ia/claude-code/index.html'),
        ollama: resolve(import.meta.dirname, 'herramientas/ia/ollama/index.html'),
        git: resolve(import.meta.dirname, 'herramientas/git/index.html'),
        hosting: resolve(import.meta.dirname, 'herramientas/hosting/index.html'),
        avisoLegal: resolve(import.meta.dirname, 'aviso-legal/index.html'),
        privacidad: resolve(import.meta.dirname, 'privacidad/index.html'),
        cookies: resolve(import.meta.dirname, 'cookies/index.html'),
      },
    },
  },
})
