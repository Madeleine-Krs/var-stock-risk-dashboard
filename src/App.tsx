
import React from 'react';
import { Container, Typography } from '@mui/material';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        📊 Stock Risk Dashboard (VaR)
      </Typography>
      <Dashboard />
    </Container>
  );
}

export default App;
