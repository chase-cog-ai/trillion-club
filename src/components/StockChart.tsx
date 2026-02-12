'use client';

import { useMemo } from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from 'recharts';
import { format, parseISO } from 'date-fns';
import { StockData, MILESTONE_COLORS } from '@/lib/types';

interface StockChartProps {
  stock: StockData;
  showMilestones?: boolean;
  height?: number;
}

const formatMarketCap = (value: number): string => {
  if (value >= 1e12) return `$${(value / 1e12).toFixed(2)}T`;
  if (value >= 1e9) return `$${(value / 1e9).toFixed(0)}B`;
  return `$${value.toFixed(0)}`;
};

const formatPrice = (value: number): string => {
  return `$${value.toFixed(2)}`;
};

export default function StockChart({ stock, showMilestones = true, height = 200 }: StockChartProps) {
  const chartData = useMemo(() => {
    return stock.historicalData.map((point) => ({
      ...point,
      displayDate: format(parseISO(point.date), 'MMM yyyy'),
    }));
  }, [stock.historicalData]);

  const milestoneThresholds = useMemo(() => {
    const thresholds: Array<{ value: number; type: '500B' | '1T' | '2T' | '3T'; label: string }> = [
      { value: 500e9, type: '500B', label: '$500B' },
      { value: 1e12, type: '1T', label: '$1T' },
      { value: 2e12, type: '2T', label: '$2T' },
      { value: 3e12, type: '3T', label: '$3T' },
    ];
    
    const maxMarketCap = Math.max(...stock.historicalData.map(d => d.marketCap));
    return thresholds.filter(t => t.value <= maxMarketCap * 1.15);
  }, [stock.historicalData]);

  const yDomain = useMemo(() => {
    const caps = stock.historicalData.map(d => d.marketCap);
    const minCap = Math.min(...caps);
    const maxCap = Math.max(...caps);
    const visibleThresholds = milestoneThresholds.map(t => t.value);
    const domainMin = Math.min(minCap, ...visibleThresholds) * 0.9;
    const domainMax = Math.max(maxCap, ...visibleThresholds) * 1.05;
    return [domainMin, domainMax];
  }, [stock.historicalData, milestoneThresholds]);

  const isPositive = stock.change >= 0;
  const gradientId = `gradient-${stock.symbol}`;
  const strokeColor = isPositive ? '#34c759' : '#ff3b30';

  return (
    <div className="w-full" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 10, right: 40, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={strokeColor} stopOpacity={0.3} />
              <stop offset="100%" stopColor={strokeColor} stopOpacity={0} />
            </linearGradient>
          </defs>
          
          <XAxis
            dataKey="displayDate"
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#8e8e93', fontSize: 10 }}
            interval="preserveStartEnd"
            minTickGap={50}
          />
          
          <YAxis
            dataKey="marketCap"
            axisLine={false}
            tickLine={false}
            tick={{ fill: '#8e8e93', fontSize: 10 }}
            tickFormatter={formatMarketCap}
            width={55}
            domain={yDomain}
          />
          
          <Tooltip
            contentStyle={{
              backgroundColor: '#1c1c1e',
              border: '1px solid #3a3a3c',
              borderRadius: '8px',
              padding: '8px 12px',
            }}
            labelStyle={{ color: '#8e8e93', marginBottom: '4px' }}
            formatter={(value, name) => {
              if (typeof value !== 'number') return ['', ''];
              if (name === 'marketCap') return [formatMarketCap(value), 'Market Cap'];
              return [formatPrice(value), 'Price'];
            }}
          />
          
          {showMilestones && milestoneThresholds.map((threshold) => (
            <ReferenceLine
              key={threshold.type}
              y={threshold.value}
              stroke={MILESTONE_COLORS[threshold.type]}
              strokeDasharray="4 4"
              strokeWidth={1.5}
              label={{
                value: threshold.label,
                position: 'right',
                fill: MILESTONE_COLORS[threshold.type],
                fontSize: 10,
                fontWeight: 600,
              }}
            />
          ))}
          
          <Area
            type="monotone"
            dataKey="marketCap"
            stroke={strokeColor}
            strokeWidth={2}
            fill={`url(#${gradientId})`}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
