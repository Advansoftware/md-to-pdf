'use client';
import { useState } from 'react';

export function usePdfGenerator() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function generate({ markdown, sourceUrl }) {
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/generate-pdf', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ markdown, sourceUrl }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Falha ao gerar PDF');
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'readme.pdf';
      a.click();
      URL.revokeObjectURL(url);
      return { success: true };
    } catch (err) {
      setError(err.message);
      return { success: false, error: err.message };
    } finally {
      setLoading(false);
    }
  }

  return { loading, error, generate };
}
