import React from 'react';
import { useTheme } from '../context/ThemeContext';
import styles from '../styles/DarkModeToggle.module.css';
const DarkModeToggle = () => {
  const { theme, toggleTheme } = useTheme();
  return (
    <button
      className={`${styles.darkModeToggle} ${theme === 'dark' ? styles.toggled : ''}`}
      onClick={toggleTheme}
    >
      <div className={styles.thumb}></div>
    </button>
  );
};

export default DarkModeToggle; 
