import { Inter } from 'next/font/google';
import { request } from '@/utils/fetch-data';
import { getStrapiMedia } from '@/utils/api-helpers';
import {
  DOMAIN_NAME,
  FRONTEND_DOMAIN_URL,
} from '@/components/constants';
import './globals.css';
import { LOGO_Text } from '@/components/constants';
import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';

const inter = Inter({ subsets: ['latin'] });

async function fetchCategories() {
  try {
    const categoriesResponse = await request('categories', {
      filters: { domain: { $eq: DOMAIN_NAME } },
      fields: ['name', 'domain', 'slug'],
      populate: {
        blogPosts: { fields: ['title'] },
      },
    });
    return {
      categories: categoriesResponse?.data || [],
    };
  } catch (error) {
    console.error(error);
    return { categories: [] };
  }
}
async function fetchSiteData() {
  const siteDataResponse = await request('site-datas', {
    filters: { domain: { $eq: DOMAIN_NAME } },
    fields: ['domain', 'twitterURL', 'discordURL', 'youtubeURL', 'logoText'],
    populate: {
      logo: { fields: ['url', 'alternativeText'] },
    },
  });
  return {
    siteData: siteDataResponse?.data?.[0] || [],
  };
}
export default async function RootLayout({ children }) {
  const { categories } = await fetchCategories();
  const { siteData } = await fetchSiteData();
  const logoText = siteData.attributes.logoText || LOGO_Text;
  const logoUrl = getStrapiMedia(
    siteData.attributes.logo.data.attributes.url
  );
  const socialLinks = [];
  socialLinks.push(
    {
      id: 'twitterURL',
      text: 'TWITTER',
      url: siteData.attributes.twitterURL,
    },
    {
      id: 'youtubeURL',
      text: 'YOUTUBE',
      url: siteData.attributes.youtubeURL,
    },
    {
      id: 'discordURL',
      text: 'DISCORD',
      url: siteData.attributes.discordURL,
    }
  );

  return (
    <html lang="en">
      <body className={inter.className}>
        <Navbar
          logoUrl={logoUrl}
          logoText={logoText}
          links={categories}
        />
        <main className="min-h-screen dark:bg-black dark:text-gray-100">
          {children}
        </main>

        <Footer
          logoUrl={logoUrl}
          logoText={logoText}
          categoryLinks={categories}
          socialLinks={socialLinks}
        />
      </body>
    </html>
  );
}

export const metadata = {
  metadataBase: new URL(FRONTEND_DOMAIN_URL),
};
