export function getStrapiURL(path = '') {
  return process.env.NEXT_PUBLIC_STRAPI_API_URL;
}
export function getStrapiMedia(url) {
  if (url == null) {
    return null;
  }

  if (url.startsWith('http') || url.startsWith('//')) {
    return url;
  }

  console.log(`${getStrapiURL()}${url}`);
  return `${getStrapiURL()}${url}`;
}

export function formatDate(dateString) {
  const date = new Date(dateString);
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return date.toLocaleDateString('en-US', options);
}

export const delay = (time) =>
  new Promise((resolve) => setTimeout(() => resolve(1), time));
