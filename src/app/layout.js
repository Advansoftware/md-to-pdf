import { Inter } from 'next/font/google';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'MD to PDF — Visualizador e Gerador de PDF de Markdown',
  description: 'Cole uma URL, código markdown ou suba um arquivo .md e visualize exatamente como no GitHub. Depois baixe o PDF perfeito.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body className={inter.className}>{children}</body>
    </html>
  );
}

