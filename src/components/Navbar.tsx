import React from 'react';
import { Compass, Search, Film, Bookmark, Bell, Menu, Plus } from 'lucide-react';
import { ActiveTab } from '../types';
import { Logo } from './Logo';

interface NavbarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  watchlistCount: number;
  unreadNotificationsCount: number;
  onToggleNotifications: () => void;
  onOpenSidebar: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  watchlistCount,
  unreadNotificationsCount,
  onToggleNotifications,
  onOpenSidebar
}) => {
  return (
    <>
      <header className="sticky top-0 z-40 bg-[#0a0b0e]/90 backdrop-blur-md border-b border-white/10 px-4 md:px-8 py-3.5 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left section: Menu & Brand Logo */}
        <div className="flex items-center gap-3">
          <button
            onClick={onOpenSidebar}
            className="p-2 text-gray-300 hover:text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer mr-1"
            title="Open Navigation Menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <Logo size="md" onClick={() => setActiveTab('discover')} />
        </div>

        {/* Navigation Tabs */}
        <nav className="hidden md:flex items-center gap-1 bg-[#14161c] p-1 rounded-full border border-white/5">
          <button
            onClick={() => setActiveTab('discover')}
            className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wide transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'discover'
                ? 'bg-[#e50914] text-white shadow-md shadow-[#e50914]/20'
                : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            DISCOVER
          </button>

          <button
            onClick={() => setActiveTab('search')}
            className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wide transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'search'
                ? 'bg-[#e50914] text-white shadow-md shadow-[#e50914]/20'
                : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
            }`}
          >
            <Search className="w-3.5 h-3.5" />
            SEARCH
          </button>

          <button
            onClick={() => setActiveTab('all')}
            className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wide transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'all'
                ? 'bg-[#e50914] text-white shadow-md shadow-[#e50914]/20'
                : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
            }`}
          >
            <Film className="w-3.5 h-3.5" />
            ALL DRAMA
          </button>

          <button
            onClick={() => setActiveTab('library')}
            className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-wide transition-all flex items-center gap-2 cursor-pointer relative ${
              activeTab === 'library'
                ? 'bg-[#e50914] text-white shadow-md shadow-[#e50914]/20'
                : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
            }`}
          >
            <Bookmark className="w-3.5 h-3.5" />
            LIBRARY
            {watchlistCount > 0 && (
              <span className={`px-1.5 py-0.2 rounded-full text-[10px] font-black ml-0.5 ${
                activeTab === 'library' ? 'bg-white text-[#e50914]' : 'bg-[#e50914] text-white'
              }`}>
                {watchlistCount}
              </span>
            )}
          </button>
        </nav>

        {/* Right Action Icons */}
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setActiveTab('search')}
            className="md:hidden text-gray-300 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
            title="Search"
          >
            <Search className="w-5 h-5" />
          </button>

          <button
            onClick={onToggleNotifications}
            className="text-gray-300 hover:text-white p-2.5 rounded-full hover:bg-white/10 transition-colors relative cursor-pointer"
            title="Notifications"
          >
            <Bell className="w-5 h-5" />
            {unreadNotificationsCount > 0 && (
              <span className="absolute top-2 right-2 w-2 h-2 bg-[#e50914] rounded-full animate-pulse ring-2 ring-[#0a0b0e]" />
            )}
          </button>
        </div>
      </div>
      </header>

      {/* Fixed Bottom Navigation Bar for Mobile & Tablet */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#0a0b0e]/95 backdrop-blur-xl border-t border-white/10 px-2 py-2 flex items-center justify-around shadow-[0_-10px_30px_rgba(0,0,0,0.9)]">
        <button
          onClick={() => setActiveTab('discover')}
          className={`flex flex-col items-center justify-center gap-1 py-1 px-3 rounded-lg transition-all cursor-pointer ${
            activeTab === 'discover' ? 'text-[#e50914] scale-105 font-black' : 'text-gray-400 hover:text-gray-200 font-bold'
          }`}
        >
          <Compass className="w-5 h-5" />
          <span className="text-[10px] tracking-wider uppercase">DISCOVER</span>
        </button>

        <button
          onClick={() => setActiveTab('search')}
          className={`flex flex-col items-center justify-center gap-1 py-1 px-3 rounded-lg transition-all cursor-pointer ${
            activeTab === 'search' ? 'text-[#e50914] scale-105 font-black' : 'text-gray-400 hover:text-gray-200 font-bold'
          }`}
        >
          <Search className="w-5 h-5" />
          <span className="text-[10px] tracking-wider uppercase">SEARCH</span>
        </button>

        <button
          onClick={() => setActiveTab('all')}
          className={`flex flex-col items-center justify-center gap-1 py-1 px-3 rounded-lg transition-all cursor-pointer ${
            activeTab === 'all' ? 'text-[#e50914] scale-105 font-black' : 'text-gray-400 hover:text-gray-200 font-bold'
          }`}
        >
          <Film className="w-5 h-5" />
          <span className="text-[10px] tracking-wider uppercase">ALL DRAMA</span>
        </button>

        <button
          onClick={() => setActiveTab('library')}
          className={`flex flex-col items-center justify-center gap-1 py-1 px-3 rounded-lg transition-all cursor-pointer relative ${
            activeTab === 'library' ? 'text-[#e50914] scale-105 font-black' : 'text-gray-400 hover:text-gray-200 font-bold'
          }`}
        >
          <div className="relative">
            <Bookmark className="w-5 h-5" />
            {watchlistCount > 0 && (
              <span className="absolute -top-1 -right-2.5 min-w-[16px] h-[16px] px-1 bg-[#e50914] text-white rounded-full flex items-center justify-center text-[9px] font-black shadow-sm ring-1 ring-[#0a0b0e]">
                {watchlistCount}
              </span>
            )}
          </div>
          <span className="text-[10px] tracking-wider uppercase">LIBRARY</span>
        </button>
      </nav>
    </>
  );
};
