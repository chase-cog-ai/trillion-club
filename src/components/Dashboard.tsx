'use client';

import { useState, useEffect } from 'react';
import { RefreshCw, Filter, Loader2 } from 'lucide-react';
import { StockData } from '@/lib/types';
import StockCard from './StockCard';
import InsightPanel from './InsightPanel';

type FilterType = 'all' | 'ai' | 'non-ai' | 'trillion';

export default function Dashboard() {
  const [stocks, setStocks] = useState<StockData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);
  const [expandedStock, setExpandedStock] = useState<string | null>(null);
  const [filter, setFilter] = useState<FilterType>('all');
  const [refreshing, setRefreshing] = useState(false);
  const [isFallback, setIsFallback] = useState(false);

  const fetchStocks = async (isRefresh = false) => {
    try {
      if (isRefresh) setRefreshing(true);
      else setLoading(true);
      
      const response = await fetch('/api/stocks');
      if (!response.ok) throw new Error('Failed to fetch stocks');
      
      const data = await response.json();
      setStocks(data.stocks);
      setLastUpdated(new Date(data.timestamp).toLocaleTimeString());
      setIsFallback(data.isFallback ?? false);
      setError(null);
    } catch (err) {
      setError('Unable to load stock data. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchStocks();
    const interval = setInterval(() => fetchStocks(true), 5 * 60 * 1000);
    return () => clearInterval(interval);
  }, []);

  const filteredStocks = stocks.filter((stock) => {
    if (filter === 'ai') return stock.isAI;
    if (filter === 'non-ai') return !stock.isAI;
    if (filter === 'trillion') return stock.marketCap >= 1e12;
    return true;
  });

  const totalMarketCap = stocks.reduce((sum, s) => sum + s.marketCap, 0);
  const aiMarketCap = stocks.filter(s => s.isAI).reduce((sum, s) => sum + s.marketCap, 0);
  const trillionCount = stocks.filter(s => s.marketCap >= 1e12).length;

  const formatTrillions = (value: number) => `$${(value / 1e12).toFixed(1)}T`;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-[#007aff] mx-auto mb-4" />
          <p className="text-[#8e8e93]">Loading market data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-[#ff3b30] mb-4">{error}</p>
          <button
            onClick={() => fetchStocks()}
            className="px-4 py-2 bg-[#007aff] rounded-lg hover:bg-[#0066cc] transition-colors"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 bg-black/80 backdrop-blur-xl border-b border-[#2c2c2e]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 sm:py-4">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <h1 className="text-lg sm:text-2xl font-bold truncate">The Trillion Dollar Club</h1>
              <p className="text-xs sm:text-sm text-[#8e8e93] truncate">
                Live market cap tracking with milestone annotations
              </p>
            </div>
            <div className="flex items-center gap-2 sm:gap-4 flex-shrink-0">
              {lastUpdated && (
                <span className="text-xs text-[#8e8e93] hidden sm:inline">
                  Updated {lastUpdated}
                </span>
              )}
              <button
                onClick={() => fetchStocks(true)}
                disabled={refreshing}
                className="p-2 rounded-lg bg-[#1c1c1e] hover:bg-[#2c2c2e] transition-colors disabled:opacity-50"
                aria-label="Refresh data"
              >
                <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-6">
        {isFallback && (
          <div className="mb-4 px-4 py-3 rounded-lg bg-[#ff9500]/10 border border-[#ff9500]/30 text-sm text-[#ff9500]">
            Showing estimated data — live market feed is temporarily unavailable.
          </div>
        )}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-6">
          <div className="stock-card p-4">
            <p className="text-xs text-[#8e8e93] mb-1">Companies Tracked</p>
            <p className="text-2xl font-bold">{stocks.length}</p>
          </div>
          <div className="stock-card p-4">
            <p className="text-xs text-[#8e8e93] mb-1">$1T+ Club</p>
            <p className="text-2xl font-bold text-[#af52de]">{trillionCount}</p>
          </div>
          <div className="stock-card p-4">
            <p className="text-xs text-[#8e8e93] mb-1">Combined Market Cap</p>
            <p className="text-2xl font-bold text-[#007aff]">{formatTrillions(totalMarketCap)}</p>
          </div>
          <div className="stock-card p-4">
            <p className="text-xs text-[#8e8e93] mb-1">AI-Related Cap</p>
            <p className="text-2xl font-bold text-[#34c759]">{formatTrillions(aiMarketCap)}</p>
          </div>
        </div>

        <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2">
          <Filter size={16} className="text-[#8e8e93] flex-shrink-0" />
          {(['all', 'trillion', 'ai', 'non-ai'] as FilterType[]).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                filter === f
                  ? 'bg-[#007aff] text-white'
                  : 'bg-[#1c1c1e] text-[#8e8e93] hover:bg-[#2c2c2e]'
              }`}
            >
              {f === 'all' ? 'All Companies' :
               f === 'trillion' ? '$1T+ Only' :
               f === 'ai' ? 'AI-Related' : 'Non-AI'}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-4 sm:gap-6">
          <div className="lg:col-span-1 order-1 lg:order-2">
            <div className="lg:sticky lg:top-24">
              <InsightPanel />
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3 sm:space-y-4 order-2 lg:order-1">
            {filteredStocks.map((stock, index) => (
              <StockCard
                key={stock.symbol}
                stock={stock}
                rank={index + 1}
                isExpanded={expandedStock === stock.symbol}
                onToggle={() =>
                  setExpandedStock(expandedStock === stock.symbol ? null : stock.symbol)
                }
              />
            ))}
            {filteredStocks.length === 0 && (
              <div className="stock-card p-8 text-center">
                <p className="text-[#8e8e93]">No companies match the selected filter</p>
              </div>
            )}
          </div>
        </div>
      </main>

      <footer className="border-t border-[#2c2c2e] mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <p className="text-center text-xs text-[#8e8e93]">
            Data sourced from Yahoo Finance. Market caps are estimates based on shares outstanding. 
            This visualization is for educational purposes only.
          </p>
        </div>
      </footer>
    </div>
  );
}
