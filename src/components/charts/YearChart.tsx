'use client';

import { DataPoint } from '@/lib/types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface YearChartProps {
  data: DataPoint[];
}

export function YearChart({ data }: YearChartProps) {
  // Aggregate multiple metrics by year
  const aggregateByYear = () => {
    const yearMap = new Map<number, { intensity: number; likelihood: number; relevance: number; count: number }>();
    
    data.forEach((item) => {
      const year = parseInt(String(item.start_year)) || parseInt(String(item.end_year));
      if (year && year > 2000 && year < 2100) {
        const existing = yearMap.get(year) || { intensity: 0, likelihood: 0, relevance: 0, count: 0 };
        yearMap.set(year, {
          intensity: existing.intensity + (item.intensity || 0),
          likelihood: existing.likelihood + (item.likelihood || 0),
          relevance: existing.relevance + (item.relevance || 0),
          count: existing.count + 1,
        });
      }
    });
    
    return Array.from(yearMap.entries())
      .map(([year, stats]) => ({
        year,
        intensity: parseFloat((stats.intensity / stats.count).toFixed(2)),
        likelihood: parseFloat((stats.likelihood / stats.count).toFixed(2)),
        relevance: parseFloat((stats.relevance / stats.count).toFixed(2)),
      }))
      .sort((a, b) => a.year - b.year);
  };

  const chartData = aggregateByYear();

  if (chartData.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-zinc-500">
        No year data available
      </div>
    );
  }

  return (
    <div className="w-full h-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData}>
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
          <Legend />
          <Line type="monotone" dataKey="intensity" stroke="#6366f1" strokeWidth={2} dot={{ r: 3 }} name="Intensity" />
          <Line type="monotone" dataKey="likelihood" stroke="#ec4899" strokeWidth={2} dot={{ r: 3 }} name="Likelihood" />
          <Line type="monotone" dataKey="relevance" stroke="#10b981" strokeWidth={2} dot={{ r: 3 }} name="Relevance" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
