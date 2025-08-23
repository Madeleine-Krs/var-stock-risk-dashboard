export type RiskLevel = 'Low' | 'Medium' | 'High';

export interface Stock {
  symbol: string;
  companyName: string;
  valueAtRisk: number;
  riskLevel: RiskLevel;
}
