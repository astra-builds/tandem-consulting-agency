// Everything here that is empty is genuinely unknown. Fill it in; never guess.
export const site = {
  name: 'Tandem Consulting',
  description:
    'Tandem Consulting helps small and medium businesses find where effort and revenue fail to become profit, then prioritises practical fixes by value.',
  /** Public address that enquiries should reach, e.g. "hello@yourdomain.com". */
  enquiryEmail: 'TandemConsultingAgency@gmail.com',
  /** WhatsApp number as shown to people, and in international form (Bangladesh, +880) for the link. */
  whatsapp: { display: '01830 466360', international: '8801830466360' },
  /** Optional URL that accepts a JSON POST of the enquiry. */
  enquiryEndpoint: '',
};

export const nav = [
  { href: '/what-we-fix', label: 'What we fix' },
  { href: '/how-we-work', label: 'How we work' },
  { href: '/why-us', label: 'Why us' },
];

export const signIn = { href: '/sign-in', label: 'Sign in' };

export const primaryAction = { href: '/contact', label: 'Talk through the numbers' };

export const whatsappHref = (text = '') => `https://wa.me/${site.whatsapp.international}${text ? `?text=${encodeURIComponent(text)}` : ''}`;
export const emailHref = `mailto:${site.enquiryEmail}`;
