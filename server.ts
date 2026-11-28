import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { CATEGORIES, type CategoryName, type Ebook } from './src/types';
import {
  filterAndSortEbooks,
  slugifyTitle,
  validateContactInput,
  validateReviewInput,
} from './src/utils/storeLogic';
import { buildSamplePreviewPdf } from './server/pdfGenerator';
import {
  addContactMessage,
  addEbook,
  addReview,
  deleteEbook,
  getAllEbooks,
  getAllReviews,
  getEbookByIdOrSlug,
  getSiteContent,
  updateEbook,
  updateSiteContent,
} from './server/store';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ALLOWED_CATEGORIES = new Set<string>(CATEGORIES);

function isValidCategory(value: unknown): value is CategoryName {
  return typeof value === 'string' && ALLOWED_CATEGORIES.has(value);
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.disable('x-powered-by');
  app.use(express.json({ limit: '100kb' }));

  // Basic security headers suitable for iframe preview and production
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });

  // Bootstrap endpoint for fast single-trip hydration
  app.get('/api/bootstrap', (_req, res) => {
    res.json({
      ebooks: getAllEbooks(),
      siteContent: getSiteContent(),
      reviews: getAllReviews(),
    });
  });

  // Scalable Ebook Catalogue API
  app.get('/api/ebooks', (req, res) => {
    const query = typeof req.query.q === 'string' ? req.query.q : '';
    const rawCat = typeof req.query.category === 'string' ? req.query.category : 'All';
    const category =
      rawCat === 'All' || isValidCategory(rawCat) ? rawCat : 'All';
    const priceRange =
      req.query.priceRange === 'under-200' ||
      req.query.priceRange === '200-400' ||
      req.query.priceRange === 'above-400'
        ? req.query.priceRange
        : 'all';
    const sortBy =
      req.query.sort === 'price-asc' || req.query.sort === 'price-desc'
        ? req.query.sort
        : 'newest';

    const items = filterAndSortEbooks(getAllEbooks(), {
      query,
      category,
      priceRange,
      featuredOnly: req.query.featured === 'true',
      bestsellerOnly: req.query.bestseller === 'true',
      sortBy,
    });

    res.json({ ebooks: items, total: items.length });
  });

  app.get('/api/ebooks/:idOrSlug', (req, res) => {
    const ebook = getEbookByIdOrSlug(req.params.idOrSlug);
    if (!ebook) {
      res.status(404).json({ error: 'Ebook not found.' });
      return;
    }
    res.json({ ebook });
  });

  app.get('/api/ebooks/:idOrSlug/preview.pdf', (req, res) => {
    const ebook = getEbookByIdOrSlug(req.params.idOrSlug);
    if (!ebook) {
      res.status(404).json({ error: 'Ebook not found.' });
      return;
    }
    const pdfBuffer = buildSamplePreviewPdf(ebook);
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader(
      'Content-Disposition',
      `inline; filename="${ebook.slug}-preview.pdf"`
    );
    res.send(pdfBuffer);
  });

  app.post('/api/ebooks', (req, res) => {
    const body = req.body ?? {};
    const title = typeof body.title === 'string' ? body.title.trim() : '';
    const author = typeof body.author === 'string' ? body.author.trim() : '';
    const shortDescription =
      typeof body.shortDescription === 'string'
        ? body.shortDescription.trim()
        : '';
    const sellingPrice = Number(body.sellingPrice);
    const originalPrice = Number(body.originalPrice || body.sellingPrice);

    if (title.length < 2) {
      res.status(400).json({ error: 'Title must be at least 2 characters.' });
      return;
    }
    if (!isValidCategory(body.category)) {
      res.status(400).json({ error: 'Please choose a valid category.' });
      return;
    }
    const category: CategoryName = body.category;
    if (!Number.isFinite(sellingPrice) || sellingPrice <= 0) {
      res.status(400).json({ error: 'Selling price must be a positive number.' });
      return;
    }
    if (shortDescription.length < 10) {
      res
        .status(400)
        .json({ error: 'Short description must be at least 10 characters.' });
      return;
    }

    const baseSlug = slugifyTitle(title) || `ebook-${Date.now()}`;
    const uniqueSlug = getEbookByIdOrSlug(baseSlug)
      ? `${baseSlug}-${Date.now().toString().slice(-4)}`
      : baseSlug;

    const keywords: string[] = Array.isArray(body.keywords)
      ? body.keywords
          .map((k: unknown) => String(k).trim())
          .filter(Boolean)
      : typeof body.keywords === 'string'
        ? body.keywords
            .split(',')
            .map((k: string) => k.trim())
            .filter(Boolean)
        : [];

    const newEbook: Ebook = {
      id: `ebook-${Date.now()}`,
      slug: uniqueSlug,
      title,
      subtitle:
        typeof body.subtitle === 'string' && body.subtitle.trim()
          ? body.subtitle.trim()
          : shortDescription,
      author: author || 'BooksMadeSimple Editorial',
      category,
      shortDescription,
      fullDescription:
        Array.isArray(body.fullDescription) && body.fullDescription.length > 0
          ? body.fullDescription.map((p: unknown) => String(p).trim()).filter(Boolean)
          : [shortDescription],
      originalPrice:
        Number.isFinite(originalPrice) && originalPrice >= sellingPrice
          ? Math.round(originalPrice)
          : Math.round(sellingPrice),
      sellingPrice: Math.round(sellingPrice),
      coverImage:
        typeof body.coverImage === 'string' && body.coverImage.trim()
          ? body.coverImage.trim()
          : '',
      keywords,
      featured: Boolean(body.featured),
      bestseller: Boolean(body.bestseller),
      pages: Math.max(20, Math.round(Number(body.pages) || 120)),
      language:
        typeof body.language === 'string' && body.language.trim()
          ? body.language.trim()
          : 'English',
      format: 'PDF (Mobile & Desktop Optimised)',
      publishedDate: new Date().toISOString().slice(0, 10),
      keyTakeaways:
        Array.isArray(body.keyTakeaways) && body.keyTakeaways.length > 0
          ? body.keyTakeaways.map((k: unknown) => String(k).trim()).filter(Boolean)
          : ['Practical, clearly organised chapters designed for quick application.'],
      tableOfContents:
        Array.isArray(body.tableOfContents) && body.tableOfContents.length > 0
          ? body.tableOfContents.map((t: unknown) => String(t).trim()).filter(Boolean)
          : ['Chapter 1: Foundations', 'Chapter 2: Core Frameworks', 'Chapter 3: Action Plan'],
      previewChapters: [
        {
          chapterNumber: 1,
          title: 'Sample Preview',
          excerpt: [shortDescription],
        },
      ],
    };

    const created = addEbook(newEbook);
    res.status(201).json({ ebook: created });
  });

  app.put('/api/ebooks/:id', (req, res) => {
    const existing = getEbookByIdOrSlug(req.params.id);
    if (!existing) {
      res.status(404).json({ error: 'Ebook not found.' });
      return;
    }

    const body = req.body ?? {};
    const patch: Partial<Ebook> = {};

    if (typeof body.title === 'string' && body.title.trim().length >= 2) {
      patch.title = body.title.trim();
    }
    if (typeof body.subtitle === 'string') {
      patch.subtitle = body.subtitle.trim();
    }
    if (typeof body.author === 'string' && body.author.trim()) {
      patch.author = body.author.trim();
    }
    if (isValidCategory(body.category)) {
      patch.category = body.category;
    }
    if (
      typeof body.shortDescription === 'string' &&
      body.shortDescription.trim().length >= 10
    ) {
      patch.shortDescription = body.shortDescription.trim();
    }
    if (body.sellingPrice !== undefined) {
      const price = Number(body.sellingPrice);
      if (Number.isFinite(price) && price > 0) {
        patch.sellingPrice = Math.round(price);
      }
    }
    if (body.originalPrice !== undefined) {
      const orig = Number(body.originalPrice);
      if (Number.isFinite(orig) && orig > 0) {
        patch.originalPrice = Math.round(orig);
      }
    }
    if (typeof body.featured === 'boolean') {
      patch.featured = body.featured;
    }
    if (typeof body.bestseller === 'boolean') {
      patch.bestseller = body.bestseller;
    }

    const updated = updateEbook(existing.id, patch);
    res.json({ ebook: updated });
  });

  app.delete('/api/ebooks/:id', (req, res) => {
    const ok = deleteEbook(req.params.id);
    if (!ok) {
      res.status(404).json({ error: 'Ebook not found.' });
      return;
    }
    res.json({ deleted: true });
  });

  // Editable Site Content API (About Us, Contact, WhatsApp)
  app.get('/api/site-content', (_req, res) => {
    res.json({ siteContent: getSiteContent() });
  });

  app.put('/api/site-content', (req, res) => {
    const body = req.body ?? {};
    const patch: Record<string, unknown> = {};

    if (typeof body.aboutHeading === 'string' && body.aboutHeading.trim()) {
      patch.aboutHeading = body.aboutHeading.trim();
    }
    if (typeof body.aboutMission === 'string' && body.aboutMission.trim()) {
      patch.aboutMission = body.aboutMission.trim();
    }
    if (Array.isArray(body.aboutParagraphs)) {
      const cleaned = body.aboutParagraphs
        .map((p: unknown) => String(p).trim())
        .filter(Boolean);
      if (cleaned.length > 0) {
        patch.aboutParagraphs = cleaned;
      }
    }
    if (typeof body.whatsappNumber === 'string' && body.whatsappNumber.trim()) {
      patch.whatsappNumber = body.whatsappNumber.trim();
    }
    if (typeof body.supportEmail === 'string' && body.supportEmail.trim()) {
      patch.supportEmail = body.supportEmail.trim();
    }
    if (typeof body.supportHours === 'string' && body.supportHours.trim()) {
      patch.supportHours = body.supportHours.trim();
    }

    const updated = updateSiteContent(patch);
    res.json({ siteContent: updated });
  });

  // Genuine Customer Reviews API
  app.get('/api/reviews', (_req, res) => {
    res.json({ reviews: getAllReviews() });
  });

  app.post('/api/reviews', (req, res) => {
    const submission = {
      ebookId: String(req.body?.ebookId ?? ''),
      customerName: String(req.body?.customerName ?? ''),
      rating: Number(req.body?.rating),
      comment: String(req.body?.comment ?? ''),
    };

    const error = validateReviewInput(submission);
    if (error) {
      res.status(400).json({ error });
      return;
    }

    const ebook = getEbookByIdOrSlug(submission.ebookId);
    if (!ebook) {
      res.status(404).json({ error: 'Selected ebook could not be found.' });
      return;
    }

    const saved = addReview({
      id: `rev-${Date.now()}`,
      ebookId: ebook.id,
      ebookTitle: ebook.title,
      customerName: submission.customerName.trim(),
      rating: submission.rating,
      comment: submission.comment.trim(),
      createdAt: new Date().toISOString(),
    });

    res.status(201).json({ review: saved });
  });

  // Contact Inquiry API
  app.post('/api/contact', (req, res) => {
    const submission = {
      name: String(req.body?.name ?? ''),
      email: String(req.body?.email ?? ''),
      subject: String(req.body?.subject ?? ''),
      message: String(req.body?.message ?? ''),
    };

    const error = validateContactInput(submission);
    if (error) {
      res.status(400).json({ error });
      return;
    }

    const saved = addContactMessage({
      name: submission.name.trim(),
      email: submission.email.trim(),
      subject: submission.subject.trim(),
      message: submission.message.trim(),
    });

    res.status(201).json({
      success: true,
      referenceId: saved.id,
      message:
        'Thank you for reaching out. Our support team has received your inquiry.',
    });
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`BooksMadeSimple server listening on http://localhost:${PORT}`);
  });
}

startServer();
