import React from 'react';
import { AlignLeft, Search } from 'lucide-react';

interface LeagueSectionProps {
  selectedFormat: string;
  setSelectedFormat: (format: string) => void;
  selectedStatus: string;
  setSelectedStatus: (status: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function LeagueSection({
  selectedFormat,
  setSelectedFormat,
  selectedStatus,
  setSelectedStatus,
  searchQuery,
  setSearchQuery,
}: LeagueSectionProps) {
  const formats = [
    { id: 'all', label: 'All Formats' },
    { id: 't20', label: 'T20' },
    { id: 'odi', label: 'ODI / 50-over' },
    { id: 'test', label: 'Test Matches' },
  ];

  const statuses = [
    { id: 'all', label: 'All Matches' },
    { id: 'live', label: 'Live' },
    { id: 'completed', label: 'Completed' },
    { id: 'upcoming', label: 'Upcoming' },
  ];

  return (
    <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between py-4 border-b border-slate-900 bg-slate-950/40">
      {/* Mobile Search - Only shows on small screens */}
      <div className="md:hidden relative w-full px-4">
        <span className="absolute inset-y-0 left-7 flex items-center pl-1 pointer-events-none text-slate-500">
          <Search className="w-4 h-4" />
        </span>
        <input
          type="text"
          placeholder="Search teams or stadiums..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-slate-900 border border-slate-800 rounded-lg py-2 pl-10 pr-4 text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 transition-all font-sans"
          id="mobile-search-input"
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-3 px-4 w-full">
        {/* Status Filters */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-900/60 rounded-xl border border-slate-900 self-start">
          {statuses.map((status) => (
            <button
              key={status.id}
              onClick={() => setSelectedStatus(status.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                selectedStatus === status.id
                  ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/10'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              id={`filter-status-${status.id}`}
            >
              {status.label}
            </button>
          ))}
        </div>

        {/* Format Filters */}
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-900/60 rounded-xl border border-slate-900 self-start">
          {formats.map((format) => (
            <button
              key={format.id}
              onClick={() => setSelectedFormat(format.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                selectedFormat === format.id
                  ? 'bg-slate-800 text-emerald-400 border border-slate-700'
                  : 'text-slate-400 hover:text-slate-200 border border-transparent'
              }`}
              id={`filter-format-${format.id}`}
            >
              {format.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
