import { NextResponse } from 'next/server';
import jsonData from '@/lib/data/jsondata.json';
import { DataPoint, FilterOptions } from '@/lib/types';
import { filterData } from '@/lib/utils';

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);

        // Build filters from query parameters
        const filters: FilterOptions = {};

        const endYear = searchParams.get('endYear');
        if (endYear) filters.endYear = endYear.split(',').map(y => y.trim());

        const topics = searchParams.get('topics');
        if (topics) filters.topics = topics.split(',').map(t => t.trim());

        const sector = searchParams.get('sector');
        if (sector) filters.sector = sector.split(',').map(s => s.trim());

        const region = searchParams.get('region');
        if (region) filters.region = region.split(',').map(r => r.trim());

        const pestle = searchParams.get('pestle');
        if (pestle) filters.pestle = pestle.split(',').map(p => p.trim());

        const source = searchParams.get('source');
        if (source) filters.source = source.split(',').map(s => s.trim());

        const swot = searchParams.get('swot');
        if (swot) filters.swot = swot.split(',').map(s => s.trim());

        const country = searchParams.get('country');
        if (country) filters.country = country.split(',').map(c => c.trim());

        const city = searchParams.get('city');
        if (city) filters.city = city.split(',').map(c => c.trim());

        // Filter the data
        const filteredData = filterData(jsonData as DataPoint[], filters);

        return NextResponse.json({
            success: true,
            data: filteredData,
            count: filteredData.length,
            totalCount: jsonData.length,
        });
    } catch (error) {
        console.error('Error fetching data:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to fetch data' },
            { status: 500 }
        );
    }
}
