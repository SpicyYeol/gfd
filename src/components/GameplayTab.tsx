import React, { useState, useRef, Dispatch, SetStateAction } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ScoreboardState } from '../types';
import { Star, ShieldAlert, Award, Zap } from 'lucide-react';

interface GameplayTabProps {
  scoreboard: ScoreboardState;
  setScoreboard: Dispatch<SetStateAction<ScoreboardState>>;
  addLogMessage: (message: string) => void;
  earningsFunds: (amount: number) => void;
}

export default function GameplayTab({ scoreboard, setScoreboard, addLogMessage, earningsFunds }: GameplayTabProps) {
  const [selectedPitch, setSelectedPitch] = useState<'FASTBALL' | 'CURVE' | 'SLIDER' | 'CHANGEUP'>('FASTBALL');
  const [intensity, setIntensity] = useState<number>(75);
  const [isPitching, setIsPitching] = useState<boolean>(false);
  const [pitchOutcome, setPitchOutcome] = useState<string>('');
  const [ballAnimState, setBallAnimState] = useState<{ x: number; y: number; scale: number; opacity: number }>({ x: 0, y: 0, scale: 0.1, opacity: 0 });
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);
  const [speedLines, setSpeedLines] = useState<boolean>(false);

  const strikeZoneRef = useRef<HTMLDivElement>(null);

  const pitchInfo = {
    FASTBALL: { code: 'FB', speed: 98, color: 'text-primary' },
    CURVE: { code: 'CV', speed: 82, color: 'text-sky-400' },
    SLIDER: { code: 'SL', speed: 86, color: 'text-amber-400' },
    CHANGEUP: { code: 'CH', speed: 89, color: 'text-rose-400' }
  };

  const handlePitchSelect = (pitch: 'FASTBALL' | 'CURVE' | 'SLIDER' | 'CHANGEUP') => {
    if (isPitching) return;
    setSelectedPitch(pitch);
    addLogMessage(`Pitcher selected: ${pitch} (${pitchInfo[pitch].speed} MPH)`);
  };

  const handleIntensityChange = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isPitching) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const clickY = e.clientY - rect.top;
    const height = rect.height;
    // Calculate intensity percentage from bottom of meter
    const percent = Math.min(Math.max(Math.round(((height - clickY) / height) * 100), 10), 100);
    setIntensity(percent);
  };

  const deliverPitch = () => {
    if (isPitching) return;
    setIsPitching(true);
    setPitchOutcome('');

    // If intensity is very fast, spark the speed lines overlay
    if (intensity > 80) {
      setSpeedLines(true);
    }

    // Ball flight initial path (pitcher to home plate)
    setBallAnimState({ x: 0, y: -120, scale: 0.1, opacity: 1 });

    // Step 1: Fly Ball
    setTimeout(() => {
      // Final coordinate (hitting target zone)
      const finalX = (Math.random() - 0.5) * 80; // random offset
      const finalY = (Math.random() - 0.5) * 80;
      setBallAnimState({ x: finalX, y: finalY, scale: 2.2, opacity: 0.9 });

      // Create a visual impact ripple in target box
      setRipples(prev => [...prev, { id: Date.now(), x: finalX + 96, y: finalY + 128 }]);
    }, 400);

    // Step 2: Trigger Decision outcome
    setTimeout(() => {
      setBallAnimState(prev => ({ ...prev, opacity: 0 }));
      setSpeedLines(false);
      calculateOutcome();
    }, 600);
  };

  const calculateOutcome = () => {
    // Outcomes influenced slightly by selected pitch and intensity
    const possibleOutcomes = [
      { tag: 'STRIKE!', desc: 'Looking pitch fits the glove perfectly.', scoreEffect: 'strike' },
      { tag: 'SWING & MISS!', desc: 'Batter swing was totally missed.', scoreEffect: 'strike' },
      { tag: 'BALL!', desc: 'Out of the target box.', scoreEffect: 'ball' },
      { tag: 'FOUL!', desc: 'Smashed high into outer stands.', scoreEffect: 'foul' },
      { tag: 'SINGLE!', desc: 'Batter line drive to right field.', scoreEffect: 'single' },
      { tag: 'DOUBLE!', desc: 'Power hit deep into center alley.', scoreEffect: 'double' },
      { tag: 'HOME RUN!', desc: 'OVER THE MONSTER! GRAND SLAM CHROME!', scoreEffect: 'homerun' },
      { tag: 'OUT!', desc: 'Infield fly ball cleanly caught by Shortstop.', scoreEffect: 'out' }
    ];

    // Heavy weight strikes & balls for high intensity, random otherwise
    let outcomeIndex = Math.floor(Math.random() * possibleOutcomes.length);
    if (intensity > 90 && Math.random() > 0.4) {
      outcomeIndex = Math.random() > 0.5 ? 1 : 6; // Either Swing & Miss or Home Run risk!
    } else if (intensity < 40) {
      outcomeIndex = 2; // High probability of BALL
    }

    const res = possibleOutcomes[outcomeIndex];
    setPitchOutcome(res.tag);
    addLogMessage(`Sim outcome: ${res.tag} - ${res.desc}`);

    // Update scoreboard state
    setScoreboard(prev => {
      let b = prev.balls;
      let s = prev.strikes;
      let o = prev.outs;
      let ks = prev.knightsScore;
      let es = prev.empireScore;
      let f = prev.bases.first;
      let sec = prev.bases.second;
      let th = prev.bases.third;
      let pc = prev.pitchCount + 1;

      if (res.scoreEffect === 'strike') {
        s += 1;
        if (s >= 3) {
          s = 0;
          b = 0;
          o += 1;
          addLogMessage(`Batter struck out! Out #${o}`);
          earningsFunds(150); // managerial bonus
        }
      } else if (res.scoreEffect === 'ball') {
        b += 1;
        if (b >= 4) {
          b = 0;
          s = 0;
          addLogMessage(`Base on balls walk!`);
          // Walk runners
          if (f) {
            if (sec) {
              if (th) {
                if (prev.isInningTop) {
                  ks += 1;
                } else {
                  es += 1;
                }
                addLogMessage(`Walk scores 1 run!`);
              } else th = true;
            } else sec = true;
          } else f = true;
        }
      } else if (res.scoreEffect === 'foul') {
        if (s < 2) s += 1;
      } else if (res.scoreEffect === 'single') {
        s = 0;
        b = 0;
        earningsFunds(200);
        // Advance bases
        let scored = false;
        if (th) { scored = true; th = false; }
        if (sec) { th = true; sec = false; }
        if (f) { sec = true; }
        f = true;

        if (scored) {
          if (prev.isInningTop) ks += 1; else es += 1;
          addLogMessage(`RBI Single scores 1!`);
        }
      } else if (res.scoreEffect === 'double') {
        s = 0;
        b = 0;
        earningsFunds(350);
        let scoredCount = 0;
        if (th) { scoredCount++; th = false; }
        if (sec) { scoredCount++; sec = false; }
        if (f) { th = true; f = false; }
        sec = true;

        if (scoredCount > 0) {
          if (prev.isInningTop) ks += scoredCount; else es += scoredCount;
          addLogMessage(`Ripping Double scores ${scoredCount} runs!`);
        }
      } else if (res.scoreEffect === 'homerun') {
        s = 0;
        b = 0;
        earningsFunds(800);
        let scoredCount = 1; // batter runs
        if (f) { scoredCount++; f = false; }
        if (sec) { scoredCount++; sec = false; }
        if (th) { scoredCount++; th = false; }

        if (prev.isInningTop) ks += scoredCount; else es += scoredCount;
        addLogMessage(`🔥 HOME RUN! Clear the bases, scored ${scoredCount} runs!`);
      } else if (res.scoreEffect === 'out') {
        s = 0;
        b = 0;
        o += 1;
        if (o >= 3) {
          addLogMessage(`Sided retired! Switching inning play.`);
        }
      }

      // Inning management (3 outs changes half fields)
      let activeInning = prev.inning;
      let topInning = prev.isInningTop;
      if (o >= 3) {
        o = 0;
        b = 0;
        s = 0;
        f = false;
        sec = false;
        th = false;
        if (topInning) {
          activeInning = prev.inning.replace('TOP', 'BOT');
          topInning = false;
        } else {
          // Advance innings numbers
          const currentNumber = parseInt(prev.inning.match(/\d+/)?.at(0) || '5');
          activeInning = `TOP ${currentNumber + 1}th`;
          topInning = true;
        }
      }

      return {
        ...prev,
        balls: b,
        strikes: s,
        outs: o,
        knightsScore: ks,
        empireScore: es,
        bases: { first: f, second: sec, third: th },
        inning: activeInning,
        isInningTop: topInning,
        pitchCount: pc
      };
    });

    // Reset loop
    setTimeout(() => {
      setIsPitching(false);
    }, 1200);
  };

  return (
    <div className="relative w-full min-h-[calc(100vh-120px)] rounded-3xl overflow-hidden mt-20 p-6 md:p-8 flex flex-col justify-between" id="gameplay-viewport">
      {/* Background Stadium Wallpaper */}
      <div className="absolute inset-0 z-0">
        <img 
          className="w-full h-full object-cover brightness-[0.4] contrast-125" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDv8F11ace2Cm1GEHvxD0M_NXnA-c7bwGd1dWD5fkuOyu7jslgVSk-ootCUW17tqSoHdZbzvQo65tVxyBlo6S3UzbO1WWx6jaeUJNVY79WN4z5dGbCyFurYmXMmUgAzjrjLG8T-ELF4gJbPbL19sP12kc703CfGyURPrEaLhAcBSBe9d6YPETtPwCijF4PxIqniGGyH65g36_Z-jI7fBx4EyEE4G9glH45rw_yVyUBrZqjAY4NexbBj4TqWTCQUDF3t2hmtVJ3TOwZa" 
          alt="Baseball Night Arena Backdrop"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-70" />
      </div>

      {/* Speed Lines Overlay for Turbo intensity deliveries */}
      {speedLines && (
        <div className="absolute inset-0 bg-primary/5 pointer-events-none z-15 flex items-center justify-center overflow-hidden">
          <div className="absolute w-full h-full border-[10px] border-primary/20 animate-pulse rounded-2xl" />
          <div className="text-primary/10 select-none uppercase font-headline font-black text-9xl absolute scale-150 rotate-12">
            FAST DELIVERY
          </div>
        </div>
      )}

      {/* Main UI Floating Layout over Arena texture */}
      <div className="relative z-10 w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-start h-full pb-14">
        
        {/* Left Aspect: Scoreboard floating HUD */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-4">
          
          {/* Glass Board container with detailed stats */}
          <div className="glass-panel p-5 rounded-2xl border border-white/10 shadow-2xl flex flex-col gap-4">
            
            {/* Live Inning Indicator and bases diamond */}
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500 animate-pulse" />
                <span className="font-headline text-lg text-primary tracking-widest font-bold">
                  {scoreboard.isInningTop ? '▲' : '▼'} {scoreboard.inning}
                </span>
              </div>

              {/* Bases Diamond SVG Graphic */}
              <div className="relative flex items-center justify-center p-2 bg-black/30 rounded-lg">
                <svg className="rotate-45" height="42" viewBox="0 0 40 40" width="42">
                  {/* First base */}
                  <rect 
                    className={`${scoreboard.bases.first ? 'diamond-active' : 'text-white/20'}`} 
                    fill={scoreboard.bases.first ? '#a1d494' : 'none'} 
                    height="12" stroke="currentColor" strokeWidth="1.5" width="12" x="22" y="22" 
                  />
                  {/* Second base */}
                  <rect 
                    className={`${scoreboard.bases.second ? 'diamond-active' : 'text-white/20'}`} 
                    fill={scoreboard.bases.second ? '#a1d494' : 'none'} 
                    height="12" stroke="currentColor" strokeWidth="1.5" width="12" x="22" y="4" 
                  />
                  {/* Third base */}
                  <rect 
                    className={`${scoreboard.bases.third ? 'diamond-active' : 'text-white/20'}`} 
                    fill={scoreboard.bases.third ? '#a1d494' : 'none'} 
                    height="12" stroke="currentColor" strokeWidth="1.5" width="12" x="4" y="4" 
                  />
                </svg>
                <div className="absolute text-[8px] font-mono text-white/50 pointer-events-none uppercase">Bases</div>
              </div>
            </div>

            {/* Score lists */}
            <div className="flex flex-col gap-3">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-secondary-container flex items-center justify-center font-bold text-secondary text-sm">GK</div>
                  <span className="font-headline text-xl tracking-tight text-white uppercase">Knights</span>
                </div>
                <span className="font-headline text-4xl text-white font-extrabold">{scoreboard.knightsScore}</span>
              </div>

              <div className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-primary-container flex items-center justify-center font-bold text-primary text-sm">NY</div>
                  <span className="font-headline text-xl tracking-tight text-white uppercase text-primary">Empire</span>
                </div>
                <span className="font-headline text-4xl text-primary font-extrabold">{scoreboard.empireScore}</span>
              </div>
            </div>

            {/* Infield counts list (Balls, Strikes, Outs) */}
            <div className="grid grid-cols-3 gap-2 mt-2 pt-3 border-t border-white/10 text-xs font-mono">
              
              <div className="flex flex-col bg-black/20 p-2 rounded-lg items-center">
                <span className="text-on-surface-variant uppercase text-[10px] mb-1.5 font-bold">Balls</span>
                <div className="flex gap-1">
                  {[1, 2, 3].map((idx) => (
                    <div 
                      key={idx} 
                      className={`w-2.5 h-2.5 rounded-full border border-white/20 transition-all ${
                        scoreboard.balls >= idx ? 'pip-active-green' : 'bg-transparent'
                      }`} 
                    />
                  ))}
                </div>
              </div>

              <div className="flex flex-col bg-black/20 p-2 rounded-lg items-center">
                <span className="text-on-surface-variant uppercase text-[10px] mb-1.5 font-bold">Strikes</span>
                <div className="flex gap-1">
                  {[1, 2].map((idx) => (
                    <div 
                      key={idx} 
                      className={`w-2.5 h-2.5 rounded-full border border-white/20 transition-all ${
                        scoreboard.strikes >= idx ? 'pip-active-orange' : 'bg-transparent'
                      }`} 
                    />
                  ))}
                </div>
              </div>

              <div className="flex flex-col bg-black/20 p-2 rounded-lg items-center">
                <span className="text-on-surface-variant uppercase text-[10px] mb-1.5 font-bold">Outs</span>
                <div className="flex gap-1">
                  {[1, 2].map((idx) => (
                    <div 
                      key={idx} 
                      className={`w-2.5 h-2.5 rounded-full border border-white/20 transition-all ${
                        scoreboard.outs >= idx ? 'pip-active-red' : 'bg-transparent'
                      }`} 
                    />
                  ))}
                </div>
              </div>

            </div>

          </div>

          {/* Sub-HUD Details about batter and current pitcher stats */}
          <div className="glass-panel p-4 rounded-xl border border-white/10 flex items-center justify-between shadow-lg text-sm">
            <div className="flex flex-col">
              <span className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant">At Bat Spot</span>
              <span className="font-headline text-base text-white font-semibold mt-0.5">#24 {scoreboard.atBat}</span>
            </div>
            <div className="h-8 w-px bg-white/15" />
            <div className="flex flex-col text-right">
              <span className="text-[10px] uppercase font-bold tracking-widest text-on-surface-variant">Active Pitcher</span>
              <span className="font-headline text-base text-primary font-semibold mt-0.5">#11 {scoreboard.pitcher} ({scoreboard.pitchCount} P)</span>
            </div>
          </div>

        </div>

        {/* Center Aspect: Target strike zone overlay & dynamic simulation animations */}
        <div className="col-span-12 lg:col-span-4 flex flex-col items-center justify-center p-4 relative min-h-[300px]">
          
          {/* Active flying physical baseball layer */}
          <div className="absolute inset-0 pointer-events-none z-30 flex items-center justify-center">
            {isPitching && (
              <motion.div
                animate={ballAnimState}
                transition={{ type: 'tween', ease: 'easeInOut', duration: 0.6 }}
                className="w-10 h-10 rounded-full bg-white border-2 border-slate-300 shadow-[0_0_15px_rgba(255,255,255,1)] flex items-center justify-center overflow-hidden"
              >
                {/* Red stitching curves */}
                <div className="w-full h-px bg-red-500 absolute rotate-45" />
                <div className="w-full h-px bg-red-500 absolute -rotate-45" />
              </motion.div>
            )}

            {/* Bold outcome announcement typography with fade out layout */}
            <AnimatePresence>
              {pitchOutcome && (
                <motion.div
                  initial={{ scale: 0.3, opacity: 0 }}
                  animate={{ scale: [0.3, 1.2, 1.0], opacity: 1 }}
                  exit={{ scale: 1.5, opacity: 0 }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className="font-headline text-6xl md:text-7xl font-extrabold italic text-center select-none z-45"
                >
                  <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary via-white to-tertiary drop-shadow-[0_0_12px_rgba(161,212,148,0.8)]">
                    {pitchOutcome}
                  </span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Main static Grid strike zone with target coordinates */}
          <div 
            ref={strikeZoneRef}
            className="relative w-52 h-64 border-2 border-white/35 rounded-lg strike-zone-grid shadow-[0_0_40px_rgba(0,0,0,0.7)] bg-black/30 backdrop-blur-sm group"
          >
            {/* Target zone label strip */}
            <div className="absolute -bottom-8 left-0 right-0 text-center">
              <span className="font-headline font-semibold text-[10.5px] tracking-wider text-slate-300 bg-black/60 px-3 py-1 rounded backdrop-blur-md border border-white/10 uppercase">
                STRIKE TARGET ZONE
              </span>
            </div>

            {/* Highlighting pulse indicator */}
            <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-4.5 h-4.5 bg-tertiary rounded-full animate-ping opacity-75" />
            <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-tertiary rounded-full animate-pulse shadow-[0_0_15px_#ffb59d]" />

            {/* Render random click ripples layout */}
            {ripples.map(rip => (
              <motion.div
                key={rip.id}
                initial={{ scale: 0.2, opacity: 0.9 }}
                animate={{ scale: 2.2, opacity: 0 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="absolute w-12 h-12 border-2 border-primary rounded-full pointer-events-none"
                style={{ left: rip.x - 24, top: rip.y - 24 }}
              />
            ))}
          </div>

        </div>

        {/* Right Aspect: interactive wheels, chargers and big action delivery Button */}
        <div className="col-span-12 lg:col-span-4 flex flex-col gap-6 items-center">
          
          {/* Main controller grid layout */}
          <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-6 items-center">
            
            {/* Circular pitch selection disc spinner */}
            <div className="glass-panel p-6 rounded-full border border-white/15 relative w-60 h-60 flex items-center justify-center bg-black/40 shadow-xl">
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-40 h-40 border border-white/5 rounded-full" />
                <div className="w-24 h-24 border border-white/5 rounded-full" />
              </div>

              {/* Pitch choices circular nodes */}
              {/* Option 1: Fastball */}
              <button
                disabled={isPitching}
                onClick={() => handlePitchSelect('FASTBALL')}
                className={`absolute top-4 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full flex flex-col items-center justify-center cursor-pointer transition-all duration-300 ${
                  selectedPitch === 'FASTBALL' 
                    ? 'stadium-gradient border-2 border-white text-on-primary shadow-[0_0_15px_rgba(161,212,148,0.7)] scale-110 font-bold' 
                    : 'glass-panel border border-white/10 text-on-surface-variant hover:border-primary/50'
                }`}
              >
                <span className="font-headline text-xs font-bold">FB</span>
                <span className="text-[10px] font-mono whitespace-nowrap">98 MPH</span>
              </button>

              {/* Option 2: Curve */}
              <button
                disabled={isPitching}
                onClick={() => handlePitchSelect('CURVE')}
                className={`absolute right-4 top-1/2 -translate-y-1/2 w-16 h-16 rounded-full flex flex-col items-center justify-center cursor-pointer transition-all duration-300 ${
                  selectedPitch === 'CURVE' 
                    ? 'stadium-gradient border-2 border-white text-on-primary shadow-[0_0_15px_rgba(161,212,148,0.7)] scale-110 font-bold' 
                    : 'glass-panel border border-white/10 text-on-surface-variant hover:border-primary/50'
                }`}
              >
                <span className="font-headline text-xs font-bold">CV</span>
                <span className="text-[10px] font-mono whitespace-nowrap">82 MPH</span>
              </button>

              {/* Option 3: Slider */}
              <button
                disabled={isPitching}
                onClick={() => handlePitchSelect('SLIDER')}
                className={`absolute left-4 top-1/2 -translate-y-1/2 w-16 h-16 rounded-full flex flex-col items-center justify-center cursor-pointer transition-all duration-300 ${
                  selectedPitch === 'SLIDER' 
                    ? 'stadium-gradient border-2 border-white text-on-primary shadow-[0_0_15px_rgba(161,212,148,0.7)] scale-110 font-bold' 
                    : 'glass-panel border border-white/10 text-on-surface-variant hover:border-primary/50'
                }`}
              >
                <span className="font-headline text-xs font-bold">SL</span>
                <span className="text-[10px] font-mono whitespace-nowrap">86 MPH</span>
              </button>

              {/* Option 4: Changeup */}
              <button
                disabled={isPitching}
                onClick={() => handlePitchSelect('CHANGEUP')}
                className={`absolute bottom-4 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full flex flex-col items-center justify-center cursor-pointer transition-all duration-300 ${
                  selectedPitch === 'CHANGEUP' 
                    ? 'stadium-gradient border-2 border-white text-on-primary shadow-[0_0_15px_rgba(161,212,148,0.7)] scale-110 font-bold' 
                    : 'glass-panel border border-white/10 text-on-surface-variant hover:border-primary/50'
                }`}
              >
                <span className="font-headline text-xs font-bold">CH</span>
                <span className="text-[10px] font-mono whitespace-nowrap">89 MPH</span>
              </button>

              {/* Center status label */}
              <div className="text-center z-10 select-none bg-black/60 px-3 py-1.5 rounded-xl border border-white/5">
                <span className="font-headline text-[10px] text-primary block uppercase tracking-wide font-extrabold">Active</span>
                <span className="font-headline text-sm text-white tracking-widest font-bold">{selectedPitch}</span>
              </div>
            </div>

            {/* Custom interactive click vertical Intensity Charger */}
            <div className="flex flex-col items-center select-none gap-2">
              <div 
                onClick={handleIntensityChange}
                className="glass-panel p-3.5 rounded-2xl border border-white/10 h-60 w-18 flex flex-col items-center justify-between cursor-pointer group shadow-lg bg-black/35"
                title="Tap level to adjust stadium delivery force"
              >
                <span className="font-headline text-[10px] leading-tight uppercase tracking-wider text-on-surface-variant group-hover:text-primary transition-colors text-center font-bold">
                  Force
                </span>
                
                {/* Visual bar content */}
                <div className="flex-1 w-3 bg-white/5 rounded-full my-3 relative overflow-hidden border border-white/5">
                  <div 
                    className="absolute bottom-0 w-full stadium-gradient shadow-[0_0_12px_rgba(161,212,148,0.8)] rounded-full transition-all duration-200" 
                    style={{ height: `${intensity}%` }} 
                  />
                  <div 
                    className="absolute w-full h-0.5 bg-white z-10 shadow-[0_0_6px_#fff]" 
                    style={{ bottom: `${intensity}%` }} 
                  />
                </div>
                
                <span className="font-mono text-xs text-primary font-bold">{intensity}%</span>
              </div>
              <span className="text-[10px] font-mono text-on-surface-variant">Intensity Gauge</span>
            </div>

          </div>

          {/* Large Action trigger delivery button */}
          <button
            onClick={deliverPitch}
            disabled={isPitching}
            className={`stadium-gradient text-on-primary w-44 h-44 rounded-full font-headline text-2xl uppercase font-black tracking-wider shadow-[0_10px_35px_rgba(161,212,148,0.4)] border-4 border-white/30 hover:scale-105 active:scale-95 transition-all flex flex-col items-center justify-center cursor-pointer gap-2 ${
              isPitching ? 'opacity-50 cursor-not-allowed scale-95' : 'pulse-glow'
            }`}
          >
            <Zap className={`w-8 h-8 ${intensity > 85 ? 'text-yellow-300 animate-bounce' : 'text-white'}`} />
            <span>Deliver<br />Pitch</span>
          </button>

        </div>

      </div>

      {/* Extra tactical coaching selection buttons */}
      <div className="relative z-10 flex flex-wrap gap-4 items-center justify-center p-3 bg-black/40 rounded-2xl border border-white/10 shadow-lg pointer-events-auto">
        <button 
          onClick={() => {
            alert("Roster Base Stealing alert triggered! Base runners running on next delivery.");
            addLogMessage("COACHING: Order Base Stealing tactic enabled.");
          }}
          className="glass-panel hover:bg-white/10 px-5 py-2 rounded-lg border border-white/10 font-headline text-xs uppercase text-white hover:text-primary transition-all cursor-pointer"
        >
          Steal Base
        </button>
        <button 
          onClick={() => {
            alert("Bunt strategy activated! Batter will look for short grounder.");
            addLogMessage("COACHING: Batter bunts instruction recorded.");
          }}
          className="glass-panel hover:bg-white/10 px-5 py-2 rounded-lg border border-white/10 font-headline text-xs uppercase text-white hover:text-primary transition-all cursor-pointer"
        >
          Bunt
        </button>

        <div className="h-6 w-px bg-white/10 hidden md:block" />

        <div className="flex border border-white/20 rounded-lg overflow-hidden h-9 text-xs font-headline font-bold">
          <button className="px-3.5 bg-primary text-on-primary uppercase cursor-pointer">Aggressive</button>
          <button className="px-3.5 glass-panel text-on-surface-variant hover:text-white uppercase cursor-pointer">Neutral</button>
          <button className="px-3.5 glass-panel text-on-surface-variant hover:text-white uppercase cursor-pointer">Safe</button>
        </div>
      </div>
    </div>
  );
}
