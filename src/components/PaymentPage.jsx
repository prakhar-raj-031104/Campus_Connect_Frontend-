import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const PaymentPage = () => {
  const { requestId } = useParams();
  const [qrUrl, setQrUrl] = useState('');
  const [status, setStatus] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchQr = async () => {
      const token = localStorage.getItem('token');
      const res = await axios.get(`/api/payment/generate-qr/${requestId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setQrUrl(res.data.qrUrl);
    };
    fetchQr();
  }, [requestId]);

  const handlePaid = async () => {
  try {
    const token = localStorage.getItem('token');

    // 1️⃣ Confirm payment (existing)
    await axios.post(
      '/api/payment/confirm-paid',
      { requestId },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    // 2️⃣ Notify deliverer
    await axios.post(
      '/api/payment/notify-deliverer',
      { requestId },
      { headers: { Authorization: `Bearer ${token}` } }
    );

    navigate(`/delivery-confirmed/${requestId}`);
  } catch (err) {
    console.error('❌ Error confirming payment:', err);
    setStatus('Error confirming payment');
  }
};


  return (
    <div className="payment-page">
      <h2>Make Payment</h2>
      {qrUrl ? (
        <>
          <img src={qrUrl} alt="QR to pay" />
          <button onClick={handlePaid}>I have paid</button>
        </>
      ) : (
        <p>Generating QR …</p>
      )}
      {status && <p>{status}</p>}
    </div>
  );
};

export default PaymentPage;
