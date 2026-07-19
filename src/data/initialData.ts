import { Drama, NotificationItem } from '../types';

export const INITIAL_DRAMAS: Drama[] = [
  {
    id: 'queen-of-tears',
    title: 'Queen of Tears',
    category: 'Korean',
    rating: 9.5,
    year: 2024,
    status: 'Completed',
    posterUrl: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=800&auto=format&fit=crop',
    bannerUrl: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=1600&auto=format&fit=crop',
    synopsis: 'The queen of department stores and her small-town husband weather a marital crisis — until love miraculously begins to bloom anew against all odds.',
    genres: ['Romance', 'Comedy', 'Drama', 'Melodrama'],
    isTrending: true,
    isPopular: true,
    episodes: [
      { id: 'ep-1', title: 'Episode 1: The Marital Brink', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', addedDate: '5/28/2024' },
      { id: 'ep-2', title: 'Episode 2: A Change of Heart', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', addedDate: '5/29/2024' },
      { id: 'ep-3', title: 'Episode 3: Secrets Shared', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', addedDate: '5/30/2024' },
      { id: 'ep-4', title: 'Episode 4: The Turning Winds', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', addedDate: '5/31/2024' }
    ]
  },
  {
    id: 'hidden-love',
    title: 'Hidden Love',
    category: 'Chinese',
    rating: 9.3,
    year: 2023,
    status: 'Completed',
    posterUrl: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=800&auto=format&fit=crop',
    bannerUrl: 'https://images.unsplash.com/photo-1518609878373-06d740f60d8b?q=80&w=1600&auto=format&fit=crop',
    synopsis: 'Sang Zhi falls in love with Duan Jiaxu, her older brother\'s best friend. Years later, when Sang Zhi goes to university in the city where Jiaxu works, their genuine chemistry slowly blossoms into a deep romance.',
    genres: ['Romance', 'Youth', 'Sweet'],
    isTrending: true,
    isPopular: true,
    episodes: [
      { id: 'hl-1', title: 'Episode 1: Secret Crush', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', addedDate: '4/12/2024' },
      { id: 'hl-2', title: 'Episode 2: Reconnection', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', addedDate: '4/13/2024' },
      { id: 'hl-3', title: 'Episode 3: City of Stars', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', addedDate: '4/14/2024' }
    ]
  },
  {
    id: 'first-love',
    title: 'First Love',
    category: 'Japanese',
    rating: 9.4,
    year: 2022,
    status: 'Completed',
    posterUrl: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800&auto=format&fit=crop',
    bannerUrl: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=1600&auto=format&fit=crop',
    synopsis: 'Young, free, and deeply in love as teenagers in the late 90s. Twenty years later, one is about to get engaged, while the other is divorced with a teenage son who\'s falling in love for the first time.',
    genres: ['Romance', 'Melodrama', 'Nostalgia'],
    isTrending: true,
    isRecent: true,
    episodes: [
      { id: 'fl-1', title: 'Episode 1: When Lilacs Bloom', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', addedDate: '6/01/2024' },
      { id: 'fl-2', title: 'Episode 2: Your Voice', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', addedDate: '6/02/2024' }
    ]
  },
  {
    id: 'f4-thailand',
    title: 'F4 Thailand: Boys Over Flowers',
    category: 'Thai',
    rating: 9.0,
    year: 2021,
    status: 'Completed',
    posterUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800&auto=format&fit=crop',
    synopsis: 'Gorya is a simple girl accepted into a prestigious high school packed with the wealthy elite. The school is ruled by F4, an exclusive clique of handsome, spoiled boys.',
    genres: ['Romance', 'Youth', 'School', 'Drama'],
    isTrending: true,
    isPopular: true,
    episodes: [
      { id: 'f4-1', title: 'Episode 1: Red Card', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', addedDate: '3/15/2024' },
      { id: 'f4-2', title: 'Episode 2: Standing Tall', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', addedDate: '3/16/2024' }
    ]
  },
  {
    id: 'someday-or-one-day',
    title: 'Someday or One Day',
    category: 'Others',
    rating: 9.6,
    year: 2019,
    status: 'Completed',
    posterUrl: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?q=80&w=800&auto=format&fit=crop',
    synopsis: 'Yearning for her deceased boyfriend, a woman receives a mysterious walkman that transports her back in time to 1998, waking up in the body of a high school girl who looks identical to her.',
    genres: ['Sci-Fi', 'Romance', 'Mystery', 'Time-Travel'],
    isTrending: true,
    isPopular: true,
    episodes: [
      { id: 'sod-1', title: 'Episode 1: Missing You', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', addedDate: '1/10/2024' },
      { id: 'sod-2', title: 'Episode 2: 1998 Tape', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', addedDate: '1/11/2024' }
    ]
  },
  {
    id: 'vincenzo',
    title: 'Vincenzo',
    category: 'Korean',
    rating: 9.2,
    year: 2021,
    status: 'Completed',
    posterUrl: 'https://images.unsplash.com/photo-1509198397868-475647b2a1e5?q=80&w=800&auto=format&fit=crop',
    bannerUrl: 'https://images.unsplash.com/photo-1514565131-fce0801e5785?q=80&w=1600&auto=format&fit=crop',
    synopsis: 'During a visit to his motherland, a Korean-Italian mafia lawyer gives an unrivaled conglomerate a taste of its own medicine with a side of justice.',
    genres: ['Action', 'Comedy', 'Crime', 'Legal'],
    isPopular: true,
    isRecent: true,
    episodes: [
      { id: 'vin-1', title: 'Episode 1: The Consigliere Returns', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', addedDate: '5/01/2024' },
      { id: 'vin-2', title: 'Episode 2: Geumga Plaza', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', addedDate: '5/02/2024' }
    ]
  },
  {
    id: 'alchemy-of-souls',
    title: 'Alchemy of Souls',
    category: 'Korean',
    rating: 9.3,
    year: 2022,
    status: 'Completed',
    posterUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop',
    synopsis: 'A powerful sorceress in a blind woman\'s body encounters a man from a prestigious family, who wants her help to change his destiny.',
    genres: ['Fantasy', 'Romance', 'Action', 'Historical'],
    isPopular: true,
    isRecent: true,
    episodes: [
      { id: 'aos-1', title: 'Episode 1: Naksu Shadow', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', addedDate: '6/15/2024' }
    ]
  },
  {
    id: 'my-demon',
    title: 'My Demon',
    category: 'Korean',
    rating: 9.1,
    year: 2023,
    status: 'Completed',
    posterUrl: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop',
    synopsis: 'A pitiless demon becomes powerless after getting entangled with an icy heiress, who may hold the key to his lost abilities — and his heart.',
    genres: ['Fantasy', 'Romance', 'Comedy'],
    isPopular: true,
    episodes: [
      { id: 'md-1', title: 'Episode 1: Contract Wedding', url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', addedDate: '6/20/2024' }
    ]
  }
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: 'notif-1',
    type: 'episode',
    title: 'NEW EPISODE',
    description: 'Alchemy of Souls Ep 20 available in 4K.',
    time: '2 hours ago',
    read: false
  },
  {
    id: 'notif-2',
    type: 'trending',
    title: 'TRENDING',
    description: 'My Demon is trending #1 globally today.',
    time: '5 hours ago',
    read: false
  },
  {
    id: 'notif-3',
    type: 'security',
    title: 'SECURITY',
    description: 'New login detected from high-fidelity streaming node.',
    time: '1 day ago',
    read: true
  }
];
