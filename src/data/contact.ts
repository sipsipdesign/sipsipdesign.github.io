import { ContactMethod } from '@/types';

export const contactMethods: ContactMethod[] = [
  {
    id: 'email',
    type: 'email',
    label: 'Email',
    value: 'contact@sipsipdesign.com',
    href: 'mailto:contact@sipsipdesign.com',
    icon: 'email',
  },
  {
    id: 'instagram',
    type: 'social',
    label: 'Instagram',
    value: '@sipsipdesign',
    href: 'https://instagram.com/sipsipdesign',
    target: '_blank',
    rel: 'noopener noreferrer',
    icon: 'instagram',
  },
];

export const siteConfig = {
  name: 'SIPSIP DESIGN',
  description: 'Handcrafted ceramic art and design',
  email: 'contact@sipsipdesign.com',
  instagram: 'https://instagram.com/sipsipdesign',
} as const;