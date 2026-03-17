'use client';
import { Box, Typography } from '@mui/material';
import { CloudUpload } from '@mui/icons-material';
import { useRef, useCallback } from 'react';

export default function FileTab({ onLoad }) {
  const fileInputRef = useRef(null);

  const handleDrop = useCallback(
    (e) => {
      e.preventDefault();
      const file = e.dataTransfer.files[0];
      if (file) onLoad(file);
    },
    [onLoad]
  );

  return (
    <Box
      onDrop={handleDrop}
      onDragOver={(e) => e.preventDefault()}
      onClick={() => fileInputRef.current?.click()}
      sx={{
        border: '2px dashed #30363d',
        borderRadius: 2,
        p: 5,
        textAlign: 'center',
        cursor: 'pointer',
        transition: 'all 0.2s',
        '&:hover': { borderColor: '#58a6ff', bgcolor: 'rgba(88,166,255,0.05)' },
      }}
    >
      <CloudUpload sx={{ fontSize: 48, color: '#8b949e', mb: 2 }} />
      <Typography variant="body1" sx={{ color: '#e6edf3', fontWeight: 600 }}>
        Arraste e solte aqui ou clique para selecionar
      </Typography>
      <Typography variant="body2" sx={{ color: '#8b949e', mt: 1 }}>
        Suporta: .md · .markdown · .txt
      </Typography>
      <input
        ref={fileInputRef}
        type="file"
        accept=".md,.markdown,.txt"
        style={{ display: 'none' }}
        onChange={(e) => e.target.files[0] && onLoad(e.target.files[0])}
      />
    </Box>
  );
}
