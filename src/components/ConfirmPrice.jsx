import React from 'react';
import styles from '../styles/ConfirmPrice.module.css';

const ConfirmPrice = ({ predictedPrice, onConfirm, onCancel }) => {
  return (
    <div className={styles.overlay} onClick={onCancel}>
      <div className={styles.popup} onClick={(e) => e.stopPropagation()}>
        <h2 className={styles.title}>Confirm Submission</h2>
        <p className={styles.message}>
          The predicted price for your request is: <strong>₹{predictedPrice}</strong>
        </p>
        <div className={styles.buttonContainer}>
          <button className={styles.okButton} onClick={onConfirm}>OK</button>
          <button className={styles.cancelButton} onClick={onCancel}>Cancel</button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmPrice;