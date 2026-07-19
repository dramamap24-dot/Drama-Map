import React from 'react';
import { X, Bell, ShieldCheck, TrendingUp, Sparkles, Check } from 'lucide-react';
import { NotificationItem } from '../types';

interface NotificationsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
}

export const NotificationsDrawer: React.FC<NotificationsDrawerProps> = ({
  isOpen,
  onClose,
  notifications,
  onMarkAllRead
}) => {
  if (!isOpen) return null;

  const getIcon = (type: NotificationItem['type']) => {
    switch (type) {
      case 'episode':
        return <Sparkles className="w-4 h-4 text-[#e50914]" />;
      case 'trending':
        return <TrendingUp className="w-4 h-4 text-orange-400" />;
      case 'security':
        return <ShieldCheck className="w-4 h-4 text-emerald-400" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-xs transition-opacity" 
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#12141c] border-l border-white/10 shadow-2xl flex flex-col">
          {/* Drawer Header */}
          <div className="p-6 border-b border-white/10 flex items-center justify-between bg-[#161923]">
            <div className="flex items-center gap-2.5">
              <Bell className="w-5 h-5 text-[#e50914]" />
              <h2 className="text-lg font-black tracking-wider text-white uppercase">
                NOTIFICATIONS
              </h2>
            </div>
            
            <div className="flex items-center gap-3">
              <button
                onClick={onMarkAllRead}
                className="text-xs font-semibold text-gray-400 hover:text-white flex items-center gap-1 transition-colors cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                Mark read
              </button>
              <button
                onClick={onClose}
                className="p-1.5 text-gray-400 hover:text-white rounded-full hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Drawer Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {notifications.length === 0 ? (
              <div className="text-center py-12 text-gray-500 font-mono text-sm">
                No new notifications.
              </div>
            ) : (
              notifications.map((notif) => (
                <div
                  key={notif.id}
                  className={`p-4 rounded-xl border transition-all ${
                    !notif.read 
                      ? 'bg-[#1c1f2e] border-[#e50914]/40 shadow-lg shadow-[#e50914]/5' 
                      : 'bg-[#161824]/60 border-white/5 opacity-80'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-black/40 border border-white/5 mt-0.5">
                      {getIcon(notif.type)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-extrabold text-white uppercase tracking-wider">
                          {notif.title}
                        </span>
                        <span className="text-[11px] font-mono text-gray-400">
                          {notif.time}
                        </span>
                      </div>
                      <p className="text-sm text-gray-300 leading-relaxed font-sans">
                        {notif.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Drawer Footer */}
          <div className="p-4 border-t border-white/10 bg-[#0e1017] text-center">
            <span className="text-[11px] font-mono text-gray-500 tracking-wider">
              UPDATES ON YOUR FAVORITE ASIAN DRAMAS
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
