export interface MatchTeamInfo {
  name: string;
  shortname?: string;
  img?: string;
}

export interface MatchScore {
  r: number; // runs
  w: number; // wickets
  o: number; // overs
  inning: string; // e.g. "Coastal Kings Mangaluru Inning 1"
}

export interface Match {
  id: string;
  name: string;
  matchType: string; // t20, test, odi, firstclass, etc.
  status: string; // e.g. "Coastal Kings Mangaluru won by..."
  venue: string;
  date: string;
  dateTimeGMT: string;
  teams: string[];
  teamInfo?: MatchTeamInfo[];
  score?: MatchScore[];
  series_id: string;
  fantasyEnabled: boolean;
  bbbEnabled: boolean;
  hasSquad: boolean;
  matchStarted: boolean;
  matchEnded: boolean;
}

export interface CricketApiResponse {
  status: string;
  data: Match[];
  info: {
    hitsToday: number;
    hitsUsed: number;
    hitsLimit: number;
    credits: number;
    server: number;
    offsetRows: number;
    totalRows: number;
    queryTime: number;
    s: number;
    cache: number;
  };
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
  timestamp: string;
}

export interface Player {
  id: string;
  name: string;
  country: string;
}

export interface PlayerStat {
  fn: string;
  matchtype: string;
  stat: string;
  value: string;
}

export interface PlayerDetails {
  id: string;
  name: string;
  dateOfBirth?: string;
  role?: string;
  battingStyle?: string;
  bowlingStyle?: string;
  placeOfBirth?: string;
  country: string;
  playerImg?: string;
  stats?: PlayerStat[];
}

export interface UserProfile {
  username: string;
  favoriteTeam: string;
  title: string;
  avatarColor: string;
  bio?: string;
  savedPlayers?: string[]; // IDs of saved players
  savedMatches?: string[]; // IDs of saved matches
  isAdmin?: boolean;
}

export interface UserPrediction {
  id: string;
  matchName: string;
  predictionText: string;
  timestamp: string;
}

export interface SeriesInfo {
  id: string;
  name: string;
  startdate: string;
  enddate: string;
  odi: number;
  t20: number;
  test: number;
  squads: number;
  matches: number;
}

export interface SeriesApiResponse {
  status: string;
  data: {
    info: SeriesInfo;
    matchList?: any[];
  };
  source?: string;
}
