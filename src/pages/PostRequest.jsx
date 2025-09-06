
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import PageTransition from '../components/PageTransition';
import axios from 'axios';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import styles from '../styles/PostRequest.module.css';
import ThankU from '../components/Thanks';
import ConfirmPopup from '../components/ConfirmPrice'
// import ConfirmPopup from '../components/ConfirmOfferPage'; // ⬅️ new component

const PostRequest = () => {
  const [itemName, setItemName] = useState('');
  const [numberOfItems, setNumberOfItems] = useState('');
  const [byDate, setByDate] = useState(new Date());
  const [probableLocation, setProbableLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [image, setImage] = useState('');
  const [loading, setLoading] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [predictedPrice, setPredictedPrice] = useState(null);
  const [showThankYou, setShowThankYou] = useState(false);
  const [offeredMoney, setOfferedMoney] = useState(''); // <-- UPDATED FIELD NAME


  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formattedDate = byDate.toISOString().split('T')[0];
    console.log('formattedDate:', formattedDate);

    try {
      const res = await axios.post('http://localhost:5000/api/predict', {
        itemName,
        probableLocation,
        quantity: parseInt(numberOfItems),
      });
      setPredictedPrice(res.data.predictedPrice);
      console.log("Predicted price after API:", res.data.predictedPrice);


      setShowConfirm(true); // ⬅️ show confirm popup with predicted price
    } catch (err) {
      console.error('Prediction error:', err);
      alert('Prediction failed');
    } finally {
      setLoading(false);
    }
  };

  const handleConfirm = async () => {
    const formattedDate = byDate.toISOString().split('T')[0];
    const token = localStorage.getItem('token');

    const data = {
      itemName,
      numberOfItems: parseInt(numberOfItems),
      byDate: formattedDate,
      probableLocation,
      offeredMoney: parseInt(offeredMoney), 
      notes,
      image,
      predictedPrice,
    };

      setShowConfirm(false);
      setShowThankYou(true);
      

    try {
      const response = await axios.post(
        'http://localhost:5000/api/postrequest',
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      console.log('Request Posted:', response.data);


    } catch (err) {
      console.error('Error posting request:', err);
      alert('Failed to post request');
    }
  };

  const handleCancel = () => {
    setShowConfirm(false);
    navigate('/home');
  };

  const handleCloseThankYou = () => {
    setShowThankYou(false);
    navigate('/home');
  };

  return (
    <PageTransition>
      <div className={styles.container}>
        <h2 className={styles.title}>Post A Request</h2>
        <h6>&lt;Fields marked with * are required&gt;</h6>
        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.ele}>
            <label>Item Name*</label>
            <input
              type="text"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              placeholder="e.g. Milton Steel Bottle"
              required
            />
          </div>

          <div className={styles.ele}>
            <label>Number of Items*</label>
            <input
              type="number"
              value={numberOfItems}
              onChange={(e) => setNumberOfItems(e.target.value)}
              placeholder="e.g. 2"
              min={1}
              required
            />
          </div>

          <div className={styles.ele}>
            <label>By Date*</label>
            <DatePicker
              selected={byDate}
              onChange={(date) => setByDate(date)}
              dateFormat="yyyy-MM-dd"
              className="date"
              required
            />
          </div>

          <div className={styles.ele}>
            <label>Probable Location</label>
            <input
              type="text"
              value={probableLocation}
              onChange={(e) => setProbableLocation(e.target.value)}
              placeholder="Surya Mall"
            />
          </div>


          <div className={styles.ele}>
  <label>Offered Money (₹)*</label>
  <input
    type="number"
    value={offeredMoney}
    onChange={(e) => setOfferedMoney(e.target.value)}
    placeholder="e.g. 500"
    min={1}
    required
  />
</div>



          <div className={styles.ele}>
            <label>Description and Notes</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Any additional information"
            />
          </div>

          <div className={styles.ele}>
            <label>Image (Link)</label>
            <input
              type="text"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="e.g. https://imgur.com/xyz"
            />
          </div>

          <button type="submit" className={styles.submitbutton} disabled={loading}>
            {loading ? 'Posting Request...' : 'Post Request'}
          </button>
        </form>
      </div>

      {showConfirm && (
        <ConfirmPopup
          predictedPrice={predictedPrice}
          onConfirm={handleConfirm}
          onCancel={handleCancel}
        />
      )}

      {showThankYou && <ThankU onClose={handleCloseThankYou} />}
    </PageTransition>
  );
};

export default PostRequest;
