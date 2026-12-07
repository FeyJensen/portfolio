import { useEffect, useRef, useState } from 'react';

import { canonicalUrl, defaultSocialImage, pageFromPath, pageMeta, pageRoutes } from './routes';

import HomePage from './pages/HomePage';
import ResumePage from './pages/ResumePage';
import SkyeDogPage from './pages/SkyeDogPage';
import ShopDemoPage from './pages/ShopDemoPage';
import AuthDemoPage from './pages/AuthDemoPage';
import ClientWorkPage from './pages/ClientWorkPage';
import PricingPage from './pages/PricingPage';
import PinterestPhotoDownloaderPage from './pages/PinterestPhotoDownloaderPage';
import { BlogPage, BlogPostPage } from './pages/BlogPage';
import { blogPosts } from './posts';
import SiteFooter from './components/SiteFooter';

const starImages = [
  '/assets/photos/blackStar.png',
  '/assets/photos/darkStar.png',
  '/assets/photos/PastelPurpleStar.png',
  '/assets/photos/PeachStar.png',
  '/assets/photos/PinkStar.png',
  '/assets/photos/PurpleStar.png',
  '/assets/photos/WhiteStar.png',
];

function isPlainLeftClick(event) {
  return !(event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey);
}

function NavDropdown({ onNavigate, currentPage }) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const engineeringItems = [
    { label: 'Resume', value: 'resume' },
    { label: 'Shop Demo', value: 'shop' },
    { label: 'Video Game Demo', value: 'videogamedemo' },
    { label: 'Auth Demo', value: 'auth-demo' },
    { label: 'Pinterest Photo Downloader', value: 'pinterest-photo-downloader' },
  ];

  return (
    <div className="nav-dropdown" ref={dropdownRef}>
      <button
        type="button"
        className="nav-button nav-dropdown-toggle"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      >
        Software Engineering <span aria-hidden="true">▾</span>
      </button>

      {isOpen && (
        <div className="nav-dropdown-menu">
          {engineeringItems.map((item) => (
            <a
              key={item.value}
              href={pageRoutes[item.value]}
              className={`nav-button ${currentPage === item.value ? 'is-selected' : ''}`}
              onClick={(event) => {
                onNavigate(event, item.value);
                setIsOpen(false);
              }}
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

function ClickStarBursts() {
  const [bursts, setBursts] = useState([]);
  const nextBurstId = useRef(0);

  useEffect(() => {
    const timers = new Set();

    function handleClick(event) {
      const id = nextBurstId.current++;
      const stars = starImages.map((src, index) => {
        const angle = (index / starImages.length) * Math.PI * 2 + (id % 2) * 0.12;
        const distance = 78 + ((index + id) % 3) * 16;
        const size = 30 + ((index + id) % 3) * 6;
        const duration = 700;

        return {
          src,
          x: Math.cos(angle) * distance * 1.25,
          y: Math.sin(angle) * distance * 0.85,
          rotation: Math.round((angle * 180) / Math.PI + 260 + ((index + id) % 3) * 100),
          size,
          duration,
          delay: 0,
        };
      });

      setBursts((current) => [...current, { id, x: event.clientX, y: event.clientY, stars }]);

      let timerId;
      timerId = window.setTimeout(() => {
        setBursts((current) => current.filter((burst) => burst.id !== id));
        timers.delete(timerId);
      }, Math.max(...stars.map((star) => star.duration + star.delay)) + 80);
      timers.add(timerId);
    }

    document.addEventListener('click', handleClick);
    return () => {
      document.removeEventListener('click', handleClick);
      timers.forEach((timerId) => window.clearTimeout(timerId));
    };
  }, []);

  return (
    <div className="click-star-layer" aria-hidden="true">
      {bursts.flatMap((burst) =>
        burst.stars.map((star, index) => (
          <span
            key={`${burst.id}-${index}`}
            className="click-star"
            style={{
              left: `${burst.x}px`,
              top: `${burst.y}px`,
              '--star-image': `url("${star.src}")`,
              '--burst-x': `${star.x}px`,
              '--burst-y': `${star.y}px`,
              '--burst-rotation': `${star.rotation}deg`,
              '--burst-size': `${star.size}px`,
              '--burst-duration': `${star.duration}ms`,
              '--burst-delay': `${star.delay}ms`,
            }}
          />
        )),
      )}
    </div>
  );
}

export default function App({ initialPath = '/' }) {
  const [currentPage, setCurrentPage] = useState(() => pageFromPath(initialPath));
  const currentPost = blogPosts.find((post) => post.page === currentPage);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handlePopState = () => setCurrentPage(pageFromPath(window.location.pathname));

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 400);

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const hashTarget = window.location.hash.slice(1);
    const target = hashTarget ? document.getElementById(hashTarget) : null;

    if (target) {
      target.scrollIntoView({ behavior: 'instant', block: 'start' });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }

    const meta = pageMeta[currentPage];
    const setMeta = (selector, attr, value) => {
      document.head.querySelector(selector)?.setAttribute(attr, value);
    };
    const url = canonicalUrl(currentPage);
    const socialTitle = meta.ogTitle ?? meta.title;
    const socialDescription = meta.ogDescription ?? meta.description;
    const socialImage = meta.socialImage ?? defaultSocialImage;

    document.title = meta.title;
    setMeta('meta[name="description"]', 'content', meta.description);
    setMeta('link[rel="canonical"]', 'href', url);
    setMeta('meta[property="og:url"]', 'content', url);
    setMeta('meta[property="og:title"]', 'content', socialTitle);
    setMeta('meta[property="og:description"]', 'content', socialDescription);
    setMeta('meta[property="og:image"]', 'content', socialImage.url);
    setMeta('meta[property="og:image:width"]', 'content', socialImage.width);
    setMeta('meta[property="og:image:height"]', 'content', socialImage.height);
    setMeta('meta[property="og:image:alt"]', 'content', socialImage.alt);
    setMeta('meta[name="twitter:title"]', 'content', socialTitle);
    setMeta('meta[name="twitter:description"]', 'content', socialDescription);
    setMeta('meta[name="twitter:image"]', 'content', socialImage.url);
    setMeta('meta[name="twitter:image:alt"]', 'content', socialImage.alt);

    let articleSchema = document.getElementById('article-schema');
    if (meta.articleSchema) {
      if (!articleSchema) {
        articleSchema = document.createElement('script');
        articleSchema.id = 'article-schema';
        articleSchema.type = 'application/ld+json';
        document.head.appendChild(articleSchema);
      }
      articleSchema.textContent = JSON.stringify(meta.articleSchema);
    } else {
      articleSchema?.remove();
    }
  }, [currentPage]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    setMenuOpen(false);
    window.history.pushState({}, '', pageRoutes[page]);
  };

  const handleNavigate = (event, page) => {
    if (!isPlainLeftClick(event)) return;
    event.preventDefault();
    handlePageChange(page);
  };

  const handleContactNavigate = (event) => {
    if (!isPlainLeftClick(event)) return;
    event.preventDefault();
    setMenuOpen(false);
    window.history.pushState({}, '', `${pageRoutes.home}#contact`);
    setCurrentPage('home');
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  };

  return (
    <div className="page-shell">
      <div className="utility-bar">
        <span>Independent web studio · Oregon</span>
        <div className="utility-links">
          <a href="mailto:FeyViolin@gmail.com">Email</a>
          <a href="https://github.com/FeyJensen" target="_blank" rel="noreferrer">
            GitHub
          </a>
        </div>
      </div>
      <header className="topbar">
        <a href={pageRoutes.home} className="brand-button" onClick={(event) => handleNavigate(event, 'home')}>
          <div className="brand-wrap">
            <span className="brand-logo" role="img" aria-label="Fey Jensen Web Developer" />
          </div>
        </a>

        <button
          type="button"
          className="nav-toggle"
          aria-label="Menu"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          id="site-nav"
          className={`nav ${menuOpen ? 'is-open' : ''}`}
          onClick={(event) => {
            if (event.target.closest('a')) setMenuOpen(false);
          }}
        >
          {currentPage === 'home' ? (
            <>
              <a href="#about">About</a>
              <a href="#contact">Contact</a>
            </>
          ) : (
            <a href={pageRoutes.home} className="nav-button" onClick={(event) => handleNavigate(event, 'home')}>
              Home
            </a>
          )}

          <a
            href={pageRoutes.pricing}
            className={`nav-button ${currentPage === 'pricing' ? 'is-selected' : ''}`}
            onClick={(event) => handleNavigate(event, 'pricing')}
          >
            Pricing
          </a>
          <a
            href={pageRoutes.blog}
            className={`nav-button ${currentPage === 'blog' ? 'is-selected' : ''}`}
            onClick={(event) => handleNavigate(event, 'blog')}
          >
            Blog
          </a>
          <a
            href={pageRoutes['client-work']}
            className={`nav-button ${currentPage === 'client-work' ? 'is-selected' : ''}`}
            onClick={(event) => handleNavigate(event, 'client-work')}
          >
            Website Design
          </a>
          <NavDropdown onNavigate={handleNavigate} currentPage={currentPage} />
        </nav>
      </header>

      {currentPage === 'pricing' ? (
        <PricingPage onContactNavigate={handleContactNavigate} />
      ) : currentPage === 'blog' ? (
        <BlogPage onNavigate={handleNavigate} />
      ) : currentPost ? (
        <BlogPostPage post={currentPost} onContactNavigate={handleContactNavigate} onNavigate={handleNavigate} />
      ) : currentPage === 'resume' ? (
        <ResumePage />
      ) : currentPage === 'shop' ? (
        <ShopDemoPage />
      ) : currentPage === 'videogamedemo' ? (
        <SkyeDogPage />
      ) : currentPage === 'auth-demo' ? (
        <AuthDemoPage />
      ) : currentPage === 'pinterest-photo-downloader' ? (
        <PinterestPhotoDownloaderPage />
      ) : currentPage === 'client-work' ? (
        <ClientWorkPage />
      ) : (
        <HomePage onNavigate={handleNavigate} />
      )}
      {(currentPage === 'home' || currentPage === 'pricing' || currentPage === 'blog' || currentPage === 'pinterest-photo-downloader' || currentPost) && <SiteFooter />}
      <button
        type="button"
        className={`scroll-to-top ${showScrollTop ? 'is-visible' : ''}`}
        onClick={scrollToTop}
        aria-label="Scroll to top"
        tabIndex={showScrollTop ? 0 : -1}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 18V6M6.5 11.5 12 6l5.5 5.5" />
        </svg>
      </button>
      <ClickStarBursts />
    </div>
  );
}
