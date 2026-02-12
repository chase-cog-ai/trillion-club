'use client';

import dynamic from 'next/dynamic';
import { TrendingUp, TrendingDown, Cpu, Building2 } from 'lucide-react';
import { StockData, MILESTONE_COLORS } from '@/lib/types';

const StockChart = dynamic(() => import('./StockChart'), { ssr: false });

interface StockCardProps {
  stock: StockData;
  rank: number;
  isExpanded: boolean;
  onToggle: () => void;
}

const formatMarketCap = (value: number): string => {
  if (value >= 1e12) return `$${(value / 1e12).toFixed(2)}T`;
  if (value >= 1e9) return `$${(value / 1e9).toFixed(0)}B`;
  return `$${value.toFixed(0)}`;
};

const formatPrice = (value: number): string => {
  return `$${value.toFixed(2)}`;
};

const formatChange = (value: number, percent: number): string => {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${value.toFixed(2)} (${sign}${percent.toFixed(2)}%)`;
};

export default function StockCard({ stock, rank, isExpanded, onToggle }: StockCardProps) {
  const isPositive = stock.change >= 0;
  
  return (
    <div 
      className="stock-card p-4 cursor-pointer transition-all duration-300 hover:border-[#3a3a3c]"
      onClick={onToggle}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-2xl font-bold text-[#8e8e93] w-8">{rank}</span>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-semibold">{stock.symbol}</h3>
              {stock.isAI && (
                <span className="flex items-center gap-1 text-xs bg-[#af52de]/20 text-[#af52de] px-2 py-0.5 rounded-full">
                  <Cpu size={10} />
                  AI
                </span>
              )}
            </div>
            <p className="text-sm text-[#8e8e93]">{stock.name}</p>
          </div>
        </div>
        
        <div className="text-right">
          <p className="text-lg font-semibold">{formatPrice(stock.price)}</p>
          <p className={`text-sm flex items-center justify-end gap-1 ${isPositive ? 'text-[#34c759]' : 'text-[#ff3b30]'}`}>
            {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
            {formatChange(stock.change, stock.changePercent)}
          </p>
        </div>
      </div>
      
      <div className="mt-3 flex items-center justify-between text-sm">
        <div className="flex items-center gap-2 text-[#8e8e93]">
          <Building2 size={14} />
          <span>{stock.sector}</span>
        </div>
        <div className="font-semibold text-[#007aff]">
          {formatMarketCap(stock.marketCap)}
        </div>
      </div>
      
      {stock.milestones.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-2">
          {stock.milestones.map((milestone) => (
            <span
              key={milestone.type}
              className="text-xs px-2 py-1 rounded-full"
              style={{
                backgroundColor: `${MILESTONE_COLORS[milestone.type]}20`,
                color: MILESTONE_COLORS[milestone.type],
              }}
            >
              {milestone.type === '500B' ? '$500B' : 
               milestone.type === '1T' ? '$1T' :
               milestone.type === '2T' ? '$2T' : '$3T'} • {milestone.date.split('-')[0]}
            </span>
          ))}
        </div>
      )}
      
      {isExpanded && (
        <div className="mt-4 pt-4 border-t border-[#2c2c2e]">
          <StockChart stock={stock} height={250} />
          <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-[#8e8e93]">First $500B</p>
              <p className="font-medium">
                {stock.milestones.find(m => m.type === '500B')?.date || 'Not yet'}
              </p>
            </div>
            <div>
              <p className="text-[#8e8e93]">First $1T</p>
              <p className="font-medium">
                {stock.milestones.find(m => m.type === '1T')?.date || 'Not yet'}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
