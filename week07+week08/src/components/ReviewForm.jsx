import { useState } from 'react'

const API_URL = 'http://localhost:3001'

function ReviewForm({ onSubmit }) {
  // TODO Task 4: declare state for productTitle, reviewText, and rating

  const [productTitle, setProductTitle] = useState("")
  const [reviewText, setReviewText] = useState("")
  const [rating, setRating] = useState('3')

  const handleSubmit = async (e) => {
    e.preventDefault()
    const token = sessionStorage.getItem('authToken')
    // TODO Task 4: POST to /api/reviews
    try {
    const response = await fetch(`${API_URL}/api/reviews`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`,
      },
      body: JSON.stringify({ productTitle, reviewText, rating: Number(rating) }),
    })

  const data = await response.json()
    // TODO Task 4: if response.ok, call onSubmit with the review data
    if (response.ok) {
      onSubmit({ id: Date.now(), productTitle, reviewText, rating: Number(rating) })

      // TODO Task 4: reset the form fields
      setProductTitle("")
      setReviewText("")
      setRating('3')
    }
  } catch (err) {
    console.error('Error submitting review:', err)
  }
}
  return (
    <form onSubmit={handleSubmit} className="review-form">
      <h3>Write a Review</h3>
      {/* TODO Task 4: controlled input for productTitle */}
      <input
        type="text"
        placeholder="Product Title"
        value={productTitle}
        onChange={(e) => setProductTitle(e.target.value)}
        required
      />
      {/* TODO Task 4: controlled textarea for reviewText */}
      <textarea
        placeholder="Write your review here..."
        value={reviewText}
        onChange={(e) => setReviewText(e.target.value)}
        required
        />

      {/* TODO Task 4: controlled select for rating (options 1–5) */}
      <select value={rating} onChange={(e) => setRating(e.target.value)} required>
        <option value={1}>1</option>
        <option value={2}>2</option>
        <option value={3}>3</option>
        <option value={4}>4</option>
        <option value={5}>5</option>
      </select>
      <button type="submit">Post Review</button>
    </form>
  )
}

export default ReviewForm
