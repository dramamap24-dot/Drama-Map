import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, Film } from 'lucide-react';
import { Drama, DramaCategory } from '../types';

const FALLBACK_POSTER = 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=800&auto=format&fit=crop';

const getValidImageUrl = (url: string | undefined): string => {
  if (!url || url.startsWith('blob:')) {
    return FALLBACK_POSTER;
  }
  return url;
};

interface SearchViewProps {
  dramas: Drama[];
  onSelectDrama: (drama: Drama) => void;
}

export const SearchView: React.FC<SearchViewProps> = ({ dramas, onSelectDrama }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = [
    { label: 'All Categories', value: 'All' },
    { label: 'K-Drama', value: 'Korean' },
    { label: 'C-Drama', value: 'Chinese' },
    { label: 'Thai Drama', value: 'Thai' },
    { label: 'J-Drama', value: 'Japanese' },
    { label: 'Others', value: 'Others' }
  ];

  const filteredDramas = useMemo(() => {
    return dramas.filter((d) => {
      const matchesCategory = selectedCategory === 'All' || d.category === selectedCategory;
      const q = searchQuery.toLowerCase().trim();
      const matchesQuery = 
        q === '' ||
        d.title.toLowerCase().includes(q) ||
        d.synopsis.toLowerCase().includes(q) ||
        d.genres.some(g => g.toLowerCase().includes(q)) ||
        d.year.toString().includes(q);

      return matchesCategory && matchesQuery;
    });
  }, [dramas, searchQuery, selectedCategory]);

  return (
    <div className="space-y-8 pb-16">
      {/* Search Input Bar */}
      <div className="relative max-w-3xl mx-auto pt-4">
        <div className="relative flex items-center bg-[#151824] rounded-2xl border border-white/10 shadow-2xl focus-within:border-[#e50914] transition-all">
          <Search className="w-6 h-6 text-gray-400 ml-5 shrink-0" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by Drama Name, Tags, or Genres..."
            className="w-full bg-transparent px-4 py-4 text-white placeholder-gray-500 font-sans text-sm md:text-base focus:outline-none"
            autoFocus
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="px-4 text-xs font-mono text-gray-400 hover:text-white transition-colors cursor-pointer"
            >
              CLEAR
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Pills & Count */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 sm:pb-0 scrollbar-none">
          <SlidersHorizontal className="w-4 h-4 text-gray-400 shrink-0 mr-1 hidden sm:block" />
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold tracking-wide shrink-0 transition-all cursor-pointer ${
                selectedCategory === cat.value
                  ? 'bg-[#e50914] text-white shadow-lg shadow-[#e50914]/25 scale-105'
                  : 'bg-[#161925] text-gray-300 hover:text-white hover:bg-[#1e2233] border border-white/5'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="shrink-0 text-right font-mono text-xs text-gray-400">
          Showing <span className="font-black text-white">{filteredDramas.length}</span> dramas
        </div>
      </div>

      {/* Category Listings Header */}
      {selectedCategory !== 'All' && (
        <div className="flex items-center gap-2 -mb-2">
          <span className="text-base sm:text-lg font-black text-white uppercase tracking-wider font-sans">
            🔥 {selectedCategory === 'Korean' ? 'K-Drama Listings' : selectedCategory === 'Chinese' ? 'C-Drama Listings' : selectedCategory === 'Japanese' ? 'J-Drama Listings' : selectedCategory === 'Thai' ? 'Thai Drama Listings' : 'Others Listings'}
          </span>
        </div>
      )}

      {/* Results Grid */}
      {filteredDramas.length === 0 ? (
        <div className="text-center py-20 bg-[#12141c] rounded-3xl border border-white/5 space-y-4 max-w-xl mx-auto">
          <Film className="w-12 h-12 text-gray-600 mx-auto animate-pulse" />
          <h3 className="text-lg font-bold text-white">No dramas found</h3>
          <p className="text-sm text-gray-400">
            We couldn't find any TV series matching "{searchQuery}". Try searching for different keywords or check out the + ADD DRAMA tab to insert it.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-5">
          {filteredDramas.map((drama) => (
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
