import React, { useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import styles from '../styles/RatingPage.module.css';

const RatingPage = () => {
  const { offerId } = useParams();  // updated to match the backend
  const [rating, setRating] = useState(5);
  const [feedback, setFeedback] = useState('');
  const [status, setStatus] = useState('');
  const navigate = useNavigate();

  const submitRating = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.post(
        '/api/ratings', // updated backend route
        {
          offerId,
          rating,
          feedback,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setStatus('✅ Thanks for rating!');
      setTimeout(() => navigate('/'), 2000);
    } catch (err) {
      console.error('Error submitting rating:', err);
      setStatus('❌ Error submitting rating');
    }
  };

  return (
    <div className={styles.ratingPage}>
      <h2 className={styles.heading}>Rate the Deliverer</h2>

      <label className={styles.label}>
        Rating:
        <select
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          className={styles.select}
        >
          {[1, 2, 3, 4, 5].map((n) => (
            <option key={n} value={n}>
              {n}
            </option>
          ))}
        </select>
      </label>

      <textarea
        className={styles.textarea}
        value={feedback}
        placeholder="Comments (optional)"
        onChange={(e) => setFeedback(e.target.value)}
      />

      <button className={styles.button} onClick={submitRating}>
        Submit
      </button>

      {status && <p className={styles.status}>{status}</p>}
    </div>
  );
};

export default RatingPage;
