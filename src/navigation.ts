import { getPermalink } from './utils/permalinks';

const email = 'mailto:info@cloudgenconsulting.com';
const fiverr = 'https://www.fiverr.com/cloudgenconsult';

export const headerData = {
  links: [
    { text: 'Home', href: getPermalink('/') },
    { text: 'Services', href: getPermalink('/services') },
    { text: 'About', href: getPermalink('/about') },
    { text: 'Contact', href: getPermalink('/contact') },
  ],
  actions: [{ variant: 'primary' as const, text: 'Start a project', href: getPermalink('/contact') }],
};

export const footerData = {
  links: [
    {
      title: 'Services',
      links: [
        { text: 'Development', href: getPermalink('/services#development') },
        { text: 'DevOps', href: getPermalink('/services#devops') },
        { text: 'Support', href: getPermalink('/services#support') },
        { text: 'Consulting', href: getPermalink('/services#consulting') },
      ],
    },
    {
      title: 'Company',
      links: [
        { text: 'About', href: getPermalink('/about') },
        { text: 'Contact', href: getPermalink('/contact') },
      ],
    },
    {
      title: 'Get in touch',
      links: [
        { text: 'Email us', href: email },
        { text: 'Fiverr', href: fiverr },
      ],
    },
  ],
  secondaryLinks: [],
  socialLinks: [
    { ariaLabel: 'Email', icon: 'tabler:mail', href: email },
    { ariaLabel: 'GitHub', icon: 'tabler:brand-github', href: 'https://github.com/CloudgenConsulting' },
  ],
  footNote: `© ${new Date().getFullYear()} Cloudgen Consulting. All rights reserved.`,
};
