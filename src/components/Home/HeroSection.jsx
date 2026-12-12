import React, { useState, useEffect } from 'react';

const DEFAULT_SLIDES = [
  {
    id: 'hero1',
    subtitle: 'LUXURY CURATED HAMPERS',
    titleMain: 'The Art of',
    titleHighlight: 'Thoughtful Gifting',
    description:
      'Hand-curated keepsake hampers filled with artisan chocolates, botanical candles, specialty teas, and bespoke satin ribbons.',
    ctaText: 'Explore Hampers',
    ctaLink: '/shop',
    badgeTag: 'SIGNATURE HAMPERS',
    badgeIcon: 'fa-solid fa-gift',
    count: '150+',
    countLabel: 'Curated Hampers',
    image: '/assets/images/hamper-hero-1.jpg',
  },
  {
    id: 'hero2',
    subtitle: 'EXECUTIVE & CLIENT GIFTING',
    titleMain: 'Bespoke Corporate',
    titleHighlight: 'Gift Boxes',
    description:
      'Matte magnetic keepsake boxes with custom gold-foil branding, fine leather accessories, and gourmet indulgences for teams and VIP clients.',
    ctaText: 'Corporate Hampers',
    ctaLink: '/category/Corporate%20Hampers',
    badgeTag: 'CORPORATE LUXURY',
    badgeIcon: 'fa-solid fa-briefcase',
    count: '500+',
    countLabel: 'Corporate Clients',
    image: '/assets/images/hamper-corporate.jpg',
  },
  {
    id: 'hero3',
    subtitle: 'WEDDING & FESTIVE TROUSSEAU',
    titleMain: 'Timeless',
    titleHighlight: 'Celebration Hampers',
    description:
      'Elegant linen-bound wedding hampers, festive dry-fruit & mithai boxes, and wellness spa baskets crafted for unforgettable milestones.',
    ctaText: 'Shop Occasions',
    ctaLink: '/engagement-gifts',
    badgeTag: 'TROUSSEAU & FESTIVE',
    badgeIcon: 'fa-solid fa-champagne-glasses',
    count: '100%',
    countLabel: 'Bespoke Styling',
    image: '/assets/images/hamper-wedding.jpg',
  },
];

const HERO_QUICK_CARDS = [
  {
    id: 'hq_corp',
    title: 'Corporate',
    subtitle: 'Hampers',
    image: '/assets/images/hamper-corporate.jpg',
    link: '/category/Corporate%20Hampers',
  },
  {
    id: 'hq_wed',
    title: 'Wedding &',
    subtitle: 'Trousseau',
    image: '/assets/images/hamper-wedding.jpg',
    link: '/category/Wedding%20%26%20Trousseau',
  },
  {
    id: 'hq_well',
    title: 'Wellness',
    subtitle: '& Spa',
    image: '/assets/images/hamper-wellness.jpg',
    link: '/category/Wellness%20%26%20Spa',
  },
  {
    id: 'hq_gour',
    title: 'Gourmet',
    subtitle: '& Tea',
    image: '/assets/images/hamper-festive.jpg',
    link: '/category/Gourmet%20%26%20Tea',
  },
];

const DYNAMIC_HIGHLIGHTS = [
  ['Thoughtful Gifting', 'Luxury Hampers', 'Bespoke Keepsakes', 'Signature Curations'],
  ['Gift Boxes', 'Executive Hampers', 'Client Appreciation', 'Branded Curations'],
  ['Celebration Hampers', 'Wedding Trousseau', 'Festive Editions', 'Heirloom Boxes'],
];

