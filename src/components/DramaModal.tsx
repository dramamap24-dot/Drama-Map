import React, { useState } from 'react';
import { X, Copy, ExternalLink, Check, Play, Star, Calendar, CheckCircle2, Clapperboard } from 'lucide-react';
import { Drama, EpisodeLink } from '../types';

const FALLBACK_POSTER = 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=800&auto=format&fit=crop';

const getValidImageUrl = (url: string | undefined): string => {
  if (!url || url.startsWith('blob:')) {
    return FALLBACK_POSTER;
  }
  return url;
};

interface DramaModalProps {
  drama: Drama | null;
  onClose: () => void;
  onSelectEpisode: (episode: EpisodeLink, dramaTitle: string) => void;
}

export const DramaModal: React.FC<DramaModalProps> = ({
  drama,
  onClose,
  onSelectEpisode
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  if (!drama) return null;

  const handleCopy = (url: string, id: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity" 
      />

      <div className="relative w-full max-w-4xl bg-[#11131c] rounded-2xl border border-white/15 shadow-2xl overflow-hidden z-10 my-auto animate-in fade-in zoom-in-95 duration-200">
        {/* Modal Top Bar */}
        <div className="p-4 sm:p-5 bg-[#171a26] border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-md bg-[#e50914] text-white text-[10px] font-black uppercase tracking-wider">
              {drama.category} DRAMA SERIES
            </span>
            <h2 className="text-lg sm:text-xl font-extrabold text-white tracking-tight">
              {drama.title}
            </h2>
          </div>
          
          <button
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-white rounded-full hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 max-h-[80vh] overflow-y-auto">
          {/* Left Column: Poster & Stats */}
          <div className="md:col-span-4 space-y-4">
            <div className="relative aspect-[2/3] rounded-xl overflow-hidden shadow-2xl border border-white/10 group">
              <img 
                src={getValidImageUrl(drama.posterUrl)} 
                alt={drama.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_POSTER;
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <button
                  onClick={() => drama.episodes[0] && onSelectEpisode(drama.episodes[0], drama.title)}
                  className="w-full py-2.5 bg-[#e50914] hover:bg-[#c20812] text-white rounded-lg font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-white" /> Play First Ep
                </button>
              </div>
            </div>

            {/* Meta tags */}
            <div className="bg-[#181b28] p-4 rounded-xl border border-white/5 space-y-2.5 text-xs">
              <div className="flex items-center justify-between text-gray-300">
                <span className="text-gray-400">Rating</span>
                <span className="flex items-center gap-1 font-extrabold text-[#e50914]">
                  <Star className="w-3.5 h-3.5 fill-[#e50914]" /> {drama.rating} / 10
                </span>
              </div>
              <div className="flex items-center justify-between text-gray-300">
                <span className="text-gray-400">Release Year</span>
                <span className="font-mono font-bold text-white flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-gray-400" /> {drama.year}
                </span>
              </div>
              <div className="flex items-center justify-between text-gray-300">
                <span className="text-gray-400">Status</span>
                <span className="text-emerald-400 font-bold flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> {drama.status}
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Synopsis & Episodes */}
          <div className="md:col-span-8 space-y-6">
            {/* Synopsis */}
            <div className="space-y-2">
              <h3 className="text-xs font-mono font-bold tracking-widest text-gray-400 uppercase">
                SYNOPSIS
              </h3>
              <p className="text-sm sm:text-base text-gray-200 leading-relaxed font-sans bg-[#161824]/50 p-4 rounded-xl border border-white/5">
                {drama.synopsis}
              </p>
            </div>

            {/* Genres */}
            <div className="flex flex-wrap gap-2">
              {drama.genres.map((g) => (
                <span 
                  key={g}
                  className="px-3 py-1 rounded-full bg-[#1e2233] text-gray-300 text-xs font-medium border border-white/5"
                >
                  #{g}
                </span>
              ))}
            </div>

            {/* Episodes List */}
            <div className="space-y-3 pt-2 border-t border-white/10">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clapperboard className="w-4 h-4 text-[#e50914]" />
                  <h3 className="text-xs font-mono font-black tracking-widest text-white uppercase">
                    SELECT EPISODE & ACTIVE STREAM LINKS
                  </h3>
                </div>
                <span className="text-[11px] font-mono text-[#e50914] bg-[#e50914]/10 px-2.5 py-0.5 rounded-full font-bold">
                  {drama.episodes.length} Elements Found
                </span>
              </div>

              <div className="space-y-2.5 max-h-[300px] overflow-y-auto pr-1">
                {drama.episodes.length === 0 ? (
                  <div className="p-6 bg-[#161824] rounded-xl text-center text-gray-400 text-xs font-mono">
                    No streaming links attached yet. Go to + ADD DRAMA to attach custom links.
                  </div>
                ) : (
                  drama.episodes.map((ep) => (
                    <div 
                      key={ep.id}
                      className="p-3.5 rounded-xl bg-[#171a27] hover:bg-[#1d2133] border border-white/10 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                    >
                      <div className="min-w-0">
                        <span className="text-sm font-bold text-white block truncate">
                          {ep.title}
                        </span>
                        <span className="text-[11px] font-mono text-gray-400">
                          Added: {ep.addedDate}
                        </span>
                      </div>

                      <div className="flex items-center gap-2.5 shrink-0">
                        <button
                          onClick={() => handleCopy(ep.url, ep.id)}
                          className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/15 text-gray-300 hover:text-white border border-white/10 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          {copiedId === ep.id ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-400" /> Copied
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" /> Copy Link
                            </>
                          )}
                        </button>

                        <button
                          onClick={() => onSelectEpisode(ep, drama.title)}
                          className="px-4 py-1.5 rounded-lg bg-[#e50914] hover:bg-[#c90712] text-white font-bold text-xs flex items-center gap-1.5 shadow-md shadow-[#e50914]/20 transition-all cursor-pointer group"
                        >
                          Watch Link <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </button>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
