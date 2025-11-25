'use client';

import { DataPoint } from '@/lib/types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface RelevanceChartProps {
  data: DataPoint[];
}

export function RelevanceChart({ data }: RelevanceChartProps) {
  // Aggregate relevance by year
  const aggregateByYear = () => {
    const yearMap = new Map<number, { total: number; count: number }>();
    
    data.forEach((item) => {
      const year = parseInt(String(item.start_year)) || parseInt(String(item.end_year));
      if (year && year > 2000 && year < 2100 && item.relevance) {
        const existing = yearMap.get(year) || { total: 0, count: 0 };
        yearMap.set(year, {
          total: existing.total + item.relevance,
          count: existing.count + 1,
        });
      }
    });
    
    return Array.from(yearMap.entries())
      .map(([year, { total, count }]) => ({
        year,
        avgRelevance: parseFloat((total / count).toFixed(2)),
      }))
      .sort((a, b) => a.year - b.year);
  };

  const chartData = aggregateByYear();

  if (chartData.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-zinc-500">
        No relevance data available
      </div>
    );
  }

  return (
    <div className="w-full h-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="relevanceGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10b981" stopOpacity={0.8} />
              <stop offset="95%" stopColor="#10b981" stopOpacity={0.1} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
          <XAxis dataKey="year" />
          <YAxis />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
              border: 'none',
              borderRadius: '8px',
              color: '#fff',
            }}
          />
          <Area
            type="monotone"
            dataKey="avgRelevance"
            stroke="#10b981"
            fillOpacity={1}
            fill="url(#relevanceGradient)"
            name="Avg Relevance"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
