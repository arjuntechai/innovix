import { site } from '../content';

export interface ArticleSection {
  heading?: string;
  paragraphs: string[];
}

export interface Article {
  slug: string;
  headline: string;
  description: string;
  image: string;
  datePublished: string;
  dateModified: string;
  author: { name: string };
  sections: ArticleSection[];
}

export const insightsHub = {
  title: 'Insights',
  metaTitle: 'Insights — Innovix Designs',
  description:
    'Practical thinking on website conversion, business positioning, and why traffic alone does not create inquiries.',
  headline: 'Insights for business owners who want their website to work harder',
  subheadline:
    'Clear, honest writing on conversion, structure, and the operational gaps that keep websites from generating leads.',
} as const;

export const articles: Article[] = [
  {
    slug: 'the-trap-of-more-traffic',
    headline: "The Trap of 'More Traffic': Why SEO Won't Fix a Broken Website",
    description:
      'Discover why pushing more traffic to a website that does not convert is a waste of money, and how to fix your site\u2019s operational architecture.',
    image: 'https://innovixdesigns.com/images/articles/traffic-trap.jpg',
    datePublished: '2026-08-20T08:00:00+10:00',
    dateModified: '2026-08-20T08:00:00+10:00',
    author: { name: 'Innovix Designs' },
    sections: [
      {
        paragraphs: [
          'Most business owners assume the fix for a quiet inbox is more visitors. More SEO, more ads, more content \u2014 and eventually the leads will come. But if your website already gets traffic and still produces nothing, traffic is not the bottleneck.',
          'You are paying to send people to a system that was never designed to convert them.',
        ],
      },
      {
        heading: 'Traffic amplifies what already exists',
        paragraphs: [
          'SEO and paid traffic are amplifiers. They multiply whatever your site already communicates. If the offer is unclear, the structure is confusing, or the page reads like a brochure instead of a decision path, more visitors only means more people leaving without inquiring.',
          'Fixing keywords before fixing messaging is like turning up the volume on a song with the wrong lyrics.',
        ],
      },
      {
        heading: 'What to fix before you spend on traffic',
        paragraphs: [
          'Start with clarity: who the site is for, what you want them to do, and why they should trust you. Then audit structure \u2014 can a first-time visitor find the offer, understand it, and take the next step in under 30 seconds?',
          'When those foundations work, SEO and ads become investments instead of leaks.',
        ],
      },
    ],
  },
  {
    slug: 'stop-designing-brochures',
    headline: 'Stop Designing Brochures: Build Websites That Move People to Act',
    description:
      'Why brochure-style websites fail service businesses, and how to structure a site around decisions instead of decoration.',
    image: 'https://innovixdesigns.com/images/articles/stop-brochures.jpg',
    datePublished: '2026-08-21T08:00:00+10:00',
    dateModified: '2026-08-21T08:00:00+10:00',
    author: { name: 'Innovix Designs' },
    sections: [
      {
        paragraphs: [
          'A brochure tells people who you are. A business website should move them toward a decision. Many service businesses end up with beautiful pages that explain everything except what to do next.',
          'The result looks professional but behaves like a PDF on a screen.',
        ],
      },
      {
        heading: 'Brochures inform; conversion systems guide',
        paragraphs: [
          'Brochure sites stack credentials, team photos, and generic service lists. Conversion-focused sites sequence information: problem, proof, process, and a clear next step. Every section earns the scroll.',
          'If a page does not reduce uncertainty or increase intent, it is decoration.',
        ],
      },
      {
        heading: 'Structure before aesthetics',
        paragraphs: [
          'Map the visitor journey before choosing fonts. What question does each section answer? What objection does it remove? Where does someone who is ready to talk raise their hand?',
          'Design should support that path \u2014 not replace it.',
        ],
      },
    ],
  },
  {
    slug: 'why-homepages-lose-leads',
    headline: 'Why Your Homepage Loses Qualified Leads in the First 10 Seconds',
    description:
      'The most common homepage mistakes that send ready-to-buy visitors away, and what to change without a full redesign.',
    image: 'https://innovixdesigns.com/images/articles/homepage-leads.jpg',
    datePublished: '2026-08-23T08:00:00+10:00',
    dateModified: '2026-08-23T08:00:00+10:00',
    author: { name: 'Innovix Designs' },
    sections: [
      {
        paragraphs: [
          'Your homepage has one job: help the right visitor quickly decide whether you are for them and what to do next. Most homepages fail that test in seconds with vague headlines, buried offers, and no visible path forward.',
        ],
      },
      {
        heading: 'Three failures we see on almost every audit',
        paragraphs: [
          'First, the headline describes the business instead of the visitor\u2019s problem. Second, the primary call to action is weak or competing with three other buttons. Third, proof appears too late \u2014 after the visitor has already mentally bounced.',
        ],
      },
      {
        heading: 'A quick self-check',
        paragraphs: [
          'Show your homepage to someone who does not know your business. Ask what you do, who it is for, and what they should click. If they hesitate, your structure needs work before your ad budget does.',
        ],
      },
    ],
  },
];

export const articleSlugs = articles.map((article) => article.slug);

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((article) => article.slug === slug);
}

export function absoluteUrl(path: string): string {
  const base = site.url.replace(/\/$/, '');
  if (path === '/') return `${base}/`;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${base}${normalized}`;
}

export function getPrerenderRoutes(): string[] {
  return ['/', '/insights', ...articleSlugs.map((slug) => `/insights/${slug}`)];
}

export function buildArticleJsonLd(article: Article) {
  const pageUrl = absoluteUrl(`/insights/${article.slug}`);

  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': pageUrl,
    },
    headline: article.headline,
    image: article.image,
    author: {
      '@type': 'Person',
      name: article.author.name,
    },
    publisher: {
      '@type': 'Organization',
      name: site.name,
      logo: {
        '@type': 'ImageObject',
        url: 'https://innovixdesigns.com/logo-mark-512.png',
      },
    },
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    description: article.description,
  };
}

export function formatArticleDate(isoDate: string): string {
  return new Intl.DateTimeFormat('en-AU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Australia/Melbourne',
  }).format(new Date(isoDate));
}
