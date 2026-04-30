import {
  LayoutDashboard,
  TrendingUp,
  Globe,
  Cpu,
  Briefcase,
  HeartPulse,
  Film,
  Settings,
  Bookmark,
  ChevronRight,
  Youtube
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { NavItem } from '@/src/types';

const navItems: NavItem[] = [
  { id: 'dashboard', label: '종합 대시보드', icon: 'LayoutDashboard' },
  { id: 'saved', label: '저장된 뉴스', icon: 'Bookmark' },
  { id: 'trending', label: '실시간 인기', icon: 'TrendingUp' },
  { id: 'world', label: '국제 뉴스', icon: 'Globe' },
  { id: 'tech', label: 'IT/기술', icon: 'Cpu' },
  { id: 'youtube', label: 'YouTube 인사이트', icon: 'Youtube' },
];

const iconMap: Record<string, any> = {
  LayoutDashboard,
  Bookmark,
  TrendingUp,
  Globe,
  Cpu,
  Youtube,
};

interface SidebarProps {
  activeTab: string;
  setActiveTab: (id: string) => void;
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  return (
    <aside className="w-56 bg-[#121212] border-r border-[#222] h-screen flex flex-col sticky top-0 shrink-0">
      <div className="p-6 flex items-center gap-3">
        <div className="w-7 h-7 bg-white rounded flex items-center justify-center">
          <Globe className="text-black w-4 h-4" />
        </div>
        <span className="text-white font-black text-lg tracking-wider">SSEOL</span>
      </div>

      <nav className="flex-1 px-3 py-4 space-y-0.5">
        {navItems.map((item) => {
          const Icon = iconMap[item.icon];
          const isActive = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center justify-between px-3 py-2 rounded-lg transition-all duration-200 group text-sm",
                isActive 
                  ? "bg-[#222] text-white" 
                  : "text-gray-500 hover:text-gray-300 hover:bg-[#1a1a1a]"
              )}
            >
              <div className="flex items-center gap-2.5">
                <Icon size={16} className={cn(isActive ? "text-white" : "text-gray-600 group-hover:text-gray-400")} />
                <span className={cn(isActive ? "font-semibold" : "font-normal")}>{item.label}</span>
              </div>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-[#222] mt-auto">
        <button className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-gray-500 hover:text-gray-300 transition-all text-xs">
          <Settings size={16} />
          <span className="font-medium">설정</span>
        </button>
      </div>
    </aside>
  );
}
