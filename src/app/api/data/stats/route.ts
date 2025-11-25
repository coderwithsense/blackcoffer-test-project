import { NextResponse } from 'next/server';
import jsonData from '@/lib/data/jsondata.json';
import { DataPoint } from '@/lib/types';
import { calculateStats } from '@/lib/utils';

export async function GET() {
    try {
        const stats = calculateStats(jsonData as DataPoint[]);

        return NextResponse.json({
            success: true,
            stats,
        });
    } catch (error) {
        console.error('Error calculating stats:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to calculate stats' },
            { status: 500 }
        );
    }
}
