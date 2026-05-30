export interface NewsItem {
  id: string;
  title: string;
  category: string;
  content: string;
  views: number;
  likes: number;
  timestamp: string;
}

export const newsItems: NewsItem[] = [
  {
    id: "1",
    title: "Next.js 15 Released",
    category: "Tech",
    content:
      "Next.js 15 introduces Turbopack stabilization, partial prerendering, and improved caching mechanisms for faster development and production builds.",
    views: 120,
    likes: 45,
    timestamp: new Date().toISOString(),
  },
  {
    id: "2",
    title: "The Rise of AI",
    category: "Tech",
    content:
      "Artificial intelligence continues to reshape industries, with new breakthroughs in LLMs and computer vision transforming how we work and live.",
    views: 450,
    likes: 89,
    timestamp: new Date().toISOString(),
  },
  {
    id: "3",
    title: "Global Weather Patterns",
    category: "Nature",
    content:
      "Scientists observe unprecedented weather phenomena across the globe, linking to climate change indicators and long-term environmental shifts.",
    views: 89,
    likes: 23,
    timestamp: new Date().toISOString(),
  },
  {
    id: "4",
    title: "New JavaScript Framework",
    category: "Tech",
    content:
      "Developer tools evolve with new frameworks focusing on performance and developer experience, challenging existing solutions.",
    views: 234,
    likes: 67,
    timestamp: new Date().toISOString(),
  },
  {
    id: "5",
    title: "Rare Wildlife Discovery",
    category: "Nature",
    content:
      "Researchers discover new species in the Amazon rainforest, highlighting biodiversity importance and conservation needs.",
    views: 67,
    likes: 34,
    timestamp: new Date().toISOString(),
  },
  {
    id: "6",
    title: "Election Reform Debate",
    category: "Politics",
    content:
      "Lawmakers debate new election reform proposals that could change how citizens vote in future elections.",
    views: 312,
    likes: 78,
    timestamp: new Date().toISOString(),
  },
  {
    id: "7",
    title: "Climate Policy Update",
    category: "Politics",
    content:
      "Government announces new climate policies aimed at reducing carbon emissions by 50% before 2030.",
    views: 198,
    likes: 56,
    timestamp: new Date().toISOString(),
  },
];

// GET NEWS BY ID - ITO ANG MISSING!
export function getNewsById(id: string): NewsItem | undefined {
  return newsItems.find((item) => item.id === id);
}

export function getNewsByCategory(category: string): NewsItem[] {
  return newsItems.filter((item) => item.category === category);
}

export function getAllCategories(): string[] {
  return [...new Set(newsItems.map((item) => item.category))];
}

export function getTrendingNews(): NewsItem[] {
  return [...newsItems].sort((a, b) => b.views - a.views).slice(0, 5);
}

export function updateLikes(newsId: string): void {
  const item = newsItems.find((item) => item.id === newsId);
  if (item) {
    item.likes += 1;
  }
}

export function getLikes(newsId: string): number {
  const item = newsItems.find((item) => item.id === newsId);
  return item?.likes || 0;
}
