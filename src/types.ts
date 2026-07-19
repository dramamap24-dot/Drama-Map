export type DramaCategory = 'Korean' | 'Chinese' | 'Japanese' | 'Thai' | 'Others';

export type DramaStatus = 'Completed' | 'Ongoing' | 'Upcoming';

export interface EpisodeLink {
  id: string;
  title: string;
  url: string;
  addedDate: string;
}

export interface Drama {
  id: string;
  title: string;
  category: DramaCategory;
  rating: number;
  year: number;
  status: DramaStatus;
  posterUrl: string;
  bannerUrl?: string;
  synopsis: string;
  genres: string[];
  episodes: EpisodeLink[];
  isTrending?: boolean;
  isPopular?: boolean;
  isRecent?: boolean;
}

export interface NotificationItem {
  id: string;
  type: 'episode' | 'trending' | 'security';
  title: string;
  description: string;
  time: string;
  read?: boolean;
}

export type ActiveTab = 'discover' | 'search' | 'all' | 'library' | 'add';
