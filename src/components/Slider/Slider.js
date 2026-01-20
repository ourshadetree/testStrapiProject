'use client';
import React from 'react';
import { getStrapiMedia } from '@/utils/api-helpers';
import Image from 'next/image';
import Link from 'next/link';
import left from '../../assets/left.svg';
import right from '../../assets/right.svg';

function Slider({ data }) {
  const [activeSlide, setActiveSlide] = React.useState(0);

  const clickNext = () => {
    setActiveSlide((prev) =>
      prev === data.length - 1 ? 0 : prev + 1
    );
  };

  const clickPrev = () => {
    setActiveSlide((prev) =>
      prev === 0 ? data.length - 1 : prev - 1
    );
  };

  React.useEffect(() => {
    const timer = setTimeout(() => {
      clickNext();
    }, 5000);
    return () => clearTimeout(timer);
  }, [activeSlide]);

  return (
    <section className="relative h-screen w-full overflow-hidden bg-black">
      <div className="relative h-full w-full">
        {data.map((article, id) => {
          const imageUrl = getStrapiMedia(
            article.attributes.featuredImage.data?.attributes.url
          );
          const imageAlt =
            article.attributes.featuredImage.data?.attributes
              .alternativeText;
          const category =
            article.attributes.categories.data[0]?.attributes;

          return (
            <div
              key={id}
              className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${activeSlide === id ? 'opacity-100' : 'opacity-0'}`}
              style={{ backgroundColor: 'black' }}
            >
              <div className="relative h-full w-full">
                {imageUrl ? (
                  <Image
                    alt={imageAlt}
                    src={imageUrl}
                    layout="fill"
                    objectFit="cover"
                    className="z-10"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-800"></div>
                )}
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black bg-opacity-50">
                  <h3 className="text-4xl font-semibold text-white">
                    {article.attributes.title.toUpperCase()}
                  </h3>
                  <Link
                    href={`/blog/${category?.slug}/${article.attributes.slug}`}
                    className="mt-4 px-4 py-2 text-white underline hover:scale-105"
                  >
                    Read Now
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
      <div className="absolute bottom-10 left-1/2 z-20 flex -translate-x-1/2 transform space-x-4">
        <div onClick={clickPrev} className="cursor-pointer">
          <Image src={left} alt="Previous" width={50} height={50} />
        </div>
        <div onClick={clickNext} className="cursor-pointer">
          <Image src={right} alt="Next" width={50} height={50} />
        </div>
      </div>
    </section>
  );
}

export default Slider;
