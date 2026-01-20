import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

export default function RichText({ data }) {
  // TODO: STYLE THE MARKDOWN
  return (
    <section className="rich-text py-6 dark:bg-black dark:text-gray-50 ">
      <Markdown remarkPlugins={[remarkGfm]}>{data.body}</Markdown>
    </section>
  );
}
