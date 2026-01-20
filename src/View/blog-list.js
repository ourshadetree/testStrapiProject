import { getStrapiMedia, formatDate } from '@/utils/api-helpers';
import Image from 'next/image';
import Link from 'next/link';

export default function PostList({ data: articles, children }) {
  return (
    <section className="container mx-auto space-y-6 p-6 sm:space-y-12">
      <div className="grid grid-cols-1 justify-center gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => {
          const imageUrl = getStrapiMedia(
            article.attributes.featuredImage.data?.attributes.url
          );
          const imageAlt =
            article.attributes.featuredImage.data?.attributes
              .alternativeText;

          const category =
            article.attributes.categories.data[0]?.attributes;
          const authorsBio =
            article.attributes.author.data?.attributes;
          const publishedAt = article.attributes.publishedAt;

          return (
            <Link
              href={`/blog/${category?.slug}/${article.attributes.slug}`}
              key={article.id}
              className="group mx-auto max-w-sm overflow-hidden rounded-2xl shadow-lg hover:no-underline focus:no-underline lg:w-[300px] xl:min-w-[375px] 2xl:min-w-[450px] dark:bg-gray-900"
            >
              {imageUrl && (
                <Image
                  alt={imageAlt}
                  width={240}
                  height={240}
                  className="h-48 w-full object-cover"
                  src={imageUrl}
                />
              )}
              <div className="relative space-y-2 p-6">
                <h3 className="text-2xl font-semibold group-hover:underline group-focus:underline">
                  {article.attributes.title.toUpperCase()}
                </h3>

                <div className="flex items-center justify-between">
                  <span className="text-xs dark:text-gray-400">
                    {publishedAt && formatDate(publishedAt)}
                  </span>
                  {authorsBio && (
                    <span className="text-xs dark:text-gray-400">
                      {authorsBio.name}
                    </span>
                  )}
                </div>
                <p className="py-4">{article.attributes.excerpt}</p>
              </div>
            </Link>
          );
        })}
      </div>
      {children && children}
    </section>
  );
}
