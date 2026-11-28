import React, { useState } from 'react';
import { MessageSquarePlus, Star } from 'lucide-react';
import type { Ebook, Review, ReviewSubmission } from '../types';
import { validateReviewInput } from '../utils/storeLogic';

interface ReviewsSectionProps {
  reviews: Review[];
  ebooks: Ebook[];
  preselectedEbookId?: string;
  heading?: string;
  onSubmitReview: (payload: ReviewSubmission) => Promise<void>;
}

export const ReviewsSection: React.FC<ReviewsSectionProps> = ({
  reviews,
  ebooks,
  preselectedEbookId,
  heading = 'Customer Reviews',
  onSubmitReview,
}) => {
  const [formOpen, setFormOpen] = useState(false);
  const [ebookId, setEbookId] = useState(
    preselectedEbookId || ebooks[0]?.id || ''
  );
  const [customerName, setCustomerName] = useState('');
  const [rating, setRating] = useState<number>(5);
  const [comment, setComment] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const effectiveEbookId = preselectedEbookId || ebookId || ebooks[0]?.id || '';

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);

    const payload: ReviewSubmission = {
      ebookId: effectiveEbookId,
      customerName,
      rating,
      comment,
    };

    const validationError = validateReviewInput(payload);
    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setSubmitting(true);
      await onSubmitReview(payload);
      setCustomerName('');
      setRating(5);
      setComment('');
      setFormOpen(false);
      setSuccessMessage('Thank you. Your genuine review has been published.');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to publish review right now. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="py-16 border-t border-slate-800/80"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2
            id="reviews-heading"
            className="text-2xl sm:text-3xl font-bold text-white"
          >
            {heading}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-400">
            Verified reader feedback shared directly by BooksMadeSimple
            customers.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setFormOpen((prev) => !prev);
            setError(null);
            setSuccessMessage(null);
          }}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#17243A] border border-slate-600 text-sm font-bold text-white hover:border-[#2563EB] self-start sm:self-auto whitespace-nowrap cursor-pointer"
        >
          <MessageSquarePlus className="w-4 h-4 shrink-0" aria-hidden="true" />
          {formOpen ? 'Cancel' : 'Write a Review'}
        </button>
      </div>

      {successMessage && (
        <div
          role="status"
          className="mt-6 rounded-lg bg-[#17243A] border border-[#2563EB] px-4 py-3 text-sm font-medium text-slate-100"
        >
          {successMessage}
        </div>
      )}

      {formOpen && (
        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-6 rounded-xl bg-[#17243A] border border-slate-700 p-5 sm:p-6 space-y-4"
        >
          <h3 className="text-base font-bold text-white">
            Share your honest reading experience
          </h3>

          {error && (
            <div
              role="alert"
              className="rounded-lg bg-red-950/60 border border-red-500/60 px-4 py-2.5 text-sm font-medium text-red-200"
            >
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {!preselectedEbookId && (
              <div>
                <label
                  htmlFor="review-ebook-select"
                  className="block text-xs font-bold text-slate-300 mb-1.5"
                >
                  Select Ebook
                </label>
                <select
                  id="review-ebook-select"
                  value={effectiveEbookId}
                  onChange={(e) => setEbookId(e.target.value)}
                  className="w-full rounded-lg bg-[#0B1220] border border-slate-700 px-3.5 py-2.5 text-sm text-white focus:border-[#2563EB]"
                >
                  {ebooks.map((book) => (
                    <option key={book.id} value={book.id}>
                      {book.title}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label
                htmlFor="review-customer-name"
                className="block text-xs font-bold text-slate-300 mb-1.5"
              >
                Your Name
              </label>
              <input
                id="review-customer-name"
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full rounded-lg bg-[#0B1220] border border-slate-700 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#2563EB]"
              />
            </div>

            <div>
              <label
                htmlFor="review-rating-select"
                className="block text-xs font-bold text-slate-300 mb-1.5"
              >
                Rating
              </label>
              <select
                id="review-rating-select"
                value={rating}
                onChange={(e) => setRating(Number(e.target.value))}
                className="w-full rounded-lg bg-[#0B1220] border border-slate-700 px-3.5 py-2.5 text-sm text-white focus:border-[#2563EB]"
              >
                <option value={5}>5 — Excellent</option>
                <option value={4}>4 — Very Good</option>
                <option value={3}>3 — Helpful</option>
                <option value={2}>2 — Fair</option>
                <option value={1}>1 — Needs Improvement</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="review-comment"
              className="block text-xs font-bold text-slate-300 mb-1.5"
            >
              Your Review
            </label>
            <textarea
              id="review-comment"
              rows={3}
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="What did you find most useful in this ebook?"
              className="w-full rounded-lg bg-[#0B1220] border border-slate-700 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-[#2563EB]"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={submitting}
              className="px-5 py-2.5 rounded-lg bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 text-sm font-bold text-white cursor-pointer"
            >
              {submitting ? 'Submitting...' : 'Submit Review'}
            </button>
          </div>
        </form>
      )}

      {/* Tasteful Honest Empty State when zero genuine reviews exist */}
      {reviews.length === 0 ? (
        <div
          data-testid="reviews-empty-state"
          className="mt-8 rounded-xl bg-[#17243A] border border-slate-700/70 p-8 sm:p-10 text-center"
        >
          <p className="text-base font-bold text-white">
            No customer reviews yet
          </p>
          <p className="mt-2 text-sm text-slate-400 max-w-lg mx-auto leading-relaxed">
            We never publish synthetic ratings or placeholder testimonials. Once
            readers share their genuine feedback after reading a BooksMadeSimple
            edition, their reviews will appear here.
          </p>
        </div>
      ) : (
        <div
          data-testid="reviews-list"
          className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {reviews.map((review) => (
            <article
              key={review.id}
              className="rounded-xl bg-[#17243A] border border-slate-700/70 p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div
                    className="flex items-center gap-1"
                    aria-label={`${review.rating} out of 5 stars`}
                  >
                    {[1, 2, 3, 4, 5].map((starNum) => (
                      <Star
                        key={starNum}
                        className={`w-4 h-4 ${
                          starNum <= review.rating
                            ? 'text-[#60A5FA] fill-[#60A5FA]'
                            : 'text-slate-600'
                        }`}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                  <span className="text-xs text-slate-400">
                    {new Date(review.createdAt).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </span>
                </div>

                <p className="mt-4 text-sm text-slate-200 leading-relaxed">
                  "{review.comment}"
                </p>
              </div>

              <div className="mt-5 pt-4 border-t border-slate-700/70">
                <p className="text-sm font-bold text-white">
                  {review.customerName}
                </p>
                <p className="mt-0.5 text-xs font-medium text-slate-400">
                  Reader of {review.ebookTitle}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};
