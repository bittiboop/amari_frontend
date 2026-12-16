export const toRoute = (link) => {
  if (!link) return '/';

  switch (link.type) {
    case 'category':
      return `/catalog/${link.slug}`;

    case 'product':
      return `/product/${link.slug}`;

    case 'page':
      // Сторінки about та blog мають власні маршрути, решта — інформаційні
      if (link.slug === 'about' || link.slug === 'blog') {
        return `/${link.slug}`;
      }
      return `/info/${link.slug}`;

    case 'catalog': {
      if (!link.query || Object.keys(link.query).length === 0) {
        return '/catalog';
      }
      const params = new URLSearchParams();
      Object.entries(link.query).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          params.append(key, String(value));
        }
      });
      const queryString = params.toString();
      return queryString ? `/catalog?${queryString}` : '/catalog';
    }

    case 'external':
      return link.url || '#';

    default:
      return '/';
  }
};