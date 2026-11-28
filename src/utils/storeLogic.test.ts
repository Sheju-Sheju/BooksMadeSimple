import test from 'node:test';
import assert from 'node:assert/strict';
import type { Ebook } from '../types';
import {
  buildWhatsAppCartOrderUrl,
  buildWhatsAppSingleOrderUrl,
  calculateCartTotals,
  calculateDiscountPercent,
  filterAndSortEbooks,
  formatINR,
  hasDiscount,
  paginateItems,
  validateContactInput,
  validateReviewInput,
} from './storeLogic';

const sampleBooks: Ebook[] = [
  {
    id: 'bk-1',
    slug: 'clear-thinking-daily',
    title: 'Clear Thinking Daily',
    subtitle: 'Practical mental frameworks',
    author: 'Rohan Mehta',
    category: 'Self-help',
    shortDescription: 'Make calmer decisions every morning.',
    fullDescription: ['A guide to clearer decisions.'],
    originalPrice: 399,
    sellingPrice: 249,
    coverImage: '/cover1.jpg',
    keywords: ['clarity', 'focus', 'habits'],
    featured: true,
    bestseller: true,
    pages: 142,
    language: 'English',
    format: 'PDF',
    publishedDate: '2026-09-10',
    keyTakeaways: ['Decide faster'],
    tableOfContents: ['Chapter 1: Noise vs Signal'],
    previewChapters: [],
  },
  {
    id: 'bk-2',
    slug: 'personal-wealth-blueprint',
    title: 'Personal Wealth Blueprint',
    subtitle: 'Budgeting and compounding simplified',
    author: 'Ananya Verma',
    category: 'Finance',
    shortDescription: 'Build lasting savings without jargon.',
    fullDescription: ['Structured money habits for professionals.'],
    originalPrice: 499,
    sellingPrice: 349,
    coverImage: '/cover2.jpg',
    keywords: ['money', 'investing', 'sip', 'budget'],
    featured: true,
    bestseller: true,
    pages: 186,
    language: 'English',
    format: 'PDF',
    publishedDate: '2026-10-15',
    keyTakeaways: ['Automate savings'],
    tableOfContents: ['Chapter 1: Cash Flow Architecture'],
    previewChapters: [],
  },
  {
    id: 'bk-3',
    slug: 'lean-daily-workflows',
    title: 'Lean Daily Workflows',
    subtitle: 'Practical operating habits',
    author: 'Vikram Nair',
    category: 'Business',
    shortDescription: 'Evidence-based workflow routines for small teams.',
    fullDescription: ['Documented workflows and clear checklists.'],
    originalPrice: 179,
    sellingPrice: 179,
    coverImage: '',
    keywords: ['workflows', 'systems', 'operations'],
    featured: false,
    bestseller: false,
    pages: 120,
    language: 'English',
    format: 'PDF',
    publishedDate: '2026-11-01',
    keyTakeaways: ['Simplify operations'],
    tableOfContents: ['Chapter 1: Core Loops'],
    previewChapters: [],
  },
];

test('discount calculation handles discounted and non-discounted pricing accurately', () => {
  assert.equal(hasDiscount(399, 249), true);
  assert.equal(calculateDiscountPercent(399, 249), 38);
  assert.equal(hasDiscount(179, 179), false);
  assert.equal(calculateDiscountPercent(179, 179), 0);
  assert.equal(hasDiscount(150, 200), false);
  assert.equal(calculateDiscountPercent(150, 200), 0);
});

test('formatINR formats Indian Rupees cleanly', () => {
  assert.equal(formatINR(249), '₹249');
  assert.equal(formatINR(1299), '₹1,299');
  assert.equal(formatINR(100000), '₹1,00,000');
});

