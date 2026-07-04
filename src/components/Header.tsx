import React from 'react';
import { Activity, Trophy, Search, RefreshCw, Key, ShieldCheck, Cpu } from 'lucide-react';
import { motion } from 'motion/react';
import { Match } from '../types';
import { mockPlayers } from '../data/mockData';

interface HeaderProps {
  liveCount: number;
  onRefresh: () => void;
  isRefreshing: boolean;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  source: string;
  activeMatches: Match[];
  onSelectMatch: (match: Match) => void;
  onSelectPlayer?: (id: string) => void;
  onSelectSeries?: (id: string | null) => void;
  setActiveTab?: (tab: 'matches' | 'players' | 'profile') => void;
}

export default function Header({
  liveCount,
  onRefresh,
  isRefreshing,
  searchQuery,
  setSearchQuery,
  source,
  activeMatches,
  onSelectMatch,
  onSelectPlayer,
  onSelectSeries,
  setActiveTab,
}: HeaderProps) {
  // Extract very active match scores for the top mini ticker
  const liveMatches = activeMatches.filter(m => m.matchStarted && !m.matchEnded);

  const POPULAR_LEAGUES = [
    { id: 'ipl-2026-series', name: 'IPL 2026', short: 'IPL', emoji: '🏏' },
    { id: 'ashes-2026-series', name: 'The Ashes 2026', short: 'Ashes', emoji: '🏆' },
    { id: 'ind-aus-2026-series', name: 'Ind vs Aus 2026', short: 'Border-Gavaskar', emoji: '⚔️' },
    { id: 'vitality-blast-2026', name: 'Vitality Blast 2026', short: 'Vitality', emoji: '⚡' },
    { id: 'mlc-2026', name: 'Major League Cricket', short: 'MLC', emoji: '🇺🇸' },
  ];

  const searchLower = searchQuery.trim().toLowerCase();

  const matchedMatches = searchLower
    ? activeMatches.filter(m =>
        m.name.toLowerCase().includes(searchLower) ||
        m.venue.toLowerCase().includes(searchLower) ||
        m.teams.some(team => team.toLowerCase().includes(searchLower))
      ).slice(0, 4)
    : [];

  const matchedPlayers = searchLower
    ? mockPlayers.filter(p =>
        p.name.toLowerCase().includes(searchLower) ||
        p.country.toLowerCase().includes(searchLower)
      ).slice(0, 4)
    : [];

  const matchedLeagues = searchLower
    ? POPULAR_LEAGUES.filter(l =>
        l.name.toLowerCase().includes(searchLower) ||
        l.short.toLowerCase().includes(searchLower)
      ).slice(0, 3)
    : [];

  const hasAnyResults = matchedMatches.length > 0 || matchedPlayers.length > 0 || matchedLeagues.length > 0;

  const renderSearchResults = () => {
    if (!searchQuery.trim()) return null;

    return (
      <div className="absolute top-full left-0 right-0 mt-2 bg-slate-900/95 backdrop-blur-md border border-slate-800 rounded-xl shadow-2xl p-4 max-h-[380px] overflow-y-auto z-50 font-sans space-y-4">
        {hasAnyResults ? (
          <>
            {/* MATCHES SECTION */}
            {matchedMatches.length > 0 && (
              <div>
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Matches ({matchedMatches.length})</span>
                </div>
                <div className="space-y-1.5">
                  {matchedMatches.map((match) => (
                    <button
                      key={match.id}
                      onClick={() => {
                        onSelectMatch(match);
                        setSearchQuery('');
                      }}
                      className="w-full text-left p-2 rounded-lg bg-slate-950/40 hover:bg-slate-950 hover:border-emerald-500/30 border border-transparent transition-all flex justify-between items-center gap-3 cursor-pointer"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="font-semibold text-xs text-white truncate">
                          {match.teams[0]} vs {match.teams[1]}
                        </div>
                        <div className="text-[10px] text-slate-400 truncate mt-0.5">
                          {match.name.split(',')[1] || match.name} • {match.venue}
                        </div>
                      </div>
                      <div className="text-[10px] font-mono text-emerald-400 font-bold shrink-0">
                        {match.matchStarted ? 'LIVE' : 'Upcoming'}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* PLAYERS SECTION */}
            {matchedPlayers.length > 0 && (
              <div>
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                  <span>Players ({matchedPlayers.length})</span>
                </div>
                <div className="space-y-1.5">
                  {matchedPlayers.map((player) => (
                    <button
                      key={player.id}
                      onClick={() => {
                        if (onSelectPlayer) onSelectPlayer(player.id);
                        if (setActiveTab) setActiveTab('players');
                        setSearchQuery('');
                      }}
                      className="w-full text-left p-2 rounded-lg bg-slate-950/40 hover:bg-slate-950 hover:border-blue-500/30 border border-transparent transition-all flex items-center gap-2.5 cursor-pointer"
                    >
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center text-[10px] font-extrabold text-white font-display shrink-0">
                        {player.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="font-semibold text-xs text-white truncate">
                          {player.name}
                        </div>
                        <div className="text-[10px] text-slate-400 truncate">
                          {player.country}
                        </div>
                      </div>
                      <div className="text-[10px] text-slate-500 shrink-0">
                        View Stats →
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* LEAGUES SECTION */}
            {matchedLeagues.length > 0 && (
              <div>
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-purple-500" />
                  <span>Leagues & Series ({matchedLeagues.length})</span>
                </div>
                <div className="space-y-1.5">
                  {matchedLeagues.map((league) => (
                    <button
                      key={league.id}
                      onClick={() => {
                        if (onSelectSeries) onSelectSeries(league.id);
                        if (setActiveTab) setActiveTab('matches');
                        setSearchQuery('');
                      }}
                      className="w-full text-left p-2 rounded-lg bg-slate-950/40 hover:bg-slate-950 hover:border-purple-500/30 border border-transparent transition-all flex items-center gap-2 cursor-pointer"
                    >
                      <span className="text-sm shrink-0">{league.emoji}</span>
                      <div className="min-w-0 flex-1">
                        <div className="font-semibold text-xs text-white truncate">
                          {league.name}
                        </div>
                        <div className="text-[10px] text-slate-400 truncate">
                          Filter match lists
                        </div>
                      </div>
                      <div className="text-[10px] text-slate-500 shrink-0">
                        Apply Filter
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </>
        ) : (
          <div className="py-6 text-center space-y-2">
            <Search className="w-6 h-6 text-slate-700 mx-auto" />
            <h4 className="text-xs font-bold text-slate-400">No matching items found</h4>
            <p className="text-[10px] text-slate-500 max-w-[240px] mx-auto leading-relaxed">
              Try searching for a country, player (e.g. <b>Virat</b>), match status, or league name (e.g. <b>IPL</b>).
            </p>
          </div>
        )}
      </div>
    );
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-900 bg-slate-950/80 backdrop-blur-md">
      {/* Ticker Bar */}
      {liveMatches.length > 0 && (
        <div className="w-full bg-slate-900/60 border-b border-slate-900 py-1.5 px-4 overflow-hidden text-xs">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-6 overflow-x-auto whitespace-nowrap scrollbar-none">
            <div className="flex items-center gap-1.5 font-semibold text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-500 live-pulse-dot" />
              <span>LIVE TICKER:</span>
            </div>
            <div className="flex items-center gap-6 divide-x divide-slate-800">
              {liveMatches.map((match) => {
                const teamScores = match.score || [];
                const latestScore = teamScores.length > 0 
                  ? `${teamScores[0].r}/${teamScores[0].w} (${teamScores[0].o} ov)`
                  : 'Batting';

                return (
                  <button
                    key={match.id}
                    onClick={() => onSelectMatch(match)}
                    className="flex items-center gap-2 pl-6 text-slate-300 hover:text-emerald-400 font-medium transition-colors text-left"
                    id={`ticker-match-${match.id}`}
                  >
                    <span className="text-slate-400 font-normal">{match.teamInfo?.[0]?.shortname || match.teams[0]} v {match.teamInfo?.[1]?.shortname || match.teams[1]}:</span>
                    <span className="text-emerald-400 font-mono font-semibold">{latestScore}</span>
                    <span className="text-[10px] text-slate-500 max-w-[120px] truncate">{match.status}</span>
                  </button>
                );
              })}
            </div>
            <div className="text-[10px] text-slate-500">
              {liveCount} matches live
            </div>
          </div>
        </div>
      )}

      {/* Main Header Row */}
      <div className="max-w-7xl mx-auto px-4 h-16 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl shadow-lg shadow-emerald-500/20">
            <Trophy className="w-5.5 h-5.5 text-slate-950 stroke-[2.5]" />
            <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-yellow-400 rounded-full border-2 border-slate-950 flex items-center justify-center">
              <span className="w-1.5 h-1.5 bg-slate-950 rounded-full" />
            </div>
          </div>
          <div>
            <h1 className="text-xl font-extrabold tracking-tight font-display bg-gradient-to-r from-white via-slate-100 to-emerald-400 bg-clip-text text-transparent flex items-center gap-2">
              CricMob
            </h1>
            <span className="text-[10px] text-slate-500 font-mono block -mt-0.5 tracking-wider">Live Match & Commentary</span>
          </div>
        </div>

        {/* Global Search */}
        <div className="hidden md:flex relative max-w-md w-full">
          <span className="absolute inset-y-0 left-3 flex items-center pl-1 pointer-events-none text-slate-500">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Search teams, players, venues, leagues..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 pl-10 pr-10 text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-sans"
            id="global-search-input"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-3 flex items-center pr-1 text-slate-500 hover:text-slate-300 transition-colors"
              title="Clear search"
            >
              <span className="text-xs font-semibold px-1">×</span>
            </button>
          )}
          {renderSearchResults()}
        </div>

        {/* Status Indicators & Refresh */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* API Status Badge */}
          <div 
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border ${
              source === 'live' 
                ? 'bg-emerald-500/5 text-emerald-400 border-emerald-500/20' 
                : 'bg-yellow-500/5 text-yellow-400 border-yellow-500/20'
            }`}
            title={source === 'live' ? "Using live CricketData api" : "Using fallback scores / cached data"}
          >
            {source === 'live' ? (
              <>
                <ShieldCheck className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">LIVE API ACTIVE</span>
                <span className="sm:hidden">LIVE</span>
              </>
            ) : (
              <>
                <Key className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">MOCK ACTIVE</span>
                <span className="sm:hidden">MOCK</span>
              </>
            )}
          </div>

          {/* AI Commentary Active */}
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium border bg-purple-500/5 text-purple-400 border-purple-500/20">
            <Cpu className="w-3.5 h-3.5" />
            <span>EXPERT CHAT ACTIVE</span>
          </div>

          {/* Refresh Action */}
          <button
            onClick={onRefresh}
            disabled={isRefreshing}
            className={`flex items-center justify-center p-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-slate-700 hover:text-emerald-400 disabled:opacity-40 transition-colors cursor-pointer text-slate-300`}
            title="Refresh Live Scores"
            id="header-refresh-btn"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-emerald-400' : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile Search Row (visible on screens below md) */}
      <div className="md:hidden px-4 pb-3 pt-1 border-t border-slate-900/60 bg-slate-950/40">
        <div className="relative w-full">
          <span className="absolute inset-y-0 left-3 flex items-center pl-1 pointer-events-none text-slate-500">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            placeholder="Search teams, venues, tournaments, or players..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-lg py-1.5 pl-10 pr-10 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all font-sans"
            id="global-search-input-mobile"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="absolute inset-y-0 right-3 flex items-center pr-1 text-slate-500 hover:text-slate-300 transition-colors"
              title="Clear search"
            >
              <span className="text-xs font-semibold px-1">×</span>
            </button>
          )}
          {renderSearchResults()}
        </div>
      </div>
    </header>
  );
}
