import React from 'react';
import { Card, CardContent, Typography, Chip } from '@mui/material';
import { Stock } from '../types/Stock';

const getColor = (level: string) => {
  switch (level) {
    case 'Low': return 'success';
    case 'Medium': return 'warning';
    case 'High': return 'error';
    default: return 'default';
  }
};

const RiskCard: React.FC<{ stock: Stock }> = ({ stock }) => (
  <Card>
    <CardContent>
      <Typography variant="h6">{stock.companyName} ({stock.symbol})</Typography>
      <Typography variant="body2">VaR: {stock.valueAtRisk}</Typography>
      <Chip label={stock.riskLevel} color={getColor(stock.riskLevel)} />
    </CardContent>
  </Card>
);

export default RiskCard;
