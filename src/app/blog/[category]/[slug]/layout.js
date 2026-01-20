import ArticleSelect from '@/components/ArticleSelect';
import { request } from '@/utils/fetch-data';

async function fetchSideMenuData(filter) {
  const articlesResponse = await request('blog-posts', {
    filters: { slug: { $eq: filter } },
    fields: ['tags'],
    populate: {
      relatedBlogPosts: { fields: ['title', 'slug'] },
    },
  });

  return {
    articles:
      articlesResponse?.data?.[0]?.attributes?.relatedBlogPosts
        ?.data || [],
    tags: articlesResponse?.data?.[0]?.attributes?.tags || [],
  };
}

export default async function LayoutRoute({ params, children }) {
  const { slug } = params;

  const { articles, tags } = await fetchSideMenuData(slug);

  const structuredData = await fetchBlogPostStructuredData({
    slug: slug,
  });

  return (
    <section className="container mx-auto space-y-6 p-8 sm:space-y-12">
      {structuredData && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      )}

      <div className="grid grid-cols-1 gap-2 md:grid-cols-3 lg:gap-4">
        <div className="col-span-2">{children}</div>
        <aside>
          <ArticleSelect
            articles={articles}
            tags={tags}
            params={params}
          />
        </aside>
      </div>
    </section>
  );
}

async function fetchBlogPostStructuredData({ slug }) {
  const responseData = await request('blog-posts', {
    filters: { slug: { $eq: slug } },
    fields: ['slug'],
    populate: { seo: { fields: ['structuredData'] } },
  });

  const structuredData =
    responseData.data[0].attributes.seo.structuredData;

  return structuredData;
}
