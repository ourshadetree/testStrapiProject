import logo from '../assets/sbx.jpg';
import heroImage from '../assets/hero.jpg';

export const LOGO_URL = logo;
export const LOGO_Text = 'ENTERPRISE';

export const DOMAIN_NAME = 'sbxpie.com';
export const FRONTEND_DOMAIN_URL = `https://${DOMAIN_NAME}`;

export const SOCIAL_LINKS = [
  {
    id: '2',
    url: 'https://twitter.com/?lang=en',
    text: 'TWITTER',
    newTab: '_blank',
    social: 'TWITTER',
  },
  {
    id: '3',
    url: 'https://www.youtube.com/',
    text: 'YOUTUBE',
    newTab: '_blank',
    social: 'YOUTUBE',
  },
  {
    id: '4',
    url: 'https://discord.com/',
    text: 'DISCORD',
    newTab: '_blank',
    social: 'DISCORD',
  },
];

/*HERO SECTION*/
export const DATA = {
  id: '1',
  title: 'SBX BLOGS',
  description:
    'SBX ENTERPRISE BLOGS provides useful, actionable, no-fluff content to help men become better men in all areas of their life.',
  picture: {
    id: '1',
    attributes: {
      url: heroImage,
      name: 'heroImage',
      alternativeText: 'Blog Writing Photography',
    },
  },
  buttons: [
    {
      id: '1',
      url: '/blog',
      text: `See what's Latest`,
      type: 'primary',
      newTab: true,
    },
  ],
};

export function renderButtonStyle(type) {
  switch (type) {
    case 'primary':
      return 'px-8 py-3 text-lg font-semibold rounded dark:bg-violet-400 dark:text-gray-900';
    case 'secondary':
      return 'px-8 py-3 text-lg font-semibold border rounded dark:border-gray-100';
    default:
      return 'px-8 py-3 text-lg font-semibold rounded dark:bg-violet-400 dark:text-gray-900';
  }
}

export function formatDate(dateString) {
  const date = new Date(dateString);
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return date.toLocaleDateString('en-US', options);
}
