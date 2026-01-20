import { request } from '@/utils/fetch-data';

import PageHeader from '@/components/PageHeader';
import PostList from '@/View/blog-list';

import { DOMAIN_NAME } from '@/components/constants';

async function fetchPostsByCategory(filter) {
  const responseData = await request('blog-posts', {
    filters: {
      categories: {
        slug: { $eq: filter },
        domain: { $eq: DOMAIN_NAME },
      },
    },
    sort: ['publishedAt:desc'],
    fields: [
      'title',
      'slug',
      'excerpt',
      'readingTime',
      'publishedAt',
    ],
    populate: {
      categories: { fields: ['name', 'slug'] },
      featuredImage: { fields: ['url', 'alternativeText'] },
      author: { fields: ['name'] },
    },
  });
  return responseData;
}

export default async function CategoryRoute({ params }) {
  const filter = params.category;

  const { data: posts } = await fetchPostsByCategory(filter);

  const structuredData = await fetchCategoryStructuredData({
    slug: params.category,
  });

  if (posts.length === 0)
    return (
      <>
        {structuredData && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify(structuredData),
            }}
          />
        )}
        <div className="flex h-screen items-center justify-center">
          <div className="text-center">
            <p>{`Oops No Posts in this category :(`}</p>
          </div>
        </div>
      </>
    );

  return (
    <div>
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      )}

      <PageHeader heading={filter.toUpperCase()} />
      {<PostList data={posts} />}
    </div>
  );
}

async function fetchCategoryStructuredData({ slug }) {
  const responseData = await request('categories', {
    filters: { slug: { $eq: slug } },
    fields: ['slug'],
    populate: { seo: { fields: ['structuredData'] } },
  });

  const structuredData =
    responseData.data[0].attributes.seo.structuredData;

  return structuredData;
}

export async function generateMetadata({ params }, parent) {
  const { category } = params;

  const responseData = await request('categories', {
    filters: { slug: { $eq: category } },
    fields: ['name', 'slug'],
    populate: {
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

  const seoMetadata = responseData.data[0].attributes.seo;

  const { metaTitle, metaDescription, canonicalURL, openGraph } =
    seoMetadata;

  const { ogTitle, ogDescription, ogImage } = openGraph;

  const { url, width, height, alternativeText } =
    ogImage.data.attributes;

  return {
    title: metaTitle,
    description: metaDescription,
    // metadataBase: new URL('https://acme.com'), (maybe we need to add this in the Root Layout)
    alternates: {
      canonical: canonicalURL || `/blog/${category}`,
    },
    openGraph: {
      type: 'website',
      title: ogTitle || metaTitle,
      description: ogDescription || metaDescription,
      url: `/blog/${category}`,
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

async function fetchCategories() {
  const categoriesResponse = await request('categories', {
    filters: { domain: { $eq: DOMAIN_NAME } },
    fields: ['slug'],
  });

  return {
    categories: categoriesResponse?.data || [],
  };
}

export const dynamicParams = false;

export async function generateStaticParams() {
  const { categories } = await fetchCategories();

  return categories.map((cat) => ({
    category: cat.attributes.slug,
  }));
}
