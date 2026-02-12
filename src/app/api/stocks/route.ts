import { NextResponse } from 'next/server';
import { fetchAllStocks } from '@/lib/stockData';
import { getFallbackData } from '@/lib/fallbackData';

export const dynamic = 'force-dynamic';
export const revalidate = 300;

export async function GET() {
  try {
    const stocks = await fetchAllStocks();
    
    if (stocks.length === 0) {
      console.warn('Yahoo Finance returned no data, using fallback');
      const fallback = getFallbackData();
      return NextResponse.json({ 
        stocks: fallback, 
        timestamp: new Date().toISOString(),
        isFallback: true,
      });
    }
    
    return NextResponse.json({ 
      stocks, 
      timestamp: new Date().toISOString(),
      isFallback: false,
    });
  } catch (error) {
    console.error('Error fetching stocks, using fallback:', error);
    const fallback = getFallbackData();
    return NextResponse.json({ 
      stocks: fallback, 
      timestamp: new Date().toISOString(),
      isFallback: true,
    });
  }
}
