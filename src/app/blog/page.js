'use client';
import { useState, useEffect, useCallback } from 'react';
import { request } from '@/utils/fetch-data';

import Loader from '@/components/Loader';
import PostList from '@/View/blog-list';
import PageHeader from '@/components/PageHeader';
import { DOMAIN_NAME } from '@/components/constants';

export default function Profile() {
  const [meta, setMeta] = useState({});
  const [data, setData] = useState([]);
  const [isLoading, setLoading] = useState(true);

  const fetchData = useCallback(async (start, limit) => {
    setLoading(true);
    try {
      const pagination = {};
      if (Number.isFinite(start)) pagination.start = start;
      if (Number.isFinite(limit)) pagination.limit = limit;

      const responseData = await request('blog-posts', {
        filters: { categories: { domain: { $eq: DOMAIN_NAME } } },
        sort: ['publishedAt:desc'],
        ...(Object.keys(pagination).length > 0
          ? { pagination }
          : {}),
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

      const posts = responseData?.data || [];
      if (start === 0) {
        setData(posts);
      } else {
        setData((prevData) => [...prevData, ...posts]);
      }

      setMeta(responseData?.meta || {});
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, []);

  function loadMorePosts() {
    const nextPosts = meta?.pagination.start + meta?.pagination.limit;
    fetchData(nextPosts, Number(process.env.NEXT_PUBLIC_PAGE_LIMIT));
  }

  useEffect(() => {
    fetchData(0, Number(process.env.NEXT_PUBLIC_PAGE_LIMIT));
  }, [fetchData]);

  if (isLoading) return <Loader />;

  return (
    <div>
      <PageHeader heading="Our Blog" text="Checkout Something Cool" />
      <PostList data={data}>
        {meta?.pagination?.start + meta?.pagination?.limit <
          meta?.pagination?.total && (
          <div className="flex justify-center">
            <button
              type="button"
              className="rounded-lg px-6 py-3 text-sm hover:underline dark:bg-gray-900 dark:text-gray-400"
              onClick={loadMorePosts}
            >
              Load more posts...
            </button>
          </div>
        )}
      </PostList>
    </div>
  );
}
