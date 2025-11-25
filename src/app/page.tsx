'use client';

import { useState } from 'react';
import { FilterOptions } from '@/lib/types';
import { useData, useStats, useFilterOptions } from '@/hooks/useData';
import { FilterPanel } from '@/components/dashboard/FilterPanel';
import { StatCard } from '@/components/ui/StatCard';
import { LoadingSpinner } from '@/components/ui/LoadingSpinner';
import { IntensityChart } from '@/components/charts/IntensityChart';
import { LikelihoodChart } from '@/components/charts/LikelihoodChart';
import { RelevanceChart } from '@/components/charts/RelevanceChart';
import { YearChart } from '@/components/charts/YearChart';
import { CountryChart } from '@/components/charts/CountryChart';
import { TopicsChart } from '@/components/charts/TopicsChart';
import { RegionChart } from '@/components/charts/RegionChart';
import { CityChart } from '@/components/charts/CityChart';

export default function Dashboard() {
  const [filters, setFilters] = useState<FilterOptions>({});
  const { data, loading, error } = useData(filters);
  const { stats } = useStats();
  const { filterOptions } = useFilterOptions();

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-zinc-950">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-2">Error Loading Data</h2>
          <p className="text-zinc-600 dark:text-zinc-400">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 via-white to-zinc-100 dark:from-zinc-950 dark:via-zinc-900 dark:to-zinc-950">
      {/* Header */}
      <header className="bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 sticky top-0 z-30 shadow-sm">
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
                Blackcoffer Data Visualization Dashboard
              </h1>
              <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                Interactive insights from {stats?.totalRecords.toLocaleString() || '...'} data points
              </p>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-sm text-zinc-600 dark:text-zinc-400">
                Showing {data.length.toLocaleString()} records
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Filter Panel */}
      {filterOptions && (
        <FilterPanel
          filterOptions={filterOptions}
          activeFilters={filters}
          onFilterChange={setFilters}
        />
      )}

      {/* Main Content */}
      <main className="px-6 py-8">
        {/* Stats Overview */}
        {stats && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <StatCard
              title="Average Intensity"
              value={stats.avgIntensity}
              gradient="primary"
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              }
            />
            <StatCard
              title="Average Likelihood"
              value={stats.avgLikelihood}
              gradient="secondary"
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              }
            />
            <StatCard
              title="Average Relevance"
              value={stats.avgRelevance}
              gradient="success"
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
                </svg>
              }
            />
            <StatCard
              title="Total Records"
              value={stats.totalRecords.toLocaleString()}
              gradient="warning"
              icon={
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              }
            />
          </div>
        )}

        {loading ? (
          <LoadingSpinner />
        ) : (
          <>
            {/* Charts Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
              {/* Intensity Chart */}
              <div className="overflow-hidden rounded-xl p-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
                  Intensity by Sector
                </h3>
                <div className="h-80">
                  <IntensityChart data={data} />
                </div>
              </div>

              {/* Likelihood vs Relevance */}
              <div className="overflow-hidden rounded-xl p-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
                  Likelihood vs Relevance
                </h3>
                <div className="h-80">
                  <LikelihoodChart data={data} />
                </div>
              </div>

              {/* Year Trends */}
              <div className="overflow-hidden rounded-xl p-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
                  Trends Over Years
                </h3>
                <div className="h-80">
                  <YearChart data={data} />
                </div>
              </div>

              {/* Relevance Over Time */}
              <div className="overflow-hidden rounded-xl p-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
                  Relevance Over Time
                </h3>
                <div className="h-80">
                  <RelevanceChart data={data} />
                </div>
              </div>

              {/* Country Distribution */}
              <div className="overflow-hidden rounded-xl p-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
                  Top Countries
                </h3>
                <div className="h-80">
                  <CountryChart data={data} />
                </div>
              </div>

              {/* Topics Distribution */}
              <div className="overflow-hidden rounded-xl p-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
                  Top Topics
                </h3>
                <div className="h-80">
                  <TopicsChart data={data} />
                </div>
              </div>

              {/* Region Distribution */}
              <div className="overflow-hidden rounded-xl p-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
                  Regional Distribution
                </h3>
                <div className="h-80">
                  <RegionChart data={data} />
                </div>
              </div>

              {/* City Distribution */}
              <div className="overflow-hidden rounded-xl p-6 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-100 mb-4">
                  Top Cities
                </h3>
                <div className="h-80">
                  <CityChart data={data} />
                </div>
              </div>
            </div>
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800 mt-12">
        <div className="px-6 py-4 text-center text-sm text-zinc-600 dark:text-zinc-400">
          <p>Blackcoffer Data Visualization Dashboard • Built with Next.js, React, and Recharts</p>
        </div>
      </footer>
    </div>
  );
}
