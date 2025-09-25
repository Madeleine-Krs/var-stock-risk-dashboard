
import React from 'react';
import { Container, Typography } from '@mui/material';
import Dashboard from './components/Dashboard';

function App() {
  return (
    <Container maxWidth="md" sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom> sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
        <img src="https://img.icons8.com/color/48/000000/bar-chart.png" alt="chart-Icon" />
        📊 Stock Risk Dashboard (VaR)
      </Typography>
      <Dashboard />
    </Container>
  );
}

export default App;
