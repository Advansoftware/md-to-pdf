import { NextResponse } from 'next/server';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const url = searchParams.get('url');

  if (!url) {
    return NextResponse.json({ error: 'URL não informada' }, { status: 400 });
  }

  try {
    const response = await fetch(url, {
      headers: {
        'Accept': 'text/plain, text/markdown, */*',
        'User-Agent': 'Mozilla/5.0 (compatible; MDtoPDF/1.0)',
      },
      signal: AbortSignal.timeout(15000),
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: `Falha ao buscar URL: ${response.status} ${response.statusText}` },
        { status: 400 }
      );
    }

    const contentType = response.headers.get('content-type') || '';
    const content = await response.text();

    return NextResponse.json({ content, contentType });
  } catch (err) {
    console.error('Fetch markdown error:', err);
    return NextResponse.json(
      { error: err.message || 'Erro ao buscar markdown' },
      { status: 500 }
    );
  }
}
