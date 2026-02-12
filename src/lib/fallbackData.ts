import { StockData } from './types';

function generateHistoricalData(
  startYear: number,
  startPrice: number,
  currentPrice: number,
  sharesOutstanding: number,
  volatility: number = 0.15
): { date: string; price: number; marketCap: number }[] {
  const data: { date: string; price: number; marketCap: number }[] = [];
  const now = new Date();
  const months = (now.getFullYear() - startYear) * 12 + now.getMonth();
  const monthlyReturn = Math.pow(currentPrice / startPrice, 1 / months) - 1;

  let price = startPrice;
  for (let i = 0; i <= months; i++) {
    const date = new Date(startYear, i % 12 + Math.floor(i / 12) * 0, 1);
    if (date > now) break;

    const dateStr = `${startYear + Math.floor(i / 12)}-${String((i % 12) + 1).padStart(2, '0')}-01`;
    const noise = 1 + (Math.random() - 0.5) * volatility;
    price = price * (1 + monthlyReturn) * noise;
    price = Math.max(price, startPrice * 0.3);

    data.push({
      date: dateStr,
      price: Math.round(price * 100) / 100,
      marketCap: Math.round(price * sharesOutstanding),
    });
  }

  if (data.length > 0) {
    data[data.length - 1].price = currentPrice;
    data[data.length - 1].marketCap = currentPrice * sharesOutstanding;
  }

  return data;
}

function calculateMilestones(historicalData: { date: string; price: number; marketCap: number }[]) {
  const milestones: { type: '500B' | '1T' | '2T' | '3T'; date: string; price: number }[] = [];
  const thresholds: { type: '500B' | '1T' | '2T' | '3T'; value: number }[] = [
    { type: '500B', value: 500e9 },
    { type: '1T', value: 1e12 },
    { type: '2T', value: 2e12 },
    { type: '3T', value: 3e12 },
  ];
  const crossed = new Set<string>();

  for (const point of historicalData) {
    for (const t of thresholds) {
      if (point.marketCap >= t.value && !crossed.has(t.type)) {
        crossed.add(t.type);
        milestones.push({ type: t.type, date: point.date, price: point.price });
      }
    }
  }
  return milestones;
}

export function getFallbackData(): StockData[] {
  const companies = [
    { symbol: 'AAPL', name: 'Apple', sector: 'Technology', isAI: true, shares: 15.2e9, price: 232, start: 2010, startPrice: 10 },
    { symbol: 'MSFT', name: 'Microsoft', sector: 'Technology', isAI: true, shares: 7.43e9, price: 438, start: 2010, startPrice: 28 },
    { symbol: 'NVDA', name: 'NVIDIA', sector: 'Technology', isAI: true, shares: 24.5e9, price: 138, start: 2010, startPrice: 3 },
    { symbol: 'GOOGL', name: 'Alphabet', sector: 'Technology', isAI: true, shares: 12.2e9, price: 196, start: 2010, startPrice: 15 },
    { symbol: 'AMZN', name: 'Amazon', sector: 'Consumer Cyclical', isAI: true, shares: 10.5e9, price: 228, start: 2010, startPrice: 7 },
    { symbol: 'META', name: 'Meta', sector: 'Technology', isAI: true, shares: 2.56e9, price: 692, start: 2012, startPrice: 38 },
    { symbol: 'TSM', name: 'TSMC', sector: 'Technology', isAI: true, shares: 5.18e9, price: 204, start: 2010, startPrice: 11 },
    { symbol: 'BRK-B', name: 'Berkshire Hathaway', sector: 'Financial', isAI: false, shares: 1.44e9, price: 702, start: 2010, startPrice: 78 },
    { symbol: 'AVGO', name: 'Broadcom', sector: 'Technology', isAI: true, shares: 4.64e9, price: 238, start: 2010, startPrice: 8 },
    { symbol: 'LLY', name: 'Eli Lilly', sector: 'Healthcare', isAI: false, shares: 0.9e9, price: 845, start: 2010, startPrice: 35 },
  ];

  return companies
    .map((c) => {
      const historicalData = generateHistoricalData(c.start, c.startPrice, c.price, c.shares);
      const milestones = calculateMilestones(historicalData);
      const prevPrice = historicalData.length > 1 ? historicalData[historicalData.length - 2].price : c.price;
      const change = c.price - prevPrice;
      const changePercent = (change / prevPrice) * 100;

      return {
        symbol: c.symbol,
        name: c.name,
        price: c.price,
        change,
        changePercent,
        marketCap: c.price * c.shares,
        historicalData,
        milestones,
        sector: c.sector,
        isAI: c.isAI,
      };
    })
    .sort((a, b) => b.marketCap - a.marketCap);
}
