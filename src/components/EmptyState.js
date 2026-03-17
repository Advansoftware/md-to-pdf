'use client';
import { Box, Typography } from '@mui/material';
import { GitHub } from '@mui/icons-material';

export default function EmptyState() {
  return (
    <Box sx={{ textAlign: 'center', py: 8, opacity: 0.6 }}>
      <GitHub sx={{ fontSize: 64, color: '#30363d', mb: 2 }} />
      <Typography variant="h6" sx={{ color: '#8b949e' }}>
        Cole uma URL, escreva markdown ou faça upload de um arquivo
      </Typography>
      <Typography variant="body2" sx={{ color: '#8b949e', mt: 1 }}>
        O preview aparecerá aqui, idêntico ao GitHub
      </Typography>
    </Box>
  );
}
