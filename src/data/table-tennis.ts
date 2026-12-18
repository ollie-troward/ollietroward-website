// Ollie's table tennis record. Add a season here and the homepage line and /table-tennis update on the next build.
// Own results only: never add opponents' or team-mates' names.

/** A season in a standard league, scored as matches won. */
export interface LeagueSeason {
  /** Season label, for example 'Winter 2024–25'. Seasons with the same label are combined on the homepage. */
  season: string;
  league: string;
  division: string;
  club: string;
  team: string;
  played: number;
  won: number;
  /** Player of the match awards. */
  pom?: number;
  note?: string;
}

/** A season in a handicap league, where the handicap falling is the measure of progress (lower is stronger). */
export interface HandicapSeason {
  season: string;
  league: string;
  club: string;
  team: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  /** Points scored out of two per match, halves included. */
  points: number;
  handicapStart: number;
  handicapEnd: number;
  handicapBest: number;
  pom?: number;
}

export const status = 'Between clubs since moving to Tewkesbury, and looking to get back into a league.';

export const leagueSeasons: LeagueSeason[] = [
  {
    season: 'Winter 2023–24',
    league: 'Barnets Table Tennis League',
    division: 'Division 4',
    club: 'Barnet Table Tennis Club',
    team: 'Winter A Team',
    played: 27,
    won: 18,
    pom: 4,
  },
  {
    season: 'Winter 2024–25',
    league: 'Barnets Table Tennis League',
    division: 'Division 3',
    club: 'Barnet Table Tennis Club',
    team: 'Winter A Team',
    played: 42,
    won: 32,
    pom: 6,
    note: 'Up a division, and the win rate still went up.',
  },
  {
    season: 'Winter 2024–25',
    league: 'North Middlesex League',
    division: 'Division 3',
    club: 'Barnet Table Tennis Club',
    team: 'Barnet 1',
    played: 12,
    won: 10,
    pom: 2,
  },
];

export const handicapSeasons: HandicapSeason[] = [
  {
    season: 'Summer 2023',
    league: 'Barnet Summer League',
    club: 'Barnet Table Tennis Centre',
    team: 'The A Team',
    played: 29,
    won: 9,
    drawn: 14,
    lost: 6,
    points: 31,
    handicapStart: 260,
    handicapEnd: 220,
    handicapBest: 185,
    pom: 1,
  },
  {
    season: 'Summer 2024',
    league: 'Barnet Summer League',
    club: 'Barnet Table Tennis Centre',
    team: 'The A Team',
    played: 35,
    won: 13,
    drawn: 12,
    lost: 10,
    points: 37.5,
    handicapStart: 180,
    handicapEnd: 130,
    handicapBest: 120,
  },
  {
    season: 'Summer 2025',
    league: 'Barnet Summer League',
    club: 'Barnet Table Tennis Centre',
    team: 'The A Team',
    played: 36,
    won: 14,
    drawn: 12,
    lost: 10,
    points: 40,
    handicapStart: 140,
    handicapEnd: 105,
    handicapBest: 100,
  },
];

export const pct = (won: number, played: number) => Math.round((won / played) * 100);

/** League seasons combined per season label, oldest first: the homepage graph. */
export function winRateBySeason() {
  const bySeason = new Map<string, { played: number; won: number }>();
  for (const { season, played, won } of leagueSeasons) {
    const total = bySeason.get(season) ?? { played: 0, won: 0 };
    bySeason.set(season, { played: total.played + played, won: total.won + won });
  }
  return [...bySeason].map(([season, { played, won }]) => ({ season, played, won, rate: pct(won, played) }));
}

const blocks = ['▁', '▂', '▃', '▄', '▅', '▆', '▇', '█'];

/** One block character per season, scaled 0–100%. */
export function sparkline(rates: number[]) {
  return rates.map((rate) => blocks[Math.min(blocks.length - 1, Math.floor((rate / 100) * blocks.length))]).join('');
}
