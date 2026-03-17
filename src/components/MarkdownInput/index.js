'use client';
import { useState } from 'react';
import { Paper, Tabs, Tab, Alert, Typography } from '@mui/material';
import { Link, Code, CloudUpload } from '@mui/icons-material';
import UrlTab from './UrlTab';
import CodeTab from './CodeTab';
import FileTab from './FileTab';

export default function MarkdownInput({ loading, error, onUrlLoad, onCodeRender, onFileLoad, onClearError }) {
  const [activeTab, setActiveTab] = useState(0);

  const handleTabChange = (_, v) => {
    setActiveTab(v);
    onClearError();
  };

  return (
    <Paper sx={{ p: 3, mb: 3 }}>
      <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 2, color: '#e6edf3' }}>
        📄 Fonte do Markdown
      </Typography>

      <Tabs
        value={activeTab}
        onChange={handleTabChange}
        sx={{
          mb: 3,
          borderBottom: '1px solid #21262d',
          '& .MuiTabs-indicator': { bgcolor: '#58a6ff' },
        }}
      >
        <Tab icon={<Link sx={{ fontSize: 18 }} />} iconPosition="start" label="URL / Link" />
        <Tab icon={<Code sx={{ fontSize: 18 }} />} iconPosition="start" label="Código Markdown" />
        <Tab icon={<CloudUpload sx={{ fontSize: 18 }} />} iconPosition="start" label="Upload de Arquivo" />
      </Tabs>

      {activeTab === 0 && <UrlTab onLoad={onUrlLoad} loading={loading} />}
      {activeTab === 1 && <CodeTab onRender={onCodeRender} />}
      {activeTab === 2 && <FileTab onLoad={onFileLoad} />}

      {error && (
        <Alert severity="error" sx={{ mt: 2 }} onClose={onClearError}>
          {error}
        </Alert>
      )}
    </Paper>
  );
}
