import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Newspaper, Clock, ExternalLink, Flame, RefreshCw, Radio, ChevronDown, ChevronUp, Sparkles, Filter } from 'lucide-react';

interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  source: string;
  time: string;
  tag: string;
  url: string;
  isLive?: boolean;
  isBreaking?: boolean;
}

export default function NewsSection() {
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [lastUpdated, setLastUpdated] = useState<string>('');
  const [selectedTag, setSelectedTag] = useState<string>('all');
  const [showAll, setShowAll] = useState(false);
  const [autoUpdate, setAutoUpdate] = useState(true);

  // Initial fallbacks in case API fails or is loading
  const fallbackNews: NewsArticle[] = [
    {
      id: 'fallback-1',
      title: 'Maharaja Trophy T20: High-voltage drama in KSCA Hubli ground as Shivamogga Yodhas edge out Gulbarga Mystics by 1 run',
      summary: 'A thrilling final-over clash saw the Shivamogga Yodhas emerge victorious by a hair’s breadth under the VJD Method after rain interrupted play.',
      source: 'KSCA Sports Desk',
      time: '2 hours ago',
      tag: 'Maharaja Trophy',
      url: '#'
    },
    {
      id: 'fallback-2',
      title: 'ICC Women’s T20 World Cup: England face South Africa in blockbuster 2nd Semi-Final clash at Kennington Oval',
      summary: 'England Women won the toss and elected to bat first against a formidable South African bowling attack in this highly anticipated knockout encounter.',
      source: 'CricGlobe',
      time: '4 hours ago',
      tag: 'T20 World Cup',
      url: '#'
    }
  ];

  const fetchNews = async (showPulse = false) => {
    if (showPulse) setIsRefreshing(true);
    try {
      const res = await fetch('/api/news');
      if (!res.ok) throw new Error('Failed to fetch news');
      const data = await res.json();
      if (data && Array.isArray(data.data)) {
        setNews(data.data);
      } else {
        setNews(fallbackNews);
      }
    } catch (err) {
      console.warn("Could not fetch latest news. Using local cached highlights.", err);
      if (news.length === 0) {
        setNews(fallbackNews);
      }
    } finally {
      setLoading(false);
      setIsRefreshing(false);
      const now = new Date();
      setLastUpdated(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    }
  };

  // Fetch on mount
  useEffect(() => {
    fetchNews();
  }, []);

  // Auto-update effect every 30 seconds
  useEffect(() => {
    if (!autoUpdate) return;

    const interval = setInterval(() => {
      fetchNews(true); // pass true to briefly flash the refresh state
    }, 30000);

    return () => clearInterval(interval);
  }, [autoUpdate]);

  // Extract unique tags for filtering (excluding "all")
  const tags = ['all', 'breaking news', 'live match', 'ipl 2026', 't20 world cup', 'mlc playoffs'];

  // Map tag to a nice label / emoji
  const getTagLabel = (tag: string) => {
    switch (tag.toLowerCase()) {
      case 'all': return 'Alle';
      case 'breaking news': return '🔥 Breaking';
      case 'live match': return '🏆 Live';
      case 'ipl 2026': return '🏏 IPL';
      case 't20 world cup': return '🌍 ICC World Cup';
      case 'mlc playoffs': return '⚡ MLC';
      default: return tag;
    }
  };

  // Filter logic
  const filteredNews = news.filter((article) => {
    if (selectedTag === 'all') return true;
    return article.tag.toLowerCase().includes(selectedTag.toLowerCase()) || 
           (selectedTag === 'breaking news' && article.isBreaking) ||
           (selectedTag === 'live match' && article.isLive);
  });

  // Decide how many items to display (initial view shows up to 4)
  const displayedNews = showAll ? filteredNews : filteredNews.slice(0, 4);

  return (
    <div className="bg-slate-900/40 border border-slate-900 rounded-2xl p-5 sm:p-6 space-y-5 shadow-lg shadow-slate-950/20">
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-900 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex items-center justify-center w-9 h-9 bg-emerald-500/10 text-emerald-400 rounded-xl border border-emerald-500/10 shrink-0">
            <Newspaper className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-sm sm:text-base font-extrabold font-display text-white flex items-center gap-1.5">
              <span>CricMob Highlights</span>
              <Sparkles className="w-3.5 h-3.5 text-yellow-500 animate-pulse" />
            </h2>
            <div className="flex items-center gap-1.5 mt-0.5 text-[10px] text-slate-500">
              <span className="flex items-center gap-1">
                <Radio className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
                <span>Live Feed</span>
              </span>
              <span>•</span>
              {lastUpdated && <span>Oppdatert: {lastUpdated}</span>}
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 self-end sm:self-auto">
          {/* Auto update toggle checkbox */}
          <label className="flex items-center gap-1.5 text-[10px] text-slate-400 select-none cursor-pointer hover:text-slate-300">
            <input
              type="checkbox"
              checked={autoUpdate}
              onChange={(e) => setAutoUpdate(e.target.checked)}
              className="rounded border-slate-800 bg-slate-950 text-emerald-500 focus:ring-0 w-3 h-3 cursor-pointer"
            />
            <span className={autoUpdate ? "text-emerald-400 font-bold" : ""}>Autooppdatering</span>
          </label>

          <button
            onClick={() => fetchNews(true)}
            disabled={isRefreshing}
            className="p-1.5 bg-slate-950/60 border border-slate-900 hover:border-slate-800 rounded-lg text-slate-400 hover:text-slate-200 transition-all cursor-pointer flex items-center justify-center"
            title="Oppdater nyheter"
            id="refresh-news-btn"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin text-emerald-400' : ''}`} />
          </button>
        </div>
      </div>

      {/* Tags Filter Row */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar -mx-2 px-2">
        <Filter className="w-3.5 h-3.5 text-slate-600 shrink-0" />
        {tags.map((tag) => (
          <button
            key={tag}
            onClick={() => setSelectedTag(tag)}
            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold cursor-pointer transition-all whitespace-nowrap border shrink-0 ${
              selectedTag === tag
                ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 font-extrabold shadow-sm'
                : 'bg-slate-950/40 border-slate-900 text-slate-400 hover:border-slate-800 hover:text-slate-200'
            }`}
          >
            {getTagLabel(tag)}
          </button>
        ))}
      </div>

      {/* News Articles Stack */}
      {loading ? (
        <div className="py-12 text-center space-y-3">
          <RefreshCw className="w-6 h-6 text-emerald-400 animate-spin mx-auto" />
          <p className="text-[10px] text-slate-500 font-mono">Henter siste cricket-overskrifter...</p>
        </div>
      ) : filteredNews.length === 0 ? (
        <div className="py-12 text-center space-y-2 bg-slate-950/30 border border-slate-900 rounded-xl">
          <p className="text-xs text-slate-500">Ingen nyheter funnet for denne kategorien.</p>
          <button 
            onClick={() => setSelectedTag('all')} 
            className="text-[10px] text-emerald-400 font-bold hover:underline"
          >
            Vis alle nyheter
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {displayedNews.map((article, index) => {
              const isNew = article.time.includes('Just now') || /\b\d+\s*s(ec(ond)?s?)? ago\b/.test(article.time);
              return (
                <motion.div 
                  key={article.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.2, delay: index * 0.04 }}
                  className={`relative p-4 rounded-xl border transition-all group flex flex-col gap-2 ${
                    article.isBreaking 
                      ? 'bg-red-950/20 border-red-900/40 hover:border-red-500/40 shadow-md shadow-red-950/5' 
                      : article.isLive 
                      ? 'bg-emerald-950/10 border-emerald-900/30 hover:border-emerald-500/30 shadow-md'
                      : 'bg-slate-950/40 border-slate-900 hover:border-slate-850 hover:bg-slate-950/80'
                  }`}
                >
                  {/* News Tags & Time */}
                  <div className="flex items-center justify-between gap-2">
                    <span className={`px-2 py-0.5 rounded text-[8px] font-extrabold uppercase tracking-wider ${
                      article.isBreaking 
                        ? 'bg-red-500/10 text-red-400 border border-red-500/20' 
                        : article.isLive 
                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' 
                        : 'bg-slate-900 text-slate-400 border border-slate-800'
                    }`}>
                      {article.tag}
                    </span>

                    <div className="flex items-center gap-1.5 text-[9px] font-medium text-slate-500 font-mono">
                      {isNew && (
                        <span className="flex h-1.5 w-1.5 relative shrink-0">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                        </span>
                      )}
                      <Clock className="w-3 h-3 text-slate-500" />
                      <span className={isNew ? 'text-emerald-400 font-bold' : ''}>{article.time}</span>
                    </div>
                  </div>

                  {/* Headline Title */}
                  <h3 className="text-xs sm:text-sm font-extrabold text-slate-200 group-hover:text-emerald-400 transition-colors leading-snug">
                    {article.title}
                  </h3>

                  {/* Summary paragraph */}
                  <p className="text-xs text-slate-400 leading-relaxed font-sans line-clamp-3">
                    {article.summary}
                  </p>

                  {/* Footer Meta */}
                  <div className="flex items-center justify-between mt-1 pt-2.5 border-t border-slate-950/60 text-[10px] text-slate-500 font-medium">
                    <span className="font-sans">Kilde: <span className="text-slate-400 font-semibold">{article.source}</span></span>
                    <a 
                      href={article.url} 
                      onClick={(e) => e.preventDefault()}
                      className="flex items-center gap-1 text-emerald-400 hover:text-emerald-300 transition-colors cursor-pointer"
                    >
                      <span className="font-semibold text-[9px]">Les artikkel</span>
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>

          {/* Show More / Show Less Button */}
          {filteredNews.length > 4 && (
            <button
              onClick={() => setShowAll(!showAll)}
              className="w-full py-2.5 mt-2 bg-slate-950/40 hover:bg-slate-950 border border-slate-900 hover:border-slate-800 rounded-xl font-bold text-xs text-slate-400 hover:text-slate-200 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              id="news-toggle-expanded-btn"
            >
              <span>{showAll ? 'Vis færre nyheter' : `Vis flere nyheter (${filteredNews.length - 4} til)`}</span>
              {showAll ? <ChevronUp className="w-4 h-4 text-slate-500" /> : <ChevronDown className="w-4 h-4 text-slate-500" />}
            </button>
          )}
        </div>
      )}
    </div>
  );
}

