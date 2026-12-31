import { useState, useEffect } from 'react'
import ReviewForm from './ReviewForm'

const API_URL = 'http://localhost:3001'

function ReviewList() {
  // TODO Task 3: declare state for reviews array
  const [reviews, setReviews] = useState([])

  useEffect(() => {
    // TODO Task 3: fetch GET /api/reviews and store in state
    const fetchReviews = async () => {
      try {
      const response = await fetch(`${API_URL}/api/reviews`);
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to load reviews');
      }
      const list = Array.isArray(data) ? data : (data.reviews ??[]);
      setReviews(list);
    } catch (err) {
      console.error('Error fetching reviews:', err);
    }
  };

    fetchReviews()
  }, [])

  const handleNewReview = (review) => {
    // TODO Task 3: add review to local state
    setReviews((r) => [review, ...r]);
  }

  return (
    <div className="review-section">
      <ReviewForm onSubmit={handleNewReview} />
      <div className="review-list">
        {/* TODO Task 3: map over reviews and render each one */}
        {reviews.map((review) => (
          <div key={review.id} className="review-item">
            <h4>{review.productTitle}</h4>
            <p>{review.reviewText}</p>
            <p>Rating: {review.rating}</p>
      </div>
        ))}
      </div>
    </div>
  )
}

export default ReviewList
