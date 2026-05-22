import { useState } from 'react';
import { Player } from '../types';
import { Sliders, Bolt, Shield, ArrowUp, ArrowDown, Sparkles, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface LineupTabProps {
  myPlayers: Player[];
  addLogMessage: (message: string) => void;
}

export default function LineupTab({ myPlayers, addLogMessage }: LineupTabProps) {
  // Strategy metrics state
  const [baseRunning, setBaseRunning] = useState<number>(78);
  const [pitcherHook, setPitcherHook] = useState<number>(50);
  const [shiftFrequency, setShiftFrequency] = useState<number>(92);
  const [activePreset, setActivePreset] = useState<string>('');

  // Player lineup batting sequence state
  // We grab first 9 hitters as batting lineup index initially
  const [lineupIds, setLineupIds] = useState<string[]>([
    'gk-trice',
    'gk-soto',
    'gk-judge',
    'gk-stanton',
    'gk-volpe',
    'gk-chisholm',
    'gk-cabrera',
    'gk-wells',
    'gk-dj'
  ]);

  const [hoveredNode, setHoveredNode] = useState<{ positionCode: string; name: string; stat: string } | null>(null);

  // Fallback map in case players have been traded
  const getPlayerDetails = (id: string, index: number): { name: string; position: string; statText: string } => {
    const p = myPlayers.find(item => item.id === id);
    if (p) {
      return {
        name: p.name,
        position: p.position,
        statText: p.avg ? `${p.position} | ${p.avg} AVG` : `${p.position} | ${p.era} ERA`
      };
    }
    // fallback if traded/removed
    const available = myPlayers[index % myPlayers.length];
    if (available) {
      return {
        name: available.name,
        position: available.position,
        statText: available.avg ? `${available.position} | ${available.avg} AVG` : `${available.position} | ${available.era} ERA`
      };
    }
    return { name: 'Squad Backup', position: 'OUTFIELDER', statText: '.250 AVG' };
  };

  // Promotes player up the sequence ordering
  const moveUp = (index: number) => {
    if (index === 0) return;
    setLineupIds(prev => {
      const copy = [...prev];
      const temp = copy[index];
      copy[index] = copy[index - 1];
      copy[index - 1] = temp;
      addLogMessage(`LINEUP: Promoted ${getPlayerDetails(temp, index).name} to spot #${index}`);
      return copy;
    });
  };

  // Demotes player down sequence ordering
  const moveDown = (index: number) => {
    if (index === lineupIds.length - 1) return;
    setLineupIds(prev => {
      const copy = [...prev];
      const temp = copy[index];
      copy[index] = copy[index + 1];
      copy[index + 1] = temp;
      addLogMessage(`LINEUP: Demoted ${getPlayerDetails(temp, index).name} to spot #${index + 2}`);
      return copy;
    });
  };

  // Apply defensive/aggressive strategy presets
  const applyPreset = (preset: 'AGGRESSIVE_SMALL' | 'DEFENSIVE_ANCHOR') => {
    if (preset === 'AGGRESSIVE_SMALL') {
      setBaseRunning(92);
      setPitcherHook(75);
      setShiftFrequency(35);
      setActivePreset('AGGRESSIVE_SMALL');
      addLogMessage("TACTICS: Applied 'Aggressive Small Ball' preset. Base aggressiveness pumped up.");
    } else if (preset === 'DEFENSIVE_ANCHOR') {
      setBaseRunning(40);
      setPitcherHook(30);
      setShiftFrequency(95);
      setActivePreset('DEFENSIVE_ANCHOR');
      addLogMessage("TACTICS: Applied 'Defensive Anchor' preset. Shift alignments enforced.");
    }
  };

  // Static defensive nodes coordinates & details
  const infieldNodes = [
    { code: 'CF', x: '50%', y: '16%', nameFallback: 'M. Trice', stat: '.312 AVG' },
    { code: 'LF', x: '24%', y: '22%', nameFallback: 'A. Judge', stat: '.301 AVG' },
    { code: 'RF', x: '76%', y: '22%', nameFallback: 'J. Soto', stat: '.294 AVG' },
    { code: 'SS', x: '36%', y: '40%', nameFallback: 'A. Volpe', stat: '.272 AVG' },
    { code: '2B', x: '64%', y: '40%', nameFallback: 'J. Chisholm', stat: '.259 AVG' },
    { code: '3B', x: '20%', y: '58%', nameFallback: 'O. Cabrera', stat: '.252 AVG' },
    { code: '1B', x: '80%', y: '58%', nameFallback: 'D. DJ', stat: '.238 AVG' },
    { code: 'P', x: '50%', y: '52%', nameFallback: 'M. Blade', stat: '3.12 ERA' },
    { code: 'C', x: '50%', y: '84%', nameFallback: 'A. Wells', stat: '.248 AVG' }
  ];

  const handleCommitLineup = () => {
    addLogMessage(`TACTICS: Lineup committed to system. Tuning: Run ${baseRunning}%, Hook ${pitcherHook}%, Shift ${shiftFrequency}%`);
    alert("Sports manager strategy sheet and defensive batting sequence saved!");
  };

  return (
    <div className="relative w-full text-on-surface bg-background mt-20 p-4 lg:p-6" id="lineup-dashboard">
      <div className="grid grid-cols-12 gap-6">
        
        {/* Left Aspect: Interactive Batting order sequencer list */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">
          <div className="glass-panel p-5 rounded-2xl shadow-xl flex flex-col border border-white/5 bg-black/30">
            <div className="flex items-center justify-between mb-4 border-b border-white/15 pb-3">
              <h2 className="font-headline text-lg text-primary uppercase font-bold tracking-wider flex items-center gap-2">
                <Sliders className="w-5 h-5 text-primary" />
                Defensive Batting Order
              </h2>
              <span className="text-[10px] bg-primary/10 text-primary border border-primary/20 px-2 py-0.5 rounded font-mono font-bold uppercase">9 Sequence slots</span>
            </div>

            {/* Draggable items mimicking list */}
            <div className="flex-1 overflow-y-auto space-y-2.5 max-h-[460px] pr-1.5 custom-scrollbar">
              {lineupIds.map((id, index) => {
                const details = getPlayerDetails(id, index);
                return (
                  <div 
                    key={index}
                    className="flex items-center justify-between p-2.5 bg-white/5 hover:bg-white/10 rounded-xl border border-white/5 transition-all group hover:border-primary/30"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="font-mono text-primary font-bold text-xs bg-black/40 w-6 h-6 rounded-full flex items-center justify-center border border-white/10 shrink-0">
                        {index + 1}
                      </span>
                      <div className="min-w-0">
                        <p className="font-headline font-semibold text-sm text-white uppercase truncate">{details.name}</p>
                        <p className="font-mono text-[9.5px] text-on-surface-variant uppercase tracking-wider">{details.statText}</p>
                      </div>
                    </div>

                    {/* Up Demote buttons action sequence */}
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={() => moveUp(index)}
                        disabled={index === 0}
                        className="p-1 hover:bg-white/5 rounded text-primary hover:text-white transition-all disabled:opacity-20 cursor-pointer"
                        title="Move Spot Up"
                      >
                        <ArrowUp className="w-4 h-4" />
                      </button>
                      <button 
                        onClick={() => moveDown(index)}
                        disabled={index === lineupIds.length - 1}
                        className="p-1 hover:bg-white/5 rounded text-primary hover:text-white transition-all disabled:opacity-20 cursor-pointer"
                        title="Move Spot Down"
                      >
                        <ArrowDown className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Center Aspect: Stylized Field schematic displaying active indicators */}
        <div className="col-span-12 lg:col-span-5 flex flex-col justify-between items-center bg-black/25 rounded-2xl p-4 border border-white/5 select-none relative h-[560px]">
          
          <div className="w-full text-center border-b border-white/5 pb-2">
            <h3 className="font-headline text-sm uppercase text-slate-300 font-bold tracking-widest">Interactive Diamond Grid Placement</h3>
            <p className="text-[10px] text-on-surface-variant">Hover nodes to preview individual seasonal roster statistics</p>
          </div>

          {/* Graphical baseball diamond arena placement layer */}
          <div className="relative w-full flex-1 max-w-[440px] aspect-[4/3] bg-surface-container/20 rounded-full border-[10px] border-white/5 mt-4 overflow-hidden shadow-inner flex items-center justify-center bg-cover bg-center">
            
            {/* Overlay diamond lines */}
            <div className="absolute w-[68%] h-[68%] border border-primary/10 rotate-45 pointer-events-none" />
            <div className="absolute w-[84%] h-[84%] border border-white/5 rounded-full pointer-events-none" />

            {/* Base runner markers indicators */}
            <div className="absolute w-2 h-2 bg-slate-400 rotate-45 top-[40%] left-[50%] -translate-x-1/2 -translate-y-1/2 border border-black" title="Second Base" />
            <div className="absolute w-2 h-2 bg-slate-400 rotate-45 top-[50%] left-[30%] -translate-x-1/2 -translate-y-1/2 border border-black" title="Third Base" />
            <div className="absolute w-2 h-2 bg-slate-400 rotate-45 top-[50%] left-[70%] -translate-x-1/2 -translate-y-1/2 border border-black" title="First Base" />

            {/* Positioning nodes map rendering */}
            {infieldNodes.map((node) => {
              const details = getPlayerDetails(lineupIds[infieldNodes.indexOf(node)] || 'gk-wells', infieldNodes.indexOf(node));
              const isP = node.code === 'P';

              return (
                <div 
                  key={node.code}
                  className="absolute"
                  style={{ left: node.x, top: node.y }}
                  onMouseEnter={() => setHoveredNode({ positionCode: node.code, name: details.name, stat: node.stat })}
                  onMouseLeave={() => setHoveredNode(null)}
                >
                  <motion.div
                    whileHover={{ scale: 1.15 }}
                    className={`w-9 h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center cursor-pointer font-headline text-sm md:text-base border transition-all shadow-md select-none ${
                      isP 
                        ? 'bg-primary/20 border-primary text-primary shadow-[0_0_12px_rgba(161,212,148,0.4)]' 
                        : 'bg-surface border-on-surface-variant/40 text-on-surface hover:border-primary'
                    }`}
                  >
                    {node.code}
                  </motion.div>
                </div>
              );
            })}

            {/* Hover floating information popup */}
            <AnimatePresence>
              {hoveredNode && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute bottom-4 left-1/2 -translate-x-1/2 w-48 bg-surface-container-highest border border-white/10 rounded-lg p-2.5 shadow-xl select-none text-center transform translate-y-0"
                >
                  <p className="font-mono text-[9px] text-primary uppercase font-extrabold tracking-widest">{hoveredNode.positionCode} Placement</p>
                  <p className="font-headline font-bold text-white text-xs uppercase mt-0.5 truncate">{hoveredNode.name}</p>
                  <p className="font-sans text-[10px] text-on-surface-variant bg-black/30 py-0.5 rounded border border-white/5 mt-1 font-semibold">
                    {hoveredNode.stat} Season
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

          </div>

          {/* Bottom active bullpen reserves cards */}
          <div className="w-full mt-4 grid grid-cols-2 gap-3 text-xs">
            <div className="glass-panel p-3 rounded-xl border border-white/5 bg-black/15">
              <h4 className="font-headline text-[10px] text-primary mb-2 uppercase font-extrabold tracking-widest">Active Bullpen</h4>
              <div className="flex gap-2">
                <div className="text-center">
                  <div className="w-8 h-8 rounded bg-white/5 border border-white/10 flex items-center justify-center font-mono font-bold text-[10px] text-slate-300">CP</div>
                  <span className="text-[9px] block text-on-surface-variant truncate w-8 mt-1">Weaver</span>
                </div>
                <div className="text-center">
                  <div className="w-8 h-8 rounded bg-white/5 border border-white/10 flex items-center justify-center font-mono font-bold text-[10px] text-slate-300">SU</div>
                  <span className="text-[9px] block text-on-surface-variant truncate w-8 mt-1">Holmes</span>
                </div>
              </div>
            </div>

            <div className="glass-panel p-3 rounded-xl border border-white/5 bg-black/15">
              <h4 className="font-headline text-[10px] text-primary mb-2 uppercase font-extrabold tracking-widest">Bench reserves</h4>
              <div className="flex gap-2">
                <div className="text-center">
                  <div className="w-8 h-8 rounded bg-white/5 border border-white/10 flex items-center justify-center font-mono font-bold text-[10px] text-slate-300">UT</div>
                  <span className="text-[9px] block text-on-surface-variant truncate w-8 mt-1">Trent</span>
                </div>
                <div className="text-center">
                  <div className="w-8 h-8 rounded bg-white/5 border border-white/10 flex items-center justify-center font-mono font-bold text-[10px] text-slate-300">OF</div>
                  <span className="text-[9px] block text-on-surface-variant truncate w-8 mt-1">Dom</span>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Right Aspect: Strategy Tuning Sliders & quick preset adapters */}
        <div className="col-span-12 lg:col-span-3 flex flex-col gap-4">
          <div className="glass-panel p-5 rounded-2xl border border-white/5 bg-black/30 flex flex-col gap-6 h-full justify-between">
            <div>
              <h2 className="font-headline text-lg text-primary uppercase font-bold tracking-wider mb-2">Manager Tactics</h2>
              <p className="text-[11px] text-on-surface-variant mb-4 select-none">Tweak active AI parameters to adjust simulated play percentages.</p>

              {/* Slider 1: Base running aggressiveness */}
              <div className="space-y-2 mb-4">
                <div className="flex justify-between items-end font-headline text-xs">
                  <label className="text-white uppercase font-bold tracking-wider">Base Aggressiveness</label>
                  <span className="font-mono text-primary font-bold">
                    {baseRunning > 85 ? 'High' : baseRunning > 50 ? 'Medium' : 'Conservative'} ({baseRunning}%)
                  </span>
                </div>
                <input 
                  type="range"
                  min="0"
                  max="100"
                  value={baseRunning}
                  onChange={(e) => {
                    setBaseRunning(parseInt(e.target.value));
                    setActivePreset('');
                  }}
                  className="w-full accent-primary h-1 rounded bg-white/10 outline-none cursor-pointer"
                />
              </div>

              {/* Slider 2: Pitcher Hook sensitivity */}
              <div className="space-y-2 mb-4">
                <div className="flex justify-between items-end font-headline text-xs">
                  <label className="text-white uppercase font-bold tracking-wider">Pitchers Hook hook</label>
                  <span className="font-mono text-primary font-bold">
                    {pitcherHook > 75 ? 'Quick' : pitcherHook > 40 ? 'Normal' : 'Patient'} ({pitcherHook}%)
                  </span>
                </div>
                <input 
                  type="range"
                  min="0"
                  max="100"
                  value={pitcherHook}
                  onChange={(e) => {
                    setPitcherHook(parseInt(e.target.value));
                    setActivePreset('');
                  }}
                  className="w-full accent-primary h-1 rounded bg-white/10 outline-none cursor-pointer"
                />
              </div>

              {/* Slider 3: Defensive Shift alignment */}
              <div className="space-y-2 mb-5">
                <div className="flex justify-between items-end font-headline text-xs">
                  <label className="text-white uppercase font-bold tracking-wider">Shift Frequency</label>
                  <span className="font-mono text-primary font-bold">
                    {shiftFrequency > 80 ? 'Always' : shiftFrequency > 40 ? 'Frequent' : 'Minimal'} ({shiftFrequency}%)
                  </span>
                </div>
                <input 
                  type="range"
                  min="0"
                  max="100"
                  value={shiftFrequency}
                  onChange={(e) => {
                    setShiftFrequency(parseInt(e.target.value));
                    setActivePreset('');
                  }}
                  className="w-full accent-primary h-1 rounded bg-white/10 outline-none cursor-pointer"
                />
              </div>

              {/* Tactical Preset override choices */}
              <div className="space-y-3 pt-3 border-t border-white/5 select-none">
                <h4 className="font-headline text-[10px] text-on-surface-variant font-extrabold uppercase tracking-widest">Coaching presets</h4>
                
                <button
                  onClick={() => applyPreset('AGGRESSIVE_SMALL')}
                  className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all cursor-pointer group ${
                    activePreset === 'AGGRESSIVE_SMALL' 
                      ? 'bg-primary-container/20 border-primary text-primary' 
                      : 'bg-white/5 border-white/10 text-on-surface-variant hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Bolt className="w-4 h-4 text-tertiary" />
                    <span className="font-headline text-xs uppercase tracking-wider font-semibold">Aggressive Small Ball</span>
                  </div>
                  {activePreset === 'AGGRESSIVE_SMALL' && <Check className="w-4 h-4 text-primary" />}
                </button>

                <button
                  onClick={() => applyPreset('DEFENSIVE_ANCHOR')}
                  className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all cursor-pointer group ${
                    activePreset === 'DEFENSIVE_ANCHOR' 
                      ? 'bg-primary-container/20 border-primary text-primary' 
                      : 'bg-white/5 border-white/10 text-on-surface-variant hover:text-white'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Shield className="w-4 h-4 text-primary" />
                    <span className="font-headline text-xs uppercase tracking-wider font-semibold">Defensive Anchor Tactics</span>
                  </div>
                  {activePreset === 'DEFENSIVE_ANCHOR' && <Check className="w-4 h-4 text-primary" />}
                </button>
              </div>
            </div>

            {/* Committer */}
            <button
              onClick={handleCommitLineup}
              className="w-full py-3.5 bg-primary text-on-primary font-headline text-lg uppercase font-black tracking-wider shadow-lg hover:brightness-110 active:scale-95 duration-200 rounded-lg cursor-pointer text-center"
            >
              Commit Lineup
            </button>
          </div>
        </div>

      </div>
    </div>
  );
}
