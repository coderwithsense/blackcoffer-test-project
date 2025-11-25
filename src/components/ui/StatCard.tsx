'use client';

interface StatCardProps {
  title: string;
  value: string | number;
  gradient: 'primary' | 'secondary' | 'success' | 'warning';
  icon?: React.ReactNode;
  trend?: number;
}

export function StatCard({ title, value, gradient, icon, trend }: StatCardProps) {
  const gradientClasses = {
    primary: 'from-indigo-500/10 to-purple-600/10',
    secondary: 'from-pink-500/10 to-rose-600/10',
    success: 'from-cyan-500/10 to-teal-600/10',
    warning: 'from-amber-500/10 to-orange-600/10',
  };

  return (
    <div className="relative overflow-hidden rounded-xl p-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md transition-shadow">
      <div className={`absolute inset-0 bg-gradient-to-br ${gradientClasses[gradient]}`} />
      
      <div className="relative">
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400">{title}</p>
          {icon && <div className="text-zinc-400">{icon}</div>}
        </div>
        
        <div className="flex items-end justify-between">
          <p className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">
            {typeof value === 'number' ? value.toFixed(2) : value}
          </p>
          
          {trend !== undefined && (
            <span className={`text-sm font-medium ${trend >= 0 ? 'text-green-600' : 'text-red-600'}`}>
              {trend >= 0 ? '+' : ''}{trend.toFixed(1)}%
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
