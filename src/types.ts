export type CategoryName = 'Self-help' | 'Business' | 'Finance';

export const CATEGORIES: readonly CategoryName[] = [
  'Self-help',
  'Business',
  'Finance',
] as const;

export interface PreviewChapter {
  chapterNumber: number;
  title: string;
  excerpt: string[];
}

export interface Ebook {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  author: string;
  category: CategoryName;
  shortDescription: string;
  fullDescription: string[];
  originalPrice: number;
  sellingPrice: number;
  coverImage: string;
  coverZoom?: number;
  keywords: string[];
  featured: boolean;
  bestseller: boolean;
  pages: number;
  language: string;
  format: string;
  publishedDate: string;
  keyTakeaways: string[];
  tableOfContents: string[];
  previewChapters: PreviewChapter[];
}

export interface Review {
  id: string;
  ebookId: string;
  ebookTitle: string;
  customerName: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface SiteContent {
  brandName: string;
  tagline: string;
  whatsappNumber: string;
  supportEmail: string;
  supportHours: string;
  aboutHeading: string;
  aboutParagraphs: string[];
  aboutMission: string;
}

export interface CartItem {
  ebook: Ebook;
  quantity: number;
}

export type PriceFilter = 'all' | 'under-200' | '200-400' | 'above-400';

export type SortOption = 'newest' | 'price-asc' | 'price-desc';

export interface CatalogFilters {
  query: string;
  category: CategoryName | 'All';
  priceRange: PriceFilter;
  featuredOnly: boolean;
  bestsellerOnly: boolean;
  sortBy: SortOption;
}

export interface ContactSubmission {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ReviewSubmission {
  ebookId: string;
  customerName: string;
  rating: number;
  comment: string;
}

export interface BootstrapPayload {
  ebooks: Ebook[];
  siteContent: SiteContent;
  reviews: Review[];
}
