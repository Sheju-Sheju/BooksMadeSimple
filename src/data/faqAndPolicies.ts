export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-purchase',
    question: 'How do I purchase an ebook?',
    answer:
      'Browse our catalogue or open any ebook details page, then select "Buy via WhatsApp". Your order summary with the ebook title and price in Indian Rupees (₹) is pre-filled automatically. You can also add multiple ebooks to your shopping cart and place a single combined order via WhatsApp.',
  },
  {
    id: 'faq-preview',
    question: 'How can I preview an ebook before buying?',
    answer:
      'Every ebook card and product details page includes a "Preview PDF" button. Clicking it opens our built-in sample reader showing the Table of Contents and opening chapter excerpts, along with an option to download the official sample PDF directly.',
  },
  {
    id: 'faq-delivery',
    question: 'How will I receive my ebook after payment?',
    answer:
      'Once your payment is confirmed on WhatsApp, we send your full high-resolution PDF ebook directly to your WhatsApp chat and, if you prefer, to your email address. Most orders are delivered within minutes during support hours.',
  },
  {
    id: 'faq-payment',
    question: 'What payment methods are accepted?',
    answer:
      'We accept UPI (Google Pay, PhonePe, Paytm, BHIM), bank transfer (IMPS/NEFT), and major Indian digital payment options. Exact payment details are shared directly inside your official BooksMadeSimple WhatsApp order thread.',
  },
  {
    id: 'faq-download',
    question: 'What should I do if I face a download or file issue?',
    answer:
      'All BooksMadeSimple editions are standard PDF files readable on Android, iOS, Windows, macOS, and Kindle devices. If your file fails to open or download, reply directly in your WhatsApp order chat or email our support team with your order reference and we will re-send a fresh copy immediately.',
  },
  {
    id: 'faq-refund',
    question: 'What is your refund policy?',
    answer:
      'Because digital ebooks are delivered immediately and cannot be physically returned, completed digital deliveries are generally non-refundable. However, if you experience a duplicate payment, corrupted file, or accidental wrong title before download, contact us within 7 days and we will promptly resolve or refund your order.',
  },
  {
    id: 'faq-support',
    question: 'How do I reach customer support?',
    answer:
      'You can reach our team via the Contact page form, by emailing our support address, or directly on WhatsApp (Monday to Sunday). No instant support is guaranteed, and we respond as soon as possible.',
  },
];

export type PolicyKey = 'privacy' | 'terms' | 'refund';

export interface PolicyDocument {
  title: string;
  lastUpdated: string;
  summary: string;
  sections: { heading: string; paragraphs: string[] }[];
}

export const POLICY_DOCUMENTS: Record<PolicyKey, PolicyDocument> = {
  privacy: {
    title: 'Privacy Policy',
    lastUpdated: 'November 2026',
    summary:
      'BooksMadeSimple respects your privacy and collects only the minimum information needed to deliver your ebooks and answer your support requests.',
    sections: [
      {
        heading: '1. Information We Collect',
        paragraphs: [
          'When you submit a contact inquiry, post a genuine ebook review, or initiate a WhatsApp purchase, we receive only the details you voluntarily provide — such as your name, email address, WhatsApp number, and order selection.',
          'Your shopping cart and wishlist preferences are stored locally in your browser so your selections stay intact across visits.',
        ],
      },
      {
        heading: '2. How We Use Your Information',
        paragraphs: [
          'We use your contact details strictly to confirm payments, deliver your purchased PDF ebooks, resend lost download links upon request, and respond to support questions.',
          'We do not sell, rent, or trade customer contact lists to third-party advertisers.',
        ],
      },
      {
        heading: '3. Data Retention & Control',
        paragraphs: [
          'You may request correction or deletion of your contact inquiries or published reviews at any time by writing to our support email.',
        ],
      },
    ],
  },
  terms: {
    title: 'Terms and Conditions',
    lastUpdated: 'November 2026',
    summary:
      'These terms govern your browsing, previewing, and purchase of digital ebooks from BooksMadeSimple.',
    sections: [
      {
        heading: '1. Digital License & Personal Use',
        paragraphs: [
          'All ebooks sold on BooksMadeSimple are licensed for personal, non-commercial reading by the purchaser. You may store and read your purchased PDF across your own personal devices.',
          'Redistributing, reselling, uploading to public file-sharing sites, or republishing BooksMadeSimple editions without written permission is prohibited.',
        ],
      },
      {
        heading: '2. Pricing & Currency',
        paragraphs: [
          'All prices are listed in Indian Rupees (₹). Promotional discounts, when offered, are displayed clearly alongside the original price. BooksMadeSimple reserves the right to update catalogue pricing at any time without affecting already confirmed orders.',
        ],
      },
      {
        heading: '3. Ordering & Delivery',
        paragraphs: [
          'Orders placed via WhatsApp are confirmed upon receipt of payment. Digital files are delivered promptly through WhatsApp or email.',
        ],
      },
    ],
  },
  refund: {
    title: 'Refund Policy',
    lastUpdated: 'November 2026',
    summary:
      'Clear, fair guidelines covering digital ebook purchases, duplicate charges, and technical delivery support.',
    sections: [
      {
        heading: '1. Digital Product Nature',
        paragraphs: [
          'Every BooksMadeSimple title includes a free Sample PDF Preview so you can inspect the structure, writing quality, and table of contents before purchasing.',
          'Because digital PDF files are permanently accessible once delivered, completed and successfully delivered ebook purchases are generally non-refundable.',
        ],
      },
      {
        heading: '2. Eligible Refund & Replacement Cases',
        paragraphs: [
          'You are eligible for a full refund or free replacement if: (a) you were accidentally charged twice for the same order, (b) you received an unreadable or corrupted file that our team cannot replace within 24 hours, or (c) you contacted us immediately after payment before the file was dispatched.',
        ],
      },
      {
        heading: '3. How to Request Assistance',
        paragraphs: [
          'Message us on WhatsApp or email our support desk within 7 days of purchase with your payment confirmation. Approved refunds are processed back to your original UPI or bank method within 5–7 working days.',
        ],
      },
    ],
  },
};
