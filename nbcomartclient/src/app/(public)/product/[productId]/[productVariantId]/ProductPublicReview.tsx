'use client';

import { useEffect, useState } from 'react';
import { useProductReview } from '@/hooks/useProductReview';
import {
  ProductReviewType,
  RatingSummaryType,
} from '@/types/productReview.types';
import { toast } from 'react-hot-toast';
import { useAuthRole } from '@/hooks/useAuthRole';
import { Trash2 } from 'lucide-react';

interface ProductPublicReviewProps {
  productid: string | undefined;
}

export default function ProductPublicReview({
  productid,
}: ProductPublicReviewProps) {
  const { user } = useAuthRole();
  const { getReviews, createReview, deleteReview } = useProductReview();

  // ================= LOCAL STATE =================
  const [rating, setRating] = useState<number>(0);
  const [review, setReview] = useState<string>('');
  const [reviews, setReviews] = useState<ProductReviewType[]>([]);
  const [ratingSummary, setRatingSummary] = useState<RatingSummaryType | null>(
    null,
  );

  const [pagination, setPagination] = useState({
    total: 0,
    page: 1,
    limit: 5,
    pages: 1,
  });
  const [page, setPage] = useState(1);

  // ================= LOAD DATA =================
  const loadReviews = async ({
    currentPage = 1,
    productid,
  }: {
    currentPage?: number;
    productid: string;
  }) => {
    try {
      const reviewsData = await getReviews({
        page: currentPage,
        limit: pagination.limit,
        _id: productid || '',
      });
      console.log('Loaded reviews:', reviewsData?.data);
      setReviews(reviewsData?.data?.reviews || []);
      setRatingSummary({
        averageRating: reviewsData?.data?.averageRating || 0,
        reviewCount: reviewsData?.data?.reviewCount || 0,
      });
      const newPagination = reviewsData?.data?.pagination;
      setPagination(newPagination);
      setPage(currentPage);
    } catch (err) {
      console.error('Review load error:', err);
    }
  };

  useEffect(() => {
    if (!productid) return;
    loadReviews({ currentPage: 1, productid });
  }, [productid]);

  // ================= SUBMIT REVIEW =================
  const handleSubmit = async () => {
    if (!user) {
      toast.error('Please login first');
      return;
    }
    if (!productid || !review || rating === 0) {
      toast.error('Please share rating and review');
      return;
    }
    try {
      await createReview({
        _id: productid,
        rating,
        review,
      });
      setRating(0);
      setReview('');
      // refresh data
      loadReviews({ currentPage: 1, productid });
    } catch (err) {
      console.error('Create review error:', err);
      toast.error('Failed to submit review');
    }
  };

  const handleDeleteReview = async (reviewId: string) => {
    try {
      await deleteReview(reviewId);

      toast.success('Review deleted');

      if (productid) {
        loadReviews({
          currentPage: page,
          productid,
        });
      }
    } catch (error) {
      console.error(error);
      toast.error('Failed to delete review');
    }
  };

  // ================= PAGINATION =================
  const nextPage = async () => {
    if (!productid) return;
    if (page >= pagination.pages) return;
    const newPage = page + 1;
    await loadReviews({ currentPage: newPage, productid });
  };

  const prevPage = async () => {
    if (!productid) return;
    if (page <= 1) return;
    const newPage = page - 1;
    await loadReviews({ currentPage: newPage, productid });
  };

  return (
    <div className="space-y-6">
      {/* ================= HEADER ================= */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            Reviews & Ratings
          </h2>

          <p className="text-sm text-white/50">See what customers are saying</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-black/40 px-5 py-3">
          <div className="flex items-center gap-2">
            <span className="text-3xl font-bold text-orange-400">
              {ratingSummary?.averageRating ?? 0}
            </span>

            <div>
              <div className="text-yellow-400">
                {'★'.repeat(Math.round(ratingSummary?.averageRating || 0))}
                {'☆'.repeat(5 - Math.round(ratingSummary?.averageRating || 0))}
              </div>

              <p className="text-xs text-white/50">
                {ratingSummary?.reviewCount ?? 0} Reviews
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ================= REVIEW FORM ================= */}
      <div className="rounded-3xl border border-white/10 bg-black/40 p-4 sm:p-6 space-y-5">
        <h3 className="text-lg font-semibold text-white">Write a Review</h3>

        {/* STAR RATING */}
        <div className="space-y-2">
          <p className="text-sm text-white/60">Give Rating</p>

          <div className="flex items-center gap-2 text-3xl cursor-pointer">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                className={star <= rating ? 'text-yellow-400' : 'text-white/30'}
              >
                ★
              </button>
            ))}
          </div>
        </div>

        {/* TEXTAREA */}
        <textarea
          rows={1}
          value={review}
          onChange={(e) => setReview(e.target.value)}
          placeholder="Write your review..."
          className="w-full rounded-2xl border border-white/10 bg-black/30 px-4 py-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-orange-400 resize-none"
        />

        {/* BUTTON */}
        <button
          onClick={handleSubmit}
          className="rounded-2xl bg-orange-500 px-6 py-3 text-sm font-bold text-black transition hover:bg-orange-400 disabled:opacity-50"
        >
          Submit Review
        </button>
      </div>
      {/* ================= REVIEW LIST ================= */}
      <div className="h-[30vh] overflow-y-auto p-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <div className="space-y-3">
          {reviews.length === 0 ? (
            <p className="text-white/40 text-sm">No reviews yet</p>
          ) : (
            reviews.map((item: ProductReviewType) => (
              <div
                key={item._id}
                className="rounded-lg border border-white/10 bg-black/50 p-3"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-orange-500 text-lg font-bold text-black">
                      {item.user?.name?.charAt(0) || 'U'}
                    </div>

                    <div>
                      <h4 className="font-semibold text-white">
                        {item.user?.name || 'User'}
                      </h4>

                      <div className="text-yellow-400">
                        {'★'.repeat(item.rating)}
                        {'☆'.repeat(5 - item.rating)}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-xs text-white/40">
                      {item.createdAt
                        ? new Date(item.createdAt).toDateString()
                        : ''}
                    </span>

                    {(user?._id === item.user?._id ||
                      user?.role === 'admin') && (
                      <button
                        onClick={() => handleDeleteReview(item._id)}
                        className="text-red-400 hover:text-red-300 text-sm"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}
                  </div>
                </div>

                <p className="mt-4 text-sm leading-7 text-white/60">
                  {item.review}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
      {/* PAGINATION */}
      <div className="flex items-center justify-center gap-3 mt-6 px-4 py-2 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md text-white shadow-lg">
        <button
          onClick={prevPage}
          disabled={page === 1}
          className="px-3 py-1 bg-white/10 rounded"
        >
          Prev
        </button>

        <span>
          Page {page} / {pagination.pages}
        </span>

        <button
          onClick={nextPage}
          disabled={page === pagination.pages}
          className="px-3 py-1 bg-white/10 rounded"
        >
          Next
        </button>
      </div>
    </div>
  );
}
