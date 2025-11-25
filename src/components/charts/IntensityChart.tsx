'use client';

import { useEffect, useRef } from 'react';
import { DataPoint } from '@/lib/types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface IntensityChartProps {
  data: DataPoint[];
}

export function IntensityChart({ data }: IntensityChartProps) {
  // Aggregate intensity by sector
  const aggregateData = () => {
    const sectorMap = new Map<string, { total: number; count: number }>();
    
    data.forEach((item) => {
      if (item.sector && item.intensity) {
        const existing = sectorMap.get(item.sector) || { total: 0, count: 0 };
        sectorMap.set(item.sector, {
          total: existing.total + item.intensity,
          count: existing.count + 1,
        });
      }
    });
    
    return Array.from(sectorMap.entries())
      .map(([sector, { total, count }]) => ({
        sector: sector.slice(0, 20), // Truncate long names
        avgIntensity: parseFloat((total / count).toFixed(2)),
        count,
      }))
      .sort((a, b) => b.avgIntensity - a.avgIntensity)
      .slice(0, 10); // Top 10 sectors
  };

  const chartData = aggregateData();

  if (chartData.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-zinc-500">
        No intensity data available
      </div>
    );
  }

  return (
    <div className="w-full h-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
          <XAxis type="number" />
          <YAxis dataKey="sector" type="category" width={120} />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
              border: 'none',
              borderRadius: '8px',
              color: '#fff',
            }}
          />
          <Legend />
          <Bar dataKey="avgIntensity" fill="#6366f1" name="Avg Intensity" radius={[0, 4, 4, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
