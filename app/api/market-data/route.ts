import { NextRequest, NextResponse } from 'next/server';

export interface CareerjetJob {
  title: string;
  salary_min?: number;
  salary_max?: number;
  salary_type?: string;
  url?: string;
  company?: string;
  locations?: string;
  date?: string;
  salary?: string;
  description?: string;
}

interface CareerjetResponse {
  hits: number;
  jobs: CareerjetJob[];
}

interface CacheEntry {
  hits: number;
  city: string;
  timestamp: number;
}

const CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours
const cache = new Map<string, CacheEntry>();

export async function GET(request: NextRequest) {
  const city = request.nextUrl.searchParams.get('city');

  if (!city) {
    return NextResponse.json(
      { error: 'Missing required parameter: city' },
      { status: 400 }
    );
  }

  const cacheKey = city.toLowerCase().trim();
  const cached = cache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
    return NextResponse.json({ hits: cached.hits, city: cached.city });
  }

  const affid = process.env.CAREERJET_AFFID;
  if (!affid) {
    return NextResponse.json(
      { error: 'Careerjet API not configured' },
      { status: 500 }
    );
  }

  const clientIp = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
    || request.headers.get('x-real-ip')
    || '127.0.0.1';

  const params = new URLSearchParams({
    locale_code: 'en_US',
    location: city,
    keywords: 'house manager',
    affid,
    user_ip: clientIp,
    user_agent: request.headers.get('user-agent') || 'Mozilla/5.0',
    pagesize: '1',
  });

  try {
    const response = await fetch(
      `https://public.api.careerjet.net/search?${params.toString()}`,
      {
        headers: {
          Referer: 'https://hum.house',
        },
        next: { revalidate: 86400 }, // 24 hours
      }
    );

    if (!response.ok) {
      throw new Error(`Careerjet API returned ${response.status}`);
    }

    const data: CareerjetResponse = await response.json();
    const hits = data.hits ?? 0;

    cache.set(cacheKey, {
      hits,
      city,
      timestamp: Date.now(),
    });

    return NextResponse.json({ hits, city });
  } catch (error) {
    // If we have stale cache data, return it rather than failing
    if (cached) {
      return NextResponse.json({ hits: cached.hits, city: cached.city });
    }

    console.error('Careerjet API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch market data' },
      { status: 502 }
    );
  }
}
