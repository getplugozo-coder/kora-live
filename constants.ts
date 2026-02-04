
import { Match, MatchStatus, Advertisement, AdPosition, NewsPost } from './types';

export const INITIAL_MATCHES: Match[] = [
  {
    id: '1',
    homeTeam: 'ريال مدريد',
    awayTeam: 'برشلونة',
    homeLogo: 'https://upload.wikimedia.org/wikipedia/en/thumb/5/56/Real_Madrid_CF.svg/1200px-Real_Madrid_CF.svg.png',
    awayLogo: 'https://upload.wikimedia.org/wikipedia/en/thumb/4/47/FC_Barcelona.svg/1200px-FC_Barcelona.svg.png',
    league: 'الدوري الإسباني',
    time: '21:00',
    status: MatchStatus.LIVE,
    streamUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    score: '2 - 1'
  },
  {
    id: '2',
    homeTeam: 'ليفربول',
    awayTeam: 'مانشستر سيتي',
    homeLogo: 'https://upload.wikimedia.org/wikipedia/en/thumb/0/0c/Liverpool_FC.svg/1200px-Liverpool_FC.svg.png',
    awayLogo: 'https://upload.wikimedia.org/wikipedia/en/thumb/e/eb/Manchester_City_FC_badge.svg/1200px-Manchester_City_FC_badge.svg.png',
    league: 'الدوري الإنجليزي',
    time: '19:30',
    status: MatchStatus.UPCOMING,
    streamUrl: '',
    score: '0 - 0'
  }
];

export const INITIAL_ADS: Advertisement[] = [
  {
    id: 'a1',
    imageUrl: 'https://picsum.photos/1200/150?random=1',
    link: 'https://google.com',
    position: AdPosition.HEADER,
    active: true
  },
  {
    id: 'a2',
    imageUrl: 'https://picsum.photos/300/600?random=2',
    link: 'https://google.com',
    position: AdPosition.SIDEBAR,
    active: true
  }
];

export const INITIAL_NEWS: NewsPost[] = [
  {
    id: 'n1',
    title: 'ميركاتو الشتاء: صفقات كبرى منتظرة في الدوري السعودي',
    excerpt: 'تتجه الأنظار نحو أندية الصدارة في الدوري السعودي لتدعيم صفوفها بأسماء عالمية جديدة...',
    image: 'https://picsum.photos/800/450?sports=1',
    date: '2024-10-25',
    category: 'ميركاتو'
  },
  {
    id: 'n2',
    title: 'دوري أبطال أوروبا: قمة نارية تجمع بين بايرن ميونخ وباريس سان جيرمان',
    excerpt: 'تستعد الجماهير لمواجهة من العيار الثقيل في دور المجموعات من البطولة القارية الأهم...',
    image: 'https://picsum.photos/800/450?sports=2',
    date: '2024-10-24',
    category: 'دوري أبطال أوروبا'
  }
];
