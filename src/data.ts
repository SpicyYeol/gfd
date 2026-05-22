import { Player, StandingsRecord, MatchResult } from './types';

export const INITIAL_GOTHAM_KNIGHTS: Player[] = [
  {
    id: 'gk- sterling',
    name: 'Jack Sterling',
    number: '14',
    position: 'SHORTSTOP',
    team: 'Gotham Knights',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCvZyNtU-gDCt3Ig1SCis_jiXF9b4Rs74W_BP0fDm_nSNthBO2knlkiM8PGsadokV4rIViwaFwJ0tjm2Rgqorrxq2wklS6ODYRbFybV8qbnCh-eovpaG7VFSI2JXlWnIUZ3U1aoUOzMaxJG6-gXigjKm8Rd3yjna3c74ZY6YIZMZS6nDZXzugIvm49TXsR6QMzlqUYm0PhcQxPnFxsPkSgIqMn7BONgyAV_03VECiMHrjnxHyDLLRQUl2LIE120sfl8uaLHiWREYZVj',
    avg: '.294',
    hr: 22,
    rating: 85
  },
  {
    id: 'gk-blade',
    name: 'Marcus Blade',
    number: '55',
    position: 'PITCHER (R)',
    team: 'Gotham Knights',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBuBJIQsd72DNubslRePu7Gse8buZSELDhOGB_9Jv3ly9B2w0E4wnAlJ8M5oLURZzv8Rj0rUQ-qiP_sbQu2jk7m59nB3FVenItRzYyy6TQtxBvxVFYDJzfWCsXgyiO5Ssu6pbtzIGmpkcl3wa6Mdsd8EaMtyV4WTnr1M3ajPuhAzy_pQed-U080LhWvf7oFXJOYIDgnWjrxOa1xiNhL7s7FVMkQe3ItanSF9Hk9t5C-GdxcxzkjP6H4VP2QdUal4voC60UfKLr_SI_L',
    era: '3.12',
    k9: '10.4',
    rating: 89
  },
  {
    id: 'gk-trice',
    name: 'Marcus Trice',
    number: '08',
    position: 'CENTER FIELD',
    team: 'Gotham Knights',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=200',
    avg: '.312',
    hr: 18,
    rating: 82
  },
  {
    id: 'gk-soto',
    name: 'Juan Soto',
    number: '22',
    position: 'RIGHT FIELD',
    team: 'Gotham Knights',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    avg: '.294',
    hr: 31,
    rating: 88
  },
  {
    id: 'gk-judge',
    name: 'Aaron Judge',
    number: '99',
    position: 'LEFT FIELD',
    team: 'Gotham Knights',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    avg: '.301',
    hr: 45,
    rating: 95
  },
  {
    id: 'gk-stanton',
    name: 'Gianco Stanton',
    number: '27',
    position: 'DESIGNATED HITTER',
    team: 'Gotham Knights',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
    avg: '.265',
    hr: 28,
    rating: 79
  },
  {
    id: 'gk-volpe',
    name: 'Anthony Volpe',
    number: '11',
    position: 'SHORTSTOP',
    team: 'Gotham Knights',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200',
    avg: '.272',
    hr: 14,
    rating: 78
  },
  {
    id: 'gk-chisholm',
    name: 'Jazz Chisholm',
    number: '02',
    position: 'SECOND BASE',
    team: 'Gotham Knights',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&q=80&w=200',
    avg: '.259',
    hr: 19,
    rating: 77
  },
  {
    id: 'gk-cabrera',
    name: 'Oswald Cabrera',
    number: '37',
    position: 'THIRD BASE',
    team: 'Gotham Knights',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200',
    avg: '.252',
    hr: 8,
    rating: 74
  },
  {
    id: 'gk-wells',
    name: 'Austin Wells',
    number: '28',
    position: 'CATCHER',
    team: 'Gotham Knights',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200',
    avg: '.248',
    hr: 12,
    rating: 73
  },
  {
    id: 'gk-dj',
    name: 'D. DJ LeMahieu',
    number: '26',
    position: 'FIRST BASE',
    team: 'Gotham Knights',
    avatar: 'https://images.unsplash.com/photo-1531427186611-ecfd6d936c79?auto=format&fit=crop&q=80&w=200',
    avg: '.238',
    hr: 6,
    rating: 71
  }
];

