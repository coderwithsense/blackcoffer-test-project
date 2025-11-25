'use client';

import { DataPoint } from '@/lib/types';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ZAxis } from 'recharts';

interface LikelihoodChartProps {
  data: DataPoint[];
}

export function LikelihoodChart({ data }: LikelihoodChartProps) {
  // Create scatter data: likelihood vs relevance
  const scatterData = data
    .filter((item) => item.likelihood > 0 && item.relevance > 0)
    .map((item) => ({
      likelihood: item.likelihood,
      relevance: item.relevance,
      intensity: item.intensity || 1,
      sector: item.sector,
    }))
    .slice(0, 200); // Limit to 200 points for performance

  if (scatterData.length === 0) {
    return (
      <div className="flex items-center justify-center h-full text-zinc-500">
        No likelihood data available
      </div>
    );
  }

  return (
    <div className="w-full h-full">
      <ResponsiveContainer width="100%" height="100%">
        <ScatterChart>
          <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
          <XAxis dataKey="likelihood" name="Likelihood" />
          <YAxis dataKey="relevance" name="Relevance" />
          <ZAxis dataKey="intensity" range={[10, 400]} />
          <Tooltip
            cursor={{ strokeDasharray: '3 3' }}
            contentStyle={{
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
              border: 'none',
              borderRadius: '8px',
              color: '#fff',
            }}
          />
          <Scatter name="Data Points" data={scatterData} fill="#ec4899" />
        </ScatterChart>
      </ResponsiveContainer>
    </div>
  );
}
