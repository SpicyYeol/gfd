import React, { useState, Dispatch, SetStateAction } from 'react';
import { Player } from '../types';
import { Search, Filter, PlusCircle, CheckCircle, ArrowRightLeft, Info, HelpCircle } from 'lucide-react';

interface TradeCenterTabProps {
  myPlayers: Player[];
  setMyPlayers: Dispatch<SetStateAction<Player[]>>;
  otherPlayers: Player[];
  setOtherPlayers: Dispatch<SetStateAction<Player[]>>;
  addLogMessage: (message: string) => void;
  earningsFunds: (amount: number) => void;
  spendFunds: (amount: number) => void;
  coins: number;
}

export default function TradeCenterTab({
  myPlayers,
  setMyPlayers,
  otherPlayers,
  setOtherPlayers,
  addLogMessage,
  earningsFunds,
  spendFunds,
  coins
}: TradeCenterTabProps) {
  // Trade state
  const [selectedMyOffers, setSelectedMyOffers] = useState<string[]>([]);
  const [selectedTheirRequests, setSelectedTheirRequests] = useState<string[]>([]);
  const [targetTeam, setTargetTeam] = useState<string>('Metro Bulls');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [searchMyQuery, setSearchMyQuery] = useState<string>('');

  const targetTeams = ['Metro Bulls', 'Iron Bay Raiders', 'Summit Peaks'];

  // Calculate sum values
  const offerValue = selectedMyOffers.reduce((sum, id) => {
    const p = myPlayers.find(item => item.id === id);
    return sum + (p ? p.rating : 0);
  }, 0);

  const askValue = selectedTheirRequests.reduce((sum, id) => {
    const p = otherPlayers.find(item => item.id === id);
    return sum + (p ? p.rating : 0);
  }, 0);

  const toggleMyOffer = (id: string) => {
    if (selectedMyOffers.includes(id)) {
      setSelectedMyOffers(prev => prev.filter(x => x !== id));
    } else {
      if (selectedMyOffers.length >= 3) {
        alert("Trade rules constraint: You can offer up to 3 roster assets at once.");
        return;
      }
      setSelectedMyOffers(prev => [...prev, id]);
    }
  };

  const toggleTheirRequest = (id: string) => {
    if (selectedTheirRequests.includes(id)) {
      setSelectedTheirRequests(prev => prev.filter(x => x !== id));
    } else {
      if (selectedTheirRequests.length >= 3) {
        alert("Trade rules constraint: You can request up to 3 target team assets.");
        return;
      }
      setSelectedTheirRequests(prev => [...prev, id]);
    }
  };

  // Advantage percentages
  const totalBoth = offerValue + askValue;
  const myAdvantagePct = totalBoth > 0 ? Math.round((offerValue / totalBoth) * 100) : 50;

  let tradeStatusMessage = "Add assets on both sides to negotiate a deal.";
  let isLikelyToAccept = false;

  if (selectedMyOffers.length > 0 && selectedTheirRequests.length > 0) {
    if (offerValue >= askValue) {
      tradeStatusMessage = "Deal is highly likely to be accepted! Gotham Knights holds value advantage.";
      isLikelyToAccept = true;
    } else if (askValue - offerValue <= 5) {
      tradeStatusMessage = "Deal is fair and has moderate likelihood. Add an extra secondary asset to guarantee.";
      isLikelyToAccept = true;
    } else {
      tradeStatusMessage = "Deal rejected. Target franchise demands more valuable players.";
    }
  }

  const executeTrade = () => {
    if (selectedMyOffers.length === 0 || selectedTheirRequests.length === 0) {
      alert("Please designate offered and requested players before confirming.");
      return;
    }
    
    if (!isLikelyToAccept) {
      alert("The other general manager declined your trade proposal. Adjust offered ratings first!");
      return;
    }

    const costBonus = 1000; // Manager bonus cost simulation
    if (coins < 500) {
      alert("Insufficient administrative trade processing fees ($500 needed).");
      return;
    }

    // Swapping player state array!
    const offeredKnights = myPlayers.filter(p => selectedMyOffers.includes(p.id));
    const requestedOthers = otherPlayers.filter(p => selectedTheirRequests.includes(p.id));

    // Change teams of swapped players
    const updatedMyOffers = offeredKnights.map(p => ({ ...p, team: targetTeam }));
    const updatedTheirOffers = requestedOthers.map(p => ({ ...p, team: 'Gotham Knights' }));

    // Execute swap in my array
    setMyPlayers(prev => [
      ...prev.filter(p => !selectedMyOffers.includes(p.id)),
      ...updatedTheirOffers
    ]);

    // Execute swap in market opponent list
    setOtherPlayers(prev => [
      ...prev.filter(p => !selectedTheirRequests.includes(p.id)),
      ...updatedMyOffers
    ]);

    // Deduce simulated wallet commission
    spendFunds(500);

    // Clear drafts
    setSelectedMyOffers([]);
    setSelectedTheirRequests([]);

    addLogMessage(`TRADE CONFIRMED: Traded [${offeredKnights.map(x => x.name).join(', ')}] to ${targetTeam} for [${requestedOthers.map(x => x.name).join(', ')}]. Paid $500 transfer cost.`);
    alert("Trade transaction completely finalized! Roster sheets updated.");
  };

  // Filter lists
  const filteredMyTeam = myPlayers.filter(p => 
    p.name.toLowerCase().includes(searchMyQuery.toLowerCase()) || 
    p.position.toLowerCase().includes(searchMyQuery.toLowerCase())
  );

  const filteredOpponentTeam = otherPlayers.filter(p => 
    p.team === targetTeam &&
    (p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
     p.position.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="relative w-full text-on-surface bg-background mt-20 p-4 lg:p-6" id="trade-dashboard">
      
      {/* Header Info Panel */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 border-b border-white/5 pb-6">
        <div>
          <h1 className="font-headline text-3xl md:text-4xl uppercase text-white tracking-wide flex items-center gap-3">
            <span className="w-2.5 h-8 bg-primary rounded-full" />
            Strategic Trade Center
          </h1>
          <p className="text-on-surface-variant font-sans text-sm mt-1">
            Optimize your active roster line-sheets through intelligent general manager negotiations.
          </p>
        </div>

        {/* Dynamic transaction info block */}
        <div className="bg-white/5 px-4 py-2 border border-white/10 rounded-xl flex items-center gap-3">
          <Info className="w-5 h-5 text-primary" />
          <div className="text-xs">
            <p className="text-white font-semibold uppercase font-headline tracking-wider">Trading Code Limits</p>
            <p className="text-on-surface-variant">Max 3 assets traded. Transfer cost flat $500.</p>
          </div>
        </div>
      </div>

      {/* Roster & target grid */}
      <div className="grid grid-cols-12 gap-6 min-h-[580px]">
        
        {/* Left column: Gotham Knights squad block */}
        <section className="col-span-12 lg:col-span-3 glass-panel rounded-2xl overflow-hidden flex flex-col border border-white/5 bg-black/30">
          <div className="p-4 bg-white/5 border-b border-white/10 flex justify-between items-center">
            <h2 className="font-headline text-base uppercase text-primary tracking-wider font-bold">Your Active Team</h2>
            <span className="font-mono text-xs text-on-surface-variant px-2 py-0.5 bg-surface-container rounded-md">
              {myPlayers.length}/25
            </span>
          </div>

          {/* Search bar helper */}
          <div className="p-3 border-b border-white/5 relative bg-black/10">
            <Search className="w-4 h-4 text-outline absolute left-6 top-1/2 -translate-y-1/2" />
            <input 
              type="text"
              placeholder="Filter squad..."
              value={searchMyQuery}
              onChange={(e) => setSearchMyQuery(e.target.value)}
              className="w-full bg-surface-container-high/60 border border-outline-variant rounded-lg pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-primary font-sans"
            />
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-3 max-h-[420px]">
            {filteredMyTeam.map(player => {
              const isAdded = selectedMyOffers.includes(player.id);
              return (
                <div 
                  key={player.id}
                  onClick={() => toggleMyOffer(player.id)}
                  className={`group relative rounded-xl p-3 border cursor-pointer select-none transition-all duration-200 ${
                    isAdded 
                      ? 'bg-primary-container/40 border-primary shadow-[0_0_10px_rgba(161,212,148,0.2)]' 
                      : 'bg-surface-container-low/75 border-outline-variant hover:border-primary/50'
                  }`}
                >
                  <div className="flex gap-3">
                    <div className="w-11 h-11 rounded-lg bg-surface-variant overflow-hidden border border-white/10 flex-shrink-0">
                      <img src={player.avatar} alt={player.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start">
                        <h4 className="font-sans text-xs font-bold text-white truncate">{player.name}</h4>
                        <span className="font-mono text-[10.5px] text-primary">#{player.number}</span>
                      </div>
                      
                      <div className="flex justify-between items-end mt-1.5">
                        <span className="font-headline text-[9.5px] text-on-surface-variant tracking-wider uppercase">
                          {player.position}
                        </span>
                        
                        <div className="flex gap-2 text-right">
                          {player.avg ? (
                            <div>
                              <p className="text-[8px] text-outline uppercase">AVG</p>
                              <p className="font-mono text-[10.5px] font-bold text-white">{player.avg}</p>
                            </div>
                          ) : (
                            <div>
                              <p className="text-[8px] text-outline uppercase">ERA</p>
                              <p className="font-mono text-[10.5px] font-bold text-white">{player.era}</p>
                            </div>
                          )}
                          <div className="bg-primary/15 text-primary text-[9px] px-1.5 py-0.5 rounded font-bold self-center">
                            Val: {player.rating}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Icon badge */}
                  {isAdded && (
                    <div className="absolute top-2 right-2 bg-primary rounded-full p-0.5">
                      <CheckCircle className="w-3.5 h-3.5 text-on-primary" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* Center column: Trade Offer boxes drafts and probability indices */}
        <section className="col-span-12 lg:col-span-6 flex flex-col gap-6">
          
          {/* Dual Drop preview grids */}
          <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-4">
            
            {/* Outgoing offer box squad list preview */}
            <div className="trade-active rounded-2xl flex flex-col p-4 bg-black/20 min-h-[160px]">
              <div className="flex justify-between items-center mb-3">
                <span className="font-headline text-xs text-primary font-bold uppercase tracking-widest"> Gotham Knights Outgoing</span>
                <span className="text-[10px] text-on-surface-variant uppercase">{selectedMyOffers.length}/3 offered</span>
              </div>
              
              {selectedMyOffers.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-4">
                  <PlusCircle className="w-8 h-8 text-primary/30 mb-2 animate-pulse" />
                  <p className="text-xs text-on-surface-variant font-medium">Click on players on left team squad</p>
                  <p className="text-[10px] text-outline mt-0.5">They will slide here into offered assets.</p>
                </div>
              ) : (
                <div className="space-y-2 flex-1 overflow-y-auto custom-scrollbar max-h-56 pr-1">
                  {selectedMyOffers.map(id => {
                    const p = myPlayers.find(x => x.id === id);
                    if (!p) return null;
                    return (
                      <div 
                        key={id} 
                        onClick={() => toggleMyOffer(id)}
                        className="flex items-center justify-between bg-primary/10 border border-primary/20 rounded-lg p-2 hover:bg-red-500/10 hover:border-red-500/30 transition-all cursor-pointer group"
                      >
                        <div className="flex items-center gap-2">
                          <img src={p.avatar} className="w-7 h-7 rounded-sm object-cover" />
                          <span className="text-xs font-semibold text-white truncate max-w-[120px]">{p.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] bg-primary/20 text-primary px-1.5 py-0.5 rounded">Val: {p.rating}</span>
                          <span className="text-[9px] text-red-400 group-hover:block hidden uppercase font-bold">Remove</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Incoming request box target preview */}
            <div className="trade-active rounded-2xl flex flex-col p-4 bg-black/20 min-h-[160px]">
              <div className="flex justify-between items-center mb-3">
                <span className="font-headline text-xs text-tertiary font-bold uppercase tracking-widest">Requested Inbound</span>
                <span className="text-[10px] text-on-surface-variant uppercase">{selectedTheirRequests.length}/3 requested</span>
              </div>

              {selectedTheirRequests.length === 0 ? (
                <div className="flex-1 flex flex-col items-center justify-center text-center p-4">
                  <ArrowRightLeft className="w-8 h-8 text-tertiary/30 mb-2 animate-pulse" />
                  <p className="text-xs text-on-surface-variant font-medium">Click on target team players on right</p>
                  <p className="text-[10px] text-outline mt-0.5">They will slide here as desired items.</p>
                </div>
              ) : (
                <div className="space-y-2 flex-1 overflow-y-auto custom-scrollbar max-h-56 pr-1">
                  {selectedTheirRequests.map(id => {
                    const p = otherPlayers.find(x => x.id === id);
                    if (!p) return null;
                    return (
                      <div 
                        key={id} 
                        onClick={() => toggleTheirRequest(id)}
                        className="flex items-center justify-between bg-tertiary/10 border border-tertiary/20 rounded-lg p-2 hover:bg-red-500/10 hover:border-red-500/30 transition-all cursor-pointer group"
                      >
                        <div className="flex items-center gap-2">
                          <img src={p.avatar} className="w-7 h-7 rounded-sm object-cover" />
                          <span className="text-xs font-semibold text-white truncate max-w-[120px]">{p.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] bg-tertiary/20 text-tertiary px-1.5 py-0.5 rounded">Val: {p.rating}</span>
                          <span className="text-[9px] text-red-400 group-hover:block hidden uppercase font-bold">Remove</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

          </div>

          {/* Value comparison and double Advantage bar logic */}
          <div className="glass-panel p-6 rounded-2xl border border-white/10 shadow-lg flex flex-col gap-4">
            
            <div className="flex justify-between items-center bg-black/40 p-3 rounded-xl border border-white/5">
              <div>
                <span className="text-[10px] text-on-surface-variant uppercase font-bold"> Gotham Knights Value offered</span>
                <p className="font-headline text-2xl text-primary font-black mt-0.5">{offerValue}</p>
              </div>
              <div className="bg-white/10 p-2 rounded-full">
                <ArrowRightLeft className="w-5 h-5 text-white/70" />
              </div>
              <div className="text-right">
                <span className="text-[10px] text-on-surface-variant uppercase font-bold">{targetTeam} Value asked</span>
                <p className="font-headline text-2xl text-tertiary font-black mt-0.5">{askValue}</p>
              </div>
            </div>

            {/* The Horizontal dual gradient bar slider preview */}
            <div className="space-y-1">
              <div className="flex justify-between items-center text-[10.5px] font-mono text-outline uppercase font-semibold">
                <span>Gotham Knights Lead ({myAdvantagePct}%)</span>
                <span>Opponent Lead ({100 - myAdvantagePct}%)</span>
              </div>
              <div className="relative h-6 bg-surface-container-highest rounded-full overflow-hidden flex items-center p-0.5 border border-white/15">
                <div 
                  className="absolute inset-y-0 left-0 stadium-gradient rounded-l-full transition-all duration-500" 
                  style={{ width: `${myAdvantagePct}%` }}
                />
                <div 
                  className="absolute inset-y-0 right-0 bg-tertiary-container rounded-r-full transition-all duration-500" 
                  style={{ width: `${100 - myAdvantagePct}%` }}
                />
                <div className="z-10 w-1 h-full bg-white absolute left-1/2 -translate-x-1/2 shadow-[0_0_8px_rgba(255,255,255,0.7)]" />
                
                <div className="absolute left-3 z-15 font-headline text-[9.5px] text-on-primary font-bold uppercase tracking-wider">
                  Gotham Advantage
                </div>
                <div className="absolute right-3 z-15 font-headline text-[9.5px] text-on-tertiary-container font-bold uppercase tracking-wider">
                  Franchise Advantage
                </div>
              </div>
            </div>

            {/* Dynamic Likelihood Acceptance criteria status and action executor */}
            <div className="mt-2 pt-3 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-2">
                <CheckCircle className={`w-5 h-5 ${isLikelyToAccept ? 'text-primary animate-bounce' : 'text-on-surface-variant/40'}`} />
                <span className="text-xs text-on-surface-variant leading-tight">
                  {tradeStatusMessage}
                </span>
              </div>

              <button
                onClick={executeTrade}
                disabled={!isLikelyToAccept}
                className={`py-3 px-8 rounded-lg font-headline text-base uppercase font-bold tracking-wider transition-all cursor-pointer ${
                  isLikelyToAccept 
                    ? 'stadium-gradient text-on-primary shadow-lg hover:brightness-115 active:scale-95 duration-200' 
                    : 'bg-white/5 text-on-surface-variant/40 border border-white/5 cursor-not-allowed'
                }`}
              >
                Confirm Trade
              </button>
            </div>

          </div>

        </section>

        {/* Right column: Target franchise rosters cards and list dropdown selectors */}
        <section className="col-span-12 lg:col-span-3 glass-panel rounded-2xl overflow-hidden flex flex-col border border-white/5 bg-black/30">
          <div className="p-4 bg-white/5 border-b border-white/10">
            <label className="text-[10px] text-primary font-mono uppercase font-bold block mb-1">Target Negotiation Franchise</label>
            <select 
              value={targetTeam} 
              onChange={(e) => {
                setTargetTeam(e.target.value);
                setSelectedTheirRequests([]); // clear drafts upon team switch
                addLogMessage(`Negotiation targets updated, GM now browsing ${e.target.value}'s roster.`);
              }}
              className="w-full bg-surface-container-high/80 border border-white/10 rounded-lg py-2 px-3 text-white font-headline text-base uppercase tracking-wider focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer"
            >
              {targetTeams.map(team => (
                <option key={team} value={team}>{team.toUpperCase()}</option>
              ))}
            </select>
          </div>

          {/* Search target block */}
          <div className="p-3 border-b border-white/5 relative bg-black/10">
            <Search className="w-4 h-4 text-outline absolute left-6 top-1/2 -translate-y-1/2" />
            <input 
              type="text"
              placeholder={`Search ${targetTeam}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-surface-container-high/60 border border-outline-variant rounded-lg pl-9 pr-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-primary font-sans"
            />
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar p-3 space-y-3 max-h-[420px]">
            {filteredOpponentTeam.length === 0 ? (
              <div className="p-6 text-center text-xs text-on-surface-variant"> No players found fitting search terms.</div>
            ) : (
              filteredOpponentTeam.map(player => {
                const isRequested = selectedTheirRequests.includes(player.id);
                return (
                  <div 
                    key={player.id}
                    onClick={() => toggleTheirRequest(player.id)}
                    className={`group relative rounded-xl p-3 border cursor-pointer select-none transition-all duration-200 ${
                      isRequested 
                        ? 'bg-tertiary-container/30 border-tertiary shadow-[0_0_10px_rgba(255,181,157,0.2)]' 
                        : 'bg-surface-container-low/75 border-outline-variant hover:border-tertiary/50'
                    }`}
                  >
                    <div className="flex gap-3">
                      <div className="w-11 h-11 rounded-lg bg-surface-variant overflow-hidden border border-white/10 flex-shrink-0">
                        <img src={player.avatar} alt={player.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start">
                          <h4 className="font-sans text-xs font-bold text-white truncate">{player.name}</h4>
                          <span className="font-mono text-[10.5px] text-tertiary">#{player.number}</span>
                        </div>
                        
                        <div className="flex justify-between items-end mt-1.5">
                          <span className="font-headline text-[9.5px] text-on-surface-variant tracking-wider uppercase">
                            {player.position}
                          </span>
                          
                          <div className="flex gap-2 text-right">
                            {player.avg ? (
                              <div>
                                <p className="text-[8px] text-outline uppercase">AVG</p>
                                <p className="font-mono text-[10.5px] font-bold text-white">{player.avg}</p>
                              </div>
                            ) : (
                              <div>
                                <p className="text-[8px] text-outline uppercase font-mono">ERA</p>
                                <p className="font-mono text-[10.5px] font-bold text-white">{player.era}</p>
                              </div>
                            )}
                            <div className="bg-tertiary/15 text-tertiary text-[9px] px-1.5 py-0.5 rounded font-bold self-center">
                              Val: {player.rating}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {isRequested && (
                      <div className="absolute top-2 right-2 bg-tertiary rounded-full p-0.5">
                        <CheckCircle className="w-3.5 h-3.5 text-on-tertiary" />
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </section>

      </div>

    </div>
  );
}
