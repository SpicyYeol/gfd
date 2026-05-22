export interface Player {
  id: string;
  name: string;
  number: string;
  position: string;
  team: string; // 'Gotham Knights' | 'Metro Bulls' | 'Iron Bay Raiders' | 'Summit Peaks'
  avatar: string;
  avg?: string;
  hr?: number;
  era?: string;
  k9?: string;
  csPct?: string; // Catcher's CS%
  rating: number; // Value rating for trading (e.g., 20 - 99)
}

export interface ScoreboardState {
  inning: string; // "TOP 5th" | "BOT 5th" | etc.
  isInningTop: boolean;
  knightsScore: number;
  empireScore: number;
  balls: number;
  strikes: number;
  outs: number;
  bases: {
    first: boolean;
    second: boolean;
    third: boolean;
  };
  atBat: string;
  pitcher: string;
  pitchCount: number;
}

export interface TradeState {
  myOfferedIds: string[];
  theirRequestedIds: string[];
  targetTeam: string;
  searchQuery: string;
}

export interface LineupStrategy {
  baseRunning: number; // percentage
  pitcherHook: number; // percentage
  shiftFrequency: number; // percentage
  battingOrder: string[]; // Player IDs in sequence
  activeBullpen: { role: string; name: string }[];
  benchReserve: string[]; // Player IDs
}

export interface StandingsRecord {
  teamCode: string;
  name: string;
  wins: number;
  losses: number;
  pct: string;
  gb: string;
  streak: string;
  l10: string;
  logoColorClass: string;
}

export interface MatchResult {
  id: string;
  inningText: string;
  teamA: string;
  teamAScore: number;
  teamAColor: string;
  teamB: string;
  teamBScore: number;
  teamBColor: string;
  isCompleted: boolean;
  isKnightsWin: boolean;
}
