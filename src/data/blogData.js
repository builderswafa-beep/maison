/**
 * Default Journal / Blog Data & Schema
 * Includes 3 curated Maison Du Hamper articles, categories, and hero settings.
 */

export const BLOG_CATEGORIES = [
  { id: 'all', label: 'All Posts', icon: 'fa-solid fa-shapes' },
  { id: 'gift-ideas', label: 'Gift Ideas', icon: 'fa-solid fa-lightbulb' },
  { id: 'occasions', label: 'Occasions', icon: 'fa-solid fa-gift' },
  { id: 'personalisation', label: 'Personalisation', icon: 'fa-solid fa-wand-magic-sparkles' },
  { id: 'gifting-tips', label: 'Gifting Tips', icon: 'fa-solid fa-heart' },
  { id: 'trends', label: 'Trends & Inspiration', icon: 'fa-solid fa-arrow-trend-up' },
  { id: 'corporate', label: 'Corporate Gifts', icon: 'fa-solid fa-briefcase' }
];

export const DEFAULT_BLOG_POSTS = [
  {
    id: 'journal-1',
    slug: 'the-art-of-minimalist-gifting-noir-folding-and-taupe-strap-boxes',
    title: 'The Art of Minimalist Gifting: Noir Folding & Taupe Strap Boxes',
    titleHighlight: 'Noir Folding & Taupe Strap Boxes',
    category: 'Gift Ideas',
    categorySlug: 'gift-ideas',
    excerpt: 'Discover how architectural matte black folding boxes and textured taupe strap keepsakes elevate modern corporate and personal gifting.',
    featuredImage: '/assets/images/blog-minimalist-gifting.jpg',
    author: {
      name: 'MAISON DU HAMPER',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80'
    },
    publishedAt: 'Dec 18, 2026',
    readTime: '4 min read',
    trending: true,
    trendingRank: 1,
    status: 'published',
    quote: 'True luxury whispers through clean proportions, tactile textures, and an unforgettable unboxing reveal.',
    contentHtml: `<p id="introduction">Modern gifting has shifted away from loud wrapping toward architectural presentation. At Maison Du Hamper, our <strong>Noir Folding Box</strong> and <strong>Taupe Strap Box</strong> are engineered to turn the packaging itself into a lasting keepsake.</p>

<blockquote class="wp-block-quote"><p>“True luxury whispers through clean proportions, tactile textures, and an unforgettable unboxing reveal.”</p></blockquote>

<h2 id="noir-folding-box">1. The Noir Folding Box Silhouette</h2>
<p>Crafted with a matte black folding rigid board and clean geometric folds, the Noir Folding Box delivers an effortless, minimalist finish. Its collapsible structure unfolds smoothly to reveal your curated contents—making it a favourite for executive milestones and contemporary celebrations.</p>

<h2 id="taupe-strap-box">2. Tactile Warmth with the Taupe Strap Box</h2>
<p>For recipients who appreciate warm neutral tones, the Taupe Strap Box pairs textured beige leatherette with a stitched brown strap and a polished gold-tone D-ring clasp. Long after the gifts inside are enjoyed, the box serves as an elegant vanity or desk organiser.</p>

<h2 id="styling-your-hamper">3. Styling &amp; Pairing Tips</h2>
<p>Balance matte noir exteriors with metallic accents, artisan dark chocolates, or brushed brass accessories. For taupe leatherette boxes, pair with warm ivory linens, botanical candles, and handwritten calligraphy notes.</p>

<h2 id="conclusion">Conclusion</h2>
<p>Whether you choose the understated drama of matte black or the timeless warmth of textured taupe, thoughtful box architecture ensures your gesture is remembered long after the first impression.</p>`,
    tableOfContents: [
      { id: 'introduction', label: 'Introduction' },
      { id: 'noir-folding-box', label: '1. The Noir Folding Box' },
      { id: 'taupe-strap-box', label: '2. The Taupe Strap Box' },
      { id: 'styling-your-hamper', label: '3. Styling & Pairing Tips' },
      { id: 'conclusion', label: 'Conclusion' }
    ],
    contentSections: [
      {
        id: 'introduction',
        heading: 'Introduction',
        body: 'Modern gifting has shifted away from loud wrapping toward architectural presentation. At Maison Du Hamper, our Noir Folding Box and Taupe Strap Box are engineered to turn the packaging itself into a lasting keepsake.'
      },
      {
        id: 'noir-folding-box',
        heading: '1. The Noir Folding Box Silhouette',
        body: 'Crafted with a matte black folding rigid board and clean geometric folds, the Noir Folding Box delivers an effortless, minimalist finish. Its collapsible structure unfolds smoothly to reveal your curated contents.'
      },
      {
        id: 'taupe-strap-box',
        heading: '2. Tactile Warmth with the Taupe Strap Box',
        body: 'For recipients who appreciate warm neutral tones, the Taupe Strap Box pairs textured beige leatherette with a stitched brown strap and a polished gold-tone D-ring clasp.'
      },
      {
        id: 'styling-your-hamper',
        heading: '3. Styling & Pairing Tips',
        body: 'Balance matte noir exteriors with metallic accents and artisan dark chocolates. For taupe leatherette boxes, pair with warm ivory linens, botanical candles, and handwritten notes.'
      },
      {
        id: 'conclusion',
        heading: 'Conclusion',
        body: 'Whether you choose matte black or textured taupe, thoughtful box architecture ensures your gesture is remembered long after the first impression.'
      }
    ]
  },
  {
    id: 'journal-2',
    slug: 'festive-hospitality-ramadan-chocolate-drawers-and-emerald-trays',
    title: 'Festive Hospitality: Ramadan Chocolate Drawers & Emerald Trays',
    titleHighlight: 'Ramadan Chocolate Drawers & Emerald Trays',
    category: 'Occasions',
    categorySlug: 'occasions',
    excerpt: 'How geometric latticework drawers and deep emerald hospitality trays bring grace, flavour, and heritage to festive gatherings.',
    featuredImage: '/assets/images/blog-festive-hospitality.jpg',
    author: {
      name: 'MAISON DU HAMPER',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
    },
    publishedAt: 'Dec 12, 2026',
    readTime: '5 min read',
    trending: true,
    trendingRank: 2,
    status: 'published',
    quote: 'Hospitality is an art form—best expressed through generous flavours presented with architectural grace.',
    contentHtml: `<p id="introduction">Festive evenings and family visits deserve gifting that honours tradition while feeling distinctly refined. Our <strong>Ramadan Chocolate Drawer</strong> and <strong>Emerald Hospitality Tray</strong> are designed specifically for warm hosting and celebratory exchanges.</p>

<blockquote class="wp-block-quote"><p>“Hospitality is an art form—best expressed through generous flavours presented with architectural grace.”</p></blockquote>

<h2 id="ramadan-drawer">1. Geometric Elegance: Ramadan Chocolate Drawer</h2>
<p>Featuring intricate laser-cut geometric detailing across a deep espresso sliding sleeve, the Ramadan Chocolate Drawer opens smoothly to reveal individually nestled artisan truffles, gold-foiled pralines, and nut-crusted confections.</p>

<h2 id="emerald-tray">2. The Emerald Hospitality Tray</h2>
<p>For grander family gatherings or VIP hosts, the Emerald Hospitality Tray brings together curated beverages, stuffed Medjool dates, and fine chocolates inside a structured deep green presentation tray with crisp contrast stitching.</p>

<h2 id="hosting-etiquette">3. Preparing a Memorable Majlis Table</h2>
<p>Place the sliding chocolate drawer as a centrepiece beside specialty Arabic coffee or Kashmiri kahwa, and let the structured hospitality tray anchor your dessert service without extra clutter.</p>

<h2 id="conclusion">Conclusion</h2>
<p>With balanced flavours and heirloom-inspired geometry, these festive curations turn every host visit into a cherished celebration.</p>`,
    tableOfContents: [
      { id: 'introduction', label: 'Introduction' },
      { id: 'ramadan-drawer', label: '1. Ramadan Chocolate Drawer' },
      { id: 'emerald-tray', label: '2. Emerald Hospitality Tray' },
      { id: 'hosting-etiquette', label: '3. Majlis Table Styling' },
      { id: 'conclusion', label: 'Conclusion' }
    ],
    contentSections: [
      {
        id: 'introduction',
        heading: 'Introduction',
        body: 'Festive evenings and family visits deserve gifting that honours tradition while feeling distinctly refined. Our Ramadan Chocolate Drawer and Emerald Hospitality Tray are designed for warm hosting.'
      },
      {
        id: 'ramadan-drawer',
        heading: '1. Geometric Elegance: Ramadan Chocolate Drawer',
        body: 'Featuring intricate geometric detailing across a sliding sleeve, the Ramadan Chocolate Drawer opens to reveal individually nestled artisan truffles and gold-foiled pralines.'
      },
      {
        id: 'emerald-tray',
        heading: '2. The Emerald Hospitality Tray',
        body: 'For grander family gatherings or VIP hosts, the Emerald Hospitality Tray brings together curated beverages, dates, and fine chocolates inside a deep green hamper tray.'
      },
      {
        id: 'hosting-etiquette',
        heading: '3. Preparing a Memorable Majlis Table',
        body: 'Place the sliding chocolate drawer as a centrepiece beside specialty coffee or kahwa, and let the structured hospitality tray anchor your dessert service.'
      },
      {
        id: 'conclusion',
        heading: 'Conclusion',
        body: 'With balanced flavours and heirloom-inspired geometry, these festive curations turn every host visit into a cherished celebration.'
      }
    ]
  },
  {
    id: 'journal-3',
    slug: 'heirloom-marquetry-chests-and-ivory-floral-baskets-guide',
    title: 'Heirloom Keepsakes: Marquetry Chests & Ivory Floral Baskets',
    titleHighlight: 'Marquetry Chests & Ivory Floral Baskets',
    category: 'Gifting Tips',
    categorySlug: 'gifting-tips',
    excerpt: 'From four-compartment wooden-style marquetry chests to pastel-bloom handled baskets, explore keepsakes made to be treasured.',
    featuredImage: '/assets/images/blog-heirloom-keepsakes.jpg',
    author: {
      name: 'MAISON DU HAMPER',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80'
    },
    publishedAt: 'Dec 05, 2026',
    readTime: '4 min read',
    trending: true,
    trendingRank: 3,
    status: 'published',
    quote: 'The finest gifts are the ones that live on in a home—holding jewellery, memories, and fresh blooms.',
    contentHtml: `<p id="introduction">When a milestone calls for something truly extraordinary—such as a wedding trousseau, housewarming, or executive anniversary—multi-compartment chests and sculptural floral baskets offer both theatre and longevity.</p>

<blockquote class="wp-block-quote"><p>“The finest gifts are the ones that live on in a home—holding jewellery, memories, and fresh blooms.”</p></blockquote>

<h2 id="marquetry-chest">1. Inside the Marquetry Gift Chest</h2>
<p>Our <strong>Marquetry Gift Chest</strong> features a geometric wooden-style top panel above four smooth pull-out compartments. Each drawer can hold a distinct surprise—from artisan chocolate spheres and vanilla fudge cubes to brass accents and gourmet treats.</p>

<h2 id="ivory-floral-basket">2. Charm of the Ivory Floral Basket</h2>
<p>If your celebration leans romantic and uplifting, the <strong>Ivory Floral Basket</strong> pairs a structured round handled basket with pastel pink, sky blue, and ivory blooms—creating an instant centrepiece for engagements, birthdays, and welcoming guests.</p>

<h2 id="choosing-between-them">3. Choosing the Right Keepsake</h2>
<p>Choose the Marquetry Gift Chest for milestone longevity and multi-sensory discovery across four drawers, or select the Ivory Floral Basket when you want soft botanical colour and effortless charm.</p>

<h2 id="conclusion">Conclusion</h2>
<p>Every Maison Du Hamper piece is curated in Kasaragod with white-glove attention to detail, ensuring your celebration arrives with unmistakable poise.</p>`,
    tableOfContents: [
      { id: 'introduction', label: 'Introduction' },
      { id: 'marquetry-chest', label: '1. Marquetry Gift Chest' },
      { id: 'ivory-floral-basket', label: '2. Ivory Floral Basket' },
      { id: 'choosing-between-them', label: '3. Choosing the Right Keepsake' },
      { id: 'conclusion', label: 'Conclusion' }
    ],
    contentSections: [
      {
        id: 'introduction',
        heading: 'Introduction',
        body: 'When a milestone calls for something extraordinary—such as a wedding trousseau, housewarming, or anniversary—multi-compartment chests and sculptural floral baskets offer both theatre and longevity.'
      },
      {
        id: 'marquetry-chest',
        heading: '1. Inside the Marquetry Gift Chest',
        body: 'Our Marquetry Gift Chest features a geometric wooden-style top panel above four smooth pull-out compartments for artisan confections and keepsakes.'
      },
      {
        id: 'ivory-floral-basket',
        heading: '2. Charm of the Ivory Floral Basket',
        body: 'The Ivory Floral Basket pairs a structured round handled basket with pastel pink, blue, and ivory flowers—ideal for engagements, birthdays, and warm welcomes.'
      },
      {
        id: 'choosing-between-them',
        heading: '3. Choosing the Right Keepsake',
        body: 'Choose the Marquetry Gift Chest for multi-sensory discovery across four drawers, or select the Ivory Floral Basket for soft botanical charm.'
      },
      {
        id: 'conclusion',
        heading: 'Conclusion',
        body: 'Every Maison Du Hamper piece is curated with white-glove attention to detail, ensuring your celebration arrives with unmistakable poise.'
      }
    ]
  }
];

export const DEFAULT_BLOG_CONTENT = {
  hero: {
    tag: 'OUR JOURNAL',
    title: 'Thoughtful Ideas',
    titleHighlight: 'for Every Occasion',
    desc: 'Explore luxury gifting guides, bespoke box styling, and curated inspiration from the Maison Du Hamper atelier.',
    heroImage: 'https://images.unsplash.com/photo-1513885535751-8b9238bd345a?auto=format&fit=crop&w=1200&q=85'
  },
  posts: DEFAULT_BLOG_POSTS
};
