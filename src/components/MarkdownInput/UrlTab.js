'use client';
import { Box, TextField, Button, CircularProgress } from '@mui/material';
import { Visibility } from '@mui/icons-material';
import { useState } from 'react';

export default function UrlTab({ onLoad, loading }) {
  const [url, setUrl] = useState('');

  const handleSubmit = () => {
    if (url.trim()) onLoad(url);
  };

  return (
    <Box sx={{ display: 'flex', gap: 2 }}>
      <TextField
        fullWidth
        placeholder="https://github.com/user/repo/blob/main/README.md  ou  https://raw.githubusercontent.com/..."
        value={url}
        onChange={(e) => setUrl(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
        size="small"
        inputProps={{ style: { fontFamily: 'monospace' } }}
      />
      <Button
        variant="contained"
        onClick={handleSubmit}
        disabled={loading || !url.trim()}
        startIcon={loading ? <CircularProgress size={16} color="inherit" /> : <Visibility />}
        sx={{ whiteSpace: 'nowrap', minWidth: 140 }}
      >
        {loading ? 'Carregando...' : 'Visualizar'}
      </Button>
    </Box>
  );
}
