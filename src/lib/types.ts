// Data types based on jsondata.json structure
export interface DataPoint {
    end_year: string | number;
    intensity: number;
    sector: string;
    topic: string;
    insight: string;
    url: string;
    region: string;
    start_year: string | number;
    impact: string | number;
    added: string;
    published: string;
    country: string;
    relevance: number;
    pestle: string;
    source: string;
    title: string;
    likelihood: number;
    city?: string;
    swot?: string;
}

export interface FilterOptions {
    endYear?: (string | number)[];
    topics?: string[];
    sector?: string[];
    region?: string[];
    pestle?: string[];
    source?: string[];
    swot?: string[];
    country?: string[];
    city?: string[];
}

export interface DashboardStats {
    totalRecords: number;
    avgIntensity: number;
    avgLikelihood: number;
    avgRelevance: number;
    topSectors: { name: string; count: number }[];
    topTopics: { name: string; count: number }[];
    topCountries: { name: string; count: number }[];
    topRegions: { name: string; count: number }[];
}
