export const SITE_URL = 'https://www.feyjensen.com';

export const defaultSocialImage = {
  url: `${SITE_URL}/assets/photos/og-home-light.png`,
  width: 1200,
  height: 630,
  alt: 'Thoughtful websites for brands with something to say, over a photo of a creative workspace',
};

const blogSocialImage = {
  url: `${SITE_URL}/assets/photos/blog-post-hero.jpg`,
  width: 1152,
  height: 768,
  alt: 'A person writing in a planner at a desk with coffee and stationery',
};

const blogPostCategory = 'Web Design & Development';
const blogPostTags = [
  'Small Business',
  'Website Redesign',
  'SEO',
  'Web Development',
  'Website Maintenance',
  'Digital Marketing',
  '2027 Business Planning',
];
const blogPostFocusKeyword = 'Small business website redesign';
const websiteUpdatesDescription =
  'Get your small business website ready for 2027 with 5 simple updates to improve SEO, mobile design, website performance, and customer conversions.';
const websiteUpdatesKeywords = [
  'small business website updates',
  'small business website',
  'website maintenance tips',
  'small business SEO',
  'mobile-friendly website',
  'website accessibility',
];
const smallBusinessHomepageDescription =
  'Learn the five things every small business homepage needs to attract more clients, from a clear headline and professional branding to testimonials and strong calls to action.';
const smallBusinessHomepageKeywords = [
  'small business homepage',
  'small business website',
  'homepage design',
  'small business web design',
  'website calls to action',
  'website testimonials',
];
const smallBusinessAboutPageDescription =
  'Learn what makes a good About page for a small business. Discover how to tell your story, build trust, connect with ideal clients, and generate more inquiries.';
const smallBusinessAboutPageKeywords = [
  'Small business About page',
  'About Us page',
  'small business website design',
  'website content',
  'ideal clients',
  'brand storytelling',
];
const yearEndWebsiteAuditDescription =
  'Get your small business website ready for 2027 with this year-end website audit checklist covering SEO, accessibility, content, analytics, and more.';
const yearEndWebsiteAuditTags = [
  'Website Maintenance',
  'Small Business Websites',
  'Website Optimization',
  'Website Accessibility',
  'Small Business SEO',
  'Website Audits',
];
const websiteNotShowingOnGoogleDescription =
  "Is your website not showing up on Google? Learn how to check indexing, fix common SEO issues, submit your sitemap, and improve your small business website's visibility.";
const websiteNotShowingOnGoogleKeywords = [
  'Website not showing up on Google',
  'Google indexing',
  'small business SEO',
  'website search visibility',
  'how to get your website on Google',
  'website optimization',
];
const submitWebsiteToGoogleDescription =
  'Want your website to appear on Google? Learn how to set up Google Search Console, submit your sitemap, and request Google to index your pages.';
const submitWebsiteToGoogleKeywords = [
  'How to submit website to Google',
  'Submit website to Google Search Console',
  'How to get Google to index your website',
  'Google indexing',
  'Submit sitemap to Google',
  'How to get your website on Google',
];

export const pageRoutes = {
  home: '/',
  pricing: '/pricing/',
  blog: '/blog/',
  'blog-post-submit-website-to-google': '/blog/submit-website-to-google/',
  'blog-post-website-not-showing-on-google': '/blog/website-not-showing-up-on-google/',
  'blog-post-small-business-about-page': '/blog/small-business-about-page/',
  'blog-post-small-business-homepage': '/blog/small-business-homepage-attract-more-clients/',
  'blog-post-website-redesign': '/blog/small-business-website-redesign/',
  'blog-post-website-updates-2027': '/blog/small-business-website-updates-2027/',
  'blog-post-year-end-website-audit': '/blog/year-end-website-audit-checklist/',
  resume: '/resume',
  shop: '/projects/shop-demo',
  videogamedemo: '/projects/videogamedemo',
  'auth-demo': '/projects/auth-demo',
  'pinterest-photo-downloader': '/projects/pinterest-photo-downloader',
  'client-work': '/client-work',
};

