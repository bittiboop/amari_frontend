import { useState } from 'react';
import { ActionButton } from '../../../components/ui/ActionButton/ActionButton';
import styles from './HeroSlider.module.css';

export const HeroSlider = ({ slides = [] }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!slides.length) {
    return null;
  }

  const currentSlide = slides[activeIndex] || slides[0];

  return (
    <section className={styles.heroSection}>
      <img
        src={currentSlide.imageUrl}
        alt={currentSlide.imageAlt || currentSlide.title}
        className={styles.backgroundImage}
      />
      <div className={styles.overlay} />

      <div className={styles.container}>
        <div className={styles.content}>
          {currentSlide.eyebrow && <p className={styles.eyebrow}>{currentSlide.eyebrow}</p>}
          <h1 className={styles.title}>{currentSlide.title}</h1>

          {currentSlide.buttonText && (
            <ActionButton
              label={currentSlide.buttonText}
              to={currentSlide.buttonLink}
              variant="light"
            />
          )}
        </div>

        <div className={styles.pagination}>
          {slides.map((slide, index) => {
            const slideNumber = String(index + 1).padStart(2, '0');
            const isActive = index === activeIndex;

            return (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={`${styles.pageButton} ${isActive ? styles.activePage : ''}`}
              >
                {slideNumber}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};