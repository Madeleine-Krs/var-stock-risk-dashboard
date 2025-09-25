
import React from 'react';
import { Container, Typography } from '@mui/material';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <img src="/Frame 32.svg" alt="Dashboard icon" style={{ width: 32, height: 32 }} />
        Stock Risk Dashboard (VaR)
      </Typography>
      <Dashboard />
    </Container>
  );
}

export default App;