export default function HeroSection({ content = null, onNavigate = () => {} }) {
  const [activePanel, setActivePanel] = useState(0);
  const [dynamicIndex, setDynamicIndex] = useState(0);

  const heroSlides =
    content?.slides && content.slides.length > 0 ? content.slides : DEFAULT_SLIDES;
  const currentSlide = heroSlides[activePanel] || heroSlides[0];

  const baseWords = DYNAMIC_HIGHLIGHTS[activePanel % DYNAMIC_HIGHLIGHTS.length] || DYNAMIC_HIGHLIGHTS[0];
  const dynamicWords =
    currentSlide.titleHighlight && !baseWords.includes(currentSlide.titleHighlight)
      ? [currentSlide.titleHighlight, ...baseWords]
      : baseWords;
  const activeDynamicText = dynamicWords[dynamicIndex % dynamicWords.length];

  useEffect(() => {
    setDynamicIndex(0);
  }, [activePanel]);

  useEffect(() => {
    const wordTimer = setInterval(() => {
      setDynamicIndex((prev) => (prev + 1) % dynamicWords.length);
    }, 2600);
    return () => clearInterval(wordTimer);
  }, [dynamicWords.length]);

  useEffect(() => {
    if (heroSlides.length <= 1) return;
    const timer = setInterval(() => {
      setActivePanel((prev) => (prev + 1) % heroSlides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const handlePrev = () => {
    setActivePanel((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const handleNext = () => {
    setActivePanel((prev) => (prev + 1) % heroSlides.length);
  };

  return (
    <section className="hero-section hero-editorial">
      {/* Ambient warm ivory & gold glow */}
      <div className="hero-ambient-glow"></div>

      {/* Right-side blended editorial hero visual */}
      <div className="hero-editorial-bg-stage">
        <div className="hero-golden-arch"></div>
        <img
          key={currentSlide.id || activePanel}
          src={currentSlide.image || '/assets/images/hamper-hero-1.jpg'}
          alt={currentSlide.titleHighlight || 'Maison Du Hamper Luxury Curated Hamper'}
          className="hero-editorial-bg-img"
        />
        <div className="hero-editorial-scrim"></div>
      </div>

      {/* Carousel Prev / Next Arrows */}
      {heroSlides.length > 1 && (
        <>
          <button
            type="button"
            className="hero-carousel-arrow prev"
            onClick={handlePrev}
            aria-label="Previous slide"
          >
            <i className="fa-solid fa-chevron-left"></i>
          </button>
          <button
            type="button"
            className="hero-carousel-arrow next"
            onClick={handleNext}
            aria-label="Next slide"
          >
            <i className="fa-solid fa-chevron-right"></i>
          </button>
        </>
      )}

      {/* Gold Seal Badge */}
      <div className="hero-gold-seal" aria-hidden="true">
        <div className="hero-gold-seal-inner">
          <i className={currentSlide.badgeIcon || 'fa-solid fa-gift'}></i>
          <strong>{currentSlide.count || '150+'}</strong>
          <span>{currentSlide.countLabel || 'Curated Hampers'}</span>
        </div>
      </div>

      <div className="container hero-editorial-container">
        {/* Left Column: Editorial Typography, CTA, Trust Badges */}
        <div className="hero-content hero-editorial-content">
          <div key={activePanel} className="hero-content-inner">
            <div className="hero-eyebrow-row">
              <span className="hero-subtitle">{currentSlide.subtitle}</span>
              <span className="hero-eyebrow-line"></span>
            </div>

            <h1 className="hero-main-title hero-serif-title">
              {currentSlide.titleMain} <br />
              <span
                key={`${activePanel}-${dynamicIndex}`}
                className="highlight-text hero-serif-italic hero-dynamic-word"
              >
                {activeDynamicText}
              </span>
            </h1>

            <p className="hero-description">{currentSlide.description}</p>

            <div className="hero-cta-wrapper">
              <a
                href="#shop"
                className="hero-pill-btn"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(currentSlide.ctaLink || '/shop');
                }}
              >
                {currentSlide.ctaText || 'Explore Hampers'}{' '}
                <i className="fa-solid fa-arrow-right"></i>
              </a>
            </div>
          </div>

          <div className="hero-trust-badges">
            <div className="trust-badge-item">
              <i className="fa-solid fa-gift"></i>
              <span>Custom Design</span>
            </div>
            <div className="trust-divider"></div>
            <div className="trust-badge-item">
              <i className="fa-solid fa-shield-halved"></i>
              <span>Premium Quality</span>
            </div>
            <div className="trust-divider"></div>
            <div className="trust-badge-item">
              <i className="fa-solid fa-truck-fast"></i>
              <span>Fast Delivery</span>
            </div>
          </div>
        </div>

        {/* Slide Dots */}
        {heroSlides.length > 1 && (
          <div className="hero-editorial-dots" role="tablist" aria-label="Hero slides">
            {heroSlides.map((slide, idx) => (
              <button
                key={slide.id || idx}
                type="button"
                role="tab"
                aria-selected={activePanel === idx}
                aria-label={`Slide ${idx + 1}`}
                className={`hero-dot-btn ${activePanel === idx ? 'active' : ''}`}
                onClick={() => setActivePanel(idx)}
              />
            ))}
          </div>
        )}

        {/* 4 Quick-Access Horizontal Category Cards */}
        <div className="hero-quick-cards-grid">
          {HERO_QUICK_CARDS.map((card) => (
            <button
              key={card.id}
              type="button"
              className="hero-quick-card"
              onClick={() => onNavigate(card.link)}
            >
              <div className="hero-quick-card-text">
                <h3>
                  {card.title}
                  <br />
                  {card.subtitle}
                </h3>
                <span className="hero-quick-card-arrow">
                  <i className="fa-solid fa-arrow-right"></i>
                </span>
              </div>
              <div className="hero-quick-card-media">
                <img src={card.image} alt={`${card.title} ${card.subtitle}`} />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
