import { useState } from "react";
import { Star } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { productsApi } from "../api/products";
import { formatDate } from "../utils/formatters";

export default function ReviewSection({ productId, reviews = [], onReviewAdded }) {
  const { isAuthenticated } = useAuth();
  const { showToast } = useToast();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    setSubmitting(true);
    try {
      const created = await productsApi.addReview(productId, { rating, comment });
      onReviewAdded?.(created);
      setComment("");
      setRating(5);
      showToast("Thank you for your review!");
    } catch (err) {
      showToast(err.message, "error");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="reviews-section">
      <h3>Customer Reviews ({reviews.length})</h3>

      {isAuthenticated && (
        <form onSubmit={handleSubmit} className="card review-form">
          <h4>Write a Review</h4>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <label>Rating:</label>
            <select
              className="select"
              style={{ width: 140 }}
              value={rating}
              onChange={(e) => setRating(Number(e.target.value))}
            >
              {[5, 4, 3, 2, 1].map((r) => (
                <option key={r} value={r}>
                  {r} Stars
                </option>
              ))}
            </select>
          </div>
          <textarea
            className="textarea"
            rows={3}
            placeholder="Share your thoughts on craftsmanship, finish, and packaging..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            required
          />
          <button type="submit" className="btn btn-primary btn-sm" disabled={submitting}>
            {submitting ? "Submitting..." : "Submit Review"}
          </button>
        </form>
      )}

      <div className="reviews-list">
        {reviews.map((rev) => (
          <div key={rev.id} className="card review-card">
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
              <strong>{rev.author_name}</strong>
              <span style={{ fontSize: "0.8rem", color: "var(--ink-muted)" }}>
                {formatDate(rev.created_at)}
              </span>
            </div>
            <div style={{ display: "flex", gap: 3, marginBottom: 8 }}>
              {Array.from({ length: rev.rating }).map((_, idx) => (
                <Star key={idx} size={14} fill="var(--gold)" color="var(--gold)" />
              ))}
            </div>
            <p style={{ fontSize: "0.92rem" }}>{rev.comment}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
