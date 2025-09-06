import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';

const ConfirmDeliveryPage = () => {
  const { requestId } = useParams();
  const [details, setDetails] = useState(null);
  const [status, setStatus] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');

    if (!token) {
      // User not logged in → redirect to login with redirectTo param
      navigate(`/login?redirectTo=/confirm-delivery/${requestId}`);
      return;
    }

    const fetchDetails = async () => {
      try {
        const res = await axios.get(`/api/offer/delivery-details/${requestId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setDetails(res.data);
      } catch (error) {
        console.error("Error fetching delivery details:", error);
        setStatus("Error loading delivery details.");
      }
    };

    fetchDetails();
  }, [requestId, navigate]);

  const acceptDelivery = async () => {
    try {
      const token = localStorage.getItem('token');
      await axios.post(
        '/api/offer/confirm-paid',
        { requestId },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      navigate(`/payment/${requestId}`);
    } catch (err) {
      console.error(err);
      setStatus('Error accepting delivery');
    }
  };

  if (!details) return <p>Loading offer details …</p>;

  return (
    <div className="confirm-delivery-page">
      <h2>Confirm Delivery</h2>
      <p>Item: {details.item_name}</p>
      <p>Price you’ll pay requester: ₹{details.price}</p>
      <button onClick={acceptDelivery}>Accept & Pay</button>
      {status && <p>{status}</p>}
    </div>
  );
};

export default ConfirmDeliveryPage;
