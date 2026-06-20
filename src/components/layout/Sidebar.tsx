import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  Bot,
  CheckSquare,
  FileText,
  Wrench,
  User,
  Zap,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const iconMap = {
  LayoutDashboard,
  Bot,
  CheckSquare,
  FileText,
  Wrench,
  User,
};

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: 'LayoutDashboard' as const, path: '/os/dashboard' },
  { id: 'assistant', label: 'AI Assistant', icon: 'Bot' as const, path: '/os/assistant' },
  { id: 'productivity', label: 'Productivity', icon: 'CheckSquare' as const, path: '/os/productivity' },
  { id: 'documents', label: 'Documents', icon: 'FileText' as const, path: '/os/documents' },
  { id: 'utilities', label: 'Utilities', icon: 'Wrench' as const, path: '/os/utilities' },
  { id: 'profile', label: 'Profile', icon: 'User' as const, path: '/os/profile' },
];

interface SidebarProps {
  collapsed: boolean;
  onToggle: () => void;
}

export function Sidebar({ collapsed, onToggle }: SidebarProps) {
  return (
    <motion.aside
      className={cn(
        'fixed left-0 top-0 h-full z-40 glass-strong flex flex-col transition-all duration-300',
        collapsed ? 'w-[72px]' : 'w-[260px]',
      )}
      initial={false}
      animate={{ width: collapsed ? 72 : 260 }}
    >
      <div className="flex items-center gap-3 px-4 py-5 border-b border-cyan-500/10">
        <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center glow-cyan">
          <Zap className="w-5 h-5 text-white" />
        </div>
        {!collapsed && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="overflow-hidden">
            <h1 className="font-display text-sm font-bold gradient-text whitespace-nowrap">JARVIS</h1>
            <p className="text-[10px] text-gray-500 tracking-widest uppercase">Web OS v1.0</p>
          </motion.div>
        )}
      </div>

      <nav className="flex-1 py-4 px-3 space-y-1">
        {navItems.map((item) => {
          const Icon = iconMap[item.icon];
          return (
            <NavLink
              key={item.id}
              to={item.path}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200',
                  isActive
                    ? 'bg-gradient-to-r from-cyan-500/20 to-purple-500/10 text-cyan-400 border border-cyan-500/20'
                    : 'text-gray-400 hover:text-gray-200 hover:bg-white/5',
                )
              }
            >
              <Icon className="w-5 h-5 flex-shrink-0" />
              {!collapsed && <span className="whitespace-nowrap">{item.label}</span>}
            </NavLink>
          );
        })}
      </nav>

      <button
        onClick={onToggle}
        className="mx-3 mb-4 flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-gray-500 hover:text-cyan-400 hover:bg-white/5 transition-all text-sm"
      >
        {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
        {!collapsed && <span>Collapse</span>}
      </button>
    </motion.aside>
  );
}
