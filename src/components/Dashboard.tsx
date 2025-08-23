import React, { useState } from 'react';
import data from '../data/stocks.json';
import { Stock } from '../types/Stock';
import RiskCard from './RiskCard';
import RiskFilter from './RiskFilter';
import { Grid } from '@mui/material';

const Dashboard: React.FC = () => {
  const [filter, setFilter] = useState<string | null>(null);
  const stocks = data as Stock[];

  const filtered = filter ? stocks.filter(s => s.riskLevel === filter) : stocks;

  return (
    <>
      <RiskFilter value={filter} onChange={setFilter} />
      <Grid container spacing={2} sx={{ mt: 2 }}>
        {filtered.map((stock, i) => (
          <Grid item xs={12} sm={6} md={4} key={i}>
            <RiskCard stock={stock} />
          </Grid>
        ))}
      </Grid>
    </>
  );
};

export default Dashboard;
