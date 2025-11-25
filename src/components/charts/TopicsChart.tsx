'use client';

import { DataPoint } from '@/lib/types';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';

interface TopicsChartProps {
  data: DataPoint[];
}

const COLORS = ['#6366f1', '#ec4899', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444', '#06b6d4', '#84cc16'];

export function TopicsChart({ data }: TopicsChartProps) {
  // Count data points by topic
  const aggregateByTopic = () => {
    const topicMap = new Map<string, number>();
    
    data.forEach((item) => {
      if (item.topic) {
        topicMap.set(item.topic, (topicMap.get(item.topic) || 0) + 1);
      }
    });
    
    return Array.from(topicMap.entries())
      .map(([topic, count]) => ({
        name: topic,
        value: count,
      }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 8); // Top 8 topics
  };

  const chartData = aggregateByTopic();

  if (chartData.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-zinc-500">
        No topic data available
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
            labelLine={false}
            label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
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
