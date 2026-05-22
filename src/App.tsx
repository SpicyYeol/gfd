import { useState } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import GameplayTab from './components/GameplayTab';
import TradeCenterTab from './components/TradeCenterTab';
import LineupTab from './components/LineupTab';
import StandingsTab from './components/StandingsTab';
import { Player, ScoreboardState } from './types';
import { INITIAL_GOTHAM_KNIGHTS, OTHER_TEAMS_PLAYERS } from './data';
import { Terminal, Lightbulb, ExternalLink } from 'lucide-react';

export default function App() {
  const [currentTab, setTab] = useState<string>('gameplay');
  const [coins, setCoins] = useState<number>(24500);

  // Scoreboard simulation global state
  const [scoreboard, setScoreboard] = useState<ScoreboardState>({
    inning: 'TOP 5th',
    isInningTop: true,
    knightsScore: 3,
    empireScore: 2,
    balls: 1,
    strikes: 1,
    outs: 1,
    bases: {
      first: false,
      second: true,
      third: false
    },
    atBat: 'J. CARTER',
    pitcher: 'M. VANCE',
    pitchCount: 88
  });

  // Player lists global state
  const [myPlayers, setMyPlayers] = useState<Player[]>(INITIAL_GOTHAM_KNIGHTS);
  const [otherPlayers, setOtherPlayers] = useState<Player[]>(OTHER_TEAMS_PLAYERS);

  // Live action manager console logs
  const [logMessages, setLogMessages] = useState<string[]>([
    "INITIALIZATION: Roster loaded, General Manager authenticated.",
    "BROADCAST: Stadium lit coordinates parsed.",
    "GAMEPLAY: Top 5th runner on second base ready for delivery."
  ]);

  const addLogMessage = (msg: string) => {
    const timeStamp = new Date().toLocaleTimeString();
    setLogMessages(prev => [`[${timeStamp}] ${msg}`, ...prev.slice(0, 39)]);
  };

  const earningsFunds = (amount: number) => {
    setCoins(prev => prev + amount);
    addLogMessage(`FUNDS: Received simulated budget payload of +$${amount}.`);
  };

  const spendFunds = (amount: number) => {
    setCoins(prev => prev - amount);
    addLogMessage(`FUNDS: Deducted transaction fee of -$${amount}.`);
  };

  // Sidebar interactive Quick Sim action response
  const handleQuickSim = () => {
    const simulateRunKnights = Math.random() > 0.4 ? 1 : 0;
    const simulateRunEmpire = Math.random() > 0.6 ? 1 : 0;
    
    setScoreboard(prev => ({
      ...prev,
      knightsScore: prev.knightsScore + simulateRunKnights,
      empireScore: prev.empireScore + simulateRunEmpire,
      pitchCount: prev.pitchCount + 12
    }));

    setCoins(prev => prev + 1500); // simulation payout reward

    addLogMessage(`QUICK SIM: Background tactical sim finished! Inning simulated. Gotham Knights score delta: +${simulateRunKnights}, Opponent delta: +${simulateRunEmpire}. Paid simulation reward of +$1,500 PRO.`);
    alert(`Quick Sim Finished!\nGotham Knights: +${simulateRunKnights} Run\nEmpire: +${simulateRunEmpire} Run\nReward: +$1,500 PRO points credited!`);
  };

  return (
    <div className="min-h-screen bg-background text-on-surface font-sans select-none flex flex-col antialiased">
      
      {/* 1. Header Navigation HUD */}
      <Header currentTab={currentTab} setTab={setTab} coins={coins} />

      <div className="flex flex-1 pt-14 lg:pl-64">
        
        {/* 2. Responsive Side Drawer menu (hides on mobile) */}
        <Sidebar 
          currentTab={currentTab} 
          setTab={setTab} 
          onQuickSim={handleQuickSim} 
          gothamSize={myPlayers.length}
        />

        {/* 3. Main tab window viewport wrappers */}
        <main className="flex-1 w-full min-h-[calc(100vh-140px)] pb-28 md:pb-24 overflow-x-hidden">
          
          {currentTab === 'gameplay' && (
            <GameplayTab 
              scoreboard={scoreboard} 
              setScoreboard={setScoreboard} 
              addLogMessage={addLogMessage}
              earningsFunds={earningsFunds}
            />
          )}

          {currentTab === 'trade' && (
            <TradeCenterTab 
              myPlayers={myPlayers}
              setMyPlayers={setMyPlayers}
              otherPlayers={otherPlayers}
              setOtherPlayers={setOtherPlayers}
              addLogMessage={addLogMessage}
              spendFunds={spendFunds}
              earningsFunds={earningsFunds}
              coins={coins}
            />
          )}

          {currentTab === 'lineup' && (
            <LineupTab 
              myPlayers={myPlayers} 
              addLogMessage={addLogMessage}
            />
          )}

          {currentTab === 'standings' && (
            <StandingsTab 
              addLogMessage={addLogMessage}
            />
          )}

          {/* Broadcast live tactical coach's log on the bottom right (highly professional visual terminal element) */}
          <section className="px-6 md:px-8 mt-6">
            <div className="glass-panel p-4 rounded-2xl border border-white/5 bg-black/40 text-xs">
              <div className="flex items-center justify-between border-b border-white/10 pb-2 mb-2">
                <span className="font-headline text-xs text-primary font-extrabold uppercase tracking-widest flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-primary" />
                  General Manager Log Console
                </span>
                <span className="text-[10px] text-on-surface-variant uppercase font-mono tracking-wider font-bold">Simulator Active</span>
              </div>
              <div className="max-h-24 overflow-y-auto custom-scrollbar font-mono text-on-surface-variant flex flex-col gap-1 select-text text-[11px]">
                {logMessages.map((msg, i) => (
                  <div key={i} className="hover:text-white transition-colors">
                    {msg}
                  </div>
                ))}
              </div>
            </div>
          </section>

        </main>

      </div>

      {/* 4. Infinite Bottom Marquee Scroller ticker strip representing broadcast status updates */}
      <div className="fixed bottom-0 w-full z-40">
        
        {/* Ticker Row 1: Stock Market Players metrics */}
        <div className="bg-surface-container-low h-9 flex items-center border-t border-b border-white/5 overflow-hidden backdrop-blur-md">
          <div className="flex items-center animate-marquee whitespace-nowrap pl-4 group">
            <div className="flex items-center gap-12 text-xs font-mono pr-12 select-none uppercase">
              <span className="text-primary font-bold">● Live updates</span>
              <span><span className="text-white font-bold">A. JUDGE</span> <span className="text-primary">+14.2%</span> 🔥</span>
              <span><span className="text-white font-bold">JUAN SOTO</span> <span className="text-red-400">-2.1%</span></span>
              <span><span className="text-white font-bold">GERRIT COLE</span> <span className="text-primary">+4.5%</span> 📈</span>
              <span><span className="text-white font-bold">M. TRICE</span> <span className="text-on-surface-variant">+0.0%</span></span>
              <span><span className="text-primary font-bold">● DIVISION NOTES</span> <span>NYY (82-45) CLINCHED PLAYOFF BERTH</span></span>
              <span><span className="text-tertiary font-bold">● TRANSACTION ALERT</span> <span>LAD ACQUIRES B. JOHNSON FROM OAK FOR 2 PROSPECTS</span></span>
              <span><span className="text-primary font-bold">● PLAYER DEV SEC</span> <span>JAXSON MILLER HITTING .312 OVER LAST 15 GAMES</span></span>
            </div>
            
            {/* Duplicate content to represent seamless loop */}
            <div className="flex items-center gap-12 text-xs font-mono select-none uppercase">
              <span className="text-primary font-bold">● Live updates</span>
              <span><span className="text-white font-bold">A. JUDGE</span> <span className="text-primary">+14.2%</span> 🔥</span>
              <span><span className="text-white font-bold">JUAN SOTO</span> <span className="text-red-400">-2.1%</span></span>
              <span><span className="text-white font-bold">GERRIT COLE</span> <span className="text-primary">+4.5%</span> 📈</span>
              <span><span className="text-white font-bold">M. TRICE</span> <span className="text-on-surface-variant">+0.0%</span></span>
              <span><span className="text-primary font-bold">● DIVISION NOTES</span> <span>NYY (82-45) CLINCHED PLAYOFF BERTH</span></span>
              <span><span className="text-tertiary font-bold">● TRANSACTION ALERT</span> <span>LAD ACQUIRES B. JOHNSON FROM OAK FOR 2 PROSPECTS</span></span>
              <span><span className="text-primary font-bold">● PLAYER DEV SEC</span> <span>JAXSON MILLER HITTING .312 OVER LAST 15 GAMES</span></span>
            </div>
          </div>
        </div>

        {/* Ticker Row 2: League Final scores */}
        <footer className="bg-surface-container-lowest h-9 flex items-center border-t border-outline-variant select-none overflow-hidden">
          <div className="flex items-center animate-marquee whitespace-nowrap pl-4 group" style={{ animationDuration: '40s' }}>
            <div className="flex items-center gap-10 text-[10px] font-headline font-bold text-on-surface-variant pr-10 uppercase tracking-widest">
              <span className="text-primary">Live ticker feed</span>
              <span>Final: LAD (4) - SFG (2)</span>
              <span>•</span>
              <span className="text-primary">Live broadcast</span>
              <span className="text-white animate-pulse">BOS (1) - NYY (1) • 8th</span>
              <span>•</span>
              <span>Final: CHC (0) - STL (5)</span>
              <span>•</span>
              <span className="text-primary">Upcoming Match</span>
              <span>TEX @ HOU • 7:15 PM</span>
              <span>•</span>
              <span>Final: ATL (6) - MIA (3)</span>
            </div>
            {/* Duplicate marquee row */}
            <div className="flex items-center gap-10 text-[10px] font-headline font-bold text-on-surface-variant uppercase tracking-widest">
              <span className="text-primary">Live ticker feed</span>
              <span>Final: LAD (4) - SFG (2)</span>
              <span>•</span>
              <span className="text-primary">Live broadcast</span>
              <span className="text-white animate-pulse">BOS (1) - NYY (1) • 8th</span>
              <span>•</span>
              <span>Final: CHC (0) - STL (5)</span>
              <span>•</span>
              <span className="text-primary">Upcoming Match</span>
              <span>TEX @ HOU • 7:15 PM</span>
              <span>•</span>
              <span>Final: ATL (6) - MIA (3)</span>
            </div>
          </div>
        </footer>

      </div>
      
    </div>
  );
}
