import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, Sparkles, Cpu, AlertTriangle, WifiOff, ChevronRight, 
  Calendar, MapPin, RefreshCw, Eye, Search, AlertCircle, PlayCircle,
  User
} from 'lucide-react';

import { Match, UserProfile } from './types';
import { mockMatches } from './data/mockData';
import Header from './components/Header.tsx';
import LeagueSection from './components/LeagueSection.tsx';
import MatchDetailModal from './components/MatchDetailModal.tsx';
import NewsSection from './components/NewsSection.tsx';
import PlayersSection from './components/PlayersSection.tsx';
import ProfileSection from './components/ProfileSection.tsx';
import LeagueDetailsCard from './components/LeagueDetailsCard.tsx';

const POPULAR_LEAGUES = [
  { id: 'ipl-2026-series', name: 'IPL 2026', short: 'IPL', emoji: '🏏' },
  { id: 'ashes-2026-series', name: 'The Ashes 2026', short: 'Ashes', emoji: '🏆' },
  { id: 'ind-aus-2026-series', name: 'Ind vs Aus 2026', short: 'Border-Gavaskar', emoji: '⚔️' },
  { id: 'vitality-blast-2026', name: 'Vitality Blast 2026', short: 'Vitality', emoji: '⚡' },
  { id: 'mlc-2026', name: 'Major League Cricket', short: 'MLC', emoji: '🇺🇸' },
];

