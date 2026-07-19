import React from 'react';
import { Film } from 'lucide-react';
import { Drama } from '../types';

const FALLBACK_POSTER = 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=800&auto=format&fit=crop';

const getValidImageUrl = (url: string | undefined): string => {
  if (!url || url.startsWith('blob:')) {
    return FALLBACK_POSTER;
  }
  return url;
};

interface AllDramasViewProps {
  dramas: Drama[];
  onSelectDrama: (drama: Drama) => void;
}

export const AllDramasView: React.FC<AllDramasViewProps> = ({ dramas, onSelectDrama }) => {
  return (
    <div className="space-y-8 pb-16">
      {/* Header Banner */}
      <div className="border-b border-white/10 pb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h2 className="text-xl md:text-2xl font-black text-white uppercase tracking-wider flex items-center gap-3">
            <Film className="w-6 h-6 text-[#e50914]" />
            ALL DRAMAS
          </h2>
          <p className="text-xs font-mono text-gray-400 mt-1">
            Browse the complete collection of high-fidelity Asian dramas.
          </p>
        </div>

        <div className="shrink-0 font-mono text-xs text-gray-400 bg-[#161925] px-4 py-2 rounded-xl border border-white/5">
          Total Collection: <span className="font-black text-white">{dramas.length}</span> dramas
        </div>
      </div>

      {/* Grid List */}
      {dramas.length === 0 ? (
        <div className="text-center py-20 bg-[#12141c] rounded-3xl border border-white/5 space-y-4 max-w-xl mx-auto">
          <Film className="w-12 h-12 text-gray-600 mx-auto animate-pulse" />
          <h3 className="text-lg font-bold text-white">No dramas found</h3>
          <p className="text-sm text-gray-400">
            The collection is currently empty.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5">
          {dramas.map((drama) => (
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
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_POSTER;
                  }}
                />

                {/* Top Category Badge */}
                <div className="absolute top-2.5 left-2.5 z-10">
                  <span className="px-2 py-0.5 rounded-md bg-black/80 backdrop-blur-md text-[10px] font-black text-white uppercase tracking-wider border border-white/10">
                    {drama.category === 'Korean' ? 'K-DRAMA' : drama.category === 'Chinese' ? 'C-DRAMA' : drama.category === 'Japanese' ? 'J-DRAMA' : drama.category}
                  </span>
                </div>

                {/* Bottom Left Episode Count Badge */}
                <div className="absolute bottom-2.5 left-2.5 z-10">
                  <span className="px-2 py-1 rounded-lg bg-black/85 backdrop-blur-md text-[11px] font-extrabold text-white border border-white/10 shadow">
                    {drama.episodes.length} {drama.episodes.length === 1 ? 'Episode' : 'Episodes'}
                  </span>
                </div>

                {/* Bottom Right Rating Badge */}
                <div className="absolute bottom-2.5 right-2.5 z-10">
                  <span className="px-2 py-1 rounded-lg bg-[#e50914] text-white font-black text-xs shadow-lg">
                    ★ {drama.rating}
                  </span>
                </div>
              </div>

              <div className="mt-3 px-1">
                <h4 className="text-sm font-bold text-gray-200 group-hover:text-[#e50914] transition-colors truncate">
                  {drama.title}
                </h4>
                <div className="flex items-center gap-2 mt-0.5 text-[11px] font-mono text-gray-400">
                  <span>{drama.year}</span>
                  <span>•</span>
                  <span className="truncate">{drama.genres[0]}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
