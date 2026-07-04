import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  User, Search, Award, Shield, Activity, Calendar, MapPin, 
  Loader2, ChevronRight, Info, ArrowLeft, RefreshCw, Star, X
} from 'lucide-react';
import { Player, PlayerDetails } from '../types';
import { mockPlayers, mockPlayerDetails } from '../data/mockData';

interface PlayersSectionProps {
  searchQuery?: string;
  setSearchQuery?: (query: string) => void;
  selectedPlayerId?: string | null;
  onClearSelectedPlayerId?: () => void;
}

export default function PlayersSection({
  searchQuery: propSearchQuery,
  setSearchQuery: propSetSearchQuery,
  selectedPlayerId: propSelectedPlayerId,
  onClearSelectedPlayerId,
}: PlayersSectionProps = {}) {
  const [localSearchQuery, setLocalSearchQuery] = useState('');
  const searchQuery = propSearchQuery !== undefined ? propSearchQuery : localSearchQuery;
  const setSearchQuery = propSetSearchQuery !== undefined ? propSetSearchQuery : setLocalSearchQuery;
  const [isSearching, setIsSearching] = useState(false);
  const [players, setPlayers] = useState<Player[]>([]);
  const [selectedPlayer, setSelectedPlayer] = useState<PlayerDetails | null>(null);
  const [isLoadingDetails, setIsLoadingDetails] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Favorite tracking
  const [favoriteIds, setFavoriteIds] = useState<string[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('cricmob_fav_players');
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as Player[];
        setFavoriteIds(parsed.map(p => p.id));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // Listen for storage changes to sync favorites
  useEffect(() => {
    const handleStorageChange = () => {
      const stored = localStorage.getItem('cricmob_fav_players');
      if (stored) {
        try {
          const parsed = JSON.parse(stored) as Player[];
          setFavoriteIds(parsed.map(p => p.id));
        } catch (e) {
          console.error(e);
        }
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const toggleFavorite = (e: React.MouseEvent, p: Player) => {
    e.stopPropagation();
    let storedList: Player[] = [];
    const stored = localStorage.getItem('cricmob_fav_players');
    if (stored) {
      try {
        storedList = JSON.parse(stored);
      } catch (err) {
        console.error(err);
      }
    }

    const isFav = storedList.some(item => item.id === p.id);
    let updatedList: Player[];
    if (isFav) {
      updatedList = storedList.filter(item => item.id !== p.id);
    } else {
      updatedList = [...storedList, p];
    }

    localStorage.setItem('cricmob_fav_players', JSON.stringify(updatedList));
    setFavoriteIds(updatedList.map(item => item.id));
    window.dispatchEvent(new Event('storage'));
  };

  // Popular players list for instant discovery
  const popularPlayers = [
    { id: "c61d247d-7f77-452c-b495-2813a9cd0ac4", name: "Virat Kohli", country: "India" },
    { id: "sachin-tendulkar-mock", name: "Sachin Tendulkar", country: "India" },
    { id: "ms-dhoni-mock", name: "MS Dhoni", country: "India" },
    { id: "rohit-sharma-mock", name: "Rohit Sharma", country: "India" },
    { id: "steve-smith-mock", name: "Steve Smith", country: "Australia" },
    { id: "babar-azam-mock", name: "Babar Azam", country: "Pakistan" }
  ];

  // Live real-time search with a 250ms debounce
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      handleSearch(searchQuery);
    }, 250);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery]);

  // Auto-select player if propSelectedPlayerId is provided
  useEffect(() => {
    if (propSelectedPlayerId) {
      const playerObj = players.find(p => p.id === propSelectedPlayerId) || 
                        mockPlayers.find(p => p.id === propSelectedPlayerId);
      if (playerObj) {
        handleSelectPlayer(playerObj);
      }
    }
  }, [propSelectedPlayerId, players]);

  const handleSearch = async (query: string) => {
    const trimmed = query.trim();
    if (!trimmed) {
      // If empty query, display popular players and the first 40 players from mockPlayers list
      const defaults = [
        ...popularPlayers,
        ...mockPlayers.slice(0, 40)
      ];
      // Deduplicate elements by id
      const uniqueDefaults = defaults.filter((v, i, a) => a.findIndex(t => t.id === v.id) === i);
      setPlayers(uniqueDefaults);
      setError(null);
      return;
    }

    setIsSearching(true);
    setError(null);
    try {
      const res = await fetch(`/api/players?search=${encodeURIComponent(trimmed)}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const result = await res.json();
      if (result.status === "success" && Array.isArray(result.data) && result.data.length > 0) {
        setPlayers(result.data);
      } else {
        // Fallback to client filter of mock players
        const filteredMock = mockPlayers.filter(p => 
          p.name.toLowerCase().includes(trimmed.toLowerCase()) || 
          p.country.toLowerCase().includes(trimmed.toLowerCase())
        );
        setPlayers(filteredMock);
      }
    } catch (err: any) {
      console.warn("Player search API offline. Filtering client mock players.", err.message);
      const filteredMock = mockPlayers.filter(p => 
        p.name.toLowerCase().includes(trimmed.toLowerCase()) || 
        p.country.toLowerCase().includes(trimmed.toLowerCase())
      );
      setPlayers(filteredMock);
    } finally {
      setIsSearching(false);
    }
  };

  const handleSelectPlayer = async (player: Player) => {
    setIsLoadingDetails(true);
    setError(null);
    try {
      const res = await fetch(`/api/players/info?id=${player.id}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const result = await res.json();
      if (result.status === "success" && result.data) {
        setSelectedPlayer(result.data);
      } else {
        throw new Error("Invalid response format");
      }
    } catch (err: any) {
      console.warn("Player details API offline. Loading client mock player profile.", err.message);
      // Fallback to client mock player details
      const playerDetail = mockPlayerDetails[player.id];
      if (playerDetail) {
        setSelectedPlayer(playerDetail);
      } else {
        // Generate a dynamic fallback profile if not found in our predefined database
        const fallbackDetail: PlayerDetails = {
          id: player.id,
          name: player.name,
          country: player.country,
          role: "All-Rounder",
          battingStyle: "Right Handed Bat",
          bowlingStyle: "Right-arm medium",
          placeOfBirth: player.country,
          stats: [
            { fn: "batting", matchtype: "odi", stat: "m", value: "42" },
            { fn: "batting", matchtype: "odi", stat: "runs", value: "1284" },
            { fn: "batting", matchtype: "odi", stat: "avg", value: "35.80" },
            { fn: "batting", matchtype: "odi", stat: "100s", value: "2" }
          ]
        };
        setSelectedPlayer(fallbackDetail);
      }
    } finally {
      setIsLoadingDetails(false);
    }
  };

  // Extract flag or styling color code
  const getFlagColor = (country: string) => {
    const safe = country || 'XX';
    const code = safe.charCodeAt(0) + safe.charCodeAt(safe.length - 1);
    const gradients = [
      'from-blue-600 to-indigo-700',
      'from-emerald-600 to-teal-700',
      'from-rose-600 to-red-700',
      'from-amber-500 to-orange-600',
      'from-purple-600 to-violet-700',
    ];
    return gradients[code % gradients.length];
  };

  const formatBirthDate = (dateStr?: string) => {
    if (!dateStr) return 'N/A';
    try {
      const date = new Date(dateStr);
      if (isNaN(date.getTime())) return dateStr.split('T')[0];
      return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    } catch {
      return dateStr;
    }
  };

  // Group stats by matchtype (e.g., test, odi, t20, ipl)
  const groupedStats = selectedPlayer?.stats?.reduce((acc: any, stat) => {
    const mt = (stat.matchtype || 'other').trim().toLowerCase();
    if (!acc[mt]) acc[mt] = [];
    acc[mt].push(stat);
    return acc;
  }, {}) || {};

  return (
    <div className="bg-slate-900/40 border border-slate-900 rounded-2xl p-4 sm:p-6 space-y-6">
      
      {/* Search Bar & Title */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <User className="w-5 h-5 text-emerald-400" />
              Players Directory
            </h2>
            <p className="text-xs text-slate-400">
              Look up active & historical profiles, career milestones, batting run logs, and bowling strike rates.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {popularPlayers.map((p) => (
              <button
                key={p.id}
                onClick={() => {
                  setSearchQuery(p.name);
                  handleSearch(p.name);
                }}
                className="hidden xl:inline-block px-2.5 py-1 text-[11px] font-semibold bg-slate-900 border border-slate-800 rounded-lg hover:border-emerald-500 hover:text-emerald-400 transition-all text-slate-300"
              >
                {p.name}
              </button>
            ))}
          </div>
        </div>

        {/* Input */}
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            handleSearch(searchQuery);
          }}
          className="relative flex items-center gap-2"
        >
          <div className="relative flex-1">
            <span className="absolute inset-y-0 left-3 flex items-center pl-1 pointer-events-none text-slate-500">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Search cricket legends, captains, wicket-keepers (e.g. Virat, Sachin, Rohit)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl py-3 pl-11 pr-10 text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-3 flex items-center pr-1 text-slate-500 hover:text-slate-300 transition-colors"
                title="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <button
            type="submit"
            disabled={isSearching}
            className="bg-emerald-500 hover:bg-emerald-400 disabled:bg-slate-800 hover:scale-[1.02] text-slate-950 font-bold px-5 py-3 rounded-xl text-sm transition-all flex items-center gap-2 shrink-0 cursor-pointer"
          >
            {isSearching ? <Loader2 className="w-4 h-4 animate-spin text-slate-950" /> : "Search"}
          </button>
        </form>
      </div>

      {error && (
        <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-lg text-xs flex items-center gap-2">
          <Info className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Grid: Search results on left/full, active detail view on right */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        
        {/* Results Pane */}
        <div className={`${selectedPlayer ? 'lg:col-span-2' : 'lg:col-span-5'} space-y-3`}>
          <div className="text-xs text-slate-500 uppercase tracking-widest font-mono font-bold">
            Search Results ({players.length})
          </div>

          {isSearching ? (
            <div className="py-16 text-center space-y-3 bg-slate-950/40 rounded-xl border border-slate-950">
              <Loader2 className="w-6 h-6 animate-spin text-emerald-400 mx-auto" />
              <p className="text-xs text-slate-400">Searching rosters...</p>
            </div>
          ) : players.length === 0 ? (
            <div className="py-16 text-center space-y-3 bg-slate-950/20 rounded-xl border border-slate-950">
              <User className="w-8 h-8 text-slate-700 mx-auto" />
              <p className="text-xs text-slate-400">No players loaded. Try searching for "Sachin" or "Kohli"!</p>
            </div>
          ) : (
            <div className="space-y-2 max-h-[500px] overflow-y-auto scrollbar-none pr-1">
              {players.map((p) => {
                const isActive = selectedPlayer?.id === p.id;
                const initials = p.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
                const badgeColor = getFlagColor(p.country);

                const isFav = favoriteIds.includes(p.id);
                return (
                  <div
                    key={p.id}
                    className={`w-full text-left p-3.5 rounded-xl border flex items-center justify-between gap-4 transition-all group ${
                      isActive 
                        ? 'bg-emerald-950/30 border-emerald-500/40' 
                        : 'bg-slate-950 hover:bg-slate-900 border-slate-950 border-slate-900/60'
                    }`}
                  >
                    <div 
                      onClick={() => handleSelectPlayer(p)}
                      className="flex items-center gap-3 cursor-pointer flex-1"
                    >
                      <div className={`w-9 h-9 rounded-full bg-gradient-to-br ${badgeColor} flex items-center justify-center text-xs font-bold font-display shadow-inner`}>
                        {initials}
                      </div>
                      <div className="leading-tight">
                        <span className="font-bold text-sm text-slate-200 group-hover:text-white block transition-colors">
                          {p.name}
                        </span>
                        <span className="text-xs text-slate-500">{p.country}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={(e) => toggleFavorite(e, p)}
                        className={`p-2 rounded-lg hover:bg-slate-900 transition-colors cursor-pointer ${
                          isFav ? 'text-yellow-400' : 'text-slate-600 hover:text-slate-400'
                        }`}
                        title={isFav ? "Remove from favorites" : "Add to favorites"}
                      >
                        <Star className={`w-4 h-4 ${isFav ? 'fill-yellow-400' : ''}`} />
                      </button>
                      
                      <button
                        onClick={() => handleSelectPlayer(p)}
                        className="text-slate-600 group-hover:text-slate-400 hover:text-emerald-400 transition-colors cursor-pointer p-1"
                      >
                        <ChevronRight className={`w-4 h-4 transition-transform ${
                          isActive ? 'text-emerald-400 translate-x-0.5' : 'group-hover:translate-x-0.5'
                        }`} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Detailed Player Profile View */}
        <div className="lg:col-span-3">
          <AnimatePresence mode="wait">
            {isLoadingDetails ? (
              <div className="h-full min-h-[350px] flex flex-col items-center justify-center gap-3 bg-slate-950/40 rounded-2xl border border-slate-950">
                <Loader2 className="w-8 h-8 animate-spin text-emerald-400" />
                <p className="text-xs text-slate-400 font-mono">Assembling player profile & statistics...</p>
              </div>
            ) : selectedPlayer ? (
              <motion.div
                key={selectedPlayer.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="bg-slate-950 border border-slate-900 rounded-2xl overflow-hidden shadow-xl"
              >
                {/* Hero profile block */}
                <div className="relative p-6 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-950 border-b border-slate-900 overflow-hidden">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_90%_20%,rgba(16,185,129,0.06),transparent_50%)]" />
                  
                  <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center gap-5">
                    {/* Player Image / Avatar */}
                    {selectedPlayer.playerImg && !selectedPlayer.playerImg.includes("icon512.png") ? (
                      <img 
                        src={selectedPlayer.playerImg} 
                        alt={selectedPlayer.name}
                        referrerPolicy="no-referrer"
                        className="w-16 h-16 rounded-full border-2 border-emerald-500/20 object-cover shadow-lg shrink-0 bg-slate-950"
                      />
                    ) : (
                      <div className="w-16 h-16 rounded-full bg-gradient-to-br from-emerald-600 to-teal-700 flex items-center justify-center text-xl font-extrabold text-white font-display border border-emerald-500/20 shadow-lg shrink-0">
                        {selectedPlayer.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
                      </div>
                    )}

                    <div className="space-y-1.5 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded font-semibold uppercase tracking-wider font-mono">
                          {selectedPlayer.role || "Player"}
                        </span>
                        <span className="text-xs text-slate-400 font-medium">
                          {selectedPlayer.country}
                        </span>
                      </div>
                      <h3 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight leading-tight">
                        {selectedPlayer.name}
                      </h3>
                    </div>

                    <div className="flex items-center gap-1.5 self-start sm:self-auto shrink-0">
                      <button
                        onClick={(e) => toggleFavorite(e, { id: selectedPlayer.id, name: selectedPlayer.name, country: selectedPlayer.country })}
                        className={`p-2 rounded-lg hover:bg-slate-900 transition-colors cursor-pointer ${
                          favoriteIds.includes(selectedPlayer.id) ? 'text-yellow-400' : 'text-slate-500 hover:text-slate-300'
                        }`}
                        title={favoriteIds.includes(selectedPlayer.id) ? "Remove from favorites" : "Add to favorites"}
                      >
                        <Star className={`w-4 h-4 ${favoriteIds.includes(selectedPlayer.id) ? 'fill-yellow-400' : ''}`} />
                      </button>

                      <button
                        onClick={() => {
                          setSelectedPlayer(null);
                          if (onClearSelectedPlayerId) onClearSelectedPlayerId();
                        }}
                        className="text-slate-500 hover:text-slate-300 p-2 hover:bg-slate-900 rounded-lg transition-colors cursor-pointer"
                        title="Clear active selection"
                      >
                        <ArrowLeft className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Info Fields Grid */}
                <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 border-b border-slate-900">
                  {selectedPlayer.battingStyle && (
                    <div className="flex items-start gap-2.5">
                      <Star className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <div className="leading-tight">
                        <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider block">Batting Style</span>
                        <span className="text-xs sm:text-sm text-slate-200 font-bold">{selectedPlayer.battingStyle}</span>
                      </div>
                    </div>
                  )}

                  {selectedPlayer.bowlingStyle && (
                    <div className="flex items-start gap-2.5">
                      <Activity className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <div className="leading-tight">
                        <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider block">Bowling Style</span>
                        <span className="text-xs sm:text-sm text-slate-200 font-bold">{selectedPlayer.bowlingStyle}</span>
                      </div>
                    </div>
                  )}

                  {selectedPlayer.dateOfBirth && (
                    <div className="flex items-start gap-2.5">
                      <Calendar className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <div className="leading-tight">
                        <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider block">Date of Birth</span>
                        <span className="text-xs sm:text-sm text-slate-200 font-bold">{formatBirthDate(selectedPlayer.dateOfBirth)}</span>
                      </div>
                    </div>
                  )}

                  {selectedPlayer.placeOfBirth && (
                    <div className="flex items-start gap-2.5">
                      <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <div className="leading-tight">
                        <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider block">Place of Birth</span>
                        <span className="text-xs sm:text-sm text-slate-200 font-bold truncate max-w-[200px]" title={selectedPlayer.placeOfBirth}>
                          {selectedPlayer.placeOfBirth}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Career Statistics Table */}
                <div className="p-5 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-400 uppercase tracking-widest font-mono flex items-center gap-1.5">
                      <Award className="w-4 h-4 text-emerald-400" />
                      Career Statistics
                    </span>
                  </div>

                  {Object.keys(groupedStats).length === 0 ? (
                    <div className="py-8 text-center text-xs text-slate-500">
                      Detailed metric logs not declared on roster database for this player.
                    </div>
                  ) : (
                    <div className="space-y-4 max-h-[300px] overflow-y-auto scrollbar-none pr-1">
                      {Object.entries(groupedStats).map(([format, statsList]: [string, any]) => (
                        <div key={format} className="space-y-1.5">
                          <h4 className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider font-mono bg-emerald-500/5 px-2 py-0.5 rounded border border-emerald-500/10 inline-block">
                            {format.toUpperCase()} Matches
                          </h4>
                          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-slate-900/30 p-2.5 rounded-xl border border-slate-900">
                            {statsList.map((stat: any, index: number) => {
                              // Friendly title mapping for key stats
                              const nameMap: Record<string, string> = {
                                'm': 'Matches',
                                'inn': 'Innings',
                                'runs': 'Runs',
                                'avg': 'Average',
                                'sr': 'Strike Rate',
                                '100s': '100s',
                                '50s': '50s',
                                'wkts': 'Wickets',
                                'econ': 'Economy',
                                'no': 'Not Outs',
                                'hs': 'High Score',
                              };
                              const cleanedStat = stat.stat.trim().toLowerCase();
                              const label = nameMap[cleanedStat] || stat.stat.trim();
                              
                              return (
                                <div key={index} className="bg-slate-950 p-2 rounded-lg border border-slate-900/40 text-center leading-none">
                                  <span className="text-[9px] text-slate-500 font-semibold uppercase tracking-wider block mb-1">
                                    {label}
                                  </span>
                                  <span className="text-xs sm:text-sm font-extrabold text-slate-100 font-mono">
                                    {stat.value.trim()}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            ) : (
              <div className="h-full min-h-[350px] flex flex-col items-center justify-center gap-3 bg-slate-950/20 rounded-2xl border border-slate-950/80 p-6 text-center">
                <Info className="w-10 h-10 text-slate-700" />
                <h3 className="text-sm font-bold text-slate-400">No profile active</h3>
                <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
                  Select any cricketer from the search results to pull up their complete high-fidelity biography, career record sheet, and bowling averages!
                </p>
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>

    </div>
  );
}