export const OTHER_TEAMS_PLAYERS: Player[] = [
  // Metro Bulls
  {
    id: 'mb-luna',
    name: 'Danny Luna',
    number: '03',
    position: 'CENTER FIELD',
    team: 'Metro Bulls',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAerMlvmjqt9-UDDtTc-xCNu9L4V9VPwb-hGxBhgQeWX2lnnbgZQoD0H38dJbP7Ow0imE8DGcb8HBzIZQ92-DkPSV6ncexVgAg28ZEFce2ZiVNHRpWrt58I86Da5m-_9Z3l9oRp63fD0fMl9dHdOa-b5XIjSgQqTDhQnhW2pQBYfgewphajexx-TLJQGX1Fu8a8zeCDdfbze7nxlP2GVXxHPmDZ2M8rvWWoeZSxPmvaUV6IhlMLGXn4syKS_MvrLpVDdHExyOL8kiNF',
    avg: '.312',
    hr: 15,
    rating: 84
  },
  {
    id: 'mb-xang',
    name: 'Toby Xang',
    number: '28',
    position: 'CATCHER',
    team: 'Metro Bulls',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAfa5nJJe8ngsMQ18j__eliNOAoUxThogSNw91XHJFV8y4UWlcVB6EBRpGYC0twMob9yGC4JXzDnIjx_EdXGQYBDdsvzsPnBw5O-8y7M7CU1lOQA1g7P4MCA_N7GyHW3yDcDpisrZZsywu52xFlS94zToZFbFzFn2Xv_Ht73tIeM0b2ypT2JN_f79RwNwydCZ6HrlQ-Zop2jzg_ZWhd8IV1q2iC-qxzHWhrlRcS-t8FJdL6nZS_3-oi_gr3ugvtdwFeJp2XtRVmZyeS',
    avg: '.255',
    csPct: '38%',
    rating: 78
  },
  {
    id: 'mb-miller',
    name: 'Jaxson Miller',
    number: '25',
    position: 'FIRST BASE',
    team: 'Metro Bulls',
    avatar: 'https://lh3.googleusercontent.com/a0DS5qyQM0DnjIm2HejNVbXpag91-cIQF8leCF-Z1qxAA1zWtvOW-8GOyKafC2bCJFcNlRfRsTViCVIm8GKXLQVfWPWVPEP51PzbUTXcpMElV_gv2g0nZOwvKYYqxmX8-3xtJXMoIvWOil0XBbvtb0PH5V5m0e4pVH7cc86yHVNRMUJXqyfNm6TG7wNsNcvZIbYPgyZ8FUMv5cerXuNeeYOMkQcwloQTfq5K4sXQxxLsij591jlFPZu-cCZEXB4EjylLied5C9ZHPB',
    avg: '.322',
    hr: 42,
    rating: 94
  },
  {
    id: 'mb-perez',
    name: 'Carlos Perez',
    number: '17',
    position: 'PITCHER (R)',
    team: 'Metro Bulls',
    avatar: 'https://images.unsplash.com/photo-1500048993953-d23a436266cf?auto=format&fit=crop&q=80&w=200',
    era: '3.45',
    k9: '9.8',
    rating: 81
  },

  // Iron Bay Raiders
  {
    id: 'ibr-thorn',
    name: 'Silas Thorne',
    number: '31',
    position: 'PITCHER (L)',
    team: 'Iron Bay Raiders',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
    era: '2.31',
    k9: '11.2',
    rating: 90
  },
  {
    id: 'ibr-sato',
    name: 'Kenji Sato',
    number: '51',
    position: 'LEFT FIELD',
    team: 'Iron Bay Raiders',
    avatar: 'https://images.unsplash.com/photo-1489980508314-941910ded1f4?auto=format&fit=crop&q=80&w=200',
    avg: '.318',
    hr: 21,
    rating: 86
  },
  {
    id: 'ibr-gordon',
    name: 'Derrick Gordon',
    number: '05',
    position: 'SHORTSTOP',
    team: 'Iron Bay Raiders',
    avatar: 'https://images.unsplash.com/photo-1506803682981-6e718a9dd3ee?auto=format&fit=crop&q=80&w=200',
    avg: '.278',
    hr: 16,
    rating: 80
  },

  // Summit Peaks
  {
    id: 'sp-velo',
    name: 'Marco Velo',
    number: '44',
    position: 'PITCHER (R)',
    team: 'Summit Peaks',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC6ymGXPNmpaBSqvtdWrFCIEcPDA3xfEv3SgQD-ewezVQaX_UjkLorpZg4WdH3FKg9SwD3IeGv5txkf2DGvjgGFQ9ZdJ2H11up4RN3DZbKXX2YPqULRwtKIWap4dIHYBFK_G9vw6gMvjF3gdh816LC1CoHLmr5IwAdybmPLw8gCr6KC5-neBcVgUbYqLrFIh9pYqmX8-G0aaf7D9sdJ6v1Kr6tYopBAfQeaFtoaQoa4_201zlLMRDfuiLI_scUGiiuLoSIZew4SAn9Y',
    era: '2.14',
    k9: '10.8',
    rating: 93
  },
  {
    id: 'sp-wild',
    name: 'Chase Wild',
    number: '99',
    position: 'PITCHER (L)',
    team: 'Summit Peaks',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBAV0vaDlfkT-yRwTX61Ib7n9a0vMrtWreL23y4aQBr6dQi2B1IuQcJdHfBO-5xSdyfC6xZMVL2Ue3v83NW9KV7HBDa71zVgnPLwKlPchxaX5L3Gt6gMADcTYa6SS1GtTBReH0k-CsqX4ou5H6GcbsK_58dzRiYPaYte-oayM3iAUEauuIcK3YWZbAAdImycSmIn7vtEejEXTfdfWRmieMHsvn1Gekwe9N-JVUiccAaFsJT3sXwArHJlNvkg33ybBjD6Mkti5wzfAzC',
    era: '2.56',
    k9: '13.1',
    rating: 92
  },
  {
    id: 'sp-knight',
    name: 'Aaron Knight',
    number: '07',
    position: 'THIRD BASE',
    team: 'Summit Peaks',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=200',
    avg: '.285',
    hr: 37,
    rating: 87
  }
];

