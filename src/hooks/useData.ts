'use client';

import { useEffect, useState } from 'react';
import { DataPoint, DashboardStats, FilterOptions } from '@/lib/types';

export function useData(filters: FilterOptions = {}) {
    const [data, setData] = useState<DataPoint[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchData() {
            setLoading(true);
            setError(null);

            try {
                // Build query string from filters
                const params = new URLSearchParams();

                if (filters.endYear && filters.endYear.length > 0) {
                    params.append('endYear', filters.endYear.join(','));
                }
                if (filters.topics && filters.topics.length > 0) {
                    params.append('topics', filters.topics.join(','));
                }
                if (filters.sector && filters.sector.length > 0) {
                    params.append('sector', filters.sector.join(','));
                }
                if (filters.region && filters.region.length > 0) {
                    params.append('region', filters.region.join(','));
                }
                if (filters.pestle && filters.pestle.length > 0) {
                    params.append('pestle', filters.pestle.join(','));
                }
                if (filters.source && filters.source.length > 0) {
                    params.append('source', filters.source.join(','));
                }
                if (filters.swot && filters.swot.length > 0) {
                    params.append('swot', filters.swot.join(','));
                }
                if (filters.country && filters.country.length > 0) {
                    params.append('country', filters.country.join(','));
                }
                if (filters.city && filters.city.length > 0) {
                    params.append('city', filters.city.join(','));
                }

                const url = `/api/data?${params.toString()}`;
                const response = await fetch(url);

                if (!response.ok) {
                    throw new Error('Failed to fetch data');
                }

                const result = await response.json();
                setData(result.data || []);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Unknown error');
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, [JSON.stringify(filters)]);

    return { data, loading, error };
}

export function useStats() {
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchStats() {
            try {
                const response = await fetch('/api/data/stats');

                if (!response.ok) {
                    throw new Error('Failed to fetch stats');
                }

                const result = await response.json();
                setStats(result.stats);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Unknown error');
            } finally {
                setLoading(false);
            }
        }

        fetchStats();
    }, []);

    return { stats, loading, error };
}

export function useFilterOptions() {
    const [filterOptions, setFilterOptions] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchFilterOptions() {
            try {
                const response = await fetch('/api/data/filters');

                if (!response.ok) {
                    throw new Error('Failed to fetch filter options');
                }

                const result = await response.json();
                setFilterOptions(result.filters);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Unknown error');
            } finally {
                setLoading(false);
            }
        }

        fetchFilterOptions();
    }, []);

    return { filterOptions, loading, error };
}