export default function App() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [source, setSource] = useState('mock');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  
  // Navigation
  const [activeTab, setActiveTab] = useState<'matches' | 'players' | 'profile'>('matches');
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(null);
  
  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFormat, setSelectedFormat] = useState('all');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedSeries, setSelectedSeries] = useState<string | null>(null);
  const [showLeagueSelector, setShowLeagueSelector] = useState(false);
  
  // Selected Match Detail Modal
  const [selectedMatch, setSelectedMatch] = useState<Match | null>(null);
  const [selectedPlayerId, setSelectedPlayerId] = useState<string | null>(null);

  // Fetch match list from API proxy
  const fetchMatches = async () => {
    setIsRefreshing(true);
    setErrorMessage(null);
    try {
      const res = await fetch('/api/matches');
      if (!res.ok) throw new Error(`HTTP Error: ${res.status}`);
      const data = await res.json();
      
      if (data && Array.isArray(data.data) && data.data.length > 0) {
        setMatches(data.data);
        setSource(data.source || 'live');
      } else {
        // Fallback to client-side mock matches if response is empty or invalid
        setMatches(mockMatches);
        setSource('mock');
      }
      
      if (data.message && data.source !== 'live') {
        setErrorMessage(data.message);
      }
    } catch (err: any) {
      console.warn("API Server is offline or inaccessible. Loading local mock matches.", err.message);
      setMatches(mockMatches);
      setSource('mock');
      setErrorMessage(`Running in offline mode (Netlify). Displaying simulated live data.`);
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchMatches();
    
    // Visit and page view tracking
    try {
      const pageViews = parseInt(localStorage.getItem('cricmob_page_views') || '0', 10);
      localStorage.setItem('cricmob_page_views', (pageViews + 1).toString());

      if (!sessionStorage.getItem('cricmob_visited_session')) {
        const uniqueVisitors = parseInt(localStorage.getItem('cricmob_unique_visitors') || '0', 10);
        localStorage.setItem('cricmob_unique_visitors', (uniqueVisitors + 1).toString());
        sessionStorage.setItem('cricmob_visited_session', 'true');
      }
    } catch (e) {
      console.warn("Could not track page views:", e);
    }
    
    // Auto refresh every 15 seconds for active live scores
    const interval = setInterval(() => {
      fetchMatches();
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  // Filter logic
  const filteredMatches = matches.filter((match) => {
    // 1. Search Query
    const searchLower = searchQuery.toLowerCase();
    const matchesSearch = 
      match.name.toLowerCase().includes(searchLower) ||
      match.venue.toLowerCase().includes(searchLower) ||
      match.status.toLowerCase().includes(searchLower) ||
      match.teams.some(team => team.toLowerCase().includes(searchLower));

    if (!matchesSearch) return false;

    // 2. Format
    if (selectedFormat !== 'all') {
      const isFormatMatch = match.matchType.toLowerCase() === selectedFormat.toLowerCase();
      if (!isFormatMatch) return false;
    }

    // 2b. Selected Series/League Filter
    if (selectedSeries) {
      if (match.series_id !== selectedSeries) return false;
    }

    // 3. Status
    if (selectedStatus === 'live') {
      // Started but not ended
      return match.matchStarted && !match.matchEnded;
    } else if (selectedStatus === 'completed') {
      return match.matchEnded;
    } else if (selectedStatus === 'upcoming') {
      return !match.matchStarted;
    }

    return true;
  });

  const liveCount = matches.filter(m => m.matchStarted && !m.matchEnded).length;

  // Helper to draw team logo circle with initials
  const getTeamInitials = (name: string) => {
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  // Helper to assign high-contrast flag color gradient for team circle
  const getFlagGradient = (name: string) => {
    const safe = name || 'XX';
    const code = safe.charCodeAt(0) + safe.charCodeAt(safe.length - 1);
    const gradients = [
      'from-blue-600 to-indigo-700 text-indigo-100',
      'from-emerald-600 to-teal-700 text-teal-100',
      'from-rose-600 to-red-700 text-red-100',
      'from-amber-500 to-orange-600 text-amber-100',
      'from-purple-600 to-violet-700 text-violet-100',
      'from-cyan-500 to-blue-600 text-cyan-100',
    ];
    return gradients[code % gradients.length];
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans">
      {/* Navigation Header */}
      <Header 
        liveCount={liveCount}
        onRefresh={fetchMatches}
        isRefreshing={isRefreshing}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        source={source}
        activeMatches={matches}
        onSelectMatch={setSelectedMatch}
        onSelectPlayer={setSelectedPlayerId}
        onSelectSeries={setSelectedSeries}
        setActiveTab={setActiveTab}
      />

      {/* Main Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6 sm:px-6 lg:px-8 space-y-6">
        


        {/* Feature Banner */}
        <div className="relative p-6 rounded-2xl overflow-hidden bg-gradient-to-r from-emerald-950 via-slate-900 to-slate-950 border border-emerald-900/40 shadow-xl shadow-emerald-500/2">
          {/* Decorative backdrop mesh */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_120%,rgba(16,185,129,0.1),transparent_50%)]" />
          
          <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-widest">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                <span>Next-Gen Analytics Engine</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold font-display text-white tracking-tight">
                Live Scores & Match Commentator Box
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 max-w-2xl leading-relaxed">
                Click on any match card below to open the scorecard. Tap into the live **Stadium Expert chat** to ask CricBot about lineups, match status, or draft real-time commentator predictions!
              </p>
            </div>
            
            {source === 'mock' && (
              <div className="flex items-center gap-3 bg-slate-950/60 border border-slate-900 px-4 py-3 rounded-xl max-w-xs shrink-0 self-start md:self-auto">
                <Cpu className="w-8 h-8 text-emerald-400 shrink-0" />
                <div className="text-[11px] text-slate-400 leading-tight">
                  <span className="font-bold text-white block">Using Premium Mock Matches</span>
                  Enter your <span className="font-mono text-emerald-400">Current_matches</span> key in the cloud settings for active API streams!
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-900 pb-px">
          <button
            onClick={() => setActiveTab('matches')}
            className={`px-5 py-3 font-bold text-xs sm:text-sm border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'matches'
                ? 'border-emerald-500 text-emerald-400 font-extrabold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
            id="tab-btn-matches"
          >
            <Trophy className="w-4 h-4" />
            Live Matches
          </button>
          <button
            onClick={() => setActiveTab('players')}
            className={`px-5 py-3 font-bold text-xs sm:text-sm border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'players'
                ? 'border-emerald-500 text-emerald-400 font-extrabold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
            id="tab-btn-players"
          >
            <User className="w-4 h-4" />
            Players Directory
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`px-5 py-3 font-bold text-xs sm:text-sm border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'profile'
                ? 'border-emerald-500 text-emerald-400 font-extrabold'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
            id="tab-btn-profile"
          >
            <User className="w-4 h-4" />
            My Profile
          </button>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'matches' ? (
            <motion.div
              key="matches-tab-pane"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-3 gap-6"
            >
              {/* Matches Panel (Spans 2 columns) */}
              <div className="lg:col-span-2 space-y-4">
                
                {/* Custom Button and Selector Above Leagues/Filters */}
                <div className="bg-slate-900/40 border border-slate-900 rounded-2xl p-4 sm:p-5 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-1.5">
                        <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-widest">Premium Tournament Hub</span>
                      </div>
                      <h3 className="text-sm sm:text-base font-extrabold text-white">Active Series & League Search (series_info)</h3>
                      <p className="text-xs text-slate-400">
                        View match details, squads, and start dates for the most popular leagues.
                      </p>
                    </div>
                    <button
                      onClick={() => setShowLeagueSelector(!showLeagueSelector)}
                      className={`px-4 py-2.5 rounded-xl font-bold text-xs transition-all flex items-center justify-center gap-2 cursor-pointer border ${
                        showLeagueSelector || selectedSeries
                          ? 'bg-emerald-500 text-slate-950 border-emerald-400 shadow-lg shadow-emerald-500/10'
                          : 'bg-slate-900 hover:bg-slate-850 text-slate-300 border-slate-800'
                      }`}
                      id="toggle-league-selector-btn"
                    >
                      <Trophy className="w-4 h-4" />
                      {selectedSeries ? 'League Filtered' : 'Show All Leagues'}
                      <ChevronRight className={`w-3.5 h-3.5 transition-transform ${showLeagueSelector ? 'rotate-90' : ''}`} />
                    </button>
                  </div>

                  {/* Expandable Leagues List */}
                  <AnimatePresence>
                    {(showLeagueSelector || selectedSeries) && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden space-y-4 pt-3 border-t border-slate-900"
                      >
                        {/* Quick filter row */}
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            onClick={() => setSelectedSeries(null)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all ${
                              selectedSeries === null
                                ? 'bg-slate-200 text-slate-950 font-extrabold'
                                : 'bg-slate-900 hover:bg-slate-800 text-slate-400 border border-slate-800'
                            }`}
                          >
                            Show All Matches (Reset)
                          </button>
                          {POPULAR_LEAGUES.map((league) => (
                            <button
                              key={league.id}
                              onClick={() => {
                                setSelectedSeries(league.id);
                                setShowLeagueSelector(true);
                              }}
                              className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-all flex items-center gap-1.5 ${
                                selectedSeries === league.id
                                  ? 'bg-emerald-500 text-slate-950 font-extrabold shadow-md shadow-emerald-500/10'
                                  : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800'
                              }`}
                            >
                              <span>{league.emoji}</span>
                              <span>{league.name}</span>
                            </button>
                          ))}
                        </div>

                        {/* Active Selected League Info Panel (if fetched) */}
                        {selectedSeries && (
                          <LeagueDetailsCard seriesId={selectedSeries} />
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Filter Actions */}
                <LeagueSection 
                  selectedFormat={selectedFormat}
                  setSelectedFormat={setSelectedFormat}
                  selectedStatus={selectedStatus}
                  setSelectedStatus={setSelectedStatus}
                  searchQuery={searchQuery}
                  setSearchQuery={setSearchQuery}
                />

                {/* Matches Cards Loop */}
                {isRefreshing && matches.length === 0 ? (
                  <div className="py-24 text-center space-y-4 bg-slate-900/20 border border-slate-900 rounded-2xl">
                    <RefreshCw className="w-8 h-8 text-emerald-400 animate-spin mx-auto" />
                    <p className="text-xs text-slate-500 font-mono">Connecting to CricketData scoreboards...</p>
                  </div>
                ) : filteredMatches.length === 0 ? (
                  <div className="py-20 text-center space-y-4 bg-slate-900/20 border border-slate-900 rounded-2xl">
                    <WifiOff className="w-10 h-10 text-slate-600 mx-auto" />
                    <h3 className="text-sm font-bold text-slate-400">No matching fixtures found</h3>
                    <p className="text-xs text-slate-500 max-w-xs mx-auto">
                      Try adjusting your filters, selecting 'All Formats', or typing a different search query.
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {filteredMatches.map((match) => {
                      const hasScores = match.score && match.score.length > 0;
                      const liveActive = match.matchStarted && !match.matchEnded;

                      return (
                        <div
                          key={match.id}
                          onClick={() => setSelectedMatch(match)}
                          className="group relative bg-slate-900 hover:bg-slate-900/80 border border-slate-900 hover:border-slate-800 rounded-xl p-4 sm:p-5 flex flex-col justify-between gap-4 cursor-pointer transition-all hover:shadow-lg hover:shadow-emerald-500/2"
                          id={`match-card-${match.id}`}
                        >
                          {/* Top Meta info */}
                          <div className="flex items-center justify-between">
                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                              match.matchType === 't20' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/15' :
                              match.matchType === 'odi' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/15' :
                              'bg-amber-500/10 text-amber-400 border border-amber-500/15'
                            }`}>
                              {match.matchType}
                            </span>

                            {/* Status Dots */}
                            <div className="flex items-center gap-1.5 text-[10px]">
                              {liveActive ? (
                                <span className="flex items-center gap-1 text-emerald-400 font-bold uppercase font-mono tracking-wider">
                                  <span className="h-2 w-2 rounded-full bg-emerald-500 live-pulse-dot" />
                                  Live
                                </span>
                              ) : match.matchEnded ? (
                                <span className="text-slate-500 font-semibold uppercase tracking-wider">Completed</span>
                              ) : (
                                <span className="text-yellow-500 font-semibold uppercase tracking-wider flex items-center gap-1">
                                  <PlayCircle className="w-3.5 h-3.5" />
                                  Upcoming
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Teams & Scores Summary */}
                          <div className="space-y-3.5">
                            {match.teams.map((teamName, teamIdx) => {
                              const info = match.teamInfo?.find(t => t.name === teamName);
                              const initials = getTeamInitials(teamName);
                              const bgGradient = getFlagGradient(teamName);

                              // Attempt to lookup score for this inning
                              const scoreObj = match.score?.find(s => 
                                s.inning.toLowerCase().includes(teamName.toLowerCase())
                              );

                              return (
                                <div key={teamIdx} className="flex items-center justify-between gap-3">
                                  <div className="flex items-center gap-3">
                                    {info?.img ? (
                                      <img 
                                        src={info.img} 
                                        alt={teamName} 
                                        referrerPolicy="no-referrer"
                                        className="w-8 h-8 rounded-full border border-slate-800 shrink-0 bg-slate-950" 
                                      />
                                    ) : (
                                      <div className={`w-8 h-8 rounded-full bg-gradient-to-br ${bgGradient} flex items-center justify-center font-extrabold text-[11px] shrink-0 font-display shadow-inner`}>
                                        {initials}
                                      </div>
                                    )}
                                    <div className="leading-tight">
                                      <span className="font-bold text-xs sm:text-sm text-slate-200 group-hover:text-white transition-colors block">
                                        {teamName}
                                      </span>
                                      {info?.shortname && (
                                        <span className="text-[10px] text-slate-500 font-mono font-medium tracking-wider">{info.shortname}</span>
                                      )}
                                    </div>
                                  </div>

                                  {/* Score display */}
                                  {scoreObj ? (
                                    <div className="text-right font-mono">
                                      <span className="font-extrabold text-slate-200 text-sm sm:text-base">
                                        {scoreObj.r}/{scoreObj.w}
                                      </span>
                                      <span className="text-[10px] text-slate-500 block">
                                        {scoreObj.o} ov
                                      </span>
                                    </div>
                                  ) : (
                                    <span className="text-slate-600 font-mono text-xs">-</span>
                                  )}
                                </div>
                              );
                            })}
                          </div>

                          {/* Bottom Match Status Footer */}
                          <div className="pt-2 border-t border-slate-950/80 flex items-center justify-between text-[11px]">
                            <span className="text-slate-400 font-medium truncate max-w-[80%]">
                              {match.status}
                            </span>
                            <span className="text-emerald-400 group-hover:translate-x-1 transition-transform flex items-center shrink-0 font-bold">
                              <Eye className="w-3.5 h-3.5 sm:hidden" />
                              <span className="hidden sm:inline-block mr-0.5">Details</span>
                              <ChevronRight className="w-3.5 h-3.5 hidden sm:inline-block" />
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Right Side News Panel (Spans 1 column) */}
              <div className="lg:col-span-1">
                <NewsSection />
              </div>
            </motion.div>
          ) : activeTab === 'players' ? (
            <motion.div
              key="players-tab-pane"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              <PlayersSection 
                searchQuery={searchQuery} 
                setSearchQuery={setSearchQuery} 
                selectedPlayerId={selectedPlayerId}
                onClearSelectedPlayerId={() => setSelectedPlayerId(null)}
              />
            </motion.div>
          ) : (
            <motion.div
              key="profile-tab-pane"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
            >
              <ProfileSection matches={matches} onLoginStateChange={setCurrentUser} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer credits */}
      <footer className="py-6 border-t border-slate-900 bg-slate-950 text-center text-[11px] text-slate-600">
        <div className="max-w-7xl mx-auto px-4">
          <p>© 2026 CricMob Live Score Center. Designed with architectural precision & premium sports typography.</p>
          <p className="mt-1 font-mono text-[10px] text-slate-700">Powered by CricketData & Gemini 2.5 Advanced Analytics</p>
        </div>
      </footer>

      {/* Detailed Modal Overlay */}
      <AnimatePresence>
        {selectedMatch && (
          <MatchDetailModal 
            match={selectedMatch}
            onClose={() => setSelectedMatch(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
