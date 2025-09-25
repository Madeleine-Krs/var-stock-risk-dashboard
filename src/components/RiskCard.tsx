
import React from 'react';
import { Card, CardContent, Typography, Chip } from '@mui/material';
import { Stock } from '../types/Stock';

interface RiskCardProps {
  stock: Stock;
}

const RiskCard: React.FC<RiskCardProps> = ({ stock }) => {
  const getRiskColor = (riskLevel: string) => {
    switch (riskLevel) {
      case 'Low': return 'success';
      case 'Medium': return 'warning';
      case 'High': return 'error';
      default: return 'default';
    }
  };

  return (
    <Card sx={{ height: '100%' }}>
      <CardContent>
        <Typography variant="h6" component="h2" gutterBottom>
          {stock.symbol}
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          {stock.companyName}
        </Typography>
        <Typography variant="h4" color="primary" sx={{ my: 2 }}>
          {(stock.valueAtRisk * 100).toFixed(1)}%
        </Typography>
        <Chip 
          label={stock.riskLevel} 
          color={getRiskColor(stock.riskLevel)} 
          size="small"
        />
      </CardContent>
    </Card>
  );
};

export default RiskCard;
