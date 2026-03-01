interface MarketDataBannerProps {
  city: string;
  state?: string;
}

async function fetchMarketData(city: string): Promise<{ hits: number; city: string } | null> {
  try {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3013';
    const res = await fetch(`${baseUrl}/api/market-data?city=${encodeURIComponent(city)}`, {
      next: { revalidate: 86400 }, // 24 hours
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export default async function MarketDataBanner({ city, state }: MarketDataBannerProps) {
  const locationQuery = state ? `${city}, ${state}` : city;
  const data = await fetchMarketData(locationQuery);

  if (!data || data.hits === 0) return null;

  const displayCity = city;
  const hitCount = data.hits;

  return (
    <div className="bg-hum-white border border-success/20 rounded-xl px-5 py-4 shadow-hum-sm">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          {/* Green ping dot */}
          <span className="relative flex h-2.5 w-2.5 flex-shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-success"></span>
          </span>
          <div className="min-w-0">
            <p className="text-sm font-medium text-hum-charcoal">
              {hitCount} {hitCount === 1 ? 'family' : 'families'} in {displayCity}{' '}
              {hitCount === 1 ? 'is' : 'are'} looking for a house manager right now
            </p>
            <p className="text-xs text-hum-gray mt-0.5">
              Complete your prep to be considered for open roles.
            </p>
          </div>
        </div>
        <button className="text-xs font-semibold text-terra-clay hover:text-terra-hover px-3 py-1.5 border border-terra-clay/30 rounded-full transition-colors whitespace-nowrap flex-shrink-0">
          Notify Me
        </button>
      </div>
    </div>
  );
}
