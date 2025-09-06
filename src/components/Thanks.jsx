import React from 'react';
import styles from '../styles/ThankU.module.css';
import thankYouImage from '../assets/thanku.png';

const Thanks = ({ onClose }) => {
  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.popup} onClick={(e) => e.stopPropagation()}>
        <img src={thankYouImage} alt="Thank You" className={styles.image} />
        <h2 className={styles.message}>🎉 Thank You!</h2>
        <p>Your request was posted successfully.</p>
        <button onClick={onClose} className={styles.closeButton}>Go Back</button>
      </div>
    </div>
  );
};

export default Thanks;
