import React from 'react';
import { Bookmark, Trash2, Film, Compass, Search } from 'lucide-react';
import { Drama } from '../types';

const FALLBACK_POSTER = 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=800&auto=format&fit=crop';

const getValidImageUrl = (url: string | undefined): string => {
  if (!url || url.startsWith('blob:')) {
    return FALLBACK_POSTER;
  }
  return url;
};

interface LibraryViewProps {
  dramas: Drama[];
  watchlistIds: string[];
  onRemoveFromWatchlist: (id: string) => void;
  onSelectDrama: (drama: Drama) => void;
  onGoToSearch: () => void;
  onGoToDiscover: () => void;
}

export const LibraryView: React.FC<LibraryViewProps> = ({
  dramas,
  watchlistIds,
  onRemoveFromWatchlist,
  onSelectDrama,
  onGoToSearch,
  onGoToDiscover
}) => {
  const watchlistedDramas = dramas.filter(d => watchlistIds.includes(d.id));

  return (
    <div className="space-y-8 pb-16 min-h-[60vh]">
      {/* Header */}
      <div className="border-b border-white/10 pb-6">
        <h2 className="text-xl md:text-2xl font-black text-white uppercase tracking-wider flex items-center gap-3">
          <Bookmark className="w-6 h-6 text-[#e50914] fill-[#e50914]" />
          LIBRARY & WATCHLIST
        </h2>
        <p className="text-xs font-mono text-gray-400 mt-1">
          Your saved high-fidelity Asian dramas and custom watchlists.
        </p>
      </div>

      {/* Content */}
      {watchlistedDramas.length === 0 ? (
        <div className="text-center py-20 bg-[#12141c] rounded-3xl border border-white/5 max-w-xl mx-auto space-y-5">
          <div className="w-16 h-16 rounded-full bg-[#e50914]/10 flex items-center justify-center mx-auto text-[#e50914]">
            <Film className="w-8 h-8" />
          </div>
          
          <div className="space-y-2">
            <h3 className="text-lg font-bold text-white">Your library is currently empty</h3>
            <p className="text-xs sm:text-sm text-gray-400 max-w-md mx-auto font-mono leading-relaxed">
              Go to Search, browse your favorite TV series, and click <span className="text-white font-bold">+ WATCHLIST</span> on the detailed view to save dramas here.
            </p>
          </div>

          <div className="flex items-center justify-center gap-4 pt-2">
            <button
              onClick={onGoToDiscover}
              className="px-6 py-2.5 rounded-full bg-[#e50914] hover:bg-[#c20812] text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg transition-all cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5" /> Discover Dramas
            </button>
            <button
              onClick={onGoToSearch}
              className="px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-xs uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer"
            >
              <Search className="w-3.5 h-3.5" /> Search
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5">
          {watchlistedDramas.map((drama) => (
            <div
              key={drama.id}
              onClick={() => onSelectDrama(drama)}
              className="group relative flex flex-col cursor-pointer select-none transition-all duration-300 hover:-translate-y-1.5"
            >
              <div className="relative aspect-[2/3] rounded-2xl overflow-hidden bg-[#161923] border border-white/10 shadow-xl group-hover:border-[#e50914]/60 transition-all">
                <img
                  src={getValidImageUrl(drama.posterUrl)}
                  alt={drama.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_POSTER;
                  }}
                />

                {/* Top Right Trash Button */}
                <div className="absolute top-2 right-2 z-10">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemoveFromWatchlist(drama.id);
                    }}
                    className="p-2 rounded-xl bg-black/80 hover:bg-[#e50914] text-white backdrop-blur-md transition-colors shadow"
                    title="Remove from Watchlist"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>

                {/* Bottom Rating Badge */}
                <div className="absolute bottom-2 left-2 z-10 pointer-events-none">
                  <span className="px-2 py-0.5 rounded-md bg-[#e50914] text-white font-black text-xs shadow-md">
                    ★ {drama.rating}
                  </span>
                </div>
              </div>

              <div className="mt-3 px-1">
                <h4 className="text-sm font-bold text-gray-200 group-hover:text-[#e50914] transition-colors truncate">
                  {drama.title}
                </h4>
                <span className="text-[11px] font-mono text-gray-400 block truncate">
                  {drama.category} • {drama.year}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}


    </div>
  );
};