export const pageMeta = {
  home: {
    title: 'Fey Jensen | Web Developer & Web Designer in Portland, OR',
    description:
      'Fey Jensen designs and develops custom websites for small businesses in Portland, Oregon and beyond.',
  },
  pricing: {
    title: 'Website Design Pricing for Small Businesses | Fey Jensen',
    description:
      'Explore affordable small-business website design packages from Fey Jensen, starting at $350, with clear scope, foundational SEO, and custom styling.',
  },
  blog: {
    title: 'Blog | Web Design & Small Business Growth | Fey Jensen',
    description:
      'Practical articles on web design, website performance, SEO and building an online presence that supports small business growth.',
    socialImage: blogSocialImage,
  },
  'blog-post-submit-website-to-google': {
    title: "How to Submit Your Website to Google (Beginner's Guide)",
    description: submitWebsiteToGoogleDescription,
    socialImage: {
      url: `${SITE_URL}/assets/photos/submit-website-to-google.jpg`,
      width: 1600,
      height: 1067,
      alt: 'Two small business owners reviewing a website on a laptop in their cafe',
    },
    category: 'Website SEO',
    tags: submitWebsiteToGoogleKeywords,
    focusKeyword: submitWebsiteToGoogleKeywords[0],
    articleSchema: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: "How to Submit Your Website to Google: A Beginner's Guide",
      description: submitWebsiteToGoogleDescription,
      articleSection: 'Website SEO',
      keywords: submitWebsiteToGoogleKeywords,
      datePublished: '2026-12-05',
      dateModified: '2026-12-05',
      author: {
        '@type': 'Person',
        name: 'Fey Jensen',
        url: `${SITE_URL}/`,
      },
      publisher: {
        '@type': 'Organization',
        name: 'Fey Jensen Web Dev',
        url: `${SITE_URL}/`,
      },
      mainEntityOfPage: `${SITE_URL}/blog/submit-website-to-google/`,
    },
  },
  'blog-post-website-not-showing-on-google': {
    title: "Why Your Website Isn't Showing Up on Google (And How to Fix It)",
    description: websiteNotShowingOnGoogleDescription,
    socialImage: {
      url: `${SITE_URL}/assets/photos/website-not-showing-up-on-google.jpg`,
      width: 1152,
      height: 768,
      alt: 'A bright workspace with a desk lamp, headphones, and plants',
    },
    category: 'Website SEO',
    tags: websiteNotShowingOnGoogleKeywords,
    focusKeyword: websiteNotShowingOnGoogleKeywords[0],
    articleSchema: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: "Why Your Website Isn't Showing Up on Google",
      description: websiteNotShowingOnGoogleDescription,
      articleSection: 'Website SEO',
      keywords: websiteNotShowingOnGoogleKeywords,
      datePublished: '2026-11-29',
      dateModified: '2026-11-29',
      author: {
        '@type': 'Person',
        name: 'Fey Jensen',
        url: `${SITE_URL}/`,
      },
      publisher: {
        '@type': 'Organization',
        name: 'Fey Jensen Web Dev',
        url: `${SITE_URL}/`,
      },
      mainEntityOfPage: `${SITE_URL}/blog/website-not-showing-up-on-google/`,
    },
  },
  'blog-post-small-business-about-page': {
    title: 'What Makes a Good About Page for a Small Business?',
    description: smallBusinessAboutPageDescription,
    socialImage: {
      url: `${SITE_URL}/assets/photos/small-business-about-page.jpg`,
      width: 1152,
      height: 768,
      alt: 'A small business owner using her phone at a plant shop',
    },
    category: 'Website Design & Tips',
    tags: smallBusinessAboutPageKeywords,
    focusKeyword: smallBusinessAboutPageKeywords[0],
    articleSchema: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'What Makes a Good About Page for a Small Business?',
      description: smallBusinessAboutPageDescription,
      articleSection: 'Website Design & Tips',
      keywords: smallBusinessAboutPageKeywords,
      datePublished: '2026-11-28',
      dateModified: '2026-11-28',
      author: {
        '@type': 'Person',
        name: 'Fey Jensen',
        url: `${SITE_URL}/`,
      },
      publisher: {
        '@type': 'Organization',
        name: 'Fey Jensen Web Dev',
        url: `${SITE_URL}/`,
      },
      mainEntityOfPage: `${SITE_URL}/blog/small-business-about-page/`,
    },
  },
  'blog-post-small-business-homepage': {
    title: '5 Things Every Small Business Homepage Needs to Attract More Clients',
    description: smallBusinessHomepageDescription,
    socialImage: {
      url: `${SITE_URL}/assets/photos/small-business-homepage.jpg`,
      width: 1152,
      height: 768,
      alt: 'A small business owner putting an open sign in her shop window',
    },
    category: blogPostCategory,
    tags: smallBusinessHomepageKeywords,
    focusKeyword: smallBusinessHomepageKeywords[0],
    articleSchema: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: '5 Things Every Small Business Homepage Needs to Attract More Clients',
      description: smallBusinessHomepageDescription,
      articleSection: blogPostCategory,
      keywords: smallBusinessHomepageKeywords,
      datePublished: '2026-11-24',
      dateModified: '2026-11-24',
      author: {
        '@type': 'Person',
        name: 'Fey Jensen',
        url: `${SITE_URL}/`,
      },
      publisher: {
        '@type': 'Organization',
        name: 'Fey Jensen Web Dev',
        url: `${SITE_URL}/`,
      },
      mainEntityOfPage: `${SITE_URL}/blog/small-business-homepage-attract-more-clients/`,
    },
  },
  'blog-post-website-redesign': {
    title: '7 Signs Your Small Business Needs a Website Redesign in 2027',
    description:
      'Is your website holding your business back? Discover 7 signs you need a website redesign and how to improve your small business website before 2027.',
    ogTitle: 'Is Your Small Business Website Ready for 2027?',
    ogDescription:
      "From outdated branding to slow loading speeds, discover seven signs it's time to upgrade your website and set your small business up for success in 2027.",
    socialImage: blogSocialImage,
    category: blogPostCategory,
    tags: blogPostTags,
    focusKeyword: blogPostFocusKeyword,
    articleSchema: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: '7 Signs Your Small Business Needs a Website Redesign Before 2027',
      description:
        'Is your website holding your business back? Discover 7 signs you need a website redesign and how to improve your small business website before 2027.',
      articleSection: blogPostCategory,
      keywords: [blogPostFocusKeyword, ...blogPostTags],
      datePublished: '2026-11-20',
      dateModified: '2026-11-20',
      author: {
        '@type': 'Person',
        name: 'Fey Jensen',
        url: 'https://www.feyjensen.com/',
      },
      publisher: {
        '@type': 'Organization',
        name: 'Fey Jensen Web Dev',
        url: 'https://www.feyjensen.com/',
      },
      mainEntityOfPage:
        'https://www.feyjensen.com/blog/small-business-website-redesign/',
    },
  },
  'blog-post-website-updates-2027': {
    title: '5 Small Business Website Updates to Make Before 2027',
    description: websiteUpdatesDescription,
    socialImage: {
      url: `${SITE_URL}/assets/photos/small-business-website-updates-2027.jpg`,
      width: 1152,
      height: 768,
      alt: 'A desk with a keyboard, notebook, tea, and plants',
    },
    category: blogPostCategory,
    tags: websiteUpdatesKeywords.slice(1),
    focusKeyword: websiteUpdatesKeywords[0],
    articleSchema: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: '5 Website Updates Every Small Business Should Make Before 2027',
      description: websiteUpdatesDescription,
      articleSection: blogPostCategory,
      keywords: websiteUpdatesKeywords,
      datePublished: '2026-11-22',
      dateModified: '2026-11-22',
      author: {
        '@type': 'Person',
        name: 'Fey Jensen',
        url: `${SITE_URL}/`,
      },
      publisher: {
        '@type': 'Organization',
        name: 'Fey Jensen Web Dev',
        url: `${SITE_URL}/`,
      },
      mainEntityOfPage: `${SITE_URL}/blog/small-business-website-updates-2027/`,
    },
  },
  'blog-post-year-end-website-audit': {
    title: 'The Ultimate Year-End Website Audit Checklist for 2027',
    description: yearEndWebsiteAuditDescription,
    socialImage: {
      url: `${SITE_URL}/assets/photos/year-end-website-audit.jpg`,
      width: 1151,
      height: 768,
      alt: 'A small business owner standing in the doorway of a blue storefront',
    },
    category: 'Website Maintenance & SEO',
    tags: yearEndWebsiteAuditTags,
    focusKeyword: 'Website audit checklist',
    articleSchema: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: 'The Ultimate Year-End Website Audit Checklist',
      description: yearEndWebsiteAuditDescription,
      articleSection: 'Website Maintenance & SEO',
      keywords: [
        'Website audit checklist',
        'Small business website maintenance',
        ...yearEndWebsiteAuditTags,
      ],
      datePublished: '2026-11-25',
      dateModified: '2026-11-25',
      author: {
        '@type': 'Person',
        name: 'Fey Jensen',
        url: `${SITE_URL}/`,
      },
      publisher: {
        '@type': 'Organization',
        name: 'Fey Jensen Web Dev',
        url: `${SITE_URL}/`,
      },
      mainEntityOfPage: `${SITE_URL}/blog/year-end-website-audit-checklist/`,
    },
  },
  resume: {
    title: 'Resume | Fey Jensen, Software Engineer',
    description:
      'Resume of Maria "Fey" Jensen: a software engineer experienced in JavaScript, TypeScript, C#, React, REST APIs, AWS and CI/CD.',
  },
  'client-work': {
    title: 'Client Work | Fey Jensen',
    description:
      'Websites Fey Jensen has designed and built for real businesses, including Harmony Adult Care Home and Bonanza Cleaning.',
  },
  shop: {
    title: 'Shop Demo: Full-Stack CRUD App | Fey Jensen',
    description:
      'A shop listings dashboard demonstrating a React frontend connected to a Node.js API and PostgreSQL-ready data layer.',
  },
  videogamedemo: {
    title: 'Skye Dog Game Demo | Fey Jensen',
    description:
      'Skye Dog is a playful browser game built to be explored, played and shared. See the project in action.',
  },
  'auth-demo': {
    title: 'Auth Demo: Sign Up and Log In | Fey Jensen',
    description:
      'A working authentication demo: create an account, log in and unlock a photo of Skye the dog.',
  },
  'pinterest-photo-downloader': {
    title: 'Pinterest Photo Downloader | Fey Jensen',
    description:
      'Explore a macOS app that saves photos from public Pinterest boards to a folder on your computer.',
  },
};

export function pageFromPath(pathname) {
  const normalized = pathname.length > 1 ? pathname.replace(/\/+$/, '') : pathname;
  const route = Object.entries(pageRoutes).find(
    ([, path]) => (path.length > 1 ? path.replace(/\/+$/, '') : path) === normalized,
  );
  if (route) return route[0];

  const legacyArticlePath =
    '/blog/7-signs-your-small-business-needs-a-website-redesign-before-2027';
  return normalized === legacyArticlePath ? 'blog-post-website-redesign' : 'home';
}

export function canonicalUrl(page) {
  const path = pageRoutes[page];
  return path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path}`;
}
