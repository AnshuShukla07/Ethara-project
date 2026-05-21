import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, FolderKanban, CheckSquare,
  Users, LogOut, X, Zap, ChevronRight,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const navItems = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', color: 'text-primary-400' },
  { to: '/projects',  icon: FolderKanban,    label: 'Projects',  color: 'text-fuchsia-400' },
  { to: '/tasks',     icon: CheckSquare,     label: 'Tasks',     color: 'text-cyber-cyan' },
  { to: '/users',     icon: Users,           label: 'Users',     color: 'text-amber-400', adminOnly: true },
];

export default function Sidebar({ open, onClose }) {
  /* ── ALL EXISTING LOGIC UNTOUCHED ── */
  const { user, logout, isAdmin } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/login');
  };

  const filteredNav = navItems.filter((item) => !item.adminOnly || isAdmin);
  /* ── END EXISTING LOGIC ── */

  return (
    <aside
      className={`
        fixed inset-y-0 left-0 z-30 w-64 flex flex-col
        bg-slate-950/70 backdrop-blur-xl border-r border-slate-900/80
        transform transition-transform duration-300 ease-in-out
        lg:relative lg:translate-x-0
        ${open ? 'translate-x-0' : '-translate-x-full'}
      `}
    >
      {/* ── Logo ─────────────────────────────────────────────────────────── */}
      <div className="flex items-center justify-between h-16 px-5 border-b border-slate-900/80 flex-shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-cyber-cyan rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/25">
            <Zap size={14} className="text-white fill-white animate-pulse" />
          </div>
          <span className="font-display font-bold text-white text-lg tracking-tight bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">TaskFlow</span>
        </div>
        <button
          onClick={onClose}
          className="lg:hidden w-7 h-7 flex items-center justify-center rounded-lg text-slate-400 hover:text-white hover:bg-slate-900 transition-all"
        >
          <X size={16} />
        </button>
      </div>

      {/* ── Navigation ───────────────────────────────────────────────────── */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        <p className="text-[10px] font-semibold text-slate-500 uppercase tracking-widest px-3 mb-3">
          Workspace
        </p>
        {filteredNav.map(({ to, icon: Icon, label, color }) => (
          <NavLink
            key={to}
            to={to}
            onClick={onClose}
            className={({ isActive }) =>
              `group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 relative overflow-hidden ${
                isActive
                  ? 'bg-gradient-to-r from-primary-500/10 to-cyber-cyan/5 text-white border border-primary-500/10 shadow-sm shadow-primary-500/5'
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-900/40 border border-transparent'
              }`
            }
          >
            {({ isActive }) => (
              <>
                {/* Active glow side strip */}
                {isActive && (
                  <div className="absolute left-0 top-2 bottom-2 w-[3px] bg-gradient-to-b from-primary-400 to-cyber-cyan rounded-full" />
                )}
                <span className={`flex-shrink-0 transition-all duration-300 ${isActive ? 'text-primary-400 drop-shadow-[0_0_6px_rgba(168,85,247,0.6)]' : color + ' opacity-60 group-hover:opacity-100'}`}>
                  <Icon size={17} />
                </span>
                <span className="flex-1">{label}</span>
                {isActive && (
                  <ChevronRight size={13} className="text-cyber-cyan opacity-80" />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* ── User section ─────────────────────────────────────────────────── */}
      <div className="border-t border-slate-900/80 p-3 flex-shrink-0">
        <NavLink
          to="/profile"
          onClick={onClose}
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-300 mb-1 group border border-transparent ${
              isActive ? 'bg-slate-900/60 border-slate-800/40' : 'hover:bg-slate-900/40'
            }`
          }
        >
          {/* Avatar with gradient ring */}
          <div className="relative flex-shrink-0">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary-500 to-cyber-cyan flex items-center justify-center text-white text-sm font-bold shadow-md">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 border-2 border-slate-950 rounded-full" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-slate-100 truncate leading-tight group-hover:text-white transition-colors">{user?.name}</p>
            <p className="text-[10px] text-slate-500 uppercase font-semibold tracking-wider leading-tight mt-0.5">{user?.role}</p>
          </div>
        </NavLink>

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-500 hover:text-red-400 hover:bg-red-500/5 transition-all duration-300 group"
        >
          <LogOut size={16} className="group-hover:rotate-12 transition-transform duration-300" />
          <span>Sign out</span>
        </button>
      </div>
    </aside>
  );
}
