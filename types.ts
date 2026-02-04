
export enum MatchStatus {
  LIVE = 'live',
  UPCOMING = 'upcoming',
  FINISHED = 'finished'
}

export interface Match {
  id: string;
  homeTeam: string;
  awayTeam: string;
  homeLogo: string;
  awayLogo: string;
  league: string;
  time: string;
  status: MatchStatus;
  streamUrl: string;
  score?: string;
}

export enum AdPosition {
  HEADER = 'header',
  SIDEBAR = 'sidebar',
  FOOTER = 'footer'
}

export interface Advertisement {
  id: string;
  imageUrl: string;
  link: string;
  position: AdPosition;
  active: boolean;
}

export interface NewsPost {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  category: string;
}
