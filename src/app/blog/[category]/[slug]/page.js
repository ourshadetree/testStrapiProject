import { request } from '@/utils/fetch-data';
import Post from '@/View/post';
import { DOMAIN_NAME } from '@/components/constants';

async function getPostBySlug(slug) {
  const response = await request('blog-posts', {
    filters: { slug: { $eq: slug } },
    fields: [
      'title',
      'slug',
      'createdAt',
      'excerpt',
      'readingTime',
      'content',
      'tags',
    ],
    populate: {
      categories: { fields: ['name', 'slug'] },
      featuredImage: { fields: ['url', 'alternativeText'] },
      author: { fields: ['name'] },
      relatedBlogPosts: { fields: ['title', 'slug'] },
    },
  });
  return response.data;
}

export default async function PostRoute({ params }) {
  const { slug } = params;
  const data = await getPostBySlug(slug);
  if (data.length === 0) return <h2>No post found</h2>;
  return <Post data={data[0]} />;
}

export async function generateMetadata({ params }, parent) {
  const { slug } = params;

  const responseData = await request('blog-posts', {
    filters: { slug: { $eq: slug } },
    fields: ['title', 'slug'],
    populate: {
      categories: { fields: ['slug'] },
      seo: {
        populate: {
          openGraph: {
            populate: {
              ogImage: {
                fields: ['url', 'width', 'height', 'alternativeText'],
              },
            },
          },
        },
      },
    },
  });

  const firstCategorySlug =
    responseData.data[0].attributes.categories.data[0].attributes
      .slug;

  const seoMetadata = responseData.data[0].attributes.seo;

  const { metaTitle, metaDescription, canonicalURL, openGraph } =
    seoMetadata;

  const { ogTitle, ogDescription, ogImage } = openGraph;

  const { url, width, height, alternativeText } =
    ogImage.data.attributes;

  return {
    title: metaTitle,
    description: metaDescription,
    alternates: {
      canonical: canonicalURL || `/blog/${firstCategorySlug}/${slug}`,
    },
    openGraph: {
      type: 'article',
      title: ogTitle || metaTitle,
      description: ogDescription || metaDescription,
      url: `/blog/${firstCategorySlug}/${slug}`,
      images: [
        {
          url,
          width,
          height,
          alt: alternativeText || metaTitle,
        },
      ],
    },
  };
}

export async function generateStaticParams() {
  const responseData = await request('blog-posts', {
    filters: { categories: { domain: { $eq: DOMAIN_NAME } } },
    fields: ['slug'],
    populate: {
      categories: { fields: ['slug'] },
    },
  });

  return responseData?.data.map((post) => ({
    category: post.attributes.categories.data[0].attributes.slug,
    slug: post.attributes.slug,
  }));
}
export const dynamicParams = false;
