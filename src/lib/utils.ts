import { DataPoint, FilterOptions } from './types';

export function filterData(data: DataPoint[], filters: FilterOptions): DataPoint[] {
    return data.filter((item) => {
        // End Year filter
        if (filters.endYear && filters.endYear.length > 0) {
            if (!filters.endYear.includes(item.end_year)) return false;
        }

        // Topics filter
        if (filters.topics && filters.topics.length > 0) {
            if (!filters.topics.includes(item.topic)) return false;
        }

        // Sector filter
        if (filters.sector && filters.sector.length > 0) {
            if (!filters.sector.includes(item.sector)) return false;
        }

        // Region filter
        if (filters.region && filters.region.length > 0) {
            if (!filters.region.includes(item.region)) return false;
        }

        // PEST filter
        if (filters.pestle && filters.pestle.length > 0) {
            if (!filters.pestle.includes(item.pestle)) return false;
        }

        // Source filter
        if (filters.source && filters.source.length > 0) {
            if (!filters.source.includes(item.source)) return false;
        }

        // SWOT filter
        if (filters.swot && filters.swot.length > 0) {
            if (item.swot && !filters.swot.includes(item.swot)) return false;
        }

        // Country filter
        if (filters.country && filters.country.length > 0) {
            if (!filters.country.includes(item.country)) return false;
        }

        // City filter
        if (filters.city && filters.city.length > 0) {
            if (!item.city || !filters.city.includes(item.city)) return false;
        }

        return true;
    });
}

export function getUniqueValues(data: DataPoint[], field: keyof DataPoint): string[] {
    const values = data
        .map((item) => item[field])
        .filter((value) => value !== null && value !== undefined && value !== '');

    return Array.from(new Set(values as string[])).sort();
}

export function calculateStats(data: DataPoint[]) {
    const totalRecords = data.length;

    const avgIntensity = data.reduce((sum, item) => sum + (item.intensity || 0), 0) / totalRecords;
    const avgLikelihood = data.reduce((sum, item) => sum + (item.likelihood || 0), 0) / totalRecords;
    const avgRelevance = data.reduce((sum, item) => sum + (item.relevance || 0), 0) / totalRecords;

    // Count occurrences
    const sectorCounts = new Map<string, number>();
    const topicCounts = new Map<string, number>();
    const countryCounts = new Map<string, number>();
    const regionCounts = new Map<string, number>();

    data.forEach((item) => {
        if (item.sector) sectorCounts.set(item.sector, (sectorCounts.get(item.sector) || 0) + 1);
        if (item.topic) topicCounts.set(item.topic, (topicCounts.get(item.topic) || 0) + 1);
        if (item.country) countryCounts.set(item.country, (countryCounts.get(item.country) || 0) + 1);
        if (item.region) regionCounts.set(item.region, (regionCounts.get(item.region) || 0) + 1);
    });

    const topSectors = Array.from(sectorCounts.entries())
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 10);

    const topTopics = Array.from(topicCounts.entries())
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 10);

    const topCountries = Array.from(countryCounts.entries())
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 10);

    const topRegions = Array.from(regionCounts.entries())
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count)
        .slice(0, 10);

    return {
        totalRecords,
        avgIntensity,
        avgLikelihood,
        avgRelevance,
        topSectors,
        topTopics,
        topCountries,
        topRegions,
    };
}

export function clsx(...classes: (string | undefined | null | false)[]): string {
    return classes.filter(Boolean).join(' ');
}
