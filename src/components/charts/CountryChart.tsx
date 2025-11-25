'use client';

import { DataPoint } from '@/lib/types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

interface CountryChartProps {
  data: DataPoint[];
}

export function CountryChart({ data }: CountryChartProps) {
  // Count data points by country
  const aggregateByCountry = () => {
    const countryMap = new Map<string, number>();
    
    data.forEach((item) => {
      if (item.country) {
        countryMap.set(item.country, (countryMap.get(item.country) || 0) + 1);
      }
    });
    
    return Array.from(countryMap.entries())
      .map(([country, count]) => ({
        country: country.slice(0, 25), // Truncate long names
        count,
      }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 15); // Top 15 countries
  };

  const chartData = aggregateByCountry();

  if (chartData.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-zinc-500">
        No country data available
      </div>
    );
  }

  return (
    <div className="w-full h-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
          <XAxis type="number" />
          <YAxis dataKey="country" type="category" width={150} />
          <Tooltip
            contentStyle={{
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
              border: 'none',
              borderRadius: '8px',
              color: '#fff',
            }}
          />
          <Bar dataKey="count" fill="#f59e0b" name="Data Points" radius={[0, 4, 4, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
