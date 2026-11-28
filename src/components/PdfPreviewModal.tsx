import React, { useEffect } from 'react';
import { Download, FileText, MessageCircle, X } from 'lucide-react';
import type { Ebook } from '../types';
import {
  buildWhatsAppSingleOrderUrl,
  formatINR,
} from '../utils/storeLogic';

interface PdfPreviewModalProps {
  ebook: Ebook | null;
  whatsappNumber: string;
  onClose: () => void;
}

export const PdfPreviewModal: React.FC<PdfPreviewModalProps> = ({
  ebook,
  whatsappNumber,
  onClose,
}) => {
  useEffect(() => {
    if (!ebook) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [ebook, onClose]);

  if (!ebook) return null;

  const pdfUrl = `/api/ebooks/${encodeURIComponent(ebook.id)}/preview.pdf`;
  const whatsappUrl = buildWhatsAppSingleOrderUrl(whatsappNumber, ebook);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-preview-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-3xl max-h-[90vh] flex flex-col rounded-xl bg-[#17243A] border border-slate-700 overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-5 py-4 border-b border-slate-700 bg-[#0F1B30]">
          <div className="flex items-center gap-3 min-w-0">
            <FileText className="w-5 h-5 text-[#2563EB] shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-xs font-medium text-slate-400">
                Sample PDF Preview · {ebook.category}
              </p>
              <h2
                id="pdf-preview-title"
                className="text-base sm:text-lg font-bold text-white truncate"
              >
                {ebook.title}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close PDF preview"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg text-slate-300 hover:text-white hover:bg-[#17243A] shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Sample Document Body */}
        <div className="overflow-y-auto px-5 sm:px-8 py-6 space-y-6 bg-[#0B1220]">
          {/* Title Page Excerpt */}
          <div className="rounded-lg bg-[#17243A] border border-slate-700/80 p-6">
            <p className="text-xs font-bold text-[#60A5FA] uppercase tracking-wider">
              BooksMadeSimple Digital Edition
            </p>
            <h3 className="mt-2 text-2xl font-bold text-white">{ebook.title}</h3>
            <p className="mt-1 text-sm font-medium text-slate-300">
              {ebook.subtitle}
            </p>
            <p className="mt-3 text-xs font-medium text-slate-400">
              By {ebook.author} · {ebook.pages} pages · {ebook.format}
            </p>
          </div>

          {/* Table of Contents */}
          <div className="rounded-lg bg-[#17243A] border border-slate-700/80 p-6">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">
              Table of Contents
            </h4>
            <ol className="mt-3 space-y-2 text-sm text-slate-300">
              {ebook.tableOfContents.map((chapter, index) => (
                <li
                  key={chapter}
                  className="flex items-start gap-2.5 leading-relaxed"
                >
                  <span className="text-xs font-bold text-[#60A5FA] tabular-nums mt-0.5">
                    {String(index + 1).padStart(2, '0')}.
                  </span>
                  <span>{chapter}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Preview Chapters */}
          {ebook.previewChapters.map((chapter) => (
            <div
              key={chapter.chapterNumber}
              className="rounded-lg bg-[#17243A] border border-slate-700/80 p-6"
            >
              <p className="text-xs font-bold text-[#60A5FA]">
                Chapter {chapter.chapterNumber} Excerpt
              </p>
              <h4 className="mt-1 text-lg font-bold text-white">
                {chapter.title}
              </h4>
              <div className="mt-4 space-y-3.5 text-sm sm:text-[15px] text-slate-200 leading-relaxed">
                {chapter.excerpt.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </div>
          ))}

          <p className="text-xs font-medium text-slate-400 text-center">
            End of free sample preview. Purchase the full edition to receive all{' '}
            {ebook.pages} pages in PDF format.
          </p>
        </div>

        {/* Footer Actions */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 px-5 py-4 border-t border-slate-700 bg-[#0F1B30]">
          <a
            href={pdfUrl}
            download={`${ebook.slug}-preview.pdf`}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#17243A] border border-slate-600 text-sm font-bold text-white hover:border-[#2563EB] whitespace-nowrap"
          >
            <Download className="w-4 h-4 shrink-0" aria-hidden="true" />
            Download Sample PDF
          </a>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] text-sm font-bold text-white whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
            Buy Full Ebook — {formatINR(ebook.sellingPrice)}
          </a>
        </div>
      </div>
    </div>
  );
};
