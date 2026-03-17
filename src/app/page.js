'use client';
import { Box, Container, Grid, Snackbar, Alert } from '@mui/material';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { useState } from 'react';

import { useMarkdown } from '@/hooks/useMarkdown';
import { usePdfGenerator } from '@/hooks/usePdfGenerator';
import AppHeader from '@/components/AppHeader';
import MarkdownInput from '@/components/MarkdownInput';
import PreviewPanel from '@/components/PreviewPanel';
import EmptyState from '@/components/EmptyState';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#58a6ff' },
    secondary: { main: '#3fb950' },
    background: { default: '#0d1117', paper: '#161b22' },
    text: { primary: '#e6edf3', secondary: '#8b949e' },
    divider: '#21262d',
  },
  shape: { borderRadius: 6 },
  components: {
    MuiPaper: { styleOverrides: { root: { border: '1px solid #21262d', backgroundImage: 'none' } } },
    MuiButton: { styleOverrides: { root: { textTransform: 'none', fontWeight: 600 } } },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            '& fieldset': { borderColor: '#30363d' },
            '&:hover fieldset': { borderColor: '#58a6ff50' },
            '&.Mui-focused fieldset': { borderColor: '#58a6ff' },
          },
        },
      },
    },
    MuiTab: { styleOverrides: { root: { textTransform: 'none', fontWeight: 500 } } },
  },
});

export default function Home() {
  const markdown = useMarkdown();
  const pdf = usePdfGenerator();
  const [snack, setSnack] = useState({ open: false, msg: '', severity: 'success' });

  const showSnack = (msg, severity = 'success') => setSnack({ open: true, msg, severity });

  const handleUrlLoad = async (url) => {
    await markdown.loadFromUrl(url);
    if (!markdown.error) showSnack('Markdown carregado com sucesso!');
  };

  const handleCodeRender = (code) => {
    markdown.loadFromCode(code);
    showSnack('Markdown renderizado!');
  };

  const handleFileLoad = (file) => {
    markdown.loadFromFile(file);
    if (!markdown.error) showSnack(`Arquivo "${file.name}" carregado!`);
  };

  const handleDownloadPdf = async () => {
    const result = await pdf.generate({ markdown: markdown.content, sourceUrl: markdown.sourceUrl });
    if (result.success) showSnack('PDF gerado e baixado com sucesso! 🎉');
    else showSnack(result.error, 'error');
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(markdown.content);
    showSnack('Markdown copiado!');
  };

  return (
    <ThemeProvider theme={theme}>
      <Box sx={{ minHeight: '100vh', bgcolor: 'background.default', display: 'flex', flexDirection: 'column' }}>
        <AppHeader
          hasContent={markdown.hasContent}
          pdfLoading={pdf.loading}
          onDownloadPdf={handleDownloadPdf}
        />

        <Container maxWidth="xl" sx={{ mt: 3, flex: 1 }}>
          <Grid container spacing={3} sx={{ height: '100%' }}>
            {/* Coluna esquerda: Input */}
            <Grid item xs={12} md={6}>
              <MarkdownInput
                loading={markdown.loading}
                error={markdown.error}
                onUrlLoad={handleUrlLoad}
                onCodeRender={handleCodeRender}
                onFileLoad={handleFileLoad}
                onClearError={markdown.clearError}
              />
            </Grid>

            {/* Coluna direita: Preview */}
            <Grid item xs={12} md={6}>
              {markdown.hasContent ? (
                <PreviewPanel
                  content={markdown.content}
                  sourceUrl={markdown.sourceUrl}
                  onCopy={handleCopy}
                />
              ) : (
                <EmptyState />
              )}
            </Grid>
          </Grid>
        </Container>

        <Snackbar
          open={snack.open}
          autoHideDuration={3000}
          onClose={() => setSnack((s) => ({ ...s, open: false }))}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        >
          <Alert severity={snack.severity} onClose={() => setSnack((s) => ({ ...s, open: false }))}>
            {snack.msg}
          </Alert>
        </Snackbar>
      </Box>
    </ThemeProvider>
  );
}
