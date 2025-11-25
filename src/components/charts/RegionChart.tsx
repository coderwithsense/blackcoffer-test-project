'use client';

import { DataPoint } from '@/lib/types';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface RegionChartProps {
  data: DataPoint[];
}

const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#ef4444', '#06b6d4', '#84cc16'];

export function RegionChart({ data }: RegionChartProps) {
  // Count data points by region
  const aggregateByRegion = () => {
    const regionMap = new Map<string, number>();
    
    data.forEach((item) => {
      if (item.region) {
        regionMap.set(item.region, (regionMap.get(item.region) || 0) + 1);
      }
    });
    
    return Array.from(regionMap.entries())
      .map(([region, count]) => ({
        name: region,
        value: count,
      }))
      .sort((a, b) => b.value - a.value);
  };

  const chartData = aggregateByRegion();

  if (chartData.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-zinc-500">
        No region data available
      </div>
    );
  }

  return (
    <div className="w-full h-full">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={90}
            fill="#8884d8"
            paddingAngle={5}
            dataKey="value"
            label={({ name, percent }) => percent > 0.05 ? `${(percent * 100).toFixed(0)}%` : ''}
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
              border: 'none',
              borderRadius: '8px',
              color: '#fff',
            }}
          />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
