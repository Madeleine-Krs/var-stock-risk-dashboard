
export interface Stock {
  symbol: string;
  companyName: string;
  valueAtRisk: number;
  riskLevel: 'Low' | 'Medium' | 'High';
}
