import { useState, useRef } from 'react';
import { StandingsRecord, MatchResult } from '../types';
import { ChevronLeft, ChevronRight, Award, Trophy, PlayCircle, Star, Target, Tv } from 'lucide-react';
import { INITIAL_STANDINGS_AL, INITIAL_STANDINGS_NL, RECENT_RESULTS } from '../data';
import { motion } from 'motion/react';

interface StandingsTabProps {
  addLogMessage: (message: string) => void;
}

export default function StandingsTab({ addLogMessage }: StandingsTabProps) {
  const [leagueView, setLeagueView] = useState<'AL' | 'NL'>('AL');
  const [alStandings, setAlStandings] = useState<StandingsRecord[]>(INITIAL_STANDINGS_AL);
  const [nlStandings, setNlStandings] = useState<StandingsRecord[]>(INITIAL_STANDINGS_NL);
  const [resultsList, setResultsList] = useState<MatchResult[]>(RECENT_RESULTS);

  const carouselRef = useRef<HTMLDivElement>(null);

  const scrollLeft = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: -260, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (carouselRef.current) {
      carouselRef.current.scrollBy({ left: 260, behavior: 'smooth' });
    }
  };

  const activeRecords = leagueView === 'AL' ? alStandings : nlStandings;

  return (
    <div className="relative w-full text-on-surface bg-background mt-20 p-4 lg:p-6" id="standings-dashboard">
      
      {/* 1. Recent results chevron list */}
      <section className="mb-6">
        <div className="flex items-center justify-between mb-3 border-b border-white/5 pb-2">
          <h2 className="font-headline text-lg uppercase tracking-wider text-white flex items-center gap-2 font-bold">
            <span className="w-2.5 h-6 bg-primary rounded-full" />
            Live Recent Results Ticker
          </h2>
          <div className="flex gap-1.5 pb-1">
            <button 
              onClick={scrollLeft}
              className="p-1.5 bg-white/5 hover:bg-white/10 text-white rounded cursor-pointer transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button 
              onClick={scrollRight}
              className="p-1.5 bg-white/5 hover:bg-white/10 text-white rounded cursor-pointer transition-all"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Carousel containing result snippets */}
        <div 
          ref={carouselRef}
          className="flex gap-4 overflow-x-auto hide-scrollbar scroll-smooth snap-x pr-4 py-1"
        >
          {resultsList.map(match => (
            <div 
              key={match.id}
              className="min-w-[260px] max-w-[280px] snap-center glass-panel p-4 rounded-xl border-l-[3.5px] border-primary relative overflow-hidden flex flex-col shrink-0"
            >
              <div className="flex justify-between items-center mb-2.5">
                <span className="font-mono text-[9px] text-on-surface-variant font-bold tracking-widest">{match.inningText}</span>
                <span className="bg-primary/20 text-primary text-[8px] px-2 py-0.5 rounded font-mono font-bold uppercase tracking-wider">Sim Record</span>
              </div>
              
              <div className="flex items-center justify-between gap-1 mt-1 font-headline">
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full ${match.teamAColor} flex items-center justify-center text-xs font-bold`}>
                    {match.teamA}
                  </div>
                  <span className="text-lg text-white font-black">{match.teamAScore}</span>
                </div>
                <div className="text-on-surface-variant text-xs font-mono font-semibold">@</div>
                <div className="flex items-center gap-2">
                  <span className="text-lg text-white font-black">{match.teamBScore}</span>
                  <div className={`w-8 h-8 rounded-full ${match.teamBColor} flex items-center justify-center text-xs font-bold`}>
                    {match.teamB}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Main Stats layout split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Aspect: Dividional standings table & schedule */}
        <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
          
          <div className="glass-panel rounded-2xl overflow-hidden shadow-2xl border border-white/5 bg-black/35">
            <div className="p-4 md:p-5 border-b border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
              <h3 className="font-headline text-lg uppercase text-primary tracking-wider font-extrabold flex items-center gap-2">
                <Trophy className="w-5 h-5 text-primary" />
                Division Standings
              </h3>
              
              {/* AL/NL tab triggers */}
              <div className="flex gap-1 bg-black/40 p-1 rounded-lg border border-white/10">
                <button
                  onClick={() => {
                    setLeagueView('AL');
                    addLogMessage("STANDINGS: Switched to American League Standings view.");
                  }}
                  className={`font-headline text-xs px-3.5 py-1.5 rounded uppercase tracking-wider font-bold cursor-pointer transition-all ${
                    leagueView === 'AL' 
                      ? 'bg-primary text-on-primary shadow-sm' 
                      : 'text-on-surface-variant hover:text-white'
                  }`}
                >
                  American League
                </button>
                <button
                  onClick={() => {
                    setLeagueView('NL');
                    addLogMessage("STANDINGS: Switched to National League Standings view.");
                  }}
                  className={`font-headline text-xs px-3.5 py-1.5 rounded uppercase tracking-wider font-bold cursor-pointer transition-all ${
                    leagueView === 'NL' 
                      ? 'bg-primary text-on-primary shadow-sm' 
                      : 'text-on-surface-variant hover:text-white'
                  }`}
                >
                  National League
                </button>
              </div>
            </div>

            <div className="overflow-x-auto text-xs">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-white/5 border-b border-white/10 font-headline uppercase tracking-wider text-on-surface-variant">
                    <th className="px-5 py-3 ml-2">Team Rank</th>
                    <th className="px-3 py-3 text-center">W</th>
                    <th className="px-3 py-3 text-center">L</th>
                    <th className="px-3 py-3 text-center font-mono">PCT</th>
                    <th className="px-3 py-3 text-center">GB</th>
                    <th className="px-3 py-3 text-center">Streak</th>
                    <th className="px-4 py-3 text-center">L10</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {activeRecords.map((team, index) => {
                    const isKnightsGlow = team.teamCode === 'NYY'; // Highlight leader row
                    return (
                      <tr 
                        key={team.teamCode}
                        className={`hover:bg-primary/5 transition-colors cursor-pointer duration-200 ${
                          isKnightsGlow ? 'bg-primary/5' : ''
                        }`}
                      >
                        <td className="px-5 py-3.5 flex items-center gap-3">
                          <span className="font-mono text-outline font-extrabold">{index + 1}</span>
                          <div className={`w-7 h-7 rounded ${team.logoColorClass} flex items-center justify-center font-bold text-[10.5px]`}>
                            {team.teamCode}
                          </div>
                          <span className="font-sans font-bold text-white uppercase">{team.name}</span>
                          {index === 0 && (
                            <span className="text-[10px] text-[10px] text-primary bg-primary/15 border border-primary/20 rounded px-1.5 font-bold uppercase font-headline">Clinched</span>
                          )}
                        </td>
                        <td className="px-3 py-3.5 text-center font-mono text-white font-bold">{team.wins}</td>
                        <td className="px-3 py-3.5 text-center font-mono text-on-surface-variant">{team.losses}</td>
                        <td className="px-3 py-3.5 text-center font-mono text-white font-semibold">{team.pct}</td>
                        <td className="px-3 py-3.5 text-center font-mono text-primary font-bold">{team.gb}</td>
                        <td className="px-3 py-3.5 text-center font-mono font-bold text-primary">{team.streak}</td>
                        <td className="px-4 py-3.5 text-center font-mono text-[11px] text-on-surface-variant">{team.l10}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Upcoming Matches Info Block */}
          <div className="space-y-3">
            <h3 className="font-headline text-base uppercase text-white font-bold tracking-wider flex items-center gap-2">
              <Tv className="w-5 h-5 text-primary" />
              Upcoming Broadcast Schedule
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="glass-panel p-4 rounded-xl flex items-center justify-between border-b-2 border-primary/20 bg-black/20">
                <div className="flex flex-col">
                  <span className="font-mono text-[9px] text-on-surface-variant font-bold uppercase tracking-widest">TOMORROW - 7:05 PM</span>
                  <span className="font-headline font-semibold text-white text-sm mt-1 uppercase">New York (Empire) @ Boston (Sox)</span>
                </div>
                <div className="text-right">
                  <span className="font-headline text-xs text-primary font-extrabold uppercase">Live on SPN</span>
                  <div className="mt-1 flex gap-1 justify-end shrink-0">
                    <div className="w-4 h-4 rounded-full bg-secondary-container" />
                    <div className="w-4 h-4 rounded-full bg-tertiary-container" />
                  </div>
                </div>
              </div>

              <div className="glass-panel p-4 rounded-xl flex items-center justify-between border-b-2 border-white/5 bg-black/20">
                <div className="flex flex-col">
                  <span className="font-mono text-[9px] text-on-surface-variant font-bold uppercase tracking-widest">TOMORROW - 4:10 PM</span>
                  <span className="font-headline font-semibold text-white text-sm mt-1 uppercase">Los Angeles @ San Francisco</span>
                </div>
                <div className="text-right">
                  <span className="font-headline text-xs text-on-surface-variant uppercase">Stream Only</span>
                  <div className="mt-1 flex gap-1 justify-end shrink-0">
                    <div className="w-4 h-4 rounded-full bg-on-secondary-fixed-variant" />
                    <div className="w-4 h-4 rounded-full bg-surface-container-highest" />
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Right Aspect: Category stat leaders cards */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
          <h3 className="font-headline text-base uppercase text-white font-black tracking-normal border-l-4 border-primary pl-2.5">
            League Stat Leaders
          </h3>

          {/* Leaders Card 1: Home Runs */}
          <div className="glass-panel rounded-2xl overflow-hidden border border-white/5 hover:border-primary/20 transition-all shadow-lg bg-black/20 duration-300">
            <div className="p-3 bg-white/5 flex justify-between items-center border-b border-white/5 text-xs">
              <span className="font-headline text-tertiary uppercase tracking-wider font-bold">Home Runs Category</span>
              <Award className="w-4 h-4 text-tertiary animate-bounce" />
            </div>
            
            <div className="relative h-44 group overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1544651230-201f4461284c?auto=format&fit=crop&q=80&w=400" 
                alt="Jaxson Miller" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-3 left-3">
                <h4 className="font-headline text-xl uppercase text-white drop-shadow font-bold">Jaxson Miller</h4>
                <p className="font-mono text-[9.5px] text-primary uppercase font-bold tracking-wider">NYY • FIRST BASE</p>
              </div>

              {/* Stat metric square badge */}
              <div className="absolute bottom-3 right-3 bg-tertiary text-on-tertiary w-12 h-12 rounded-lg flex flex-col items-center justify-center border border-white/20 shadow-lg font-headline">
                <span className="text-lg font-black leading-none">42</span>
                <span className="text-[9px] font-bold uppercase">HR</span>
              </div>
            </div>

            <div className="p-3 space-y-2 text-xs">
              <div className="flex justify-between text-on-surface-variant">
                <span>2. David Ortiz Jr. (BOS)</span>
                <span className="font-mono font-bold text-white text-xs">39</span>
              </div>
              <div className="flex justify-between text-on-surface-variant">
                <span>3. Aaron Knight (TOR)</span>
                <span className="font-mono font-bold text-white text-xs">37</span>
              </div>
            </div>
          </div>

          {/* Leaders Card 2: ERA */}
          <div className="glass-panel rounded-2xl overflow-hidden border border-white/5 hover:border-primary/20 transition-all shadow-lg bg-black/20 duration-300">
            <div className="p-3 bg-white/5 flex justify-between items-center border-b border-white/5 text-xs">
              <span className="font-headline text-primary uppercase tracking-wider font-bold">Earned Run Average</span>
              <Award className="w-4 h-4 text-primary animate-bounce" />
            </div>

            <div className="relative h-44 group overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400" 
                alt="Marco Velo" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 brightness-90"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-3 left-3">
                <h4 className="font-headline text-xl uppercase text-white drop-shadow font-bold">Marco Velo</h4>
                <p className="font-mono text-[9.5px] text-primary uppercase font-bold tracking-wider">SF • RHP</p>
              </div>

              <div className="absolute bottom-3 right-3 bg-primary text-on-primary w-12 h-12 rounded-lg flex flex-col items-center justify-center border border-white/20 shadow-lg font-headline">
                <span className="text-lg font-black leading-none">2.14</span>
                <span className="text-[9px] font-bold uppercase">ERA</span>
              </div>
            </div>

            <div className="p-3 space-y-2 text-xs">
              <div className="flex justify-between text-on-surface-variant">
                <span>2. Silas Thorne (LA)</span>
                <span className="font-mono font-bold text-white text-xs">2.31</span>
              </div>
              <div className="flex justify-between text-on-surface-variant">
                <span>3. Kenji Sato (SEA)</span>
                <span className="font-mono font-bold text-white text-xs">2.45</span>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
