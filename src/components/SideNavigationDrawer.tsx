import React from 'react';
import { X, Compass, Bookmark, Film, Plus } from 'lucide-react';
import { ActiveTab } from '../types';
import { Logo } from './Logo';

interface SideNavigationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
}

export const SideNavigationDrawer: React.FC<SideNavigationDrawerProps> = ({
  isOpen,
  onClose,
  activeTab,
  onSelectTab
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/75 backdrop-blur-xs transition-opacity animate-in fade-in duration-200"
      />

      {/* Drawer Container */}
      <div className="fixed inset-y-0 left-0 max-w-full flex">
        <div className="w-80 max-w-[85vw] bg-[#0c0d13] border-r border-white/10 shadow-2xl flex flex-col justify-between animate-in slide-in-from-left duration-250">
          <div>
            {/* Drawer Header */}
            <div className="p-5 border-b border-white/10 flex items-center justify-between bg-[#12141d]">
              <Logo
                size="md"
                onClick={() => {
                  onSelectTab('discover');
                  onClose();
                }}
              />

              <button
                onClick={onClose}
                className="p-1.5 text-gray-400 hover:text-white rounded-full hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation Groups */}
            <div className="p-5 space-y-7">
              {/* Group 1: Premium Experience */}
              <div className="space-y-2.5">
                <span className="text-[10px] font-mono tracking-widest text-gray-500 font-black uppercase px-3">
                  PREMIUM EXPERIENCE
                </span>
                <div className="space-y-1.5">
                  <button
                    onClick={() => {
                      onSelectTab('discover');
                      onClose();
                    }}
                    className={`w-full px-4 py-3 rounded-xl text-xs font-bold tracking-wider uppercase transition-all flex items-center gap-3 cursor-pointer select-none ${
                      activeTab === 'discover'
                        ? 'bg-[#181014] text-[#e50914] border border-[#e50914]/40 shadow-lg shadow-[#e50914]/10'
                        : 'text-gray-300 hover:text-white hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    <Compass className="w-4 h-4 text-[#e50914]" />
                    DISCOVER
                  </button>

                  <button
                    onClick={() => {
                      onSelectTab('library');
                      onClose();
                    }}
                    className={`w-full px-4 py-3 rounded-xl text-xs font-bold tracking-wider uppercase transition-all flex items-center gap-3 cursor-pointer select-none ${
                      activeTab === 'library'
                        ? 'bg-[#181014] text-[#e50914] border border-[#e50914]/40 shadow-lg shadow-[#e50914]/10'
                        : 'text-gray-300 hover:text-white hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    <Bookmark className="w-4 h-4 text-gray-400" />
                    LIBRARY
                  </button>

                  <button
                    onClick={() => {
                      onSelectTab('all');
                      onClose();
                    }}
                    className={`w-full px-4 py-3 rounded-xl text-xs font-bold tracking-wider uppercase transition-all flex items-center gap-3 cursor-pointer select-none ${
                      activeTab === 'all'
                        ? 'bg-[#181014] text-[#e50914] border border-[#e50914]/40 shadow-lg shadow-[#e50914]/10'
                        : 'text-gray-300 hover:text-white hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    <Film className="w-4 h-4 text-gray-400" />
                    ALL DRAMA
                  </button>

                  <button
                    onClick={() => {
                      onSelectTab('add');
                      onClose();
                    }}
                    className={`w-full px-4 py-3 rounded-xl text-xs font-bold tracking-wider uppercase transition-all flex items-center gap-3 cursor-pointer select-none ${
                      activeTab === 'add'
                        ? 'bg-[#181014] text-[#e50914] border border-[#e50914]/40 shadow-lg shadow-[#e50914]/10'
                        : 'text-gray-300 hover:text-white hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    <Plus className="w-4 h-4 text-gray-400" />
                    ADD DRAMA
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Drawer Footer matching video */}
          <div className="p-5 border-t border-white/10 bg-[#08090d] text-[11px] font-mono text-gray-500 space-y-1">
            <div className="text-gray-400 font-bold">© 2026 Drama Map</div>
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse block" />
              Build v1.0.4 Active
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
