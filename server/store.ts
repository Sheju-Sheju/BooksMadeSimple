import fs from 'fs';
import path from 'path';
import type {
  ContactSubmission,
  Ebook,
  Review,
  SiteContent,
} from '../src/types';
import {
  DEFAULT_EBOOKS,
  DEFAULT_REVIEWS,
  DEFAULT_SITE_CONTENT,
} from './seedData';

interface PersistedContact extends ContactSubmission {
  id: string;
  createdAt: string;
}

interface StoreDatabase {
  ebooks: Ebook[];
  siteContent: SiteContent;
  reviews: Review[];
  contacts: PersistedContact[];
}

const DATA_DIR = path.resolve(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'store-data.json');

function createInitialData(): StoreDatabase {
  return {
    ebooks: structuredClone(DEFAULT_EBOOKS),
    siteContent: structuredClone(DEFAULT_SITE_CONTENT),
    reviews: structuredClone(DEFAULT_REVIEWS),
    contacts: [],
  };
}

function ensureStoreLoaded(): StoreDatabase {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DATA_FILE)) {
      const initial = createInitialData();
      fs.writeFileSync(DATA_FILE, JSON.stringify(initial, null, 2), 'utf8');
      return initial;
    }
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    const parsed = JSON.parse(raw) as Partial<StoreDatabase>;
    const allowedCategories = new Set(['Self-help', 'Business', 'Finance']);
    const loadedEbooks = Array.isArray(parsed.ebooks)
      ? parsed.ebooks
          .filter((book) => allowedCategories.has(book.category))
          .map((book) => ({
            ...book,
            coverImage:
              typeof book.coverImage === 'string' &&
              book.coverImage.startsWith('/src/assets/images/cover_')
                ? ''
                : book.coverImage,
          }))
      : structuredClone(DEFAULT_EBOOKS);

    const hasLegacyEducationAbout =
      Array.isArray(parsed.siteContent?.aboutParagraphs) &&
      parsed.siteContent.aboutParagraphs.some((p) => p.includes('Education'));

    const rawWhatsapp = parsed.siteContent?.whatsappNumber;
    const rawEmail = parsed.siteContent?.supportEmail;
    const rawHours = parsed.siteContent?.supportHours;

    const migratedSiteContent: SiteContent = parsed.siteContent
      ? {
          ...DEFAULT_SITE_CONTENT,
          ...parsed.siteContent,
          whatsappNumber:
            !rawWhatsapp || rawWhatsapp === '919876543210'
              ? DEFAULT_SITE_CONTENT.whatsappNumber
              : rawWhatsapp,
          supportEmail:
            !rawEmail || rawEmail === 'support@booksmadesimple.in'
              ? DEFAULT_SITE_CONTENT.supportEmail
              : rawEmail,
          supportHours:
            !rawHours || rawHours.includes('Saturday')
              ? DEFAULT_SITE_CONTENT.supportHours
              : rawHours,
          aboutParagraphs: hasLegacyEducationAbout
            ? DEFAULT_SITE_CONTENT.aboutParagraphs
            : parsed.siteContent.aboutParagraphs ??
              DEFAULT_SITE_CONTENT.aboutParagraphs,
        }
      : structuredClone(DEFAULT_SITE_CONTENT);

    const db: StoreDatabase = {
      ebooks: loadedEbooks,
      siteContent: migratedSiteContent,
      reviews: Array.isArray(parsed.reviews) ? parsed.reviews : [],
      contacts: Array.isArray(parsed.contacts) ? parsed.contacts : [],
    };
    fs.writeFileSync(DATA_FILE, JSON.stringify(db, null, 2), 'utf8');
    return db;
  } catch {
    return createInitialData();
  }
}

let dbCache: StoreDatabase = ensureStoreLoaded();

function persist(): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(dbCache, null, 2), 'utf8');
  } catch (err) {
    console.error('Failed to persist store data:', err);
  }
}

export function getAllEbooks(): Ebook[] {
  return dbCache.ebooks;
}

export function getEbookByIdOrSlug(idOrSlug: string): Ebook | undefined {
  return dbCache.ebooks.find(
    (item) => item.id === idOrSlug || item.slug === idOrSlug
  );
}

export function addEbook(ebook: Ebook): Ebook {
  dbCache.ebooks = [ebook, ...dbCache.ebooks];
  persist();
  return ebook;
}

export function updateEbook(id: string, patch: Partial<Ebook>): Ebook | null {
  const index = dbCache.ebooks.findIndex((item) => item.id === id);
  if (index === -1) return null;
  const updated: Ebook = { ...dbCache.ebooks[index], ...patch, id };
  dbCache.ebooks[index] = updated;
  persist();
  return updated;
}

export function deleteEbook(id: string): boolean {
  const before = dbCache.ebooks.length;
  dbCache.ebooks = dbCache.ebooks.filter((item) => item.id !== id);
  if (dbCache.ebooks.length !== before) {
    persist();
    return true;
  }
  return false;
}

export function getSiteContent(): SiteContent {
  return dbCache.siteContent;
}

export function updateSiteContent(patch: Partial<SiteContent>): SiteContent {
  dbCache.siteContent = {
    ...dbCache.siteContent,
    ...patch,
  };
  persist();
  return dbCache.siteContent;
}

export function getAllReviews(): Review[] {
  return dbCache.reviews;
}

export function addReview(review: Review): Review {
  dbCache.reviews = [review, ...dbCache.reviews];
  persist();
  return review;
}

export function addContactMessage(
  submission: ContactSubmission
): PersistedContact {
  const record: PersistedContact = {
    ...submission,
    id: `msg-${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  dbCache.contacts = [record, ...dbCache.contacts];
  persist();
  return record;
}
