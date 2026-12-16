export const optimizeCloudinaryUrl = (url, params = 'q_auto,f_auto') => {
  if (!url || !url.includes('/upload/')) return url;
  return url.replace('/upload/', `/upload/${params}/`);
};