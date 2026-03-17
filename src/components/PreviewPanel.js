'use client';
import { Box, Paper, Typography, Button, IconButton, Divider, Tooltip } from '@mui/material';
import { ContentCopy, Article } from '@mui/icons-material';
import MarkdownPreview from '@/components/MarkdownPreview';

function PreviewHeader({ sourceUrl, onCopy }) {
  return (
    <Box
      sx={{
        px: 3,
        py: 1.5,
        bgcolor: '#161b22',
        borderBottom: '1px solid #21262d',
        display: 'flex',
        alignItems: 'center',
        gap: 1,
      }}
    >
      <Article sx={{ fontSize: 16, color: '#8b949e' }} />
      <Typography variant="caption" sx={{ color: '#8b949e', fontWeight: 600 }}>
        README.md
      </Typography>
      {sourceUrl && (
        <>
          <Divider orientation="vertical" flexItem sx={{ mx: 1 }} />
          <Typography
            variant="caption"
            component="a"
            href={sourceUrl}
            target="_blank"
            sx={{ color: '#58a6ff', textDecoration: 'none', '&:hover': { textDecoration: 'underline' }, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 300 }}
          >
            {sourceUrl}
          </Typography>
        </>
      )}
      <Box sx={{ ml: 'auto' }}>
        <Tooltip title="Copiar markdown">
          <IconButton size="small" sx={{ color: '#8b949e' }} onClick={onCopy}>
            <ContentCopy sx={{ fontSize: 14 }} />
          </IconButton>
        </Tooltip>
      </Box>
    </Box>
  );
}

export default function PreviewPanel({ content, sourceUrl, onCopy }) {
  return (
    <Paper sx={{ overflow: 'hidden', bgcolor: '#0d1117', height: '100%' }}>
      <PreviewHeader sourceUrl={sourceUrl} onCopy={onCopy} />
      <Box sx={{ overflow: 'auto', maxHeight: 'calc(100vh - 220px)' }}>
        <MarkdownPreview content={content} sourceUrl={sourceUrl} />
      </Box>
    </Paper>
  );
}
