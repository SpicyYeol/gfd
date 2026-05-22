import { useState } from 'react';
import { Home, Users, BarChart3, Store, Settings, PlayCircle } from 'lucide-react';

interface SidebarProps {
  currentTab: string;
  setTab: (tab: string) => void;
  onQuickSim: () => void;
  gothamSize: number;
}

export default function Sidebar({ currentTab, setTab, onQuickSim, gothamSize }: SidebarProps) {
  const [isSimulating, setIsSimulating] = useState(false);

  const menuItems = [
    { id: 'gameplay', label: 'Gameplay', icon: PlayCircle },
    { id: 'trade', label: 'Trade Center', icon: Store },
    { id: 'lineup', label: 'Lineup', icon: Users },
    { id: 'standings', label: 'Standings', icon: BarChart3 },
  ];

  const handleQuickSimClick = () => {
    setIsSimulating(true);
    setTimeout(() => {
      setIsSimulating(false);
      onQuickSim();
    }, 1200);
  };

  return (
    <aside className="fixed left-0 top-0 h-full w-64 flex flex-col pt-24 bg-surface-container/95 dark:bg-surface-container-high/95 border-r border-outline-variant shadow-2xl z-40 hidden lg:flex">
      {/* Team Identifier Panel */}
      <div className="px-6 mb-6 flex flex-col gap-3">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-lg bg-surface-variant overflow-hidden border border-outline shadow-inner flex-shrink-0">
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMuC4XZ1w_RwWQgnhgiOWJfM-6VTtnB6t91v01uXwUJKHxPCR78DW9FDWZqGG4nSPfthTUADIGC-pORhGBpK66jz24F9lTa4c9XfrW8s_rsJ6VVWfXMWffP1wWE7frTq8yZ0UeHwYfk2QLqb9Kty1NJP-e71yvEnJXEx19LdPGcCii8oC3xBvgZobjO80-ba1TL7v7msvvPIayAoiV_d2lZJBXK1gaJ8XMXopEDJhQJg48feMeCGnNxZFBE4Gp0hG1svDMzN8AHVQh" 
              alt="Gotham Knights Team Logo" 
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h3 className="font-headline text-xl text-primary leading-none uppercase font-bold tracking-tight">
              Gotham Knights
            </h3>
            <p className="font-headline text-xs text-on-surface-variant uppercase tracking-wider mt-1 font-semibold opacity-80">
              Level 42 Manager
            </p>
          </div>
        </div>

        {/* Level Progression Indicator */}
        <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden border border-white/5 relative">
          <div className="absolute top-0 left-0 h-full stadium-gradient w-[74%] rounded-full shadow-[0_0_8px_rgba(161,212,148,0.5)]" />
        </div>
        <div className="flex justify-between items-center text-[10px] font-mono font-bold text-on-surface-variant uppercase">
          <span>7,400 XP</span>
          <span>10,000 XP (LVL 43)</span>
        </div>
      </div>

      {/* Main Navigation Links */}
      <nav className="flex-1 px-3 space-y-1.5 pt-4 border-t border-white/5">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group relative cursor-pointer ${
                isActive 
                  ? 'bg-primary-container text-on-primary-container font-semibold shadow-md border-l-4 border-primary' 
                  : 'text-on-surface-variant hover:text-white hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-4">
                <Icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${isActive ? 'text-primary' : ''}`} />
                <span className="font-headline text-lg uppercase tracking-wider">{item.label}</span>
              </div>
              
              {isActive && (
                <span className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(161,212,148,0.8)]" />
              )}
            </button>
          );
        })}
        
        {/* Settings Stub just as look and feel */}
        <button 
          onClick={() => alert("Simulation options are tuned to optimal broadcast standards.")}
          className="w-full flex items-center gap-4 px-4 py-3 rounded-xl text-on-surface-variant hover:text-white hover:bg-white/5 cursor-pointer transition-colors"
        >
          <Settings className="w-5 h-5 text-on-surface-variant" />
          <span className="font-headline text-lg uppercase tracking-wider">Settings</span>
        </button>
      </nav>

      {/* Quick Sim Interactive Action Box */}
      <div className="p-4 border-t border-white/5 bg-surface-container-lowest/50">
        <div className="glass-panel p-3.5 rounded-xl border border-white/10 flex flex-col gap-3 relative overflow-hidden">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="font-headline text-xs text-primary uppercase tracking-widest font-bold">Quick Stadium Sim</span>
          </div>
          <p className="text-[11px] text-on-surface-variant leading-relaxed">
            Run a secondary background tactical sim to earn manager points & funds!
          </p>
          
          <button
            onClick={handleQuickSimClick}
            disabled={isSimulating}
            className={`w-full py-2.5 rounded-lg font-headline uppercase text-sm font-bold tracking-wider transition-all duration-300 relative ${
              isSimulating 
                ? 'bg-primary/20 text-primary cursor-not-allowed border border-primary/30' 
                : 'bg-secondary-container text-on-secondary-container hover:bg-secondary hover:text-on-secondary shadow-md active:scale-95 duration-200 cursor-pointer'
            }`}
          >
            {isSimulating ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Calc-Inning...
              </span>
            ) : (
              'Quick Sim Inning'
            )}
          </button>
        </div>
      </div>
    </aside>
  );
}
