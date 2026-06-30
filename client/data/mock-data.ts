export interface Anime {
  id: number;
  title: string;
  altTitle?: string;
  description: string;
  poster: string;
  banner: string;
  genres: string[];
  rating: number;
  episodes: number;
  status: 'Ongoing' | 'Completed' | 'Upcoming';
  releaseYear: number;
  season?: string;
  studio: string;
  views: number;
  country: string;
}

export interface Episode {
  id: number;
  number: number;
  title: string;
  duration: string;
  thumbnail: string;
}

export const mockAnime: Anime[] = [
  {
    id: 1,
    title: "Cyber Chronicles",
    altTitle: "サイバークロニクル",
    description: "In a neon-lit future where technology and humanity merge, a group of hackers uncover a conspiracy that threatens to reshape the world. With stunning visuals and deep philosophical themes, Cyber Chronicles pushes the boundaries of cyberpunk storytelling.",
    poster: "https://images.unsplash.com/photo-1672872476232-da16b45c9001?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    banner: "https://images.unsplash.com/photo-1672872476232-da16b45c9001?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920",
    genres: ["Action", "Sci-Fi", "Cyberpunk"],
    rating: 9.2,
    episodes: 24,
    status: "Ongoing",
    releaseYear: 2026,
    season: "Spring",
    studio: "Sunrise Studios",
    views: 2500000,
    country: "Japan"
  },
  {
    id: 2,
    title: "Samurai Legacy",
    altTitle: "侍の遺産",
    description: "Follow the journey of the last samurai as he navigates a world where ancient traditions clash with modern warfare. A tale of honor, sacrifice, and the preservation of culture.",
    poster: "https://images.unsplash.com/photo-1615790469537-7c9d8e95c047?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    banner: "https://images.unsplash.com/photo-1615790469537-7c9d8e95c047?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920",
    genres: ["Action", "Historical", "Drama"],
    rating: 8.8,
    episodes: 12,
    status: "Completed",
    releaseYear: 2025,
    season: "Fall",
    studio: "MAPPA",
    views: 1800000,
    country: "Japan"
  },
  {
    id: 3,
    title: "Dragon's Awakening",
    altTitle: "竜の覚醒",
    description: "When ancient dragons return to the world, a young mage must master forbidden magic to prevent catastrophe. Epic battles and stunning animation bring this fantasy world to life.",
    poster: "https://images.unsplash.com/photo-1577493340887-b7bfff550145?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    banner: "https://images.unsplash.com/photo-1577493340887-b7bfff550145?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920",
    genres: ["Fantasy", "Adventure", "Magic"],
    rating: 9.0,
    episodes: 24,
    status: "Ongoing",
    releaseYear: 2026,
    season: "Spring",
    studio: "Ufotable",
    views: 3200000,
    country: "Japan"
  },
  {
    id: 4,
    title: "Tokyo Nights",
    altTitle: "東京の夜",
    description: "A slice-of-life romance set against the backdrop of modern Tokyo. Experience the beauty of everyday moments and the complexity of young love in Japan's bustling capital.",
    poster: "https://images.unsplash.com/photo-1604928141064-207cea6f571f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    banner: "https://images.unsplash.com/photo-1604928141064-207cea6f571f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920",
    genres: ["Romance", "Slice of Life", "Drama"],
    rating: 8.5,
    episodes: 13,
    status: "Completed",
    releaseYear: 2025,
    season: "Summer",
    studio: "Kyoto Animation",
    views: 1500000,
    country: "Japan"
  },
  {
    id: 5,
    title: "Mystic Arts Academy",
    altTitle: "神秘芸術学園",
    description: "At an elite school for magical arts, students compete to become the greatest mages. Friendships are tested and rivalries ignite in this enchanting coming-of-age story.",
    poster: "https://images.unsplash.com/photo-1778129881741-99420055eb3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    banner: "https://images.unsplash.com/photo-1778129881741-99420055eb3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920",
    genres: ["Fantasy", "School", "Magic", "Comedy"],
    rating: 8.7,
    episodes: 24,
    status: "Ongoing",
    releaseYear: 2026,
    season: "Winter",
    studio: "A-1 Pictures",
    views: 2100000,
    country: "Japan"
  },
  {
    id: 6,
    title: "Ethereal Dreams",
    altTitle: "幽玄の夢",
    description: "A psychological thriller that blurs the line between dreams and reality. When a mysterious phenomenon traps people in their dreams, a team must navigate surreal landscapes to save them.",
    poster: "https://images.unsplash.com/photo-1714333679891-92d3c9a3bd75?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    banner: "https://images.unsplash.com/photo-1714333679891-92d3c9a3bd75?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920",
    genres: ["Mystery", "Psychological", "Thriller"],
    rating: 9.1,
    episodes: 12,
    status: "Completed",
    releaseYear: 2025,
    season: "Fall",
    studio: "Bones",
    views: 1900000,
    country: "Japan"
  },
  {
    id: 7,
    title: "Chronicles of the Void",
    altTitle: "虚空の年代記",
    description: "Space explorers discover an ancient civilization and must prevent an intergalactic war. A sci-fi epic with breathtaking visuals and complex political intrigue.",
    poster: "https://images.unsplash.com/photo-1706076463257-20b41d9519f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    banner: "https://images.unsplash.com/photo-1706076463257-20b41d9519f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920",
    genres: ["Sci-Fi", "Space", "Adventure"],
    rating: 8.9,
    episodes: 24,
    status: "Ongoing",
    releaseYear: 2026,
    season: "Spring",
    studio: "Trigger",
    views: 2800000,
    country: "Japan"
  },
  {
    id: 8,
    title: "Manga Masters",
    altTitle: "漫画マスターズ",
    description: "Follow aspiring manga artists as they pursue their dreams of becoming professional creators. A heartwarming story about passion, dedication, and the creative process.",
    poster: "https://images.unsplash.com/photo-1763732397953-7866a2dd8289?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400",
    banner: "https://images.unsplash.com/photo-1763732397953-7866a2dd8289?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920",
    genres: ["Slice of Life", "Comedy", "Drama"],
    rating: 8.6,
    episodes: 12,
    status: "Completed",
    releaseYear: 2025,
    season: "Winter",
    studio: "Production I.G",
    views: 1200000,
    country: "Japan"
  }
];

