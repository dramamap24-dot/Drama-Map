import React from 'react';
import { Play, Plus, Check, Star, Sparkles, ChevronRight } from 'lucide-react';
import { Drama } from '../types';

const FALLBACK_POSTER = 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=800&auto=format&fit=crop';

const getValidImageUrl = (url: string | undefined): string => {
  if (!url || url.startsWith('blob:')) {
    return FALLBACK_POSTER;
  }
  return url;
};

interface DiscoverViewProps {
  dramas: Drama[];
  watchlist: string[];
  onToggleWatchlist: (dramaId: string) => void;
  onSelectDrama: (drama: Drama) => void;
  onGoToSearch: () => void;
}

export const DiscoverView: React.FC<DiscoverViewProps> = ({
  dramas,
  watchlist,
  onToggleWatchlist,
  onSelectDrama,
  onGoToSearch
}) => {
  const [featuredIndex] = React.useState(() => Math.floor(Math.random() * (dramas.length || 1)));
  const featuredDrama = dramas[featuredIndex % (dramas.length || 1)] || dramas[0];
  const isFeaturedInWatchlist = featuredDrama ? watchlist.includes(featuredDrama.id) : false;

  const trendingDramas = dramas.filter(d => d.isTrending || d.rating >= 9.3);
  const popularDramas = dramas.filter(d => d.isPopular || d.rating >= 9.1);
  const recentDramas = dramas.slice().reverse();

  const renderDramaCard = (drama: Drama) => {
    const inWatchlist = watchlist.includes(drama.id);
    return (
      <div 
        key={drama.id}
        onClick={() => onSelectDrama(drama)}
        className="group relative flex flex-col shrink-0 w-[150px] sm:w-[180px] md:w-[200px] cursor-pointer select-none transition-all duration-300 hover:-translate-y-1.5"
      >
        <div className="relative aspect-[2/3] rounded-xl overflow-hidden bg-[#161923] border border-white/10 shadow-lg group-hover:shadow-2xl group-hover:border-[#e50914]/50 transition-all">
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
          <div className="absolute top-2 left-2 z-10">
            <span className="px-2 py-0.5 rounded-md bg-black/75 backdrop-blur-xs text-[10px] font-black text-white uppercase tracking-wider border border-white/10 shadow">
              {drama.category}
            </span>
          </div>

          {/* Bottom Rating Badge */}
          <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between z-10 pointer-events-none">
            <span className="px-2 py-0.5 rounded-md bg-[#e50914] text-white font-black text-xs shadow-md flex items-center gap-1">
              ★ {drama.rating}
            </span>
          </div>

          {/* Hover Overlay with Quick Watchlist Action */}
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-2">
            <button
              onClick={(e) => {
                e.stopPropagation();
                onToggleWatchlist(drama.id);
              }}
              className={`p-2.5 rounded-full backdrop-blur-md transition-transform active:scale-95 ${
                inWatchlist ? 'bg-white text-[#e50914]' : 'bg-black/80 text-white hover:bg-[#e50914]'
              }`}
              title={inWatchlist ? 'Remove from Watchlist' : 'Add to Watchlist'}
            >
              {inWatchlist ? <Check className="w-4 h-4 stroke-[3]" /> : <Plus className="w-4 h-4 stroke-[3]" />}
            </button>
          </div>
        </div>

        {/* Drama Title below card */}
        <div className="mt-2.5 px-1">
          <h4 className="text-xs sm:text-sm font-bold text-gray-200 group-hover:text-[#e50914] transition-colors truncate">
            {drama.title}
          </h4>
          <span className="text-[11px] font-mono text-gray-400 block truncate">
            {drama.genres.slice(0, 2).join(' • ')}
          </span>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-10 pb-16">
      {/* Spotlight / Hero Banner */}
      {featuredDrama && (
        <div className="relative min-h-[460px] md:min-h-[560px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-[#0e1017] flex items-end">
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <img
              src={getValidImageUrl(featuredDrama.bannerUrl || featuredDrama.posterUrl)}
              alt={featuredDrama.title}
              className="w-full h-full object-cover object-center filter brightness-60 scale-105 animate-in fade-in duration-1000"
              onError={(e) => {
                e.currentTarget.src = FALLBACK_POSTER;
              }}
            />
            {/* Dark Gradients */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0b0e] via-[#0a0b0e]/60 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a0b0e] via-[#0a0b0e]/80 to-transparent w-full md:w-3/4" />
          </div>

          {/* Hero Content */}
          <div className="relative z-10 p-6 sm:p-10 md:p-14 max-w-3xl space-y-5">
            <h1 className="text-3xl sm:text-5xl md:text-7xl font-black tracking-tight text-white uppercase font-sans drop-shadow-lg">
              {featuredDrama.title}
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-gray-200 font-sans leading-relaxed line-clamp-3 md:line-clamp-none max-w-2xl drop-shadow">
              {featuredDrama.synopsis}
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
              <button
                onClick={() => onSelectDrama(featuredDrama)}
                className="px-7 py-3.5 rounded-full bg-[#e50914] hover:bg-[#c20812] text-white font-extrabold text-sm flex items-center gap-2.5 shadow-xl shadow-[#e50914]/30 hover:scale-105 active:scale-95 transition-all cursor-pointer select-none"
              >
                <Play className="w-4 h-4 fill-white" />
                PLAY
              </button>

              <button
                onClick={() => onToggleWatchlist(featuredDrama.id)}
                className={`px-7 py-3.5 rounded-full font-extrabold text-sm flex items-center gap-2 border backdrop-blur-md transition-all cursor-pointer select-none ${
                  isFeaturedInWatchlist
                    ? 'bg-white text-[#0a0b0e] border-white shadow-lg'
                    : 'bg-black/50 hover:bg-white/15 text-white border-white/20'
                }`}
              >
                {isFeaturedInWatchlist ? (
                  <>
                    <Check className="w-4 h-4 stroke-[3]" /> IN WATCHLIST
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4 stroke-[3]" /> + WATCHLIST
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Rating floating badge on bottom right */}
          <div className="absolute bottom-6 right-6 hidden md:flex items-center gap-2 bg-black/60 backdrop-blur-md p-3 rounded-2xl border border-white/10">
            <Star className="w-5 h-5 fill-[#e50914] text-[#e50914]" />
            <div>
              <span className="text-xs text-gray-400 block font-mono">CRITICS RATING</span>
              <span className="text-lg font-black text-white font-mono">{featuredDrama.rating} / 10</span>
            </div>
          </div>
        </div>
      )}

      {/* Section 1: TRENDING NOW */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-6 bg-[#e50914] rounded-full" />
            <h2 className="text-lg md:text-xl font-black text-white tracking-wide uppercase">
              TRENDING NOW
            </h2>
          </div>
          <button
            onClick={onGoToSearch}
            className="px-3.5 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-gray-300 hover:text-white flex items-center gap-1 transition-all cursor-pointer"
          >
            More <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-4 sm:gap-5 overflow-x-auto pb-4 pt-1 scrollbar-thin scrollbar-thumb-white/10">
          {trendingDramas.map(renderDramaCard)}
        </div>
      </section>

      {/* Section 2: POPULAR DRAMAS */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-6 bg-orange-500 rounded-full" />
            <h2 className="text-lg md:text-xl font-black text-white tracking-wide uppercase">
              POPULAR DRAMAS
            </h2>
          </div>
          <button
            onClick={onGoToSearch}
            className="px-3.5 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-gray-300 hover:text-white flex items-center gap-1 transition-all cursor-pointer"
          >
            More <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-4 sm:gap-5 overflow-x-auto pb-4 pt-1 scrollbar-thin scrollbar-thumb-white/10">
          {popularDramas.map(renderDramaCard)}
        </div>
      </section>

      {/* Section 3: TOP-RATED ASIAN DRAMAS */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-6 bg-emerald-500 rounded-full" />
            <h2 className="text-lg md:text-xl font-black text-white tracking-wide uppercase">
              TOP-RATED ASIAN DRAMAS
            </h2>
          </div>
          <button
            onClick={onGoToSearch}
            className="px-3.5 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-bold text-gray-300 hover:text-white flex items-center gap-1 transition-all cursor-pointer"
          >
            More <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="flex items-center gap-4 sm:gap-5 overflow-x-auto pb-4 pt-1 scrollbar-thin scrollbar-thumb-white/10">
          {dramas.slice().sort((a, b) => b.rating - a.rating).map(renderDramaCard)}
        </div>
      </section>

      {/* Section 4: RECENTLY ADDED DRAMAS */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-6 bg-purple-500 rounded-full" />
            <h2 className="text-lg md:text-xl font-black text-white tracking-wide uppercase">
              RECENTLY ADDED DRAMAS
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-4 sm:gap-5 overflow-x-auto pb-4 pt-1 scrollbar-thin scrollbar-thumb-white/10">
          {recentDramas.map(renderDramaCard)}
        </div>
      </section>

      {/* Section 5: K-DRAMA RELEASES */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-6 bg-[#e50914] rounded-full" />
            <h2 className="text-lg md:text-xl font-black text-white tracking-wide uppercase">
              K-DRAMA RELEASES
            </h2>
          </div>
          <button
            onClick={onGoToSearch}
            className="text-xs font-black text-[#e50914] hover:underline flex items-center gap-1 cursor-pointer tracking-wider uppercase"
          >
            See All &gt;
          </button>
        </div>

        <div className="flex items-center gap-4 sm:gap-5 overflow-x-auto pb-4 pt-1 scrollbar-thin scrollbar-thumb-white/10">
          {dramas.filter(d => d.category === 'Korean').map(renderDramaCard)}
        </div>
      </section>

      {/* Section 6: C-DRAMA RELEASES */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-6 bg-sky-500 rounded-full" />
            <h2 className="text-lg md:text-xl font-black text-white tracking-wide uppercase">
              C-DRAMA RELEASES
            </h2>
          </div>
          <button
            onClick={onGoToSearch}
            className="text-xs font-black text-[#e50914] hover:underline flex items-center gap-1 cursor-pointer tracking-wider uppercase"
          >
            See All &gt;
          </button>
        </div>

        <div className="flex items-center gap-4 sm:gap-5 overflow-x-auto pb-4 pt-1 scrollbar-thin scrollbar-thumb-white/10">
          {dramas.filter(d => d.category === 'Chinese').map(renderDramaCard)}
        </div>
      </section>

      {/* Section 7: THAI DRAMA RELEASES */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-6 bg-amber-500 rounded-full" />
            <h2 className="text-lg md:text-xl font-black text-white tracking-wide uppercase">
              THAI DRAMA RELEASES
            </h2>
          </div>
          <button
            onClick={onGoToSearch}
            className="text-xs font-black text-[#e50914] hover:underline flex items-center gap-1 cursor-pointer tracking-wider uppercase"
          >
            See All &gt;
          </button>
        </div>

        <div className="flex items-center gap-4 sm:gap-5 overflow-x-auto pb-4 pt-1 scrollbar-thin scrollbar-thumb-white/10">
          {dramas.filter(d => d.category === 'Thai').map(renderDramaCard)}
        </div>
      </section>

      {/* Section 8: J-DRAMA RELEASES */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-6 bg-pink-500 rounded-full" />
            <h2 className="text-lg md:text-xl font-black text-white tracking-wide uppercase">
              J-DRAMA RELEASES
            </h2>
          </div>
          <button
            onClick={onGoToSearch}
            className="text-xs font-black text-[#e50914] hover:underline flex items-center gap-1 cursor-pointer tracking-wider uppercase"
          >
            See All &gt;
          </button>
        </div>

        <div className="flex items-center gap-4 sm:gap-5 overflow-x-auto pb-4 pt-1 scrollbar-thin scrollbar-thumb-white/10">
          {dramas.filter(d => d.category === 'Japanese').map(renderDramaCard)}
        </div>
      </section>

      {/* Section 9: OTHERS RELEASES */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-6 bg-indigo-500 rounded-full" />
            <h2 className="text-lg md:text-xl font-black text-white tracking-wide uppercase">
              OTHERS RELEASES
            </h2>
          </div>
          <button
            onClick={onGoToSearch}
            className="text-xs font-black text-[#e50914] hover:underline flex items-center gap-1 cursor-pointer tracking-wider uppercase"
          >
            See All &gt;
          </button>
        </div>

        <div className="flex items-center gap-4 sm:gap-5 overflow-x-auto pb-4 pt-1 scrollbar-thin scrollbar-thumb-white/10">
          {dramas.filter(d => d.category === 'Others').map(renderDramaCard)}
        </div>
      </section>
    </div>
  );
};
