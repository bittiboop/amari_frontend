import axiosClient from '../../api/axiosClient';
import { ENDPOINTS } from '../../api/endpoints';

// ============================================================================
// ЗАГЛУШКИ (MOCK DATA) — ВИДАЛИТИ ПІСЛЯ ПІДКЛЮЧЕННЯ ДО SWAGGER БЕКЕНДЕРА
// ============================================================================
const MOCK_HERO_SLIDES = [
  {
    id: 1,
    eyebrow: "Нова колекція SS'25",
    title: 'За межами очевидного.',
    buttonText: 'Переглянути колекцію',
    buttonLink: '/catalog?collection=ss25',
    // TODO: [ЗАГЛУШКА ЗОБРАЖЕННЯ] Замінити на URL з S3/Cloudinary бекендера
    imageUrl: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=2000&auto=format&fit=crop',
    imageAlt: 'Нова колекція Amari SS25',
  },
  {
    id: 2,
    eyebrow: 'Мінімалізм у деталях',
    title: 'Чисті лінії нового сезону.',
    buttonText: 'Переглянути колекцію',
    buttonLink: '/catalog?isNew=true',
    // TODO: [ЗАГЛУШКА ЗОБРАЖЕННЯ] Замінити на URL з S3/Cloudinary бекендера
    imageUrl: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=2000&auto=format&fit=crop',
    imageAlt: 'Колекція Amari',
  },
  {
    id: 3,
    eyebrow: 'Лімітована серія',
    title: 'Акценти, що формують стиль.',
    buttonText: 'Переглянути колекцію',
    buttonLink: '/catalog?isSale=true',
    // TODO: [ЗАГЛУШКА ЗОБРАЖЕННЯ] Замінити на URL з S3/Cloudinary бекендера
    imageUrl: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=2000&auto=format&fit=crop',
    imageAlt: 'Лімітована серія Amari',
  },
];

const MOCK_CATEGORY_LINKS = [
  {
    id: 'men',
    title: 'ЧОЛОВІКИ',
    subtitle: 'Explore menswear', // Підтягується з поля description/subtitle категорії в БД
    link: '/catalog/men',
  },
  {
    id: 'women',
    title: 'ЖІНКИ',
    subtitle: 'Explore womenswear',
    link: '/catalog/women',
  },
  {
    id: 'new',
    title: 'НОВИНКИ',
    subtitle: 'Explore new arrivals',
    link: '/catalog?isNew=true',
  },
];
// ============================================================================

export const landingApi = {
  getHeroSlides: async () => {
    // TODO: [BACKEND API] Розкоментувати рядок нижче, коли бекендер додасть ендпоінт у Swagger:
    // return await axiosClient.get(ENDPOINTS.CONTENT.HERO_SLIDES);

    return Promise.resolve(MOCK_HERO_SLIDES);
  },

  getFeaturedCategories: async () => {
    // TODO: [BACKEND API] Розкоментувати рядок нижче, коли бекендер додасть ендпоінт у Swagger:
    // return await axiosClient.get(ENDPOINTS.CONTENT.FEATURED_CATEGORIES);

    return Promise.resolve(MOCK_CATEGORY_LINKS);
  },
};