export const mockEpisodes: Episode[] = [
  { id: 1, number: 1, title: "The Beginning of Everything", duration: "24:35", thumbnail: "https://images.unsplash.com/photo-1672872476232-da16b45c9001?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=300" },
  { id: 2, number: 2, title: "Secrets Unveiled", duration: "23:42", thumbnail: "https://images.unsplash.com/photo-1672872476232-da16b45c9001?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=300" },
  { id: 3, number: 3, title: "The First Battle", duration: "24:18", thumbnail: "https://images.unsplash.com/photo-1672872476232-da16b45c9001?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=300" },
  { id: 4, number: 4, title: "Alliance Formation", duration: "23:55", thumbnail: "https://images.unsplash.com/photo-1672872476232-da16b45c9001?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=300" },
  { id: 5, number: 5, title: "Turning Point", duration: "24:12", thumbnail: "https://images.unsplash.com/photo-1672872476232-da16b45c9001?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=300" },
  { id: 6, number: 6, title: "The Hunt Begins", duration: "23:28", thumbnail: "https://images.unsplash.com/photo-1672872476232-da16b45c9001?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=300" },
  { id: 7, number: 7, title: "Hidden Truths", duration: "24:45", thumbnail: "https://images.unsplash.com/photo-1672872476232-da16b45c9001?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=300" },
  { id: 8, number: 8, title: "Breaking Limits", duration: "23:33", thumbnail: "https://images.unsplash.com/photo-1672872476232-da16b45c9001?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=300" },
];

export const mockSchedule = [
  { id: 1, title: "Dragon's Awakening", time: "10:00 AM", episode: "EP 15", poster: "https://images.unsplash.com/photo-1577493340887-b7bfff550145?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200" },
  { id: 3, title: "Cyber Chronicles", time: "1:30 PM", episode: "EP 18", poster: "https://images.unsplash.com/photo-1672872476232-da16b45c9001?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200" },
  { id: 5, title: "Mystic Arts Academy", time: "5:00 PM", episode: "EP 12", poster: "https://images.unsplash.com/photo-1778129881741-99420055eb3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200" },
  { id: 7, title: "Chronicles of the Void", time: "8:30 PM", episode: "EP 9", poster: "https://images.unsplash.com/photo-1706076463257-20b41d9519f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=200" },
];
