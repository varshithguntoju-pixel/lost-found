import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, CheckCheck, Compass, ShieldCheck, Key, Sparkles, CheckCircle2 } from 'lucide-react';
import { AppNotification } from '../../types';
import { INITIAL_NOTIFICATIONS } from '../../lib/demoData';
import { formatTimeAgo } from '../../lib/utils';

export const NotificationBell: React.FC = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);
  const menuRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter(n => !n.read).length;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleItemClick = (notification: AppNotification) => {
    setNotifications(prev => prev.map(n => n.id === notification.id ? { ...n, read: true } : n));
    setIsOpen(false);
    if (notification.caseId) {
      navigate(`/investigations/${notification.caseId}`);
    }
  };

  const getNotificationIcon = (type: AppNotification['type']) => {
    switch (type) {
      case 'MATCH':
        return <Compass className="w-4 h-4 text-cyan-400" aria-hidden="true" />;
      case 'VERIFICATION':
        return <ShieldCheck className="w-4 h-4 text-amber-400" aria-hidden="true" />;
      case 'PASS':
        return <Key className="w-4 h-4 text-emerald-400" aria-hidden="true" />;
      default:
        return <Sparkles className="w-4 h-4 text-violet-400" aria-hidden="true" />;
    }
  };

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label={`Notifications menu, ${unreadCount} unread`}
        aria-expanded={isOpen}
        aria-controls="notification-dropdown"
        className="relative p-2 rounded-xl text-slate-300 hover:text-white hover:bg-slate-800/80 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
      >
        <Bell className="w-5 h-5" aria-hidden="true" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-cyan-500 text-white font-mono text-[9px] font-bold flex items-center justify-center animate-pulse">
            {unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <div
          id="notification-dropdown"
          role="region"
          aria-label="Notifications Panel"
          className="absolute right-0 mt-2 w-80 sm:w-96 bg-[#131824] border border-slate-800 rounded-2xl shadow-2xl z-50 overflow-hidden text-slate-100 animate-fade-in"
        >
          <div className="p-3.5 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Bell className="w-4 h-4 text-violet-400" aria-hidden="true" />
              <span className="text-xs font-extrabold text-white">Live Notifications</span>
              {unreadCount > 0 && (
                <span className="px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 text-[9px] font-mono">
                  {unreadCount} new
                </span>
              )}
            </div>
            {unreadCount > 0 && (
              <button
                onClick={handleMarkAllRead}
                className="text-[11px] text-slate-400 hover:text-cyan-400 flex items-center gap-1 transition-colors focus:outline-none focus-visible:ring-1 focus-visible:ring-cyan-500"
              >
                <CheckCheck className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Mark all read</span>
              </button>
            )}
          </div>

          <div className="max-h-80 overflow-y-auto divide-y divide-slate-800/60">
            {notifications.length > 0 ? (
              notifications.map((n) => (
                <div
                  key={n.id}
                  onClick={() => handleItemClick(n)}
                  tabIndex={0}
                  role="button"
                  onKeyDown={(e) => e.key === 'Enter' && handleItemClick(n)}
                  className={`p-3.5 flex items-start gap-3 cursor-pointer transition-colors focus:outline-none focus:bg-slate-800/80 ${
                    n.read ? 'opacity-70 bg-[#131824]' : 'bg-slate-900/90 hover:bg-slate-800/60'
                  }`}
                >
                  <div className="p-2 rounded-lg bg-slate-800 shrink-0">
                    {getNotificationIcon(n.type)}
                  </div>
                  <div className="flex-1 min-w-0 space-y-0.5">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="text-xs font-bold text-white truncate">{n.title}</h4>
                      <span className="text-[10px] font-mono text-slate-500 shrink-0">
                        {formatTimeAgo(n.createdAt)}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-300 leading-snug line-clamp-2">
                      {n.message}
                    </p>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-6 text-center text-xs text-slate-500">No new notifications.</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
