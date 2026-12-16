import { useEffect, useState } from 'react';
import { landingApi } from '../../features/content/landingApi';
import { HeroSlider } from './components/HeroSlider';
import { CategoryLinksBar } from './components/CategoryLinksBar';
import styles from './LandingPage.module.css';

export const LandingPage = () => {
  const [slides, setSlides] = useState([]);
  const [featuredCategories, setFeaturedCategories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchLandingData = async () => {
      try {
        setIsLoading(true);
        const [slidesData, categoriesData] = await Promise.all([
          landingApi.getHeroSlides(),
          landingApi.getFeaturedCategories(),
        ]);

        setSlides(slidesData);
        setFeaturedCategories(categoriesData);
      } catch (error) {
        // TODO: [ERROR HANDLING] Підключити централізований компонент ErrorState / Toast
        console.error('Помилка завантаження даних головної сторінки:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchLandingData();
  }, []);

  if (isLoading) {
    // TODO: [UI-KIT] Замінити на компонент <Loader /> після створення UI-kit
    return null;
  }

  return (
    <main className={styles.page}>
      <HeroSlider slides={slides} />
      <CategoryLinksBar categories={featuredCategories} />
      {/* Далі сюди додаватимуться наступні секції лендінгу (Новинки, Популярні товари, Блок бренду) */}
    </main>
  );
};

export default LandingPage;