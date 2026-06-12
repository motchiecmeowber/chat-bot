import { useState } from 'react';
import { Search, MoreHorizontal, SquarePen } from 'lucide-react';
import { Logo } from '../../../components/ui/Logo';

export function Sidebar() {
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="w-72 h-screen border-r border-slate-200 bg-white/50 backdrop-blur-xl flex flex-col p-4 flex-shrink-0">
      
      {/* Logo */}
      <div className="mb-8 pl-2">
        <Logo />
      </div>

      {/* New Chat */}
      <div className="mb-2">
        <button className="flex items-center gap-3 w-full h-full px-3 rounded-xl text-sm font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-all active:scale-[0.98]">
          <SquarePen size={18} className="text-slate-500" />
          <span>New Chat</span>
        </button>
      </div>

      {/* Search bar */}
      <div className="mb-6 h-[40px]">
        {isSearchExpanded ? (
          <div className="relative h-full animate-[fade-in_0.2s_ease-out]">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
              <Search size={16} />
            </div>
            <input 
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onBlur={() => {
                if (!searchQuery) setIsSearchExpanded(false);
              }}
              type="text" 
              placeholder="Search..." 
              className="w-full h-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-400 text-slate-700"
            />
          </div>
        ) : (
          <button 
            onClick={() => setIsSearchExpanded(true)} 
            className="flex items-center gap-3 w-full h-full px-3 rounded-xl text-sm font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-all active:scale-[0.98]">
            <Search size={18} />
            <span>Search</span>
          </button>
        )}
      </div>

      {/* History */}
      <div className="flex-1 overflow-y-auto">
        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 px-3">Hôm nay</h3>
        <div className="space-y-1 mb-6">
          <a href="#" className="block px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-800 rounded-lg truncate transition-colors">
            Kế hoạch học React Router
          </a>
          <a href="#" className="block px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-800 rounded-lg truncate transition-colors">
            Cách vẽ quả cầu 3D bằng Tailwind
          </a>
        </div>

        <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 px-3">Hôm qua</h3>
        <div className="space-y-1">
          <a href="#" className="block px-3 py-2 text-sm text-slate-600 hover:bg-slate-50 hover:text-slate-800 rounded-lg truncate transition-colors">
            Giải thích cơ chế JWT
          </a>
        </div>
      </div>

      {/* User Profile (fixed in bottom) */}
      <div className="mt-4 pt-4 border-t border-slate-200">
        <div className="flex items-center gap-3 p-2 hover:bg-slate-50 rounded-xl cursor-pointer transition-colors group">
          <div className="w-9 h-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold">
            Y
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-slate-800 truncate">Yeongie</p>
            <p className="text-xs text-slate-500 truncate">user@yeongie.com</p>
          </div>
          <MoreHorizontal size={16} className="text-slate-400 group-hover:text-slate-600" />
        </div>
      </div>

    </div>
  )
}