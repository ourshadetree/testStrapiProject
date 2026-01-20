import { getStrapiMedia, formatDate } from '@/utils/api-helpers';
import BlockRendererClient from '@/utils/block-renderer';
import { postRenderer } from '@/utils/post-renderer';
import Image from 'next/image';

export default function Post({ data }) {
  const {
    title,
    createdAt,
    featuredImage,
    author,
    readingTime,
    content,
  } = data.attributes;
  const authorBio = author.data?.attributes;
  const imageUrl = getStrapiMedia(featuredImage.data?.attributes.url);
  const imageAlt =
    featuredImage.data?.attributes.alternativeText || title;

  return (
    <article className="space-y-8 dark:bg-black dark:text-gray-50">
      {imageUrl && (
        <Image
          src={imageUrl}
          alt={imageAlt}
          width={400}
          height={400}
          className="h-96 w-full rounded-lg object-cover"
        />
      )}
      <div className="mt-8 space-y-6">
        <h1 className="text-5xl font-bold leading-tight">
          {title.toUpperCase()}
        </h1>
        <div className="flex w-full flex-col items-start justify-between md:flex-row md:items-center dark:text-gray-400">
          <div className="flex items-center md:space-x-2">
            <p className="text-md dark:text-violet-400">
              {authorBio && authorBio.name} • {formatDate(createdAt)}{' '}
              • {readingTime} mins read
            </p>
          </div>
        </div>
      </div>

      <div className="dark:text-gray-100">
        <BlockRendererClient content={content} />
        {data.attributes.blocks?.map((section, index) =>
          postRenderer(section, index)
        )}
      </div>
    </article>
  );
}
