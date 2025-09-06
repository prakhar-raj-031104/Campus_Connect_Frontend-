import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { QRCodeCanvas } from 'qrcode.react';
import PageTransition from '../components/PageTransition';
import styles from '../styles/ConfirmOfferPage.module.css';

const ConfirmOfferPage = () => {
  const { requestId } = useParams();
  const [offerDetails, setOfferDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [wrongUser, setWrongUser] = useState(false);
  const navigate = useNavigate();

  const FIXED_UPI_ID = "prakharrajsinghal-1@oksbi";

  useEffect(() => {
    const fetchOfferDetails = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/offer/${requestId}`);
        setOfferDetails(res.data);

        // ✅ Validate logged-in user
        const token = localStorage.getItem("token");
        if (!token) {
          console.warn("⛔ No token found. Redirecting to login.");
          navigate(`/login?redirectTo=/confirm-offer/${requestId}`);
          return;
        }

        const decoded = JSON.parse(atob(token.split('.')[1]));
        const loggedInUserId = decoded.user_id || decoded.uid;

        if (res.data.requester_id !== loggedInUserId) {
          console.warn("⛔ Wrong user. Logged in user is not the requester.");
          setWrongUser(true);
        }
      } catch (err) {
        console.error("❌ Error fetching offer details:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchOfferDetails();
  }, [requestId, navigate]);

  const handleConfirmPayment = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        alert("Login required to confirm payment.");
        navigate(`/login?redirectTo=/confirm-offer/${requestId}`);
        return;
      }

      const decoded = JSON.parse(atob(token.split('.')[1]));
      const loggedInUserId = decoded.user_id || decoded.uid;

      if (offerDetails.requester_id !== loggedInUserId) {
        alert("You're not authorized to confirm this payment.");
        return;
      }

      console.log("📤 Sending Confirm Payment request with token:", token);


      const response = await axios.post(
        `http://localhost:5000/api/offer/confirm-payment`,
        { requestId },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      console.log("📦 Request body:", { requestId });

      console.log("✅ Payment confirmed:", response.data);
      alert('✅ Payment confirmed!');
      navigate('/home');
    } catch (err) {
      console.error("❌ Error confirming payment:", err);
      alert('❌ Failed to confirm payment.');
    }
  };

  if (loading) return <p>Loading...</p>;
  if (!offerDetails) return <p>No offer details found</p>;

  if (wrongUser) {
    return (
      <div className={styles.container}>
        <h2>⛔ Wrong Account</h2>
        <p>You're not the requester for this offer.</p>
        <button
          onClick={() => {
            localStorage.clear();
            navigate(`/login?redirectTo=/confirm-offer/${requestId}`);
          }}
        >
          Logout & Login as Requester
        </button>
      </div>
    );
  }

  const qrValue = `upi://pay?pa=${FIXED_UPI_ID}&am=${parseFloat(offerDetails.offered_money) + parseFloat(offerDetails.predicted_price)}&cu=INR`;

  return (
    <PageTransition>
      <div className={styles.container}>
        <h2>{offerDetails.offererName} wants to deliver your item</h2>
        <p><strong>Item:</strong> {offerDetails.item_name}</p>
        <p><strong>Item Amount:</strong> ₹{offerDetails.offered_money}</p>
        <p><strong>Delivery Charge:</strong> ₹{offerDetails.predicted_price}</p>
        <p><strong>Payable Money:</strong> ₹{parseFloat(offerDetails.offered_money) + parseFloat(offerDetails.predicted_price)}</p>

        <div className={styles.qrSection}>
          <h4>Scan to Pay</h4>
          <QRCodeCanvas value={qrValue} size={200} />
        </div>

        <button className={styles.confirmButton} onClick={handleConfirmPayment}>
          Confirm Payment
        </button>
      </div>
    </PageTransition>
  );
};

export default ConfirmOfferPage;
