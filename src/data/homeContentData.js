// ==========================================================================
// MAISON DU HAMPER — HOMEPAGE CMS DEFAULT CONTENT STRUCTURE
// Serves as single source of truth for all editable homepage sections
// ==========================================================================

export const DEFAULT_HOME_CONTENT = {
  visibility: {
    hero: true,
    categoryStrip: true,
    featuredCategories: true,
    promoBanners: true,
    occasionBanner: false,
    dealsOfDay: false,
    discountBanner: true,
    whyChoose: true,
    productLists: true,
    testimonials: true
  },

  // 1. Hero Carousel (3 Slides)
  hero: {
    slides: [
      {
        id: 'hero1',
        subtitle: 'LUXURY CURATED HAMPERS',
        titleMain: 'The Art of',
        titleHighlight: 'Thoughtful Gifting',
        description: 'Hand-curated keepsake hampers filled with artisan chocolates, botanical candles, specialty teas, and bespoke satin ribbons.',
        ctaText: 'Explore Hampers',
        ctaLink: '/shop',
        badgeTag: 'SIGNATURE HAMPERS',
        badgeIcon: 'fa-solid fa-gift',
        count: '150+',
        countLabel: 'CURATIONS',
        image: '/assets/images/hamper-hero-1.jpg',
        tagClass: 'tag-dark'
      },
      {
        id: 'hero2',
        subtitle: 'EXECUTIVE & CLIENT GIFTING',
        titleMain: 'Bespoke Corporate',
        titleHighlight: 'Gift Boxes',
        description: 'Matte magnetic keepsake boxes with custom gold-foil branding, fine leather accessories, and gourmet indulgences for teams and VIP clients.',
        ctaText: 'Corporate Hampers',
        ctaLink: '/category/Corporate%20Hampers',
        badgeTag: 'CORPORATE LUXURY',
        badgeIcon: 'fa-solid fa-briefcase',
        count: '500+',
        countLabel: 'CLIENTS',
        image: '/assets/images/hamper-corporate.jpg',
        tagClass: 'tag-gray'
      },
      {
        id: 'hero3',
        subtitle: 'WEDDING & FESTIVE TROUSSEAU',
        titleMain: 'Timeless',
        titleHighlight: 'Celebration Hampers',
        description: 'Elegant linen-bound wedding hampers, festive dry-fruit & mithai boxes, and wellness spa baskets crafted for unforgettable milestones.',
        ctaText: 'Shop Occasions',
        ctaLink: '/engagement-gifts',
        badgeTag: 'TROUSSEAU & FESTIVE',
        badgeIcon: 'fa-solid fa-champagne-glasses',
        count: '100%',
        countLabel: 'BESPOKE',
        image: '/assets/images/hamper-wedding.jpg',
        tagClass: 'tag-magenta'
      }
    ]
  },

  // 2. Category Strip
  categoryStrip: {
    tag: 'EXPLORE BY COLLECTION',
    heading: 'Curated Hamper Categories'
  },

  // 3. Featured Categories
  featuredCategories: {
    subtitle: 'EXPLORE OUR ATELIER',
    titleMain: 'Signature',
    titleHighlight: 'Collections',
    description: 'Discover handcrafted luxury hampers curated for every milestone, celebration, and corporate gesture.'
  },

  // 4. Promo Banners (3 Cards)
  promoBanners: {
    card1: {
      badge: 'BESPOKE STYLING',
      title: 'Complimentary',
      highlight: 'Ribbon',
      titleEnd: '& Card',
      desc: 'Every Maison Du Hamper box includes hand-tied champagne satin ribbon and a wax-sealed personalized message card.',
      btnText: 'Shop Hampers',
      btnLink: '/shop'
    },
    card2: {
      badge: 'BUILD YOUR OWN',
      title: 'Curate Your',
      highlight: 'Custom',
      titleEnd: 'Hamper',
      desc: 'Mix and match gourmet truffles, scented soy candles, specialty coffees, and keepsakes tailored to your budget.',
      btnText: 'Start Curating',
      btnLink: '/shop?filter=custom'
    },
    card3: {
      badge: 'WHITE-GLOVE DELIVERY',
      title: 'Express Same-Day',
      highlight: 'Luxury',
      titleEnd: 'Dispatch',
      desc: 'Temperature-controlled, shock-protected courier delivery ensuring every hamper arrives in pristine presentation.',
      btnText: 'Order Express',
      btnLink: '/contact'
    }
  },

  // 4B. Occasion Feature Banner
  occasionBanner: {
    layout: 'split',
    tag: 'HAMPERS BY OCCASION',
    titleMain: 'Wedding &',
    titleHighlight: 'Engagement Hampers',
    desc: 'Celebrate new beginnings with linen-wrapped trousseau hampers, crystal flutes, artisanal confections, and keepsake florals.',
    btnText: 'Explore Trousseau',
    btnLink: '/engagement-gifts',
    image: '/assets/images/hamper-wedding.jpg',
    alt: 'Maison Du Hamper - Wedding and Engagement Luxury Hampers'
  },

  // 5. Deals of the Day
  dealsOfDay: {
    subtitle: 'LIMITED EDITION CURATIONS',
    titleMain: 'Featured',
    titleHighlight: 'Hampers',
    description: 'Hand-picked seasonal and bestselling hampers at special atelier pricing.'
  },

  // 6. Weekend Discount Banner
  discountBanner: {
    pillLabel: 'Atelier Exclusive',
    titleMain: 'Bespoke Luxury',
    titleHighlight: 'Up To 25% Off',
    description: 'Curated gourmet hampers, spa wellness baskets, festive boxes, and executive gifts delivered with elegance.',
    btnText: 'Shop Collection',
    fromPrice: '₹1,499'
  },

  // 7. Why Choose Maison Du Hamper & Corporate Bulk Gifts
  whyChoose: {
    tag: 'WHY CHOOSE',
    titleMain: 'Maison',
    titleHighlight: 'Du Hamper?',
    description: 'We elevate gifting into an art form — pairing small-batch artisanal products with timeless luxury packaging.',
    features: [
      { id: 1, icon: 'fa-solid fa-wand-magic-sparkles', title: 'Bespoke Curation', subtitle: 'Tailored to your recipient' },
      { id: 2, icon: 'fa-solid fa-gem', title: 'Artisanal Quality', subtitle: 'Small-batch gourmet & decor' },
      { id: 3, icon: 'fa-solid fa-gift', title: 'Signature Packaging', subtitle: 'Rigid boxes & satin ribbons' },
      { id: 4, icon: 'fa-solid fa-truck-fast', title: 'White-Glove Delivery', subtitle: 'Safe, punctual & pristine' },
      { id: 5, icon: 'fa-solid fa-building', title: 'Corporate Concierge', subtitle: 'Custom logo & bulk pricing' }
    ],
    corporate: {
      tag: 'FOR BUSINESSES & EVENTS',
      titleMain: 'Corporate &',
      titleHighlight: 'Bulk Hampers',
      description: 'Bespoke hampers for client appreciation, employee onboarding, festive gifting, and executive milestones.',
      btnText: 'Request Corporate Quote',
      btnLink: '/contact?type=corporate'
    }
  },

  // 8. Product Lists (Collection Columns)
  productLists: {
    col1Title: 'New Arrivals',
    col2Title: 'Top Rated',
    col3Title: 'Best Sellers'
  },

  // 9. Testimonials
  testimonials: {
    tag: 'CLIENT STORIES',
    titleMain: 'What Our Clients',
    titleHighlight: 'Say',
    description: 'Trusted by discerning families, wedding planners, and corporate teams across India.'
  }
};
