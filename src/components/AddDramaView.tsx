import React, { useState } from 'react';
import { Plus, Trash2, Link, Film, CheckCircle2, AlertCircle } from 'lucide-react';
import { Drama, DramaCategory, DramaStatus, EpisodeLink } from '../types';

interface AddDramaViewProps {
  onAddDrama: (newDrama: Drama) => void;
  onCancel: () => void;
}

export const AddDramaView: React.FC<AddDramaViewProps> = ({ onAddDrama, onCancel }) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<DramaCategory>('Korean');
  const [year, setYear] = useState(2024);
  const [status, setStatus] = useState<DramaStatus>('Completed');
  const [rating, setRating] = useState(8.5);
  const [posterUrl, setPosterUrl] = useState('');
  const [fileName, setFileName] = useState('');
  const [synopsis, setSynopsis] = useState('');
  const [genresInput, setGenresInput] = useState('Romance, Youth, Drama');

  // Episodes builder table
  const [episodes, setEpisodes] = useState<EpisodeLink[]>([
    {
      id: 'ep-init-1',
      title: 'Episode 1',
      url: '',
      addedDate: new Date().toLocaleDateString()
    }
  ]);

  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const handleAddEpisodeRow = () => {
    const nextNum = episodes.length + 1;
    setEpisodes([
      ...episodes,
      {
        id: `ep-row-${Date.now()}`,
        title: `Episode ${nextNum}`,
        url: '',
        addedDate: new Date().toLocaleDateString()
      }
    ]);
  };

  const handleUpdateEpisode = (index: number, field: 'title' | 'url', val: string) => {
    const updated = [...episodes];
    if (updated[index]) {
      updated[index] = { ...updated[index], [field]: val };
      setEpisodes(updated);
    }
  };

  const handleRemoveEpisode = (id: string) => {
    setEpisodes(episodes.filter((ep) => ep.id !== id));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!title.trim()) {
      setErrorMsg('Drama Title is required.');
      return;
    }

    const finalPosterUrl = posterUrl.trim() || 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800&auto=format&fit=crop';
    const genres = genresInput
      .split(',')
      .map((g) => g.trim())
      .filter((g) => g.length > 0);

    const newDrama: Drama = {
      id: `custom-${Date.now()}`,
      title: title.trim(),
      category,
      year: Number(year) || 2024,
      status,
      rating: Number(rating) || 8.0,
      posterUrl: finalPosterUrl,
      bannerUrl: finalPosterUrl,
      synopsis: synopsis.trim() || 'Detailed overview about corporate conflicts and blossoming romance...',
      genres: genres.length > 0 ? genres : ['Drama'],
      episodes: episodes.filter(ep => ep.url.trim().length > 0)
    };

    onAddDrama(newDrama);
    setSuccessMsg('Successfully saved drama track to database!');
    setTimeout(() => {
      onCancel(); // Switch view
    }, 1200);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-20 animate-in fade-in duration-300">
      {/* Header */}
      <div className="border-b border-white/10 pb-5">
        <h2 className="text-2xl font-black text-white tracking-tight flex items-center gap-3">
          <Film className="w-7 h-7 text-[#e50914]" /> Add Drama Track Manually
        </h2>
        <p className="text-xs font-mono text-gray-400 mt-1">
          Register episodes & multi-platform links (supports Google Drive, YouTube, TeraBox, Mega, or custom stream hosts).
        </p>
      </div>

      {errorMsg && (
        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-sm flex items-center gap-2">
          <AlertCircle className="w-5 h-5 shrink-0" /> {errorMsg}
        </div>
      )}

      {successMsg && (
        <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-sm flex items-center gap-2 font-bold animate-pulse">
          <CheckCircle2 className="w-5 h-5 shrink-0" /> {successMsg}
        </div>
      )}

      {/* Main Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-[#12141d] p-6 sm:p-8 rounded-2xl border border-white/10 shadow-2xl">
          {/* Drama Title */}
          <div className="space-y-2">
            <label className="text-xs font-mono font-bold text-gray-300 block">
              Drama Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Queen of Tears"
              className="w-full bg-[#181c2b] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#e50914] transition-colors"
            />
          </div>

          {/* Origin / Category */}
          <div className="space-y-2">
            <label className="text-xs font-mono font-bold text-gray-300 block">
              Origin / Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as DramaCategory)}
              className="w-full bg-[#181c2b] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#e50914] transition-colors cursor-pointer"
            >
              <option value="Korean">Korean Drama 🇰🇷</option>
              <option value="Chinese">Chinese Drama 🇨🇳</option>
              <option value="Japanese">Japanese Drama 🇯🇵</option>
              <option value="Thai">Thai Drama 🇹🇭</option>
              <option value="Others">Other Category 🌏</option>
            </select>
          </div>

          {/* Release Year */}
          <div className="space-y-2">
            <label className="text-xs font-mono font-bold text-gray-300 block">
              Release Year
            </label>
            <input
              type="number"
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              className="w-full bg-[#181c2b] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#e50914]"
            />
          </div>

          {/* Status */}
          <div className="space-y-2">
            <label className="text-xs font-mono font-bold text-gray-300 block">
              Status
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as DramaStatus)}
              className="w-full bg-[#181c2b] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#e50914] cursor-pointer"
            >
              <option value="Completed">Completed</option>
              <option value="Ongoing">Ongoing</option>
              <option value="Upcoming">Upcoming</option>
            </select>
          </div>

          {/* Rating Slider */}
          <div className="space-y-2 md:col-span-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-mono font-bold text-gray-300">
                Rating (0 - 10)
              </label>
              <span className="font-mono font-black text-[#e50914] text-base">
                {rating}
              </span>
            </div>
            <input
              type="range"
              min="0"
              max="10"
              step="0.1"
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
              className="w-full accent-[#e50914] cursor-pointer"
            />
          </div>

          {/* Poster choose file / url upload */}
          <div className="space-y-3 md:col-span-2">
            <label className="text-xs font-mono font-bold text-gray-300 block">
              Drama Picture / Poster
            </label>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-[#181c2b] p-4 rounded-xl border border-white/5">
              {/* Left Column: Image Preview */}
              <div className="flex flex-col items-center justify-center border border-white/10 rounded-lg p-2 bg-[#12141d] min-h-[140px] relative overflow-hidden group">
                {posterUrl ? (
                  <>
                    <img 
                      src={posterUrl} 
                      alt="Poster Preview" 
                      className="w-full h-full object-cover rounded" 
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=800&auto=format&fit=crop';
                      }}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setPosterUrl('');
                        setFileName('');
                      }}
                      className="absolute top-2 right-2 bg-black/75 hover:bg-red-600 text-white p-1.5 rounded-full transition-colors cursor-pointer"
                      title="Remove Image"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </>
                ) : (
                  <div className="text-center p-3 space-y-2">
                    <Film className="w-8 h-8 text-gray-600 mx-auto" />
                    <span className="text-[10px] font-mono text-gray-500 block">Preview Screen</span>
                  </div>
                )}
              </div>

              {/* Right Column (span-2): Dual Inputs */}
              <div className="sm:col-span-2 flex flex-col justify-center space-y-4">
                {/* Option A: Direct Web Link */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono font-bold tracking-wider text-gray-400 uppercase block">
                    Option A: Paste Web Link
                  </span>
                  <div className="relative">
                    <input
                      type="url"
                      value={posterUrl.startsWith('data:') ? '' : posterUrl}
                      onChange={(e) => {
                        setPosterUrl(e.target.value);
                        setFileName('');
                      }}
                      placeholder="https://example.com/poster.jpg"
                      className="w-full bg-[#12141d] border border-white/10 rounded-lg pl-3 pr-10 py-2.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-[#e50914] font-mono"
                    />
                    <Link className="w-3.5 h-3.5 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2" />
                  </div>
                </div>

                {/* Divider */}
                <div className="relative flex py-1 items-center">
                  <div className="flex-grow border-t border-white/5"></div>
                  <span className="flex-shrink mx-3 text-[9px] font-mono text-gray-500 font-bold uppercase tracking-widest">or</span>
                  <div className="flex-grow border-t border-white/5"></div>
                </div>

                {/* Option B: Upload Local Image File (Saved Forever) */}
                <div className="space-y-1.5">
                  <span className="text-[10px] font-mono font-bold tracking-wider text-gray-400 uppercase block">
                    Option B: Upload Local Image File
                  </span>
                  <div className="flex items-center justify-between gap-3 bg-[#12141d] border border-white/10 rounded-lg p-2.5">
                    <span className="text-[11px] text-gray-400 font-mono truncate max-w-[160px] sm:max-w-[220px]">
                      {fileName || 'No file chosen'}
                    </span>
                    <label className="px-3 py-1.5 bg-[#e50914] hover:bg-[#b80710] text-white rounded-md text-[10px] font-black tracking-wider uppercase cursor-pointer transition-colors shrink-0">
                      Choose File
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          if (file) {
                            setFileName(file.name);
                            const reader = new FileReader();
                            reader.onloadend = () => {
                              if (typeof reader.result === 'string') {
                                setPosterUrl(reader.result);
                              }
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                      />
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Summary / Description */}
          <div className="space-y-2 md:col-span-2">
            <label className="text-xs font-mono font-bold text-gray-300 block">
              Summary / Description
            </label>
            <textarea
              rows={3}
              value={synopsis}
              onChange={(e) => setSynopsis(e.target.value)}
              placeholder="Detailed overview about corporate conflicts and blossoming romance..."
              className="w-full bg-[#181c2b] border border-white/10 rounded-xl p-4 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#e50914]"
            />
          </div>

          {/* Tags / Genres */}
          <div className="space-y-2 md:col-span-2">
            <label className="text-xs font-mono font-bold text-gray-300 block">
              Tags / Genres (comma separated)
            </label>
            <input
              type="text"
              value={genresInput}
              onChange={(e) => setGenresInput(e.target.value)}
              placeholder="Romance, Youth, Family, Drama"
              className="w-full bg-[#181c2b] border border-white/10 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-[#e50914]"
            />
          </div>
        </div>

        {/* Section: Episodes Link Builder */}
        <div className="bg-[#12141d] p-6 sm:p-8 rounded-2xl border border-white/10 shadow-2xl space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-white/10">
            <div>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-[#e50914] text-white font-extrabold mr-2">
                EASY LINK
              </span>
              <span className="text-xs font-mono font-bold text-white tracking-wider">
                EPISODE STREAM/DOWNLOAD LINK (GOOGLE DRIVE, MEGA, YOUTUBE, TERABOX, OR ANY LINK) +
              </span>
              <p className="text-[11px] font-mono text-gray-400 mt-1">
                Paste any stream or web view link. Clicking the link in modal will launch the streaming player seamlessly.
              </p>
            </div>

            <button
              type="button"
              onClick={handleAddEpisodeRow}
              className="px-4 py-2 bg-white/10 hover:bg-white/20 text-[#e50914] hover:text-white rounded-xl font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer shrink-0 border border-white/10"
            >
              <Plus className="w-4 h-4" /> Add Episode Row
            </button>
          </div>

          <div className="space-y-3">
            {episodes.map((ep, idx) => (
              <div 
                key={ep.id}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 p-3.5 rounded-xl bg-[#171a27] border border-white/5"
              >
                <span className="font-mono text-xs text-gray-400 font-bold sm:w-6 shrink-0 text-center">
                  {idx + 1}
                </span>

                <input
                  type="text"
                  value={ep.title}
                  onChange={(e) => handleUpdateEpisode(idx, 'title', e.target.value)}
                  placeholder="Episode Title (e.g. Episode 1: The Gathering Storm)"
                  className="sm:w-1/3 bg-[#1d2133] border border-white/10 rounded-lg px-3 py-2 text-white text-xs font-medium focus:outline-none focus:border-[#e50914]"
                />

                <div className="flex-1 flex items-center gap-2 bg-[#1d2133] border border-white/10 rounded-lg px-3 py-2">
                  <Link className="w-3.5 h-3.5 text-gray-500 shrink-0" />
                  <input
                    type="text"
                    value={ep.url}
                    onChange={(e) => handleUpdateEpisode(idx, 'url', e.target.value)}
                    placeholder="https://drive.google.com/file/d/example-link-1"
                    className="w-full bg-transparent text-white font-mono text-xs focus:outline-none"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => handleRemoveEpisode(ep.id)}
                  disabled={episodes.length === 1}
                  className="p-2 text-gray-400 hover:text-red-400 rounded-lg hover:bg-white/5 transition-colors disabled:opacity-30 cursor-pointer shrink-0 self-end sm:self-auto"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-4 pt-4">
          <button
            type="button"
            onClick={onCancel}
            className="px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 font-bold text-sm transition-colors cursor-pointer"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="px-8 py-3 rounded-xl bg-[#e50914] hover:bg-[#c20812] text-white font-black text-sm shadow-xl shadow-[#e50914]/30 hover:scale-105 active:scale-95 transition-all cursor-pointer"
          >
            Save to Database
          </button>
        </div>
      </form>
    </div>
  );
};
