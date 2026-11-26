import React, { useState } from 'react';
import { X, Star, AlertCircle, CheckCircle } from 'lucide-react';
import api from '../services/api';

const ReviewModal = ({ isOpen, onClose, booking, onReviewSubmitted }) => {
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  if (!isOpen || !booking) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!comment.trim()) {
      setError('Please write a short review about your experience.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await api.post('/reviews', {
        bookingId: booking._id,
        rating,
        comment: comment.trim()
      });

      if (res.data.success) {
        setSuccess(true);
        setTimeout(() => {
          if (onReviewSubmitted) onReviewSubmitted(res.data.data);
          onClose();
        }, 1200);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to submit review');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '480px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
          <div>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--secondary)' }}>
              Leave a Review
            </h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              For {booking.caretakerId?.name} &bull; {booking.serviceId?.title}
            </p>
          </div>
          <button onClick={onClose} style={{ padding: '6px', color: 'var(--text-muted)' }}>
            <X size={20} />
          </button>
        </div>

        {error && (
          <div
            style={{
              backgroundColor: 'var(--danger-light)',
              color: 'var(--danger)',
              padding: '10px 14px',
              borderRadius: 'var(--radius-sm)',
              marginBottom: '14px',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '0.85rem'
            }}
          >
            <AlertCircle size={16} />
            <span>{error}</span>
          </div>
        )}

        {success ? (
          <div style={{ textAlign: 'center', padding: '24px 10px' }}>
            <CheckCircle size={48} color="var(--success)" style={{ margin: '0 auto 12px auto' }} />
            <h3 style={{ fontSize: '1.2rem', fontWeight: 700, color: 'var(--success)' }}>
              Thank You for Your Feedback!
            </h3>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              Your review helps other pet parents find trustworthy care.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            {/* Star Rating Selector */}
            <div style={{ textAlign: 'center', margin: '20px 0' }}>
              <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '8px' }}>
                How was your experience?
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '8px' }}>
                {[1, 2, 3, 4, 5].map((star) => {
                  const filled = (hoverRating || rating) >= star;
                  return (
                    <button
                      type="button"
                      key={star}
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      style={{ padding: '4px', cursor: 'pointer' }}
                    >
                      <Star
                        size={32}
                        fill={filled ? '#E9C46A' : 'none'}
                        color={filled ? '#E9C46A' : '#D1C7BD'}
                        style={{ transition: 'transform 0.1s' }}
                      />
                    </button>
                  );
                })}
              </div>
              <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--secondary)', marginTop: '6px' }}>
                {rating === 5 && 'Outstanding Care (5 Stars)'}
                {rating === 4 && 'Great Service (4 Stars)'}
                {rating === 3 && 'Average (3 Stars)'}
                {rating === 2 && 'Needs Improvement (2 Stars)'}
                {rating === 1 && 'Unsatisfactory (1 Star)'}
              </div>
            </div>

            {/* Comment */}
            <div className="form-group">
              <label className="form-label">Written Review:</label>
              <textarea
                className="form-textarea"
                rows="4"
                placeholder="Share details about punctuality, communication, photos, and how your pet felt..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn btn-primary"
              style={{ width: '100%', padding: '12px' }}
            >
              {submitting ? 'Submitting...' : 'Submit Review'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default ReviewModal;
