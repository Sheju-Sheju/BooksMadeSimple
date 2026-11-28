import type {
  CartItem,
  CatalogFilters,
  ContactSubmission,
  Ebook,
  ReviewSubmission,
} from '../types';

export function hasDiscount(originalPrice: number, sellingPrice: number): boolean {
  return (
    Number.isFinite(originalPrice) &&
    Number.isFinite(sellingPrice) &&
    originalPrice > 0 &&
    sellingPrice > 0 &&
    originalPrice > sellingPrice
  );
}

export function calculateDiscountPercent(
  originalPrice: number,
  sellingPrice: number
): number {
  if (!hasDiscount(originalPrice, sellingPrice)) {
    return 0;
  }
  return Math.round(((originalPrice - sellingPrice) / originalPrice) * 100);
}

export function formatINR(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.max(0, Math.round(amount)) : 0;
  return `₹${safe.toLocaleString('en-IN')}`;
}

export function matchesPriceRange(
  price: number,
  range: CatalogFilters['priceRange']
): boolean {
  switch (range) {
    case 'under-200':
      return price < 200;
    case '200-400':
      return price >= 200 && price <= 400;
    case 'above-400':
      return price > 400;
    case 'all':
    default:
      return true;
  }
}

export function filterAndSortEbooks(
  ebooks: readonly Ebook[],
  filters: CatalogFilters
): Ebook[] {
  const normalizedQuery = filters.query.trim().toLowerCase();

  const filtered = ebooks.filter((book) => {
    if (filters.category !== 'All' && book.category !== filters.category) {
      return false;
    }

    if (filters.featuredOnly && !book.featured) {
      return false;
    }

    if (filters.bestsellerOnly && !book.bestseller) {
      return false;
    }

    if (!matchesPriceRange(book.sellingPrice, filters.priceRange)) {
      return false;
    }

    if (normalizedQuery.length > 0) {
      const searchableText = [
        book.title,
        book.subtitle,
        book.author,
        book.category,
        book.shortDescription,
        ...book.keywords,
        ...book.tableOfContents,
      ]
        .join(' ')
        .toLowerCase();

      const terms = normalizedQuery.split(/\s+/).filter(Boolean);
      const matchesAllTerms = terms.every((term) => searchableText.includes(term));
      if (!matchesAllTerms) {
        return false;
      }
    }

    return true;
  });

  const sorted = [...filtered];
  sorted.sort((a, b) => {
    if (filters.sortBy === 'price-asc') {
      return a.sellingPrice - b.sellingPrice;
    }
    if (filters.sortBy === 'price-desc') {
      return b.sellingPrice - a.sellingPrice;
    }
    // newest first
    return (
      new Date(b.publishedDate).getTime() - new Date(a.publishedDate).getTime()
    );
  });

  return sorted;
}

export function paginateItems<T>(
  items: readonly T[],
  page: number,
  pageSize: number
): {
  items: T[];
  currentPage: number;
  totalPages: number;
  totalItems: number;
} {
  const safeSize = Math.max(1, pageSize);
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / safeSize));
  const currentPage = Math.min(Math.max(1, page), totalPages);
  const start = (currentPage - 1) * safeSize;
  return {
    items: items.slice(start, start + safeSize),
    currentPage,
    totalPages,
    totalItems,
  };
}

export function sanitizePhoneNumber(phone: string): string {
  return phone.replace(/[^\d]/g, '');
}

export function buildWhatsAppSingleOrderUrl(
  whatsappNumber: string,
  ebook: Ebook
): string {
  const digits = sanitizePhoneNumber(whatsappNumber);
  const message = [
    `Hello BooksMadeSimple,`,
    `I would like to purchase the following ebook:`,
    `Title: ${ebook.title}`,
    `Category: ${ebook.category}`,
    `Price: ${formatINR(ebook.sellingPrice)}`,
    `Please share the payment details to complete my order.`,
  ].join('\n');

  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppCartOrderUrl(
  whatsappNumber: string,
  items: readonly CartItem[]
): string {
  const digits = sanitizePhoneNumber(whatsappNumber);
  const totals = calculateCartTotals(items);
  const lines = items.map(
    (item, idx) =>
      `${idx + 1}. ${item.ebook.title} — ${formatINR(item.ebook.sellingPrice)}${
        item.quantity > 1 ? ` x ${item.quantity}` : ''
      }`
  );

  const message = [
    `Hello BooksMadeSimple,`,
    `I would like to order these ebooks:`,
    ...lines,
    `Total Payable: ${formatINR(totals.subtotal)}`,
    `Please share the payment details to complete my order.`,
  ].join('\n');

  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppSupportUrl(
  whatsappNumber: string,
  topic?: string
): string {
  const digits = sanitizePhoneNumber(whatsappNumber);
  const message = topic
    ? `Hello BooksMadeSimple Support, I need assistance regarding: ${topic}`
    : `Hello BooksMadeSimple Support, I have a question about your ebooks.`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function calculateCartTotals(items: readonly CartItem[]): {
  subtotal: number;
  originalTotal: number;
  totalSavings: number;
  itemCount: number;
} {
  let subtotal = 0;
  let originalTotal = 0;
  let itemCount = 0;

  for (const item of items) {
    const qty = Math.max(1, item.quantity);
    const effectiveOriginal = hasDiscount(
      item.ebook.originalPrice,
      item.ebook.sellingPrice
    )
      ? item.ebook.originalPrice
      : item.ebook.sellingPrice;

    subtotal += item.ebook.sellingPrice * qty;
    originalTotal += effectiveOriginal * qty;
    itemCount += qty;
  }

  return {
    subtotal,
    originalTotal,
    totalSavings: Math.max(0, originalTotal - subtotal),
    itemCount,
  };
}

export function validateReviewInput(input: ReviewSubmission): string | null {
  if (!input.ebookId || input.ebookId.trim().length === 0) {
    return 'Please select the ebook you are reviewing.';
  }
  const name = input.customerName.trim();
  if (name.length < 2) {
    return 'Please enter your name (at least 2 characters).';
  }
  if (!Number.isInteger(input.rating) || input.rating < 1 || input.rating > 5) {
    return 'Please select a rating between 1 and 5.';
  }
  const comment = input.comment.trim();
  if (comment.length < 15) {
    return 'Please share at least 15 characters of genuine feedback.';
  }
  return null;
}

export function validateContactInput(input: ContactSubmission): string | null {
  if (input.name.trim().length < 2) {
    return 'Please enter your full name.';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(input.email.trim())) {
    return 'Please enter a valid email address.';
  }
  if (input.subject.trim().length < 3) {
    return 'Please enter a subject for your message.';
  }
  if (input.message.trim().length < 10) {
    return 'Please enter a message of at least 10 characters.';
  }
  return null;
}

export function slugifyTitle(title: string): string {
  return title
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
