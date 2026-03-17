'use client';
import { Box, TextField, Button } from '@mui/material';
import { Visibility } from '@mui/icons-material';
import { useState } from 'react';

export default function CodeTab({ onRender }) {
  const [code, setCode] = useState('');

  return (
    <Box>
      <TextField
        fullWidth
        multiline
        rows={12}
        placeholder={`# Meu README\n\nCole aqui o conteúdo markdown...\n\n## Funcionalidades\n- Item 1\n- Item 2`}
        value={code}
        onChange={(e) => setCode(e.target.value)}
        sx={{
          mb: 2,
          '& textarea': { fontFamily: 'ui-monospace, monospace', fontSize: 13 },
        }}
      />
      <Button
        variant="contained"
        onClick={() => onRender(code)}
        disabled={!code.trim()}
        startIcon={<Visibility />}
      >
        Renderizar Preview
      </Button>
    </Box>
  );
}
