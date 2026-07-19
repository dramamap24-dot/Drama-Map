/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { DiscoverView } from './components/DiscoverView';
import { SearchView } from './components/SearchView';
import { AddDramaView } from './components/AddDramaView';
import { LibraryView } from './components/LibraryView';
import { AllDramasView } from './components/AllDramasView';
import { DramaModal } from './components/DramaModal';
import { StreamPlayerModal } from './components/StreamPlayerModal';
import { NotificationsDrawer } from './components/NotificationsDrawer';
import { SideNavigationDrawer } from './components/SideNavigationDrawer';
import { PasswordModal } from './components/PasswordModal';
import { INITIAL_DRAMAS, INITIAL_NOTIFICATIONS } from './data/initialData';
import { Drama, EpisodeLink, ActiveTab, NotificationItem } from './types';

export default function App() {
  // Main state with localStorage persistence
  const [dramas, setDramas] = useState<Drama[]>(() => {
    const saved = localStorage.getItem('dramamap_dramas');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_DRAMAS;
  });

  const [watchlistIds, setWatchlistIds] = useState<string[]>(() => {
    const saved = localStorage.getItem('dramamap_watchlist');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return ['queen-of-tears']; // Pre-seeded watchlist item matching video
  });

  const [notifications, setNotifications] = useState<NotificationItem[]>(() => {
    const saved = localStorage.getItem('dramamap_notifs');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error(e); }
    }
    return INITIAL_NOTIFICATIONS;
  });

  // Navigation state
  const [activeTab, setActiveTab] = useState<ActiveTab>('discover');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  // Overlays / Modals state
  const [selectedDrama, setSelectedDrama] = useState<Drama | null>(null);
  const [activeStreamEpisode, setActiveStreamEpisode] = useState<{ ep: EpisodeLink; dramaTitle: string } | null>(null);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Handlers
  const handleSelectTab = (tab: ActiveTab) => {
    if (tab === 'add' && !isAuthenticated) {
      setIsAuthModalOpen(true);
    } else {
      setActiveTab(tab);
    }
  };

  const handleAuthSuccess = () => {
    setIsAuthenticated(true);
    setIsAuthModalOpen(false);
    setActiveTab('add');
  };

  // Sync state to localStorage
  useEffect(() => {
    localStorage.setItem('dramamap_dramas', JSON.stringify(dramas));
  }, [dramas]);

  useEffect(() => {
    localStorage.setItem('dramamap_watchlist', JSON.stringify(watchlistIds));
  }, [watchlistIds]);

  useEffect(() => {
    localStorage.setItem('dramamap_notifs', JSON.stringify(notifications));
  }, [notifications]);

  // Handlers
  const handleToggleWatchlist = (dramaId: string) => {
    setWatchlistIds((prev) => 
      prev.includes(dramaId) 
        ? prev.filter(id => id !== dramaId) 
        : [...prev, dramaId]
    );
  };

  const handleAddDrama = (newDrama: Drama) => {
    setDramas((prev) => [newDrama, ...prev]);
    setSelectedDrama(newDrama); // Open detailed view of newly registered drama
  };

  const handleSelectEpisode = (ep: EpisodeLink, dramaTitle: string) => {
    setActiveStreamEpisode({ ep, dramaTitle });
  };

  const handleMarkAllNotificationsRead = () => {
    setNotifications((prev) => prev.map(n => ({ ...n, read: true })));
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="min-h-screen bg-[#0a0b0e] text-gray-100 flex flex-col font-sans selection:bg-[#e50914] selection:text-white relative">
      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={handleSelectTab}
        watchlistCount={watchlistIds.length}
        unreadNotificationsCount={unreadCount}
        onToggleNotifications={() => setIsNotificationsOpen(true)}
        onOpenSidebar={() => setIsSidebarOpen(true)}
      />

      {/* Main Content Stage */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 md:px-8 pt-6 pb-24 md:pb-12">
        {activeTab === 'discover' && (
          <DiscoverView
            dramas={dramas}
            watchlist={watchlistIds}
            onToggleWatchlist={handleToggleWatchlist}
            onSelectDrama={setSelectedDrama}
            onGoToSearch={() => setActiveTab('search')}
          />
        )}

        {activeTab === 'search' && (
          <SearchView
            dramas={dramas}
            onSelectDrama={setSelectedDrama}
          />
        )}

        {activeTab === 'all' && (
          <AllDramasView
            dramas={dramas}
            onSelectDrama={setSelectedDrama}
          />
        )}

        {activeTab === 'add' && (
          <AddDramaView
            onAddDrama={handleAddDrama}
            onCancel={() => setActiveTab('discover')}
          />
        )}

        {activeTab === 'library' && (
          <LibraryView
            dramas={dramas}
            watchlistIds={watchlistIds}
            onRemoveFromWatchlist={handleToggleWatchlist}
            onSelectDrama={setSelectedDrama}
            onGoToSearch={() => setActiveTab('search')}
            onGoToDiscover={() => setActiveTab('discover')}
          />
        )}
      </main>

      {/* Overlays / Modals */}
      <DramaModal
        drama={selectedDrama}
        onClose={() => setSelectedDrama(null)}
        onSelectEpisode={handleSelectEpisode}
      />

      <StreamPlayerModal
        isOpen={Boolean(activeStreamEpisode)}
        episode={activeStreamEpisode?.ep || null}
        dramaTitle={activeStreamEpisode?.dramaTitle || ''}
        onClose={() => setActiveStreamEpisode(null)}
      />

      <NotificationsDrawer
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        notifications={notifications}
        onMarkAllRead={handleMarkAllNotificationsRead}
      />

      <SideNavigationDrawer
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
      />

      <PasswordModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onSuccess={handleAuthSuccess}
      />

    </div>
  );
}
