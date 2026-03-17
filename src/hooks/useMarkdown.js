'use client';
import { useState } from 'react';

function toRawUrl(url) {
  if (url.includes('github.com') && !url.includes('raw.githubusercontent.com')) {
    return url
      .replace('github.com', 'raw.githubusercontent.com')
      .replace('/blob/', '/');
  }
  return url;
}

export function useMarkdown() {
  const [content, setContent] = useState('');
  const [sourceUrl, setSourceUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const hasContent = content.trim().length > 0;

  async function loadFromUrl(rawInput) {
    const url = toRawUrl(rawInput.trim());
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`/api/fetch-markdown?url=${encodeURIComponent(url)}`);
      if (!res.ok) throw new Error('Falha ao buscar o arquivo. Verifique a URL.');
      const data = await res.json();
      setContent(data.content);
      setSourceUrl(url);
    } catch (err) {
      setError(err.message || 'Erro ao carregar URL');
    } finally {
      setLoading(false);
    }
  }

  function loadFromCode(code) {
    setContent(code);
    setSourceUrl('');
    setError('');
  }

  function loadFromFile(file) {
    const ALLOWED = ['.md', '.markdown', '.txt'];
    const isValid = ALLOWED.some((ext) => file.name.endsWith(ext));
    if (!isValid) {
      setError('Por favor, selecione um arquivo .md ou .markdown');
      return;
    }
    const reader = new FileReader();
    reader.onload = (ev) => {
      setContent(ev.target.result);
      setSourceUrl('');
      setError('');
    };
    reader.readAsText(file);
  }

  function clearError() {
    setError('');
  }

  return { content, sourceUrl, loading, error, hasContent, loadFromUrl, loadFromCode, loadFromFile, clearError };
}
