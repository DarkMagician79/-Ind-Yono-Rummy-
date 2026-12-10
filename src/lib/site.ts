export const SITE = {
  name: 'IndYonoRummy',
  domain: 'indyonorummy.com',
  url: 'https://indyonorummy.com',
  tagline: 'An independent directory of "Yono" apps with facts, sources and risks',
  description:
    'IndYonoRummy is an independent information directory covering Yono Rummy and the wider family of "Yono" apps in India. We record what is verified, what is not, the legal position and the risks. We do not host app files; "Get the App" buttons are disclosed referral links to operators\' download sites.',
  locale: 'en_IN',
  lang: 'en-IN',
  contactEmail: 'editorial@indyonorummy.com',
  // Official social profiles. Drives the floating social bar and Organization `sameAs`.
  social: [{ name: 'Telegram', url: 'https://t.me/IndYonorummy', icon: '/icons/social/telegram.webp' }],
  // Legal/editorial baseline used across pages. Update together with docs/content-publishing.md.
  legal: {
    actName: 'Promotion and Regulation of Online Gaming Act, 2025',
    rulesName: 'Promotion and Regulation of Online Gaming Rules, 2026',
    rulesInForce: '2026-05-01',
  },
  helplines: {
    cyberCrime: { label: 'National Cyber Crime Helpline', number: '1930', url: 'https://cybercrime.gov.in/' },
  },
} as const;

export const NAV = [
  { href: '/apps/', label: 'All apps' },
  { href: '/categories/', label: 'Categories' },
  { href: '/guides/', label: 'Guides' },
  { href: '/blog/', label: 'Updates' },
  { href: '/responsible-gaming/', label: 'Safety' },
] as const;

export const FOOTER_LINKS = [
  { href: '/about/', label: 'About us' },
  { href: '/editorial-policy/', label: 'Editorial policy' },
  { href: '/verification-policy/', label: 'Verification policy' },
  { href: '/responsible-gaming/', label: 'Responsible gaming' },
  { href: '/disclaimer/', label: 'Disclaimer' },
  { href: '/privacy-policy/', label: 'Privacy policy' },
  { href: '/terms/', label: 'Terms and conditions' },
  { href: '/contact/', label: 'Contact' },
] as const;

export const formatDate = (iso: string) =>
  new Date(iso + 'T00:00:00Z').toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
