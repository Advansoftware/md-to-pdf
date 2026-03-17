'use client';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import rehypeHighlight from 'rehype-highlight';
import { useMemo } from 'react';

/* Resolve imagens relativas com base na URL raw do GitHub */
function resolveImageSrc(src, sourceUrl) {
  if (!src) return src;
  if (src.startsWith('http://') || src.startsWith('https://') || src.startsWith('data:')) {
    return src;
  }

  if (sourceUrl && sourceUrl.includes('raw.githubusercontent.com')) {
    // Ex: https://raw.githubusercontent.com/user/repo/branch/README.md
    const base = sourceUrl.substring(0, sourceUrl.lastIndexOf('/') + 1);
    return base + src;
  }

  return src;
}

export default function MarkdownPreview({ content, sourceUrl }) {
  const processedContent = useMemo(() => {
    if (!content) return '';
    return content;
  }, [content]);

  return (
    <article className="markdown-body">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeRaw, rehypeHighlight]}
        components={{
          img({ node, src, alt, width, height, ...props }) {
            const resolvedSrc = resolveImageSrc(src, sourceUrl);

            // Shields.io e outros badges — exibir inline via img nativa
            return (
              <img
                src={resolvedSrc}
                alt={alt || ''}
                width={width}
                height={height}
                style={{ maxWidth: '100%', verticalAlign: 'middle' }}
                loading="lazy"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
                {...props}
              />
            );
          },

          a({ node, href, children, ...props }) {
            return (
              <a href={href} target="_blank" rel="noopener noreferrer" {...props}>
                {children}
              </a>
            );
          },

          pre({ node, children, ...props }) {
            return (
              <pre {...props} style={{ position: 'relative' }}>
                {children}
              </pre>
            );
          },

          // Tabelas com scroll horizontal
          table({ node, children, ...props }) {
            return (
              <div style={{ overflowX: 'auto', marginBottom: 16 }}>
                <table {...props}>{children}</table>
              </div>
            );
          },
        }}
      >
        {processedContent}
      </ReactMarkdown>
    </article>
  );
}
