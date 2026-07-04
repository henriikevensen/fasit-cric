import React, { useState, useEffect } from 'react';
import { Trophy, Calendar, Award, Hash, RefreshCw, Layers } from 'lucide-react';
import { SeriesInfo } from '../types';

interface LeagueDetailsCardProps {
  seriesId: string;
}

export default function LeagueDetailsCard({ seriesId }: LeagueDetailsCardProps) {
  const [info, setInfo] = useState<SeriesInfo | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    fetch(`/api/series_info?id=${encodeURIComponent(seriesId)}`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP Error: ${res.status}`);
        return res.json();
      })
      .then((data) => {
        if (data.status === 'success' && data.data && data.data.info) {
          setInfo(data.data.info);
        } else {
          throw new Error('No series details found');
        }
      })
      .catch((err) => {
        console.warn('Failed to fetch series info:', err.message);
        setError('Could not fetch league details. Showing local info.');
      })
      .finally(() => setLoading(false));
  }, [seriesId]);

  if (loading) {
    return (
      <div className="bg-slate-950/60 border border-slate-900 rounded-xl p-4 flex items-center justify-center gap-3 py-6">
        <RefreshCw className="w-4 h-4 text-emerald-400 animate-spin" />
        <span className="text-xs text-slate-400 font-mono">Fetching league details...</span>
      </div>
    );
  }

  if (!info) return null;

  return (
    <div className="bg-slate-950/60 border border-slate-900 rounded-xl p-4 sm:p-5 space-y-4 shadow-inner relative overflow-hidden">
      <div className="absolute top-0 right-0 p-3 opacity-5 pointer-events-none">
        <Trophy className="w-24 h-24 text-emerald-400" />
      </div>

      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <span className="text-[10px] font-mono font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-1">
            <Award className="w-3.5 h-3.5" />
            Series Details (series_info)
          </span>
          <h4 className="text-sm sm:text-base font-extrabold text-white leading-snug">
            {info.name}
          </h4>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <div className="p-2.5 bg-slate-900/60 border border-slate-950 rounded-lg space-y-0.5">
          <span className="text-[10px] text-slate-500 font-medium block">Start Date</span>
          <span className="font-bold text-slate-300 font-mono flex items-center gap-1">
            <Calendar className="w-3 h-3 text-emerald-400 shrink-0" />
            {info.startdate || 'Unknown'}
          </span>
        </div>

        <div className="p-2.5 bg-slate-900/60 border border-slate-950 rounded-lg space-y-0.5">
          <span className="text-[10px] text-slate-500 font-medium block">End Date</span>
          <span className="font-bold text-slate-300 font-mono flex items-center gap-1">
            <Calendar className="w-3 h-3 text-emerald-400 shrink-0" />
            {info.enddate || 'Unknown'}
          </span>
        </div>

        <div className="p-2.5 bg-slate-900/60 border border-slate-950 rounded-lg space-y-0.5">
          <span className="text-[10px] text-slate-500 font-medium block">Total Matches</span>
          <span className="font-bold text-slate-300 font-mono flex items-center gap-1">
            <Hash className="w-3 h-3 text-emerald-400 shrink-0" />
            {info.matches || 0} matches
          </span>
        </div>

        <div className="p-2.5 bg-slate-900/60 border border-slate-950 rounded-lg space-y-0.5">
          <span className="text-[10px] text-slate-500 font-medium block">Total Squads</span>
          <span className="font-bold text-slate-300 font-mono flex items-center gap-1">
            <Layers className="w-3 h-3 text-emerald-400 shrink-0" />
            {info.squads || 0} squads
          </span>
        </div>
      </div>

      {/* Format Breakdown Badges */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        {info.test > 0 && (
          <span className="px-2 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[10px] font-bold rounded font-mono">
            TEST: {info.test}
          </span>
        )}
        {info.odi > 0 && (
          <span className="px-2 py-1 bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[10px] font-bold rounded font-mono">
            ODI: {info.odi}
          </span>
        )}
        {info.t20 > 0 && (
          <span className="px-2 py-1 bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-[10px] font-bold rounded font-mono">
            T20: {info.t20}
          </span>
        )}
        <span className="text-[10px] text-slate-500 italic ml-auto">
          Now filtering matches below by this series
        </span>
      </div>
    </div>
  );
}
