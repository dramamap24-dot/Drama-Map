import React from 'react';
import { X, ExternalLink, Film, ShieldAlert } from 'lucide-react';
import { EpisodeLink } from '../types';

interface StreamPlayerModalProps {
  isOpen: boolean;
  onClose: () => void;
  episode: EpisodeLink | null;
  dramaTitle: string;
}

export const StreamPlayerModal: React.FC<StreamPlayerModalProps> = ({
  isOpen,
  onClose,
  episode,
  dramaTitle
}) => {
  if (!isOpen || !episode) return null;

  // Check if YouTube embeddable
  const getEmbedUrl = (url: string) => {
    if (url.includes('youtube.com/watch?v=')) {
      const videoId = url.split('v=')[1]?.split('&')[0];
      return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`;
    }
    if (url.includes('youtu.be/')) {
      const videoId = url.split('youtu.be/')[1]?.split('?')[0];
      return `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1`;
    }
    if (url.includes('drive.google.com/file/d/')) {
      const fileId = url.split('/d/')[1]?.split('/')[0];
      return `https://drive.google.com/file/d/${fileId}/preview`;
    }
    return url;
  };

  const embedUrl = getEmbedUrl(episode.url);
  const isEmbeddable = embedUrl.includes('youtube') || embedUrl.includes('drive.google.com') || embedUrl.endsWith('.mp4');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 overflow-y-auto">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="fixed inset-0 bg-black/85 backdrop-blur-md transition-opacity"
      />

      <div className="relative w-full max-w-5xl bg-[#0f1118] rounded-2xl border border-white/15 shadow-2xl overflow-hidden z-10 flex flex-col">
        {/* Header */}
        <div className="p-4 md:p-5 bg-[#161924] border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2 rounded-lg bg-[#e50914]/20 text-[#e50914]">
              <Film className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-[11px] font-mono tracking-widest uppercase text-[#e50914] font-bold block">
                {dramaTitle}
              </span>
              <h3 className="text-base md:text-lg font-bold text-white truncate">
                {episode.title}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={episode.url}
              target="_blank"
              rel="noreferrer"
              className="px-3 py-1.5 bg-white/10 hover:bg-white/20 text-gray-200 hover:text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
            >
              Open external <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Video Stage / Viewer */}
        <div className="relative aspect-video w-full bg-black flex items-center justify-center overflow-hidden">
          {isEmbeddable ? (
            <iframe
              src={embedUrl}
              title={episode.title}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <div className="p-8 text-center max-w-md mx-auto space-y-4">
              <ShieldAlert className="w-12 h-12 text-[#e50914] mx-auto animate-bounce" />
              <h4 className="text-lg font-bold text-white">Direct Stream Preview Restricted</h4>
              <p className="text-sm text-gray-400 leading-relaxed">
                This custom host link ({new URL(episode.url).hostname}) requires browser tab opening to prevent iframe security blocking.
              </p>
              <a
                href={episode.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#e50914] hover:bg-[#c40812] text-white rounded-xl font-bold text-sm shadow-lg shadow-[#e50914]/30 transition-all"
              >
                Launch Stream in New Tab <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          )}
        </div>

        {/* Footer info */}
        <div className="p-4 bg-[#12141d] border-t border-white/5 flex items-center justify-between text-xs text-gray-400">
          <span className="font-mono">HOST URL: {episode.url.length > 50 ? episode.url.slice(0, 50) + '...' : episode.url}</span>
          <span>Added: {episode.addedDate}</span>
        </div>
      </div>
    </div>
  );
};
