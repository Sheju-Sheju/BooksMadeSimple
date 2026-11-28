import type { Ebook } from '../src/types';

function escapePdfText(input: string): string {
  return input
    .replace(/[^\x20-\x7E]/g, (char) => {
      if (char === '₹') return 'INR ';
      if (char === '—' || char === '–') return '-';
      if (char === '’' || char === '‘') return "'";
      if (char === '“' || char === '”') return '"';
      return ' ';
    })
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if ((current + ' ' + word).trim().length <= maxChars) {
      current = (current + ' ' + word).trim();
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

/**
 * Generates a valid, standards-compliant PDF 1.4 sample preview document
 * without external binary dependencies.
 */
export function buildSamplePreviewPdf(ebook: Ebook): Buffer {
  const pageStreams: string[] = [];

  // Page 1: Cover summary + Table of Contents
  const p1: string[] = [];
  p1.push('BT');
  p1.push('/F2 11 Tf');
  p1.push('54 745 Td');
  p1.push('(BOOKSMADESIMPLE — OFFICIAL SAMPLE PREVIEW) Tj');
  p1.push('0 -36 Td');
  p1.push('/F2 22 Tf');
  p1.push(`(${escapePdfText(ebook.title)}) Tj`);
  p1.push('0 -24 Td');
  p1.push('/F1 12 Tf');
  for (const line of wrapText(ebook.subtitle, 78)) {
    p1.push(`(${escapePdfText(line)}) Tj`);
    p1.push('0 -16 Td');
  }
  p1.push('0 -8 Td');
  p1.push('/F1 11 Tf');
  p1.push(
    `(${escapePdfText(
      `Author: ${ebook.author}  |  Category: ${ebook.category}  |  Length: ${ebook.pages} pages`
    )}) Tj`
  );
  p1.push('0 -18 Td');
  p1.push(
    `(${escapePdfText(`Price: INR ${ebook.sellingPrice}  |  Format: ${ebook.format}`)}) Tj`
  );

  p1.push('0 -32 Td');
  p1.push('/F2 13 Tf');
  p1.push('(About This Ebook) Tj');
  p1.push('0 -18 Td');
  p1.push('/F1 11 Tf');
  for (const para of ebook.fullDescription) {
    for (const line of wrapText(para, 84)) {
      p1.push(`(${escapePdfText(line)}) Tj`);
      p1.push('0 -15 Td');
    }
    p1.push('0 -8 Td');
  }

  p1.push('0 -12 Td');
  p1.push('/F2 13 Tf');
  p1.push('(Table of Contents) Tj');
  p1.push('0 -18 Td');
  p1.push('/F1 11 Tf');
  for (const item of ebook.tableOfContents) {
    p1.push(`(${escapePdfText(`- ${item}`)}) Tj`);
    p1.push('0 -16 Td');
  }

  p1.push('ET');
  pageStreams.push(p1.join('\n'));

  // Page 2: Chapter Excerpts
  const p2: string[] = [];
  p2.push('BT');
  p2.push('/F2 11 Tf');
  p2.push('54 745 Td');
  p2.push(`(${escapePdfText(`${ebook.title} — Sample Excerpt`)}) Tj`);
  p2.push('0 -30 Td');

  const chapters =
    ebook.previewChapters.length > 0
      ? ebook.previewChapters
      : [
          {
            chapterNumber: 1,
            title: 'Introduction',
            excerpt: [ebook.shortDescription],
          },
        ];

  for (const chapter of chapters) {
    p2.push('/F2 14 Tf');
    p2.push(
      `(${escapePdfText(`Chapter ${chapter.chapterNumber}: ${chapter.title}`)}) Tj`
    );
    p2.push('0 -20 Td');
    p2.push('/F1 11 Tf');
    for (const para of chapter.excerpt) {
      for (const line of wrapText(para, 84)) {
        p2.push(`(${escapePdfText(line)}) Tj`);
        p2.push('0 -15 Td');
      }
      p2.push('0 -10 Td');
    }
    p2.push('0 -10 Td');
  }

  p2.push('0 -16 Td');
  p2.push('/F2 10 Tf');
  p2.push(
    '(End of Preview. Order the full edition via WhatsApp on BooksMadeSimple.) Tj'
  );
  p2.push('ET');
  pageStreams.push(p2.join('\n'));

  // Assemble PDF objects
  // Obj 1: Catalog, Obj 2: Pages, Obj 3: Helvetica (F1), Obj 4: Helvetica-Bold (F2)
  // Then for each page: Page obj + Content stream obj
  const objects: string[] = [];
  const pageObjNums: number[] = [];

  objects.push('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
  objects.push(''); // placeholder for obj 2
  objects.push(
    '3 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n'
  );
  objects.push(
    '4 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n'
  );

  let nextObjNum = 5;
  for (const stream of pageStreams) {
    const pageNum = nextObjNum++;
    const contentNum = nextObjNum++;
    pageObjNums.push(pageNum);

    objects.push(
      `${pageNum} 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentNum} 0 R >>\nendobj\n`
    );
    const streamBytes = Buffer.byteLength(stream, 'utf8');
    objects.push(
      `${contentNum} 0 obj\n<< /Length ${streamBytes} >>\nstream\n${stream}\nendstream\nendobj\n`
    );
  }

  objects[1] = `2 0 obj\n<< /Type /Pages /Kids [${pageObjNums
    .map((n) => `${n} 0 R`)
    .join(' ')}] /Count ${pageObjNums.length} >>\nendobj\n`;

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(Buffer.byteLength(pdf, 'utf8'));
    pdf += obj;
  }

  const xrefStart = Buffer.byteLength(pdf, 'utf8');
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`;

  return Buffer.from(pdf, 'utf8');
}
