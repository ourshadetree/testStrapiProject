import Link from 'next/link';

export default function ArticleSelect({ articles, tags, params }) {
  return (
    <div className="relative min-h-[365px] rounded-lg p-4 dark:bg-gray-900">
      <div>
        <div className="space-y-2">
          <h4 className="text-lg font-semibold">
            Other Posts You May Like
          </h4>
          <ul className="ml-4 list-disc space-y-1">
            {articles.map((article) => {
              return (
                <li key={article.id}>
                  <Link
                    rel="noopener noreferrer"
                    href={`/blog/${params.category}/${article.attributes.slug}`}
                    className={`${
                      params.slug === article.attributes.slug &&
                      'text-violet-400'
                    }  transition-colors duration-200 hover:text-violet-400 hover:underline`}
                  >
                    {article.attributes.title.toUpperCase()}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
        {tags.length > 0 && (
          <div className="mt-4 space-y-2">
            <h4 className="text-lg font-semibold">Tags</h4>
            {tags?.map((tag, index) => (
              <span
                className="text-md r-2 m-2 inline-block rounded bg-violet-500 p-1"
                key={index}
              >
                #{tag.name}{' '}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
