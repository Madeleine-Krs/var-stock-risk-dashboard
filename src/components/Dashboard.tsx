import React, { useState } from 'react';
import { Grid, Box } from '@mui/material';
import RiskCard from './RiskCard';
import RiskFilter from './RiskFilter';
import { Stock } from '../types/Stock';
import stocksData from '../data/stocks.json';

const Dashboard: React.FC = () => {
  const [riskFilter, setRiskFilter] = useState<string | null>(null);

  const filteredStocks = stocksData.filter((stock: Stock) => 
    riskFilter && riskFilter !== ""? stock.riskLevel === riskFilter : true
  );

  return (
    <Box>
      <Box sx={{ mb: 3 }}>
        <RiskFilter value={riskFilter} onChange={setRiskFilter} />
      </Box>
      <Grid container spacing={3}>
        {filteredStocks.map((stock: Stock) => (
          <Grid item xs={12} md={6} lg={4} key={stock.symbol}>
            <RiskCard stock={stock} />
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Dashboard;