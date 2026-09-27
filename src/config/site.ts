export const SITE = {
  name: 'sdltogo.com',
  title: 'sdltogo.com for Sale — $19,995 | Scottsdale Catering',
  description:
    'sdltogo.com is for sale at $19,995. Short .com for Scottsdale catering, delivery, and event staffing. Confidential escrow transfer. Reply in 24–48 hours.',
  url: 'https://sdltogo.com/',
  email: 'sales@desertrich.com',
  locale: 'en_US',
  location: 'Scottsdale, Arizona',
  googleSiteVerification: '8iHRiEt_VxFI4w7p8cVWAE0OotqQDRsk4UlEHoIvziM',
} as const;

export const SAME_AS = [
  'https://sdl.contact',
  'https://sdl.life',
  'https://sdl.today',
  'https://sdldwntwn.com',
] as const;

export const CF_IMAGES = {
  accountHash: '-sPAUAWeA405NiWJ0SNIQA',
  heroImageId: '87df5cf7-2bd4-4e8c-fafc-90a471f34900',
} as const;

export function cfImageUrl(imageId: string, variant = 'public'): string {
  return `https://imagedelivery.net/${CF_IMAGES.accountHash}/${imageId}/${variant}`;
}

export const OG_IMAGE = new URL('/og.jpg', SITE.url).href;

export const PUBLISHED_DATE = '2026-07-07';
export const MODIFIED_DATE = '2026-09-27';

/** Asking price for Product/Offer structured data (USD). */
export const DOMAIN_PRICE = {
  price: '19995.00',
  currency: 'USD',
  validFrom: PUBLISHED_DATE,
  priceValidUntil: '2027-12-31',
  display: '$19,995',
} as const;

export const ACQUISITION_MAILTO = `mailto:${SITE.email}?subject=${encodeURIComponent('sdltogo.com Domain Acquisition Inquiry')}&body=${encodeURIComponent('Hello,\n\nI am interested in acquiring sdltogo.com.\n\nName:\nEmail:\nIntended use:\nOffer:\n\nThank you.')}`;

export const DISCLAIMER_DATE = 'September 27, 2026';

export const TOURISM_SOURCE = {
  label: 'City of Scottsdale, Tourism & Events (2024 visitor year, published 2025)',
  href: 'https://www.scottsdaleaz.gov/scottsdale-news/details/tourism-in-scottsdale-more-than-11-million-visitors-fueled-a-3.7-billion-economic-impact-in-2024',
} as const;

export const PORTFOLIO = [
  { href: 'https://sdl.contact', label: 'sdl.contact', note: 'Scottsdale directory' },
  { href: 'https://sdl.hair', label: 'sdl.hair', note: 'Hair' },
  { href: 'https://phx.beauty', label: 'phx.beauty', note: 'Phoenix beauty' },
  { href: 'https://sdldwntwn.com', label: 'sdldwntwn.com', note: 'Downtown Scottsdale' },
  { href: 'https://sdl.life', label: 'sdl.life', note: 'Luxury living' },
  { href: 'https://sdlrealtor.com', label: 'sdlrealtor.com', note: 'Realtor' },
  { href: 'https://sdl.rentals', label: 'sdl.rentals', note: 'Rentals' },
  { href: 'https://sdlreo.com', label: 'sdlreo.com', note: 'REO' },
  { href: 'https://sdl.space', label: 'sdl.space', note: 'Storage and events' },
  { href: 'https://sdl.today', label: 'sdl.today', note: 'News' },
] as const;

export const FAQS = [
  {
    q: 'What exactly is for sale?',
    a: 'The domain name sdltogo.com only. This is not a sale of a catering company, staff, recipes, customer list, or trademark. The website you are reading is a listing page and is not included as an operating business.',
  },
  {
    q: 'What is the price?',
    a: 'The asking price is $19,995 USD. It is a one-time payment for the domain. Qualified buyers can submit a confidential offer with their intended use. There is no financing.',
  },
  {
    q: 'How do I pay, and is it safe?',
    a: 'Payment is handled through Escrow.com or a comparable independent escrow. You do not wire funds directly to the seller. Escrow releases payment only after the domain is in your account.',
  },
  {
    q: 'How long does the transfer take?',
    a: 'Most transfers finish in 1–3 business days after escrow is funded and you approve the registrar push or auth-code transfer. There is no shipping. The name resolves to your DNS as soon as the registry update propagates.',
  },
  {
    q: 'Can the name be used for something other than catering?',
    a: 'Yes. The name fits catering, delivery, party setup, event staffing, and related Scottsdale service brands. You can point it at any lawful site you own.',
  },
  {
    q: 'Who do I contact?',
    a: 'Email sales@desertrich.com. Inquiries are confidential. We typically reply within 24–48 hours with availability, price confirmation, and escrow instructions.',
  },
] as const;

export const USES = [
  'Premium catering',
  'Event staffing and setup',
  'Delivery or party-to-go',
  'Residential or corporate events',
  'Investment hold',
  'Other',
] as const;

export const TIMELINES = ['Ready now', 'This month', 'Just researching'] as const;
