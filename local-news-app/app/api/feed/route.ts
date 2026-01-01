import { NextRequest, NextResponse } from 'next/server';
import { getFeed } from '@/lib/db';

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;
        const locationParam = searchParams.get('location');

        let locations: string[] = [];
        if (locationParam) {
            locations = locationParam.split(',').map(s => s.trim());
        }

        const articles = getFeed(50, 0, locations);
        return NextResponse.json({ articles });
    } catch (error) {
        console.error('Error fetching feed:', error);
        return NextResponse.json({ error: 'Failed to fetch feed' }, { status: 500 });
    }
}
