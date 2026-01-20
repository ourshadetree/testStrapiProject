'use client';
import Image from 'next/image';

import { BlocksRenderer } from '@strapi/blocks-react-renderer';
import Link from 'next/link';

export default function BlockRendererClient({ content }) {
  if (!content) return null;
  return (
    <BlocksRenderer
      content={content}
      blocks={{
        image: ({ image }) => {
          console.log(image);
          return (
            <Image
              src={image.url}
              width={image.width}
              height={image.height}
              alt={image.alternativeText || ''}
            />
          );
        },
        link: ({ children, url }) => (
          <Link
            href={url}
            className="underline dark:text-violet-400 "
          >
            {children}
          </Link>
        ),
        paragraph: ({ children }) => (
          <p className="text-neutral900 max-w-prose">{children}</p>
        ),
        heading: ({ children, level }) => {
          switch (level) {
            case 1:
              return (
                <h1 className="mb-4 text-4xl font-bold dark:text-violet-400">
                  {children}
                </h1>
              );
            case 2:
              return (
                <h2 className="mb-4 text-3xl font-bold dark:text-violet-400">
                  {children}
                </h2>
              );
            case 3:
              return (
                <h3 className="mb-4 text-2xl font-bold dark:text-violet-400">
                  {children}
                </h3>
              );
            case 4:
              return (
                <h4 className="mb-4 text-xl font-bold dark:text-violet-400">
                  {children}
                </h4>
              );
            case 5:
              return (
                <h5 className="mb-4 text-lg font-bold dark:text-violet-400">
                  {children}
                </h5>
              );
            case 6:
              return (
                <h6 className=" mb-4 text-base font-bold dark:text-violet-200">
                  {children}
                </h6>
              );
            default:
              return (
                <h1 className="mb-4 text-4xl font-bold dark:text-violet-400">
                  {children}
                </h1>
              );
          }
        },
        list: (props) => {
          if (props.format === 'ordered') {
            return (
              <ol className="mb-4; list-decimal pl-4">
                {props.children}
              </ol>
            );
          }

          return (
            <ul className=" mb-4 list-disc pl-4">{props.children}</ul>
          );
        },
        'list-item': (props) => (
          <li className="mb-2 list-disc pl-4">{props.children}</li>
        ),
        modifiers: {
          bold: (props) => <strong>{props.children}</strong>,
          italic: (props) => <em>{props.children}</em>,
          underline: (props) => <u>{props.children}</u>,
          strikethrough: (props) => <del>{props.children}</del>,
          code: (props) => <code>{props.children}</code>,
        },
      }}
    />
  );
}
