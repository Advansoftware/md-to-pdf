<div align="center">

# 📄 MD to PDF

**Visualize e exporte qualquer arquivo Markdown como PDF — idêntico ao GitHub**

[![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61dafb?style=for-the-badge&logo=react)](https://react.dev/)
[![MUI](https://img.shields.io/badge/MUI-v5-007fff?style=for-the-badge&logo=mui)](https://mui.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

</div>

---

## ✨ O que é?

**MD to PDF** é uma aplicação web que permite visualizar arquivos Markdown exatamente como o GitHub os renderiza — com badges, imagens, tabelas, blocos de código com syntax highlighting — e exportar o resultado como um **PDF fiel ao visual original**.

## 🚀 Funcionalidades

- 🔗 **URL** — cole um link do GitHub ou qualquer URL raw de um `.md`
- ✍️ **Código** — cole o markdown diretamente na área de texto
- 📁 **Upload** — arraste e solte ou selecione um arquivo `.md` / `.markdown`
- 🎨 **Preview GitHub Dark** — renderização idêntica ao GitHub com tema escuro
- 🖨️ **Geração de PDF** — exporta o PDF com background escuro, badges e imagens incluídos
- ⚡ **Layout lado a lado** — input e preview em grid 6/6 para fluxo rápido

## 🖼️ Preview

> Interface com tema GitHub Dark, layout 6/6, preview em tempo real e exportação para PDF.

## 🏗️ Arquitetura

```
src/
├── app/
│   ├── api/
│   │   ├── fetch-markdown/   → proxy para buscar MD de URLs externas (CORS)
│   │   └── generate-pdf/     → gera PDF com Puppeteer + Chrome do sistema
│   ├── layout.js             → layout raiz (Inter font)
│   ├── page.js               → orquestração de hooks e componentes
│   └── globals.css           → tema GitHub Dark
│
├── components/
│   ├── AppHeader.js          → header com botão "Baixar PDF"
│   ├── EmptyState.js         → estado vazio
│   ├── MarkdownPreview.js    → renderizador react-markdown
│   ├── PreviewPanel.js       → painel de preview com cabeçalho estilo GitHub
│   └── MarkdownInput/
│       ├── index.js          → container das 3 abas de input
│       ├── UrlTab.js         → input por URL
│       ├── CodeTab.js        → input por código markdown
│       └── FileTab.js        → input por upload de arquivo
│
└── hooks/
    ├── useMarkdown.js        → estado e ações de carregamento do markdown
    └── usePdfGenerator.js    → geração e download do PDF
```

## 📋 Requisitos

- **Node.js** 18+
- **Google Chrome** instalado no sistema (usado pelo Puppeteer para gerar o PDF)
  - O app detecta automaticamente em `/usr/bin/google-chrome`
  - Você pode sobrescrever via variável de ambiente `CHROME_PATH`

## ⚙️ Instalação

```bash
# Clone o repositório
git clone git@github.com:Advansoftware/md-to-pdf.git
cd md-to-pdf

# Instale as dependências
npm install

# Rode em desenvolvimento
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) 🎉

## 🛠️ Variáveis de Ambiente

| Variável | Padrão | Descrição |
|---|---|---|
| `CHROME_PATH` | `/usr/bin/google-chrome` | Caminho do executável do Google Chrome |

Crie um arquivo `.env.local` se precisar sobrescrever:

```env
CHROME_PATH=/usr/bin/chromium-browser
```

## 📦 Tecnologias

| Tecnologia | Uso |
|---|---|
| **Next.js 16** | Framework full-stack com App Router |
| **React 19** | UI com hooks pattern |
| **MUI v5** | Componentes com tema GitHub Dark |
| **react-markdown** | Renderização do markdown no browser |
| **remark-gfm** | Suporte a GitHub Flavored Markdown (tabelas, checklists) |
| **rehype-raw** | HTML inline no markdown (divs, alinhamentos) |
| **rehype-highlight** | Syntax highlighting com tema GitHub Dark |
| **unified / remark / rehype** | Pipeline de markdown server-side para o PDF |
| **Puppeteer Core** | Geração de PDF com Chrome headless |

## 🤝 Contribuindo

1. **Fork** o projeto
2. Crie uma **branch** (`git checkout -b feature/minha-feature`)
3. **Commit** suas mudanças (`git commit -m 'feat: adiciona minha feature'`)
4. **Push** para a branch (`git push origin feature/minha-feature`)
5. Abra um **Pull Request**

## 📄 Licença

MIT © [Advansoftware](https://github.com/Advansoftware)
