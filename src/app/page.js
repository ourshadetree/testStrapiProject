import PostList from '@/View/blog-list';
import Hero from '@/components/Hero';
import PageHeader from '@/components/PageHeader';
import { DATA, DOMAIN_NAME } from '@/components/constants';
// import Slider from '@/components/Slider';
import { request } from '@/utils/fetch-data';

export default async function HomePage() {
  const structuredData = await fetchHomePageStructuredData();
  // const latestPosts = await fetchLatestPosts();
  const featuredPosts = await fetchFeaturedPosts();

  return (
    <>
      {/* <Hero data={DATA} /> */}
      {
        <>
          {structuredData && (
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{
                __html: JSON.stringify(structuredData),
              }}
            />
          )}
          <PageHeader heading="Featured" />
          {/* <Slider data={featuredPosts} /> */}
          {/* <PageHeader heading="Latest" /> */}
          <PostList data={featuredPosts} />
        </>
      }
    </>
  );
}

// async function fetchLatestPosts() {
//   const responseData = await request(
//     gql`
//       query GetBlogPostsByCategories($domain: String) {
//         blogPosts(
//           filters: { categories: { domain: { eq: $domain } } }
//           sort: ["publishedAt:desc"]
//         ) {
//           data {
//             id
//             attributes {
//               title
//               slug
//               excerpt
//               readingTime
//               categories {
//                 data {
//                   id
//                   attributes {
//                     name
//                     slug
//                   }
//                 }
//               }
//               featuredImage {
//                 data {
//                   id
//                   attributes {
//                     url
//                     alternativeText
//                   }
//                 }
//               }
//               publishedAt
//               author {
//                 data {
//                   id
//                   attributes {
//                     name
//                   }
//                 }
//               }
//             }
//           }
//         }
//       }
//     `,
//     {
//       domain: DOMAIN_NAME,
//     }
//   );

//   const latestPosts = responseData?.blogPosts.data;

//   return latestPosts;
// }
async function fetchFeaturedPosts() {
  const responseData = await request('blog-posts', {
    filters: {
      categories: { domain: { $eq: DOMAIN_NAME } },
      isFeaturedBlogPost: { $eq: true },
    },
    sort: ['rank'],
    fields: ['title', 'slug', 'excerpt', 'readingTime', 'publishedAt'],
    populate: {
      categories: { fields: ['name', 'slug'] },
      featuredImage: { fields: ['url', 'alternativeText'] },
      author: { fields: ['name'] },
    },
  });

  const featuredPosts = responseData?.data;

  return featuredPosts;
}
async function fetchHomePageStructuredData() {
  const responseData = await request('home-page-new', {
    populate: { seo: { fields: ['structuredData'] } },
  });

  const structuredData =
    responseData.data.attributes.seo.structuredData;

  return structuredData;
}

export async function generateMetadata() {
  const responseData = await request('home-page-new', {
    populate: {
      seo: {
        populate: {
          openGraph: {
            populate: {
              ogImage: { fields: ['url', 'width', 'height', 'alternativeText'] },
            },
          },
        },
      },
    },
  });

  const seoMetadata = responseData.data.attributes.seo;

  const { metaTitle, metaDescription, canonicalURL, openGraph } =
    seoMetadata;

  const { ogTitle, ogDescription, ogImage } = openGraph;

  const { url, width, height, alternativeText } =
    ogImage.data.attributes;

  return {
    title: metaTitle,
    description: metaDescription,
    alternates: {
      canonical: canonicalURL || '/',
    },
    openGraph: {
      type: 'article',
      title: ogTitle || metaTitle,
      description: ogDescription || metaDescription,
      url: '/',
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
