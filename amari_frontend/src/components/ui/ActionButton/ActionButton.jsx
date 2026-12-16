import { Link } from 'react-router-dom';
import styles from './ActionButton.module.css';

export const ActionButton = ({ label, to, variant = 'light', onClick }) => {
  const buttonClass = `${styles.button} ${styles[variant]}`;

  if (to) {
    return (
      <Link to={to} className={buttonClass}>
        <span>{label}</span>
        <span className={styles.arrow} aria-hidden="true">
          →
        </span>
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={buttonClass}>
      <span>{label}</span>
      <span className={styles.arrow} aria-hidden="true">
        →
      </span>
    </button>
  );
};