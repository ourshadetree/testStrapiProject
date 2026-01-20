import {
  DOMAIN_NAME,
  FRONTEND_DOMAIN_URL,
} from '@/components/constants';
import { request } from '@/utils/fetch-data';

async function fetchCategories() {
  const data = await request('categories', {
    filters: { domain: { $eq: DOMAIN_NAME } },
    fields: ['slug'],
  });

  return data?.data || [];
}

async function fetchBlogPosts() {
  const data = await request('blog-posts', {
    filters: { categories: { domain: { $eq: DOMAIN_NAME } } },
    fields: ['slug'],
    populate: {
      categories: { fields: ['slug'] },
    },
  });

  return data?.data || [];
}

export default async function sitemap() {
  const categories = await fetchCategories();

  const CATEGORIES_ROUTES = categories.map((category) => ({
    url: `${FRONTEND_DOMAIN_URL}/blog/${category.attributes.slug}`,
  }));

  const blogPosts = await fetchBlogPosts();

  const BLOGPOSTS_ROUTES = blogPosts.map((blogPost) => {
    const firstCategorySlug =
      blogPost.attributes.categories.data[0].attributes.slug;

    return {
      url: `${FRONTEND_DOMAIN_URL}/blog/${firstCategorySlug}/${blogPost.attributes.slug}`,
    };
  });

  return [
    {
      url: FRONTEND_DOMAIN_URL,
    },
    {
      url: `${FRONTEND_DOMAIN_URL}/blog`,
    },
    ...CATEGORIES_ROUTES,
    ...BLOGPOSTS_ROUTES,
  ];
}
