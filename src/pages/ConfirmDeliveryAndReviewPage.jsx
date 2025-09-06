import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import PageTransition from '../components/PageTransition';
import styles from '../styles/ConfirmDeliveryAndReviewPage.module.css';



const API_BASE = 'http://localhost:5000/api';

const decodeJwtSafely = (token) => {
  try {
    return JSON.parse(atob(token.split('.')[1] || ''));
  } catch {
    return {};
  }
};




const ConfirmDeliveryAndReviewPage = () => {
  const { requestId } = useParams();
  const navigate = useNavigate();

  const [deliveryDetails, setDeliveryDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [wrongUser, setWrongUser] = useState(false);
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');
  const [trustScore, setTrustScore] = useState(0);

useEffect(() => {
    const fetchDeliveryDetails = async () => {
      setLoading(true);
      try {
        // 1) GET public delivery details (no auth required)
        const { data } = await axios.get(`${API_BASE}/delivery/request-details/${requestId}`);
        setDeliveryDetails(data);

        // 2) check local token and decide if we should redirect to login
        const token = localStorage.getItem('token');
        if (!token) {
          // same UX as ConfirmOfferPage
          navigate(`/login?redirectTo=/confirm-delivery/${requestId}`);
          return;
        }

        // 3) decode token and compare (support backend JWT and Firebase)
        const decoded = decodeJwtSafely(token);
        const loggedId = decoded.id || decoded.user_id || null; // numeric backend JWT
        const loggedUid = decoded.uid || null;                 // firebase uid
        console.log('LoggedUid', loggedUid);
        const loggedEmail = (decoded.email || '').toLowerCase() || null;

        const requesterId = data.requester_id ?? data.user_id ?? null;
        const requesterEmail = (data.requester_email || data.requesterEmail || '').toLowerCase() || null;

        console.log('[ConfirmDelivery] decoded token:', decoded);
        console.log('[ConfirmDelivery] data:', data);

        // Only set wrongUser if we can confidently compare and they differ
        let isWrong = false;
        if (requesterId && loggedId) {
          if (String(requesterId) !== String(loggedId)) isWrong = true;
        } else if (requesterEmail && loggedEmail) {
          if (requesterEmail !== loggedEmail) isWrong = true;
        } else {
          // can't compare reliably -> do NOT mark wrong here; server will enforce on submit
          isWrong = false;
        }
        setWrongUser(isWrong);
      } catch (err) {
        console.error('❌ Error fetching delivery details:', err.response?.data || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDeliveryDetails();
  }, [requestId, navigate]);

  const handleSubmitReview = async () => {
    // require auth (same UX)
    const token = localStorage.getItem('token');
    if (!token) {
      navigate(`/login?redirectTo=/confirm-delivery/${requestId}`);
      return;
    }

    try {
      await axios.post(
        `${API_BASE}/delivery/confirm-and-review`,
        {
          request_id: requestId,
          rating,
          review_text: review,
          trust_score: trustScore
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert('✅ Delivery confirmed and review submitted!');
      navigate('/home');
    } catch (err) {
      console.error('❌ Error submitting review:', err.response?.data || err.message);
      // server will tell if user is unauthorized; show message
      alert(err.response?.data?.error || 'Failed to submit review');
    }
  };
  if (loading) return <p className={styles.loadingText}>Loading…</p>;
  if (!deliveryDetails) return <p>No delivery details found</p>;

  if (wrongUser) {
    return (
      <div className={styles.container}>
        <h2>⛔ Wrong Account</h2>
        <p>You're not the requester for this delivery.</p>
        <button
          className={styles.logoutButton}
          onClick={() => {
            localStorage.clear();
            navigate(`/login?redirectTo=/confirm-delivery/${requestId}`);
          }}
        >
          Logout & Login as Requester
        </button>
      </div>
    );
  }

  return (
    <PageTransition>
      <div className={styles.container}>
        <h2>Confirm Delivery & Leave a Review</h2>
        <p><strong>Item:</strong> {deliveryDetails.item_name}</p>
        <p><strong>Delivered by:</strong> {deliveryDetails.deliverer_name}</p>

        <div className={styles.reviewSection}>
          <label>
            Rating:
            <select value={rating} onChange={(e) => setRating(Number(e.target.value))}>
              <option value={0}>Select rating</option>
              <option value={1}>⭐</option>
              <option value={2}>⭐⭐</option>
              <option value={3}>⭐⭐⭐</option>
              <option value={4}>⭐⭐⭐⭐</option>
              <option value={5}>⭐⭐⭐⭐⭐</option>
            </select>
          </label>

          <label>
            Trust Score:
            <input
              type="number"
              value={trustScore}
              onChange={(e) => setTrustScore(Number(e.target.value))}
              min="0"
              max="100"
              placeholder="0-100"
            />
          </label>

          <label>
            Review:
            <textarea
              value={review}
              onChange={(e) => setReview(e.target.value)}
              placeholder="Write your feedback..."
              rows={5}
            />
          </label>
        </div>

        <button className={styles.submitButton} onClick={handleSubmitReview}>
          Confirm Delivery & Submit Review
        </button>
      </div>
    </PageTransition>
  );
};

export default ConfirmDeliveryAndReviewPage;

