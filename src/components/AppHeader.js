'use client';
import { Box, Typography, Button, CircularProgress } from '@mui/material';
import { GitHub, PictureAsPdf } from '@mui/icons-material';

export default function AppHeader({ hasContent, pdfLoading, onDownloadPdf }) {
  return (
    <Box
      sx={{
        borderBottom: '1px solid #21262d',
        bgcolor: '#161b22',
        py: 2,
        px: 3,
        display: 'flex',
        alignItems: 'center',
        gap: 2,
      }}
    >
      <GitHub sx={{ color: '#e6edf3', fontSize: 28 }} />
      <Box>
        <Typography variant="h6" sx={{ color: '#e6edf3', fontWeight: 700, lineHeight: 1.2 }}>
          MD to PDF
        </Typography>
        <Typography variant="caption" sx={{ color: '#8b949e' }}>
          Visualizador e Gerador de PDF — estilo GitHub
        </Typography>
      </Box>

      {hasContent && (
        <Button
          variant="contained"
          size="small"
          startIcon={pdfLoading ? <CircularProgress size={14} color="inherit" /> : <PictureAsPdf />}
          onClick={onDownloadPdf}
          disabled={pdfLoading}
          sx={{
            ml: 'auto',
            bgcolor: '#238636',
            color: '#fff',
            '&:hover': { bgcolor: '#2ea043', color: '#fff' },
            fontWeight: 700,
          }}
        >
          {pdfLoading ? 'Gerando PDF...' : 'Baixar PDF'}
        </Button>
      )}
    </Box>
  );
}
