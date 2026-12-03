import { useState, useEffect } from 'react';
import { Newspaper, ExternalLink } from 'lucide-react';
import { NEWS_ITEMS, NewsItem } from '../data';

export function NewsCard() {
  const [news, setNews] = useState<NewsItem[]>(NEWS_ITEMS);

  useEffect(() => {
    let isSubscribed = true;
    const fetchLiveNews = async () => {
      try {
        const res = await fetch('/api/news');
        if (!res.ok) return;
        const data = await res.json();
        const rawList = Array.isArray(data) ? data : (data.articles || data.news || []);
        if (Array.isArray(rawList) && rawList.length > 0 && isSubscribed) {
          const liveItems: NewsItem[] = rawList.slice(0, 4).map((item: any, idx: number) => ({
            id: item.id || `live-news-${idx}`,
            headline: item.title || item.headline,
            source: item.source || 'Google News RSS / PIB',
            date: item.pubDate || item.date || item.publishedAt || 'Today',
            url: item.link || item.url || 'https://disabilityaffairs.gov.in',
          }));
          setNews(liveItems);
        }
      } catch {
        // Fallback silently to NEWS_ITEMS
      }
    };

    fetchLiveNews();
    return () => { isSubscribed = false; };
  }, []);

  return (
    <div className="bg-[var(--surface)] rounded-[10px] border border-[var(--line)] p-4 shadow-xs">
      <div className="flex items-center justify-between pb-2.5 border-b border-[var(--line)]">
        <div className="flex items-center gap-1.5">
          <Newspaper className="w-4 h-4 text-[var(--brand)]" aria-hidden="true" />
          <h3 className="text-xs font-bold text-[var(--ink)] uppercase tracking-wider">
            Disability news
          </h3>
        </div>
        <span className="flex items-center gap-1 text-[10px] text-emerald-600 font-bold">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          <span>Live RSS</span>
        </span>
      </div>

      <div className="divide-y divide-[var(--line)]">
        {news.map((item) => (
          <div key={item.id} className="py-2.5 first:pt-2.5 last:pb-0">
            <a
              href={item.url || '#'}
              target={item.url ? '_blank' : undefined}
              rel={item.url ? 'noopener noreferrer' : undefined}
              className="group block focus-visible:outline-3 rounded"
            >
              <h4 className="text-xs font-semibold text-[var(--ink)] group-hover:text-[var(--brand)] transition-colors leading-snug">
                {item.headline}
              </h4>
              <div className="flex items-center gap-1.5 mt-1 text-[11px] text-[var(--muted)]">
                <span className="font-medium text-[var(--brand)]">{item.source}</span>
                <span>•</span>
                <span>{item.date}</span>
                {item.url && (
                  <ExternalLink className="w-3 h-3 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
                )}
              </div>
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