test('filterAndSortEbooks supports title, keyword, category, price, toggles, and sorting', () => {
  const byCategory = filterAndSortEbooks(sampleBooks, {
    query: '',
    category: 'Finance',
    priceRange: 'all',
    featuredOnly: false,
    bestsellerOnly: false,
    sortBy: 'newest',
  });
  assert.equal(byCategory.length, 1);
  assert.equal(byCategory[0].id, 'bk-2');

  const byKeyword = filterAndSortEbooks(sampleBooks, {
    query: 'sip budget',
    category: 'All',
    priceRange: 'all',
    featuredOnly: false,
    bestsellerOnly: false,
    sortBy: 'newest',
  });
  assert.equal(byKeyword.length, 1);
  assert.equal(byKeyword[0].id, 'bk-2');

  const under200 = filterAndSortEbooks(sampleBooks, {
    query: '',
    category: 'All',
    priceRange: 'under-200',
    featuredOnly: false,
    bestsellerOnly: false,
    sortBy: 'newest',
  });
  assert.equal(under200.length, 1);
  assert.equal(under200[0].id, 'bk-3');

  const priceAsc = filterAndSortEbooks(sampleBooks, {
    query: '',
    category: 'All',
    priceRange: 'all',
    featuredOnly: false,
    bestsellerOnly: false,
    sortBy: 'price-asc',
  });
  assert.deepEqual(
    priceAsc.map((b) => b.id),
    ['bk-3', 'bk-1', 'bk-2']
  );

  const newest = filterAndSortEbooks(sampleBooks, {
    query: '',
    category: 'All',
    priceRange: 'all',
    featuredOnly: false,
    bestsellerOnly: false,
    sortBy: 'newest',
  });
  assert.deepEqual(
    newest.map((b) => b.id),
    ['bk-3', 'bk-2', 'bk-1']
  );
});

test('WhatsApp order and support chat builders encode phone, titles, and INR prices properly', () => {
  const singleUrl = buildWhatsAppSingleOrderUrl('+91 8919093761', sampleBooks[0]);
  assert.ok(singleUrl.startsWith('https://wa.me/918919093761?text='));
  const decodedSingle = decodeURIComponent(singleUrl.split('?text=')[1]);
  assert.ok(decodedSingle.includes('Clear Thinking Daily'));
  assert.ok(decodedSingle.includes('₹249'));

  const cartUrl = buildWhatsAppCartOrderUrl('+91 8919093761', [
    { ebook: sampleBooks[0], quantity: 1 },
    { ebook: sampleBooks[2], quantity: 1 },
  ]);
  assert.ok(cartUrl.startsWith('https://wa.me/918919093761?text='));
  const decodedCart = decodeURIComponent(cartUrl.split('?text=')[1]);
  assert.ok(decodedCart.includes('Clear Thinking Daily'));
  assert.ok(decodedCart.includes('Lean Daily Workflows'));
  assert.ok(decodedCart.includes('₹428'));
});

test('calculateCartTotals computes subtotal and savings accurately', () => {
  const totals = calculateCartTotals([
    { ebook: sampleBooks[0], quantity: 1 },
    { ebook: sampleBooks[2], quantity: 1 },
  ]);
  assert.equal(totals.subtotal, 428);
  assert.equal(totals.originalTotal, 578);
  assert.equal(totals.totalSavings, 150);
  assert.equal(totals.itemCount, 2);
});

test('paginateItems supports scalable multi-page catalogues', () => {
  const page1 = paginateItems(sampleBooks, 1, 2);
  assert.equal(page1.items.length, 2);
  assert.equal(page1.totalPages, 2);

  const page2 = paginateItems(sampleBooks, 2, 2);
  assert.equal(page2.items.length, 1);
  assert.equal(page2.currentPage, 2);
});

test('form validators reject invalid input and accept valid submissions', () => {
  assert.ok(
    validateReviewInput({
      ebookId: '',
      customerName: 'A',
      rating: 5,
      comment: 'Too short',
    }) !== null
  );
  assert.equal(
    validateReviewInput({
      ebookId: 'bk-1',
      customerName: 'Priya Sharma',
      rating: 5,
      comment: 'Very clear frameworks that I now apply every morning.',
    }),
    null
  );

  assert.ok(
    validateContactInput({
      name: 'K',
      email: 'not-an-email',
      subject: 'Hi',
      message: 'Short',
    }) !== null
  );
  assert.equal(
    validateContactInput({
      name: 'Kabir Joshi',
      email: 'kabir@example.com',
      subject: 'Order help',
      message: 'I have a question regarding receiving my PDF ebook.',
    }),
    null
  );
});
