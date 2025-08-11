import React, { useState, useEffect } from "react";
import { Star, Edit2, Trash2, X, ChevronLeft, ChevronRight } from "lucide-react";
import SummaryApi from "../common"; // must have createReview, getReviewsByHotel, updateReview, deleteReview

const ReviewAndRatings = ({ hotelId, currentUserId, currentUserName, onReviewsUpdate }) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [reviewsPerPage] = useState(5);

  const [newReviewText, setNewReviewText] = useState("");
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [submittingReview, setSubmittingReview] = useState(false);

  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");
  const [editingRating, setEditingRating] = useState(5);
  const [editingSubmitting, setEditingSubmitting] = useState(false);

  // Calculate pagination
  const totalPages = Math.ceil(reviews.length / reviewsPerPage);
  const indexOfLastReview = currentPage * reviewsPerPage;
  const indexOfFirstReview = indexOfLastReview - reviewsPerPage;
  const currentReviews = reviews.slice(indexOfFirstReview, indexOfLastReview);

  // Fetch reviews for the hotel (POST body: { hotelId })
  const fetchReviews = async () => {
    if (!hotelId) return;
    setLoading(true);
    try {
      const res = await fetch(SummaryApi.getReviewsByHotel.url, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ hotelId }),
      });
      const json = await res.json();
      setReviews(json?.data || []);
    } catch (err) {
      console.error("Error fetching reviews:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hotelId]);

  // Reset to first page when reviews change
  useEffect(() => {
    setCurrentPage(1);
  }, [reviews.length]);

  // Create review (POST body: { userId, userName, hotelId, comment, rating })
  const handleSubmitReview = async (e) => {
    e.preventDefault();
    if (!hotelId || !currentUserId) {
      alert("Missing hotelId or user not logged in");
      return;
    }
    if (!newReviewText.trim() || newReviewRating == null) {
      alert("Comment and rating are required");
      return;
    }

    setSubmittingReview(true);
    try {
      const res = await fetch(SummaryApi.createReview.url, {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: currentUserId,
          userName: currentUserName,
          hotelId,
          comment: newReviewText.trim(),
          rating: Number(newReviewRating),
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.message || "Create failed");

      // reset and refetch
      setNewReviewText("");
      setNewReviewRating(5);
      await fetchReviews();
      
      // Notify parent component about the update
      if (onReviewsUpdate) {
        onReviewsUpdate();
      }
    } catch (err) {
      console.error("Error creating review:", err);
      alert(err.message || err);
    } finally {
      setSubmittingReview(false);
    }
  };

  // Start editing a review
  const startEdit = (r) => {
    setEditingId(r._id);
    setEditingText(r.comment || "");
    setEditingRating(Number(r.rating) || 5);
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingId(null);
    setEditingText("");
    setEditingRating(5);
  };

  // Update review (PUT body: { id, comment?, rating? })
  const handleUpdateReview = async () => {
    if (!editingId) return;
    setEditingSubmitting(true);
    try {
      const res = await fetch(SummaryApi.updateReview.url, {
        method: "PUT",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: editingId,
          comment: editingText,
          rating: Number(editingRating),
        }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.message || "Update failed");

      cancelEdit();
      await fetchReviews();
      
      // Notify parent component about the update
      if (onReviewsUpdate) {
        onReviewsUpdate();
      }
    } catch (err) {
      console.error("Error updating review:", err);
      alert(err.message || err);
    } finally {
      setEditingSubmitting(false);
    }
  };

  // Delete review (DELETE body: { id })
  const handleDeleteReview = async (id) => {
    if (!window.confirm("Delete this review?")) return;
    try {
      const res = await fetch(SummaryApi.deleteReview.url, {
        method: "DELETE",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.message || "Delete failed");

      await fetchReviews();
      
      // Notify parent component about the update
      if (onReviewsUpdate) {
        onReviewsUpdate();
      }
    } catch (err) {
      console.error("Error deleting review:", err);
      alert(err.message || err);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return "";
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const renderStars = (rating = 0, max = 5, size = 16) => {
    const whole = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;
    
    return (
      <div className="flex items-center space-x-0.5">
        {[...Array(max)].map((_, i) => (
          <Star
            key={i}
            size={size}
            className={
              i < whole
                ? "text-amber-400 fill-current"
                : i === whole && hasHalf
                ? "text-amber-400 fill-current opacity-50"
                : "text-gray-300"
            }
          />
        ))}
      </div>
    );
  };

  // Calculate average rating and rating distribution
  const calculateStats = () => {
    if (reviews.length === 0) return { average: 0, distribution: {} };
    
    const total = reviews.reduce((sum, review) => sum + (review.rating || 0), 0);
    const average = total / reviews.length;
    
    const distribution = reviews.reduce((acc, review) => {
      const rating = review.rating || 0;
      acc[rating] = (acc[rating] || 0) + 1;
      return acc;
    }, {});
    
    return { average, distribution };
  };

  const { average, distribution } = calculateStats();

  // Pagination handlers
  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const goToPrevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const goToPage = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-8 mt-8">
      {/* Header Section */}
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-8 gap-6">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center">
              <Star className="w-5 h-5 text-white fill-current" />
            </div>
            <h3 className="text-3xl font-bold bg-gradient-to-r from-emerald-700 to-teal-700 bg-clip-text text-transparent">
              Guest Reviews
            </h3>
          </div>
          
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="text-5xl font-bold text-emerald-700">
                {average > 0 ? average.toFixed(1) : "—"}
              </div>
              <div>
                <div className="mb-1">
                  {renderStars(average, 5, 20)}
                </div>
                <div className="text-sm text-gray-600 font-medium">
                  {reviews.length} review{reviews.length !== 1 ? 's' : ''}
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Rating Distribution */}
        {reviews.length > 0 && (
          <div className="bg-gray-50 rounded-2xl p-6 min-w-[280px]">
            <h4 className="text-sm font-semibold text-gray-700 mb-4">Rating Breakdown</h4>
            <div className="space-y-3">
              {[5, 4, 3, 2, 1].map((rating) => (
                <div key={rating} className="flex items-center gap-3 text-sm">
                  <div className="flex items-center gap-1 w-8">
                    <span className="text-gray-600 font-medium">{rating}</span>
                    <Star size={12} className="text-amber-400 fill-current" />
                  </div>
                  <div className="flex-1 bg-gray-200 rounded-full h-2 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-amber-400 to-orange-400 h-full rounded-full transition-all duration-500 ease-out"
                      style={{
                        width: `${((distribution[rating] || 0) / reviews.length) * 100}%`
                      }}
                    ></div>
                  </div>
                  <span className="w-6 text-gray-600 text-right font-medium">
                    {distribution[rating] || 0}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Add Review Form */}
      {currentUserId ? (
        <div className="bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 rounded-2xl p-6 mb-8 border border-emerald-100">
          <h4 className="text-xl font-bold text-emerald-800 mb-6 flex items-center gap-2">
            <div className="w-6 h-6 bg-emerald-600 rounded-lg flex items-center justify-center">
              <Edit2 size={14} className="text-white" />
            </div>
            Share Your Experience
          </h4>
          
          <form onSubmit={handleSubmitReview} className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <label className="text-sm font-semibold text-gray-700">Your Rating:</label>
              <select
                value={newReviewRating}
                onChange={(e) => setNewReviewRating(Number(e.target.value))}
                className="border-2 border-emerald-200 rounded-xl px-4 py-2 bg-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200 font-medium"
              >
                {[5, 4, 3, 2, 1].map((r) => (
                  <option key={r} value={r}>
                    {r} ★ {r === 5 ? 'Excellent' : r === 4 ? 'Very Good' : r === 3 ? 'Average' : r === 2 ? 'Poor' : 'Terrible'}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <textarea
                className="w-full border-2 border-emerald-200 rounded-xl px-4 py-4 min-h-[140px] focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 resize-none transition-all duration-200 placeholder-gray-400"
                placeholder="Share your thoughts about your stay. What made it special? Any suggestions for improvement?"
                value={newReviewText}
                onChange={(e) => setNewReviewText(e.target.value)}
                maxLength={500}
              />
              <div className="flex justify-between items-center mt-2">
                <div className="text-xs text-gray-500 flex items-center gap-1">
                  <span>🔒</span>
                  <span>Your review will be publicly visible</span>
                </div>
                <div className="text-sm text-gray-500">
                  {newReviewText.length}/500
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={submittingReview || !newReviewText.trim()}
                className="bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold px-8 py-3 rounded-xl shadow-lg disabled:opacity-50 disabled:cursor-not-allowed hover:from-emerald-700 hover:to-teal-700 transition-all duration-200 transform hover:scale-105 focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
              >
                {submittingReview ? (
                  <div className="flex items-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                    <span>Submitting...</span>
                  </div>
                ) : (
                  "Submit Review"
                )}
              </button>
            </div>
          </form>
        </div>
      ) : (
        <div className="bg-gradient-to-r from-gray-50 to-slate-50 rounded-2xl p-8 mb-8 text-center border border-gray-200">
          <div className="text-4xl mb-3">✍️</div>
          <div className="text-gray-700 font-semibold mb-2">Want to share your experience?</div>
          <div className="text-sm text-gray-500">Please log in to write a review</div>
        </div>
      )}

      {/* Reviews List */}
      <div className="space-y-6">
        {loading ? (
          <div className="text-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-emerald-200 border-t-emerald-600 mx-auto mb-4"></div>
            <p className="text-emerald-600 font-medium">Loading reviews...</p>
          </div>
        ) : reviews.length === 0 ? (
          <div className="text-center py-16">
            <div className="text-6xl text-gray-300 mb-6">📝</div>
            <h4 className="text-2xl font-bold text-gray-600 mb-3">No reviews yet</h4>
            <p className="text-gray-500 text-lg">Be the first to share your experience!</p>
          </div>
        ) : (
          <>
            {currentReviews.map((r, idx) => (
              <div key={r._id || idx} className="bg-white rounded-2xl border border-gray-100 p-6 shadow-sm hover:shadow-md transition-shadow duration-200">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center text-white font-bold text-lg shadow-lg flex-shrink-0">
                    {(r.userName || r.userId || "U").slice(0, 1).toUpperCase()}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
                        <div className="font-bold text-gray-900 text-lg">
                          {r.userName || r.userId || "Anonymous"}
                        </div>
                        <div className="text-sm text-gray-500 flex items-center gap-2">
                          <span>{formatDate(r.createdAt || r.date)}</span>
                          {r.updatedAt && r.updatedAt !== r.createdAt && (
                            <span className="text-xs bg-gray-100 px-2 py-1 rounded-full">Edited</span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-3 flex-shrink-0">
                        <div className="flex items-center gap-2">
                          {renderStars(r.rating, 5, 16)}
                          <span className="text-sm font-bold text-gray-700">
                            {r.rating}/5
                          </span>
                        </div>
                        
                        {/* Edit/Delete buttons for review owner */}
                        {currentUserId === r.userId && (
                          <div className="flex items-center gap-2">
                            <div className="flex items-center bg-white rounded-full shadow-sm border border-gray-200 overflow-hidden">
                              <button
                                onClick={() => startEdit(r)}
                                className="group flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-emerald-600 hover:bg-emerald-50 transition-all duration-200 border-r border-gray-200"
                                title="Edit review"
                              >
                                <Edit2 size={14} className="group-hover:scale-110 transition-transform duration-200" />
                                <span className="text-xs font-medium hidden sm:inline">Edit</span>
                              </button>
                              <button
                                onClick={() => handleDeleteReview(r._id)}
                                className="group flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-red-600 hover:bg-red-50 transition-all duration-200"
                                title="Delete review"
                              >
                                <Trash2 size={14} className="group-hover:scale-110 transition-transform duration-200" />
                                <span className="text-xs font-medium hidden sm:inline">Delete</span>
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    {editingId === r._id ? (
                      <div className="bg-gray-50 rounded-xl p-5 space-y-4">
                        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                          <label className="text-sm font-semibold text-gray-700">Rating:</label>
                          <select
                            value={editingRating}
                            onChange={(e) => setEditingRating(Number(e.target.value))}
                            className="border-2 border-gray-300 rounded-xl px-3 py-2 bg-white focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all duration-200"
                          >
                            {[5, 4, 3, 2, 1].map((r) => (
                              <option key={r} value={r}>
                                {r} ★ {r === 5 ? 'Excellent' : r === 4 ? 'Very Good' : r === 3 ? 'Average' : r === 2 ? 'Poor' : 'Terrible'}
                              </option>
                            ))}
                          </select>
                        </div>

                        <textarea
                          className="w-full border-2 border-gray-300 rounded-xl px-4 py-3 min-h-[120px] focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 resize-none transition-all duration-200"
                          value={editingText}
                          onChange={(e) => setEditingText(e.target.value)}
                          maxLength={500}
                        />
                        
                        <div className="flex items-center justify-between">
                          <div className="text-sm text-gray-500">
                            {editingText.length}/500 characters
                          </div>
                          <div className="flex items-center gap-3">
                            <button
                              onClick={cancelEdit}
                              className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded-xl transition-colors font-medium"
                            >
                              <X size={16} />
                              <span>Cancel</span>
                            </button>
                            <button
                              onClick={handleUpdateReview}
                              disabled={editingSubmitting || !editingText.trim()}
                              className="flex items-center gap-2 bg-emerald-600 text-white px-6 py-2 rounded-xl hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
                            >
                              {editingSubmitting ? (
                                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                              ) : (
                                <span>Save Changes</span>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="bg-gray-50 rounded-xl p-5">
                        <p className="text-gray-700 leading-relaxed text-base">{r.comment}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-between bg-gray-50 rounded-2xl p-6 mt-8">
                <div className="text-sm text-gray-600">
                  Showing {indexOfFirstReview + 1}-{Math.min(indexOfLastReview, reviews.length)} of {reviews.length} reviews
                </div>
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={goToPrevPage}
                    disabled={currentPage === 1}
                    className="flex items-center gap-1 px-3 py-2 rounded-xl bg-white border border-gray-200 text-gray-600 hover:text-emerald-600 hover:border-emerald-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
                  >
                    <ChevronLeft size={16} />
                    <span className="hidden sm:inline">Previous</span>
                  </button>
                  
                  <div className="flex items-center gap-1">
                    {[...Array(totalPages)].map((_, index) => {
                      const pageNumber = index + 1;
                      const isCurrentPage = pageNumber === currentPage;
                      
                      // Show first page, last page, current page, and pages around current
                      if (
                        pageNumber === 1 ||
                        pageNumber === totalPages ||
                        (pageNumber >= currentPage - 1 && pageNumber <= currentPage + 1)
                      ) {
                        return (
                          <button
                            key={pageNumber}
                            onClick={() => goToPage(pageNumber)}
                            className={`w-10 h-10 rounded-xl font-medium transition-colors ${
                              isCurrentPage
                                ? "bg-emerald-600 text-white shadow-lg"
                                : "bg-white border border-gray-200 text-gray-600 hover:text-emerald-600 hover:border-emerald-200"
                            }`}
                          >
                            {pageNumber}
                          </button>
                        );
                      } else if (
                        pageNumber === currentPage - 2 ||
                        pageNumber === currentPage + 2
                      ) {
                        return (
                          <span key={pageNumber} className="text-gray-400 px-1">
                            ...
                          </span>
                        );
                      }
                      return null;
                    })}
                  </div>
                  
                  <button
                    onClick={goToNextPage}
                    disabled={currentPage === totalPages}
                    className="flex items-center gap-1 px-3 py-2 rounded-xl bg-white border border-gray-200 text-gray-600 hover:text-emerald-600 hover:border-emerald-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
                  >
                    <span className="hidden sm:inline">Next</span>
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default ReviewAndRatings;