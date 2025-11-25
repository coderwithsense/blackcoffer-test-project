'use client';

import { DataPoint } from '@/lib/types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface CityChartProps {
  data: DataPoint[];
}

export function CityChart({ data }: CityChartProps) {
  // Count data points by city
  const aggregateByCity = () => {
    const cityMap = new Map<string, number>();
    
    data.forEach((item) => {
      if (item.city) {
        cityMap.set(item.city, (cityMap.get(item.city) || 0) + 1);
      }
    });
    
    return Array.from(cityMap.entries())
      .map(([city, count]) => ({
        city: city.slice(0, 20),
        count,
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10); // Top 10 cities
  };

  const chartData = aggregateByCity();

  if (chartData.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-zinc-500">
        No city data available
      </div>
    );
  }

  return (
    <div className="w-full h-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
          <XAxis dataKey="city" angle={-45} textAnchor="end" height={100} />
          <YAxis />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
              border: 'none',
              borderRadius: '8px',
              color: '#fff',
            }}
          />
          <Bar dataKey="count" fill="#8b5cf6" name="Data Points" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
