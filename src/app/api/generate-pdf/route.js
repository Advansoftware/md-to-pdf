import { NextResponse } from 'next/server';
import puppeteer from 'puppeteer-core';

const IS_VERCEL = !!process.env.VERCEL;
const LOCAL_CHROME = process.env.CHROME_PATH || '/usr/bin/google-chrome';

export const maxDuration = 60;

// CSS do GitHub Dark completo para o PDF
const GITHUB_CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');

  @page {
    margin: 0;
    size: A4;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }

  html {
    background: #0d1117;
    min-height: 100%;
  }

  body {
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Helvetica, Arial, sans-serif;
    font-size: 16px;
    line-height: 1.5;
    color: #e6edf3;
    background: #0d1117;
    padding: 40px 48px;
    min-height: 100vh;
  }

  h1, h2, h3, h4, h5, h6 {
    margin-top: 24px;
    margin-bottom: 16px;
    font-weight: 600;
    line-height: 1.25;
    color: #e6edf3;
  }
  h1 { font-size: 2em; padding-bottom: 0.3em; border-bottom: 1px solid #21262d; }
  h2 { font-size: 1.5em; padding-bottom: 0.3em; border-bottom: 1px solid #21262d; }
  h3 { font-size: 1.25em; }
  h4 { font-size: 1em; }
  h5 { font-size: 0.875em; }
  h6 { font-size: 0.85em; color: #8b949e; }

  p { margin-top: 0; margin-bottom: 16px; }

  a { color: #58a6ff; text-decoration: none; }

  img {
    max-width: 100%;
    background-color: #0d1117;
    vertical-align: middle;
  }

  code {
    padding: 0.2em 0.4em;
    font-size: 85%;
    background-color: rgba(110,118,129,0.4);
    border-radius: 6px;
    font-family: ui-monospace, SFMono-Regular, SF Mono, Menlo, Consolas, monospace;
    color: #e6edf3;
  }

  pre {
    margin-bottom: 16px;
    overflow: hidden;
    font-size: 85%;
    line-height: 1.45;
    background-color: #161b22;
    border-radius: 6px;
    padding: 16px;
    border: 1px solid #30363d;
    page-break-inside: avoid;
  }

  pre code {
    padding: 0;
    background-color: transparent;
    border: 0;
    font-size: 100%;
    white-space: pre;
    overflow-wrap: normal;
    word-break: normal;
    color: #c9d1d9;
  }

  blockquote {
    margin: 0 0 16px;
    padding: 0 1em;
    color: #8b949e;
    border-left: 0.25em solid #3d444d;
  }

  ul, ol {
    margin-top: 0;
    margin-bottom: 16px;
    padding-left: 2em;
  }
  li { margin-top: 0.25em; }

  table {
    border-spacing: 0;
    border-collapse: collapse;
    margin-bottom: 16px;
    width: 100%;
    page-break-inside: avoid;
  }
  table th {
    font-weight: 600;
  }
  table th, table td {
    padding: 6px 13px;
    border: 1px solid #30363d;
  }
  table tr { background-color: #0d1117; border-top: 1px solid #21262d; }
  table tr:nth-child(2n) { background-color: #161b22; }

  hr {
    height: 0.25em;
    padding: 0;
    margin: 24px 0;
    background-color: #21262d;
    border: 0;
  }

  div[align="center"], p[align="center"] { text-align: center; }

  /* Syntax highlighting - GitHub Dark */
  .hljs { background: #161b22 !important; color: #c9d1d9 !important; }
  .hljs-comment, .hljs-quote { color: #8b949e; font-style: italic; }
  .hljs-keyword, .hljs-selector-tag { color: #ff7b72; }
  .hljs-number, .hljs-literal { color: #79c0ff; }
  .hljs-string, .hljs-doctag { color: #a5d6ff; }
  .hljs-title, .hljs-section { color: #d2a8ff; font-weight: bold; }
  .hljs-type { color: #ffa657; font-weight: bold; }
  .hljs-tag, .hljs-name { color: #7ee787; }
  .hljs-built_in { color: #ffa657; }
  .hljs-variable { color: #79c0ff; }
  .hljs-attr { color: #79c0ff; }
  .hljs-attribute { color: #a5d6ff; }
`;

function resolveImageSrc(src, sourceUrl) {
  if (!src || src.startsWith('http://') || src.startsWith('https://') || src.startsWith('data:')) {
    return src;
  }
  if (sourceUrl && sourceUrl.includes('raw.githubusercontent.com')) {
    const base = sourceUrl.substring(0, sourceUrl.lastIndexOf('/') + 1);
    return base + src;
  }
  return src;
}

// Gera HTML completo para o Puppeteer renderizar
async function buildHTML(markdown, sourceUrl) {
  const { unified } = await import('unified');
  const { default: remarkParse } = await import('remark-parse');
  const { default: remarkGfm } = await import('remark-gfm');
  const { default: remarkRehype } = await import('remark-rehype');
  const { default: rehypeRaw } = await import('rehype-raw');
  const { default: rehypeHighlight } = await import('rehype-highlight');
  const { default: rehypeStringify } = await import('rehype-stringify');

  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(rehypeHighlight, { detect: true, ignoreMissing: true })
    .use(rehypeStringify)
    .process(markdown);

  let html = String(file);

  if (sourceUrl) {
    html = html.replace(
      /src="(?!http:\/\/|https:\/\/|data:)([^"]+)"/g,
      (_, s) => 'src="' + resolveImageSrc(s, sourceUrl) + '"'
    );
  }

  return '<!DOCTYPE html>' +
    '<html lang="pt-BR"><head>' +
    '<meta charset="UTF-8">' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<style>' + GITHUB_CSS + '</style>' +
    '</head><body>' +
    html +
    '</body></html>';
}

// URL remota do Chromium compatível com @sparticuz/chromium-min v131
const CHROMIUM_PACK_URL =
  'https://github.com/nichochar/chromium-brotli/releases/download/v131.0.1/chromium-v131.0.1-pack.tar';

async function getBrowser() {
  if (IS_VERCEL) {
    const chromium = (await import('@sparticuz/chromium-min')).default;
    const executablePath = await chromium.executablePath(CHROMIUM_PACK_URL);
    return puppeteer.launch({
      args: chromium.args,
      defaultViewport: { width: 1200, height: 900 },
      executablePath,
      headless: chromium.headless,
    });
  }

  return puppeteer.launch({
    executablePath: LOCAL_CHROME,
    headless: true,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage',
      '--disable-gpu',
      '--font-render-hinting=none',
    ],
  });
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Body inválido' }, { status: 400 });
  }

  const { markdown, sourceUrl = '' } = body;
  if (!markdown) {
    return NextResponse.json({ error: 'Markdown não informado' }, { status: 400 });
  }

  let browser;
  try {
    const htmlContent = await buildHTML(markdown, sourceUrl);

    browser = await getBrowser();

    const page = await browser.newPage();

    // Viewport largo para capturar tudo
    await page.setViewport({ width: 1200, height: 900, deviceScaleFactor: 2 });

    // domcontentloaded evita travar em requisições externas (shields.io, badges, etc.)
    await page.setContent(htmlContent, { waitUntil: 'domcontentloaded', timeout: 15000 });

    // Aguarda imagens com cap de 8s cada
    await page.evaluate(() =>
      Promise.allSettled(
        Array.from(document.querySelectorAll('img')).map(
          (img) =>
            new Promise((resolve) => {
              if (img.complete) return resolve();
              img.onload = resolve;
              img.onerror = resolve;
              setTimeout(resolve, 8000);
            })
        )
      )
    );

    // Gerar PDF
    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: { top: 0, right: 0, bottom: 0, left: 0 },
      displayHeaderFooter: false,
      preferCSSPageSize: true,
    });

    await browser.close();

    return new NextResponse(pdfBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename="readme.pdf"',
      },
    });
  } catch (err) {
    console.error('PDF generation error:', err);
    if (browser) {
      try { await browser.close(); } catch {}
    }
    return NextResponse.json(
      { error: err.message || 'Erro ao gerar PDF' },
      { status: 500 }
    );
  }
}
