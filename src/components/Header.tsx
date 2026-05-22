import { useState } from 'react';
import { Bell, Wallet, Trophy, User } from 'lucide-react';

interface HeaderProps {
  currentTab: string;
  setTab: (tab: string) => void;
  coins: number;
}

export default function Header({ currentTab, setTab, coins }: HeaderProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const navItems = [
    { id: 'gameplay', label: 'Gameplay' },
    { id: 'trade', label: 'Trade Center' },
    { id: 'lineup', label: 'Lineup' },
    { id: 'standings', label: 'Standings' }
  ];

  return (
    <header className="fixed top-0 w-full z-50 flex justify-between items-center px-6 md:px-8 py-4 bg-surface/85 backdrop-blur-xl border-b border-white/10 shadow-[0_4px_12px_rgba(0,0,0,0.5)]">
      {/* Brand Logo & Tabs */}
      <div className="flex items-center gap-8 md:gap-12">
        <div 
          onClick={() => setTab('gameplay')}
          className="flex items-center gap-2 cursor-pointer select-none group"
        >
          <span className="font-headline text-2xl md:text-3xl font-extrabold text-primary italic tracking-tighter uppercase transition-transform group-hover:scale-105 duration-200">
            STADIUM<span className="text-white">PRO</span>
          </span>
          <div className="hidden sm:flex items-center gap-1 bg-primary/10 text-primary px-2 py-0.5 rounded text-[10px] uppercase font-mono font-bold tracking-widest border border-primary/20">
            SIM v2.4
          </div>
        </div>

        <nav className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => {
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`font-headline text-lg md:text-xl uppercase tracking-wider pb-1 transition-all duration-200 cursor-pointer relative ${
                  isActive 
                    ? 'text-primary scale-105' 
                    : 'text-on-surface-variant hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-[3px] bg-primary rounded-full shadow-[0_0_8px_rgba(161,212,148,0.8)]" />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Quick Stats & Controls */}
      <div className="flex items-center gap-4">
        {/* Wallet Badge */}
        <div className="flex items-center gap-2 bg-white/5 py-1.5 px-3 rounded-lg border border-white/10 text-sm">
          <Wallet className="w-4 h-4 text-primary" />
          <span className="font-mono text-on-surface font-semibold">
            ${coins.toLocaleString()}
          </span>
          <span className="text-[10px] text-primary bg-primary/10 px-1.5 py-0.2 rounded font-mono uppercase font-bold">
            PRO
          </span>
        </div>

        {/* Notifications Icon Button */}
        <div className="relative">
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 hover:bg-white/5 text-on-surface-variant hover:text-white transition-all rounded-full relative cursor-pointer"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-tertiary rounded-full animate-pulse shadow-[0_0_8px_rgb(255,181,157)]" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-72 glass-panel p-4 rounded-xl border border-white/10 shadow-2xl z-55 text-sm">
              <div className="flex justify-between items-center border-b border-white/15 pb-2 mb-2">
                <span className="font-headline uppercase text-primary tracking-wider font-bold">Broadcast Alerts</span>
                <span className="text-[10px] text-on-surface-variant bg-white/5 px-2 py-0.5 rounded uppercase font-semibold">2 New</span>
              </div>
              <div className="space-y-3 max-h-60 overflow-y-auto custom-scrollbar">
                <div className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors border-l-2 border-primary">
                  <p className="text-white font-medium text-xs">Postseason Berth Secured</p>
                  <p className="text-[10px] text-on-surface-variant mt-0.5">Gotham Knights are officially locked into division finals!</p>
                </div>
                <div className="p-2 bg-white/5 hover:bg-white/10 rounded-lg transition-colors border-l-2 border-tertiary">
                  <p className="text-white font-medium text-xs">Market Shift Alert</p>
                  <p className="text-[10px] text-on-surface-variant mt-0.5">Jaxson Miller trade cost increased due to home run streak.</p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Mobile menu fallback indicator */}
        <div className="lg:hidden flex">
          <select 
            value={currentTab} 
            onChange={(e) => setTab(e.target.value)}
            className="bg-surface-container-high border border-outline-variant text-primary font-headline text-sm rounded px-2 py-1 focus:ring-1 focus:ring-primary"
          >
            {navItems.map(item => (
              <option key={item.id} value={item.id}>{item.label.toUpperCase()}</option>
            ))}
          </select>
        </div>

        {/* Direct Play button (Triggers simulated quicksim bonus) */}
        <button 
          onClick={() => {
            alert("Entering World Series Tournament mode! Good luck, Manager!");
          }}
          className="stadium-gradient text-on-primary invisible sm:visible px-5 py-1.5 font-headline uppercase text-sm rounded font-extrabold shadow-lg hover:brightness-110 active:scale-95 transition-all cursor-pointer"
        >
          Play Now
        </button>

        {/* User Manager Profile */}
        <div className="relative flex items-center gap-3 ml-2 border-l border-white/10 pl-4">
          <button 
            onClick={() => setShowProfile(!showProfile)}
            className="flex items-center gap-2 hover:opacity-80 transition-opacity cursor-pointer text-left"
          >
            <div className="w-10 h-10 rounded-full border border-primary/50 overflow-hidden relative bg-surface-variant shadow-[0_0_8px_rgba(161,212,148,0.3)]">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCGiAW6Lr_bGwOmEN9OsEJ8l_p6oR_kYu-AcwJLwUtRzWoycpkAa3bRo_J2LADgze-XdEmWwSZLLUBm9JY6TyA-jlrgmERd8t925cY4uUIIYCxHy0Hr9c9EvHu-I4mqSVPCMtpiM8xGrpbeiCw9sU2f-u6F4ckzVW2WnPHigLG8rFxxj-gA2oC3-TNhOnaT-mY56n0B4R0SgG201Kv2kEHbZpTG5qGadfwpSB4dJSaxy179Ip3qcImFSUH12hhRQN2T9pj5W4ImibPx" 
                alt="Manager Portrait" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="hidden xl:flex flex-col select-none">
              <span className="text-xs text-white uppercase font-bold tracking-wider">G. Knights</span>
              <span className="text-[10px] text-on-surface-variant font-mono font-bold text-primary">LVL 42 MGR</span>
            </div>
          </button>
        </div>
      </div>
    </header>
  );
}
