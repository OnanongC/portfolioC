import { useState, useEffect } from 'react'
import ReviewForm from './ReviewForm'

const API_URL = 'http://localhost:3001'

function ReviewList() {
  // TODO Task 3: declare state for reviews array
  const [reviews, setReviews] = useState([])

  useEffect(() => {
    // TODO Task 3: fetch GET /api/reviews and store in state
    const fetchReviews = async () => {

      const response = await fetch(`${API_URL}/api/reviews`);
      const data = await response.json();
      if (response.ok) {
        setReviews(data);
      } else {
        throw new Error(data.message || 'Failed to load reviews');
      }
      const list = Array.isArray(data) ? data : (data.reviews ??[]);
      setReviews(list);
    };

    fetchReviews();
  }, [])

  const handleNewReview = (review) => {
    // TODO Task 3: add review to local state
    setReviews(r=>[...r, review])
  }

  return (
    <div className="review-section">
      <ReviewForm onSubmit={handleNewReview} />
      <div className="review-list">
        {/* TODO Task 3: map over reviews and render each one */}
      </div>
    </div>
  )
}

export default ReviewList