export const INITIAL_STANDINGS_AL: StandingsRecord[] = [
  { teamCode: 'NYY', name: 'New York Empire', wins: 82, losses: 45, pct: '.646', gb: '—', streak: 'W4', l10: '8-2', logoColorClass: 'bg-secondary-container text-secondary' },
  { teamCode: 'BOS', name: 'Boston Red Sox', wins: 75, losses: 52, pct: '.591', gb: '7.0', streak: 'L1', l10: '6-4', logoColorClass: 'bg-tertiary-container text-tertiary' },
  { teamCode: 'TOR', name: 'Toronto Blue Jays', wins: 68, losses: 59, pct: '.535', gb: '14.0', streak: 'W1', l10: '5-5', logoColorClass: 'bg-surface-container-highest text-primary' },
  { teamCode: 'BAL', name: 'Baltimore Orioles', wins: 62, losses: 65, pct: '.488', gb: '20.0', streak: 'L3', l10: '4-6', logoColorClass: 'bg-on-secondary-fixed-variant text-secondary' },
  { teamCode: 'TB', name: 'Tampa Bay Rays', wins: 58, losses: 69, pct: '.457', gb: '24.0', streak: 'W2', l10: '3-7', logoColorClass: 'bg-tertiary-fixed-dim text-black' }
];

export const INITIAL_STANDINGS_NL: StandingsRecord[] = [
  { teamCode: 'LAD', name: 'Los Angeles Dodgers', wins: 85, losses: 42, pct: '.669', gb: '—', streak: 'W5', l10: '9-1', logoColorClass: 'bg-secondary-container text-secondary' },
  { teamCode: 'SFG', name: 'San Francisco Giants', wins: 71, losses: 56, pct: '.559', gb: '14.0', streak: 'L2', l10: '5-5', logoColorClass: 'bg-primary-container text-primary' },
  { teamCode: 'SD', name: 'San Diego Padres', wins: 69, losses: 58, pct: '.543', gb: '16.0', streak: 'W2', l10: '7-3', logoColorClass: 'bg-surface-container-high text-tertiary' },
  { teamCode: 'ARI', name: 'Arizona Diamondbacks', wins: 64, losses: 63, pct: '.504', gb: '21.0', streak: 'L1', l10: '4-6', logoColorClass: 'bg-surface-container-highest text-on-surface' },
  { teamCode: 'COL', name: 'Colorado Rockies', wins: 48, losses: 79, pct: '.378', gb: '37.0', streak: 'L4', l10: '2-8', logoColorClass: 'bg-error-container text-error' }
];

export const RECENT_RESULTS: MatchResult[] = [
  { id: '1', inningText: 'FINAL / 9 INN', teamA: 'NY', teamAScore: 6, teamAColor: 'bg-secondary-container text-secondary', teamB: 'BOS', teamBScore: 4, teamBColor: 'bg-tertiary-container text-tertiary', isCompleted: true, isKnightsWin: true },
  { id: '2', inningText: 'FINAL / 11 INN', teamA: 'LA', teamAScore: 2, teamAColor: 'bg-on-secondary-fixed-variant text-secondary', teamB: 'SF', teamBScore: 3, teamBColor: 'bg-surface-container-highest text-primary', isCompleted: true, isKnightsWin: false },
  { id: '3', inningText: 'FINAL / 9 INN', teamA: 'CHI', teamAScore: 8, teamAColor: 'bg-primary-container text-primary', teamB: 'STL', teamBScore: 7, teamBColor: 'bg-tertiary-container text-tertiary', isCompleted: true, isKnightsWin: true },
  { id: '4', inningText: 'FINAL / 9 INN', teamA: 'MIA', teamAScore: 1, teamAColor: 'bg-secondary-container text-secondary', teamB: 'ATL', teamBScore: 5, teamBColor: 'bg-surface-container-highest text-primary', isCompleted: true, isKnightsWin: false }
];
