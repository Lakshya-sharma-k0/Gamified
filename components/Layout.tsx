
import React from 'react';
import { User, RobotState } from '../types';
import { Robot } from './Robot';
import { Avatar } from './Avatar';
import { Home, Play, User as UserIcon, LogOut, Award, Trophy, Globe, Sun, Moon } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  user: User | null;
  robotState: RobotState;
  onNavigate: (page: string) => void;
  currentPage: string;
  onLogout: () => void;
  onRobotClick?: () => void;
  onToggleTheme: () => void;
  theme: 'light' | 'dark';
  onToggleMute: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ 
  children, 
  user, 
  robotState, 
  onNavigate, 
  currentPage,
  onLogout,
  onRobotClick,
  onToggleTheme,
  theme,
  onToggleMute
}) => {
  const isDark = theme === 'dark';

  if (!user) {
    return (
      <div className="min-h-screen bg-[#0f172a] text-white relative overflow-hidden">
        {/* Background Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(30,41,59,0.5)_2px,transparent_2px),linear-gradient(90deg,rgba(30,41,59,0.5)_2px,transparent_2px)] bg-[length:50px_50px] -z-10"></div>
        {children}
        <Robot state={robotState} onClick={onRobotClick} isMuted={false} onToggleMute={() => {}} />
      </div>
    );
  }

  const navItems = [
    { id: 'dashboard', icon: Home, label: 'Base' },
    { id: 'lessons', icon: Play, label: 'Missions' },
    { id: 'championship', icon: Trophy, label: 'Arena' },
    { id: 'leaderboard', icon: Globe, label: 'Rankings' },
    { id: 'profile', icon: UserIcon, label: 'Profile' },
  ];

  const bgColor = isDark ? 'bg-[#0f172a]' : 'bg-slate-50';
  const textColor = isDark ? 'text-white' : 'text-slate-900';
  const sidebarColor = isDark ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200';
  const headerColor = isDark ? 'bg-slate-900/50 border-slate-700' : 'bg-white/80 border-slate-200';
  const cardBg = isDark ? 'bg-slate-800' : 'bg-white border border-slate-200';

  return (
    <div className={`flex h-screen ${bgColor} ${textColor} overflow-hidden font-nunito transition-colors duration-300`}>
      {/* Sidebar */}
      <aside className={`w-20 lg:w-64 ${sidebarColor} border-r flex flex-col items-center lg:items-stretch py-6 z-20 shadow-2xl transition-colors duration-300`}>
        <div className="mb-10 px-4 text-center">
          <h1 className="hidden lg:block text-3xl font-black bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent italic tracking-tighter cursor-pointer" onClick={() => onNavigate('dashboard')}>
            NextGen
          </h1>
          <span className="lg:hidden text-2xl font-black text-indigo-400 cursor-pointer" onClick={() => onNavigate('dashboard')}>NG</span>
        </div>

        <nav className="flex-1 space-y-2 px-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-200 group ${
                currentPage === item.id 
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/30 translate-x-1' 
                  : `text-slate-400 hover:bg-slate-800 hover:text-white hover:translate-x-1 ${!isDark ? 'hover:bg-slate-100 hover:text-indigo-600' : ''}`
              }`}
            >
              <div className={`${currentPage === item.id ? 'text-white' : `text-slate-500 group-hover:text-indigo-400`}`}>
                <item.icon size={24} />
              </div>
              <span className="hidden lg:block font-bold tracking-wide">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="mt-auto px-4 space-y-2">
           {/* Theme Toggle */}
          <button 
             onClick={onToggleTheme}
             className={`w-full flex items-center justify-center lg:justify-start gap-4 px-4 py-3 rounded-xl transition-colors ${isDark ? 'hover:bg-slate-800 text-yellow-400' : 'hover:bg-slate-100 text-orange-500'}`}
          >
             {isDark ? <Sun size={24} /> : <Moon size={24} />}
             <span className="hidden lg:block font-bold">{isDark ? 'Light Mode' : 'Dark Mode'}</span>
          </button>

          <button 
            onClick={onLogout}
            className="w-full flex items-center justify-center lg:justify-start gap-4 px-4 py-3 text-red-400 hover:bg-red-900/20 rounded-xl transition-colors"
          >
            <LogOut size={24} />
            <span className="hidden lg:block font-bold">Log Out</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full relative overflow-hidden">
        {/* Top Bar */}
        <header className={`h-20 border-b ${headerColor} backdrop-blur-md flex items-center justify-between px-8 z-10 transition-colors duration-300`}>
           <div className="flex items-center gap-6">
              <div className={`flex items-center gap-2 px-4 py-2 rounded-full border shadow-lg ${isDark ? 'bg-slate-800/80 border-slate-600' : 'bg-white border-slate-200'}`}>
                <span className="text-yellow-400 text-xl">🔥</span>
                <span className="font-bold">{user.streak} Day Streak</span>
              </div>
              <div className={`hidden md:flex items-center gap-2 px-4 py-2 rounded-full border shadow-lg ${isDark ? 'bg-slate-800/80 border-slate-600' : 'bg-white border-slate-200'}`}>
                 <span className="text-yellow-400 text-xl">🪙</span>
                 <span className="font-bold">{user.coins} Coins</span>
              </div>
              {user.championshipWins > 0 && (
                <div className="hidden lg:flex items-center gap-2 bg-purple-900/50 px-4 py-2 rounded-full border border-purple-500/50 shadow-lg">
                   <span className="text-purple-300 text-xl">🏆</span>
                   <span className="font-bold text-purple-200">{user.championshipWins} Wins</span>
                </div>
              )}
           </div>

           <div className="flex items-center gap-4 cursor-pointer hover:opacity-80 transition-opacity" onClick={() => onNavigate('profile')}>
              <div className="text-right hidden md:block">
                 <div className="font-black text-lg leading-none tracking-wide">{user.name}</div>
                 <div className="text-xs text-indigo-400 font-bold uppercase tracking-wider">Lvl {user.level} Coder</div>
              </div>
              
              <Avatar 
                color={user.avatarColor}
                eyes={user.avatarEyes}
                mouth={user.avatarMouth}
                accessory={user.avatarAccessory}
                className={`w-12 h-12 !border-2 ${!isDark ? '!border-slate-300' : ''}`}
              />
           </div>
        </header>

        {/* Scrollable Page Area */}
        <div className="flex-1 overflow-y-auto p-6 lg:p-10 relative scroll-smooth">
           {children}
        </div>

        {/* Robot Overlay */}
        <Robot 
          state={robotState} 
          onClick={onRobotClick} 
          isMuted={user.isMuted} 
          onToggleMute={onToggleMute}
        />
      </main>
    </div>
  );
};
