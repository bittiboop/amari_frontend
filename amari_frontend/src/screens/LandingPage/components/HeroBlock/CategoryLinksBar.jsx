import { Link } from 'react-router-dom';
import styles from './CategoryLinksBar.module.css';

export const CategoryLinksBar = ({ categories = [] }) => {
  if (!categories.length) {
    return null;
  }

  return (
    <section className={styles.barWrapper}>
      <div className={styles.container}>
        {categories.map((category) => (
          <Link key={category.id} to={category.link} className={styles.item}>
            <div className={styles.topRow}>
              <span className={styles.title}>{category.title}</span>
              <span className={styles.arrow} aria-hidden="true">
                ↗
              </span>
            </div>
            {category.subtitle && <span className={styles.subtitle}>{category.subtitle}</span>}
          </Link>
        ))}
      </div>
    </section>
  );
};