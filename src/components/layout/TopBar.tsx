import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Bell,
  Mic,
  MicOff,
  Command,
  X,
  FileText,
  CheckSquare,
  StickyNote,
  MessageSquare,
} from 'lucide-react';
import { useApp } from '@/store/AppContext';
import { useDebounce } from '@/hooks/useLocalStorage';
import { useSpeechRecognition } from '@/hooks/useSpeechRecognition';
import { searchWorkspace, searchTypeLabels, searchTypeColors } from '@/lib/search';
import { formatRelativeTime } from '@/lib/utils';
import { cn } from '@/lib/utils';

interface TopBarProps {
  sidebarCollapsed: boolean;
}

export function TopBar({ sidebarCollapsed }: TopBarProps) {
  const { state, markNotificationRead, markAllNotificationsRead } = useApp();
  const navigate = useNavigate();
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [notifOpen, setNotifOpen] = useState(false);
  const debouncedQuery = useDebounce(searchQuery, 200);
  const searchRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  const { isListening, transcript, interimTranscript, isSupported, startListening, stopListening, resetTranscript } =
    useSpeechRecognition();

  const results = searchWorkspace(debouncedQuery, state);
  const unreadCount = state.notifications.filter((n) => !n.read).length;

  useEffect(() => {
    if (transcript && !isListening) {
      setSearchQuery(transcript);
      setSearchOpen(true);
      resetTranscript();
    }
  }, [transcript, isListening, resetTranscript]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === 'Escape') {
        setSearchOpen(false);
        setNotifOpen(false);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) setSearchOpen(false);
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setNotifOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const typeIcons = {
    task: CheckSquare,
    note: StickyNote,
    document: FileText,
    chat: MessageSquare,
  };

  return (
    <header
      className={cn(
        'fixed top-0 right-0 z-30 h-16 glass-strong border-b border-cyan-500/10 flex items-center justify-between px-6 transition-all duration-300',
        sidebarCollapsed ? 'left-[72px]' : 'left-[260px]',
      )}
    >
      <div ref={searchRef} className="relative flex-1 max-w-xl">
        <div
          className="flex items-center gap-3 glass rounded-xl px-4 py-2 cursor-pointer hover:border-cyan-500/20 transition-all"
          onClick={() => setSearchOpen(true)}
        >
          <Search className="w-4 h-4 text-gray-500" />
          <span className="text-sm text-gray-500 flex-1">Smart search across workspace...</span>
          <kbd className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white/5 text-[10px] text-gray-500 border border-white/10">
            <Command className="w-3 h-3" />K
          </kbd>
        </div>

        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="absolute top-full left-0 right-0 mt-2 glass-strong rounded-2xl shadow-2xl shadow-black/50 overflow-hidden"
            >
              <div className="flex items-center gap-3 px-4 py-3 border-b border-cyan-500/10">
                <Search className="w-4 h-4 text-cyan-400" />
                <input
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search tasks, notes, documents, chats..."
                  className="flex-1 bg-transparent text-sm text-gray-200 outline-none placeholder:text-gray-500"
                />
                {isSupported && (
                  <button
                    onClick={isListening ? stopListening : startListening}
                    className={cn(
                      'p-1.5 rounded-lg transition-all',
                      isListening ? 'bg-red-500/20 text-red-400 animate-pulse' : 'hover:bg-white/5 text-gray-400',
                    )}
                  >
                    {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                  </button>
                )}
                <button onClick={() => setSearchOpen(false)} className="p-1 hover:bg-white/5 rounded-lg">
                  <X className="w-4 h-4 text-gray-500" />
                </button>
              </div>
              {(interimTranscript || isListening) && (
                <div className="px-4 py-2 text-xs text-cyan-400 border-b border-cyan-500/10">
                  {isListening ? '🎙️ Listening...' : ''} {interimTranscript}
                </div>
              )}
              <div className="max-h-80 overflow-y-auto">
                {debouncedQuery && results.length === 0 && (
                  <p className="px-4 py-8 text-center text-sm text-gray-500">No results found</p>
                )}
                {results.map((result) => {
                  const Icon = typeIcons[result.type];
                  return (
                    <button
                      key={`${result.type}-${result.id}`}
                      onClick={() => {
                        navigate(result.path);
                        setSearchOpen(false);
                        setSearchQuery('');
                      }}
                      className="w-full flex items-start gap-3 px-4 py-3 hover:bg-white/5 transition-all text-left"
                    >
                      <Icon className="w-4 h-4 text-gray-500 mt-0.5 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-gray-200 truncate">{result.title}</span>
                          <span className={cn('text-[10px] px-1.5 py-0.5 rounded', searchTypeColors[result.type])}>
                            {searchTypeLabels[result.type]}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 truncate mt-0.5">{result.snippet}</p>
                      </div>
                    </button>
                  );
                })}
                {!debouncedQuery && (
                  <div className="px-4 py-6 text-center text-xs text-gray-500">
                    Type to search or use voice input • Press Esc to close
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-3 ml-4">
        <div className="hidden md:flex items-center gap-2 text-xs text-gray-500">
          <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-glow" />
          <span>Systems Online</span>
        </div>

        <div ref={notifRef} className="relative">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="relative p-2 rounded-xl hover:bg-white/5 transition-all"
          >
            <Bell className="w-5 h-5 text-gray-400" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full bg-cyan-500 text-[10px] font-bold text-white flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>

          <AnimatePresence>
            {notifOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute top-full right-0 mt-2 w-80 glass-strong rounded-2xl shadow-2xl overflow-hidden"
              >
                <div className="flex items-center justify-between px-4 py-3 border-b border-cyan-500/10">
                  <span className="text-sm font-semibold">Notifications</span>
                  {unreadCount > 0 && (
                    <button onClick={markAllNotificationsRead} className="text-xs text-cyan-400 hover:underline">
                      Mark all read
                    </button>
                  )}
                </div>
                <div className="max-h-72 overflow-y-auto">
                  {state.notifications.map((notif) => (
                    <button
                      key={notif.id}
                      onClick={() => markNotificationRead(notif.id)}
                      className={cn(
                        'w-full text-left px-4 py-3 border-b border-white/5 hover:bg-white/5 transition-all',
                        !notif.read && 'bg-cyan-500/5',
                      )}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium text-gray-200">{notif.title}</span>
                        {!notif.read && <div className="w-1.5 h-1.5 rounded-full bg-cyan-400" />}
                      </div>
                      <p className="text-xs text-gray-500 mt-0.5">{notif.message}</p>
                      <p className="text-[10px] text-gray-600 mt-1">{formatRelativeTime(notif.timestamp)}</p>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <button
          onClick={() => navigate('/os/profile')}
          className="flex items-center gap-2 p-1.5 rounded-xl hover:bg-white/5 transition-all"
        >
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center text-xs font-bold text-white">
            {state.profile.avatar}
          </div>
        </button>
      </div>
    </header>
  );
}
