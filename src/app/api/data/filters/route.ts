import { NextResponse } from 'next/server';
import jsonData from '@/lib/data/jsondata.json';
import { DataPoint } from '@/lib/types';
import { getUniqueValues } from '@/lib/utils';

export async function GET() {
    try {
        const data = jsonData as DataPoint[];

        const filters = {
            endYear: getUniqueValues(data, 'end_year'),
            topics: getUniqueValues(data, 'topic'),
            sector: getUniqueValues(data, 'sector'),
            region: getUniqueValues(data, 'region'),
            pestle: getUniqueValues(data, 'pestle'),
            source: getUniqueValues(data, 'source'),
            country: getUniqueValues(data, 'country'),
            city: data
                .map((item) => item.city)
                .filter((city) => city !== null && city !== undefined && city !== '')
                .filter((city, index, self) => self.indexOf(city) === index)
                .sort(),
        };

        return NextResponse.json({
            success: true,
            filters,
        });
    } catch (error) {
        console.error('Error fetching filter options:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to fetch filter options' },
            { status: 500 }
        );
    }
}
