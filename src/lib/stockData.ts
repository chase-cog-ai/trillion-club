import { StockData, HistoricalDataPoint, Milestone, TRILLION_CLUB_COMPANIES, CompanyInfo } from './types';

const YAHOO_FINANCE_BASE = 'https://query1.finance.yahoo.com/v8/finance/chart';

interface YahooChartResult {
  meta: {
    regularMarketPrice: number;
    previousClose: number;
    symbol: string;
  };
  timestamp: number[];
  indicators: {
    quote: Array<{
      close: number[];
      high: number[];
      low: number[];
      open: number[];
      volume: number[];
    }>;
  };
}

interface YahooResponse {
  chart: {
    result: YahooChartResult[] | null;
    error: { code: string; description: string } | null;
  };
}

function calculateMilestones(
  historicalData: HistoricalDataPoint[]
): Milestone[] {
  const milestones: Milestone[] = [];
  const thresholds: Array<{ type: '500B' | '1T' | '2T' | '3T'; value: number }> = [
    { type: '500B', value: 500e9 },
    { type: '1T', value: 1e12 },
    { type: '2T', value: 2e12 },
    { type: '3T', value: 3e12 },
  ];

  const crossedThresholds = new Set<string>();

  for (const point of historicalData) {
    for (const threshold of thresholds) {
      if (point.marketCap >= threshold.value && !crossedThresholds.has(threshold.type)) {
        crossedThresholds.add(threshold.type);
        milestones.push({
          type: threshold.type,
          date: point.date,
          price: point.price,
        });
      }
    }
  }

  return milestones;
}

export async function fetchStockData(company: CompanyInfo): Promise<StockData | null> {
  try {
    const url = `${YAHOO_FINANCE_BASE}/${company.symbol}?interval=1mo&range=15y`;
    
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
      },
      next: { revalidate: 300 },
    });

    if (!response.ok) {
      console.error(`Failed to fetch ${company.symbol}: ${response.status}`);
      return null;
    }

    const data: YahooResponse = await response.json();
    
    if (!data.chart.result || data.chart.error) {
      console.error(`Yahoo API error for ${company.symbol}:`, data.chart.error);
      return null;
    }

    const result = data.chart.result[0];
    const { meta, timestamp, indicators } = result;
    const quotes = indicators.quote[0];

    const historicalData: HistoricalDataPoint[] = timestamp
      .map((ts, i) => {
        const price = quotes.close[i];
        if (!price) return null;
        return {
          date: new Date(ts * 1000).toISOString().split('T')[0],
          price: price,
          marketCap: price * company.sharesOutstanding,
        };
      })
      .filter((d): d is HistoricalDataPoint => d !== null);

    const currentPrice = meta.regularMarketPrice;
    const previousClose = meta.previousClose;
    const change = currentPrice - previousClose;
    const changePercent = (change / previousClose) * 100;

    const milestones = calculateMilestones(historicalData);

    return {
      symbol: company.symbol,
      name: company.name,
      price: currentPrice,
      change,
      changePercent,
      marketCap: currentPrice * company.sharesOutstanding,
      historicalData,
      milestones,
      sector: company.sector,
      isAI: company.isAI,
    };
  } catch (error) {
    console.error(`Error fetching ${company.symbol}:`, error);
    return null;
  }
}

export async function fetchAllStocks(): Promise<StockData[]> {
  const results = await Promise.all(
    TRILLION_CLUB_COMPANIES.map((company) => fetchStockData(company))
  );
  
  return results
    .filter((r): r is StockData => r !== null)
    .filter((r) => r.marketCap >= 500e9)
    .sort((a, b) => b.marketCap - a.marketCap);
}
