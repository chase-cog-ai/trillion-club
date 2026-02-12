export interface StockData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  marketCap: number;
  historicalData: HistoricalDataPoint[];
  milestones: Milestone[];
  sector: string;
  isAI: boolean;
}

export interface HistoricalDataPoint {
  date: string;
  price: number;
  marketCap: number;
}

export interface Milestone {
  type: '500B' | '1T' | '2T' | '3T';
  date: string;
  price: number;
}

export interface CompanyInfo {
  symbol: string;
  name: string;
  sector: string;
  isAI: boolean;
  sharesOutstanding: number;
}

export const TRILLION_CLUB_COMPANIES: CompanyInfo[] = [
  { symbol: 'AAPL', name: 'Apple', sector: 'Technology', isAI: true, sharesOutstanding: 15.2e9 },
  { symbol: 'MSFT', name: 'Microsoft', sector: 'Technology', isAI: true, sharesOutstanding: 7.43e9 },
  { symbol: 'GOOGL', name: 'Alphabet', sector: 'Technology', isAI: true, sharesOutstanding: 12.2e9 },
  { symbol: 'AMZN', name: 'Amazon', sector: 'Consumer Cyclical', isAI: true, sharesOutstanding: 10.5e9 },
  { symbol: 'NVDA', name: 'NVIDIA', sector: 'Technology', isAI: true, sharesOutstanding: 24.5e9 },
  { symbol: 'META', name: 'Meta', sector: 'Technology', isAI: true, sharesOutstanding: 2.56e9 },
  { symbol: 'TSM', name: 'TSMC', sector: 'Technology', isAI: true, sharesOutstanding: 5.18e9 },
  { symbol: 'BRK-B', name: 'Berkshire Hathaway', sector: 'Financial', isAI: false, sharesOutstanding: 1.44e9 },
  { symbol: 'LLY', name: 'Eli Lilly', sector: 'Healthcare', isAI: false, sharesOutstanding: 0.9e9 },
  { symbol: 'V', name: 'Visa', sector: 'Financial', isAI: false, sharesOutstanding: 1.6e9 },
  { symbol: 'AVGO', name: 'Broadcom', sector: 'Technology', isAI: true, sharesOutstanding: 4.64e9 },
];

export const MILESTONE_COLORS = {
  '500B': '#ff9500',
  '1T': '#af52de',
  '2T': '#007aff',
  '3T': '#34c759',
};
