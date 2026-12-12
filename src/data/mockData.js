export const categoriesData = [
  {
    id: 1,
    name: "Signature Hampers",
    icon: "fa-solid fa-gift",
    subcategories: "Gourmet, Keepsake",
    image: "/assets/images/hamper-hero-1.jpg",
    fallbackImage: "/assets/images/hamper-hero-1.jpg",
    count: 4
  },
  {
    id: 2,
    name: "Corporate Hampers",
    icon: "fa-solid fa-briefcase",
    subcategories: "Executive, Onboarding",
    image: "/assets/images/hamper-corporate.jpg",
    fallbackImage: "/assets/images/hamper-corporate.jpg",
    count: 4
  },
  {
    id: 3,
    name: "Wedding & Trousseau",
    icon: "fa-solid fa-champagne-glasses",
    subcategories: "Bridesmaid, Couple",
    image: "/assets/images/hamper-wedding.jpg",
    fallbackImage: "/assets/images/hamper-wedding.jpg",
    count: 4
  },
  {
    id: 4,
    name: "Festive Hampers",
    icon: "fa-solid fa-sparkles",
    subcategories: "Diwali, Christmas, Eid",
    image: "/assets/images/hamper-festive.jpg",
    fallbackImage: "/assets/images/hamper-festive.jpg",
    count: 3
  },
  {
    id: 5,
    name: "Wellness & Spa",
    icon: "fa-solid fa-spa",
    subcategories: "Botanical, Self-Care",
    image: "/assets/images/hamper-wellness.jpg",
    fallbackImage: "/assets/images/hamper-wellness.jpg",
    count: 3
  },
  {
    id: 6,
    name: "Gourmet & Tea",
    icon: "fa-solid fa-mug-hot",
    subcategories: null,
    image: "/assets/images/hamper-hero-1.jpg",
    fallbackImage: "/assets/images/hamper-hero-1.jpg",
    count: 2
  },
  {
    id: 7,
    name: "Baby & Milestone",
    icon: "fa-solid fa-baby",
    subcategories: null,
    image: "/assets/images/hamper-wedding.jpg",
    fallbackImage: "/assets/images/hamper-wedding.jpg",
    count: 2
  },
  {
    id: 8,
    name: "Bespoke Curations",
    icon: "fa-solid fa-wand-magic-sparkles",
    subcategories: null,
    image: "/assets/images/hamper-festive.jpg",
    fallbackImage: "/assets/images/hamper-festive.jpg",
    count: 2
  }
];

export const productsData = [
  // ── SIGNATURE HAMPERS ──
  {
    id: 'prod_sig_1',
    name: "L'Atelier Gold Ribbon Gourmet Hamper",
    cat_name: "Signature Hampers",
    sub_cat_name: "Gourmet",
    price: 3499,
    old_price: 4499,
    image_url: "/assets/images/hamper-hero-1.jpg",
    rating: 5.0,
    reviews_count: 84,
    doodle: "Bestseller",
    badge: "Bestseller",
    material: "Ivory Rigid Keepsake Box & Satin Ribbon",
    description: "Our signature ivory keepsake box tied with champagne satin ribbon, curated with single-origin dark chocolate truffles, amber glass soy candle, Darjeeling loose-leaf tea tin, and dried eucalyptus.",
    show_on_home: 1
  },
  {
    id: 'prod_sig_2',
    name: "Velvet & Truffle Celebration Box",
    cat_name: "Signature Hampers",
    sub_cat_name: "Keepsake",
    price: 2799,
    old_price: 3499,
    image_url: "/assets/images/hamper-festive.jpg",
    rating: 4.9,
    reviews_count: 61,
    doodle: "Atelier Pick",
    badge: "Atelier Pick",
    material: "Linen-Textured Magnetic Box",
    description: "Handcrafted celebration hamper featuring artisanal hazelnut pralines, roasted spiced almonds in brass-lid jars, and a wax-sealed greeting card.",
    show_on_home: 1
  },
  {
    id: 'prod_sig_3',
    name: "The Midnight Espresso & Praline Edit",
    cat_name: "Signature Hampers",
    sub_cat_name: "Gourmet",
    price: 3999,
    old_price: 4999,
    image_url: "/assets/images/hamper-corporate.jpg",
    rating: 4.9,
    reviews_count: 47,
    doodle: "Signature",
    badge: "Signature",
    material: "Matte Noir Magnetic Box",
    description: "Small-batch estate roast coffee tin, Belgian dark chocolate bark, caramelized pecans, and a matte ceramic pour-over cup.",
    show_on_home: 1
  },

  // ── CORPORATE HAMPERS ──
  {
    id: 'prod_corp_1',
    name: "Executive Noir Desk & Gourmet Hamper",
    cat_name: "Corporate Hampers",
    sub_cat_name: "Executive",
    price: 4299,
    old_price: 5499,
    image_url: "/assets/images/hamper-corporate.jpg",
    rating: 5.0,
    reviews_count: 93,
    doodle: "Corporate Favorite",
    badge: "Corporate Favorite",
    material: "Matte Black Box with Gold Foil",
    description: "Tailored for CXOs and VIP clients: pebbled leather journal, brushed brass pen, specialty coffee tin, and roasted gourmet nuts with optional company logo foil-stamping.",
    show_on_home: 1
  },
  {
    id: 'prod_corp_2',
    name: "Welcome Aboard Employee Onboarding Box",
    cat_name: "Corporate Hampers",
    sub_cat_name: "Onboarding",
    price: 1899,
    old_price: 2499,
    image_url: "/assets/images/hamper-hero-1.jpg",
    rating: 4.8,
    reviews_count: 72,
    doodle: "Bulk Ready",
    badge: "Bulk Ready",
    material: "Custom Branded Rigid Box",
    description: "A warm welcome curation with an insulated matte tumbler, hardbound notebook, artisan cookies, and personalized welcome note.",
    show_on_home: 1
  },
  {
    id: 'prod_corp_3',
    name: "Boardroom Milestone Appreciation Hamper",
    cat_name: "Corporate Hampers",
    sub_cat_name: "Executive",
    price: 5499,
    old_price: 6999,
    image_url: "/assets/images/hamper-festive.jpg",
    rating: 4.9,
    reviews_count: 39,
    doodle: "Luxury Edition",
    badge: "Luxury Edition",
    material: "Heirloom Brass-Clasp Box",
    description: "An opulent corporate milestone hamper combining fine loose-leaf tea, gourmet confections, brass desk accents, and custom-monogrammed stationery.",
    show_on_home: 1
  },

  // ── WEDDING & TROUSSEAU ──
  {
    id: 'prod_wed_1',
    name: "Maison Ivory Trousseau & Champagne Hamper",
    cat_name: "Wedding & Trousseau",
    sub_cat_name: "Couple",
    price: 4999,
    old_price: 6299,
    image_url: "/assets/images/hamper-wedding.jpg",
    rating: 5.0,
    reviews_count: 68,
    doodle: "Wedding Special",
    badge: "Wedding Special",
    material: "Cream Linen Box & Silk Ribbon",
    description: "Curated for engagements and newlyweds: two cut-crystal flutes, artisanal French macarons, scented rose & oud candle, and preserved white florals.",
    show_on_home: 1
  },
  {
    id: 'prod_wed_2',
    name: "Bridesmaid Proposal Keepsake Box",
    cat_name: "Wedding & Trousseau",
    sub_cat_name: "Bridesmaid",
    price: 2499,
    old_price: 3199,
    image_url: "/assets/images/hamper-wellness.jpg",
    rating: 4.9,
    reviews_count: 55,
    doodle: "Bridesmaid Pick",
    badge: "Bridesmaid Pick",
    material: "Blush-Ivory Keepsake Box",
    description: "Includes silk scrunchie, botanical bath salts, mini soy candle, artisanal chocolate bar, and a custom calligraphy proposal card.",
    show_on_home: 1
  },

  // ── FESTIVE HAMPERS ──
  {
    id: 'prod_fest_1',
    name: "Royal Festive Dry-Fruit & Mithai Trunk",
    cat_name: "Festive Hampers",
    sub_cat_name: "Diwali, Christmas, Eid",
    price: 3299,
    old_price: 4199,
    image_url: "/assets/images/hamper-festive.jpg",
    rating: 5.0,
    reviews_count: 112,
    doodle: "Festive Hit",
    badge: "Festive Hit",
    material: "Gold-Accented Linen Trunk",
    description: "Glass jars of saffron-kissed almonds and cashews with brass lids, artisanal pistachio sweets, brass-lid candle, and dried citrus garnish.",
    show_on_home: 1
  },
  {
    id: 'prod_fest_2',
    name: "Winter Solstice Spiced Tea & Candle Box",
    cat_name: "Festive Hampers",
    sub_cat_name: "Diwali, Christmas, Eid",
    price: 2199,
    old_price: 2799,
    image_url: "/assets/images/hamper-hero-1.jpg",
    rating: 4.8,
    reviews_count: 44,
    doodle: "Limited Edition",
    badge: "Limited Edition",
    material: "Rigid Ribbed Gift Box",
    description: "Spiced cinnamon-orange loose tea, hand-poured cedarwood candle, and dark chocolate bark wrapped in festive gold foil.",
    show_on_home: 1
  },

  // ── WELLNESS & SPA ──
  {
    id: 'prod_well_1',
    name: "Serenity Botanical Spa & Linen Basket",
    cat_name: "Wellness & Spa",
    sub_cat_name: "Botanical",
    price: 2999,
    old_price: 3799,
    image_url: "/assets/images/hamper-wellness.jpg",
    rating: 4.9,
    reviews_count: 64,
    doodle: "Self-Care",
    badge: "Self-Care",
    material: "Handwoven Natural Seagrass Basket",
    description: "Waffle-weave organic linen towel, lavender essential oil dropper, Himalayan botanical bath salts, speckled ceramic mug, and chamomile tea.",
    show_on_home: 1
  },
  {
    id: 'prod_well_2',
    name: "Evening Unwind Aromatherapy Hamper",
    cat_name: "Wellness & Spa",
    sub_cat_name: "Self-Care",
    price: 2399,
    old_price: 2999,
    image_url: "/assets/images/hamper-wellness.jpg",
    rating: 4.8,
    reviews_count: 38,
    doodle: "Calming Edit",
    badge: "Calming Edit",
    material: "Sage Keepsake Box",
    description: "A restorative self-care hamper featuring eucalyptus pillow mist, soy massage candle, herbal infusion tin, and raw wildflower honey.",
    show_on_home: 1
  },

  // ── GOURMET & TEA ──
  {
    id: 'prod_tea_1',
    name: "High-Tea Artisanal Connoisseur Box",
    cat_name: "Gourmet & Tea",
    sub_cat_name: null,
    price: 2599,
    old_price: 3299,
    image_url: "/assets/images/hamper-hero-1.jpg",
    rating: 4.9,
    reviews_count: 52,
    doodle: "Gourmet",
    badge: "Gourmet",
    material: "Ivory Atelier Box",
    description: "First-flush Darjeeling tea, French butter shortbread, raspberry preserve, and brass tea infuser.",
    show_on_home: 1
  },

  // ── BABY & MILESTONE ──
  {
    id: 'prod_baby_1',
    name: "Little Heirloom Newborn Welcome Hamper",
    cat_name: "Baby & Milestone",
    sub_cat_name: null,
    price: 2899,
    old_price: 3599,
    image_url: "/assets/images/hamper-wedding.jpg",
    rating: 5.0,
    reviews_count: 41,
    doodle: "Newborn Gift",
    badge: "Newborn Gift",
    material: "Woven Linen Keepsake Trunk",
    description: "Organic muslin swaddle, beechwood rattle, gentle botanical baby balm, and keepsake milestone cards.",
    show_on_home: 1
  },

  // ── BESPOKE CURATIONS ──
  {
    id: 'prod_besp_1',
    name: "Build Your Own Bespoke Maison Hamper",
    cat_name: "Bespoke Curations",
    sub_cat_name: null,
    price: 1499,
    old_price: 1999,
    image_url: "/assets/images/hamper-hero-1.jpg",
    rating: 5.0,
    reviews_count: 109,
    doodle: "Customisable",
    badge: "Customisable",
    material: "Choice of Ivory, Noir, or Linen Box",
    description: "Start with our signature keepsake box and satin ribbon, then customize every gourmet treat, candle, and keepsake with our atelier concierge.",
    show_on_home: 1
  }
];

export const testimonialsData = [
  {
    id: 1,
    theme: "gold",
    quoteBg: "#faf3e8",
    quoteColor: "#b89352",
    badgeType: "gift",
    title: "Exquisite Unboxing Experience",
    text: "The L'Atelier Gold Ribbon Hamper we sent for our clients' anniversary was breathtaking. The packaging, satin ribbon, and truffles felt truly Parisian luxury.",
    author: "Aarav Mehta",
    role: "Luxury Wedding Planner",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 2,
    theme: "noir",
    quoteBg: "#f4ede1",
    quoteColor: "#1c1917",
    badgeType: "bag",
    title: "Flawless Corporate Gifting",
    text: "We ordered 120 Executive Noir Hampers with our gold-foiled company crest. Every box arrived on schedule and our leadership team was blown away.",
    author: "Nadia Kapoor",
    role: "Head of People & Culture",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 3,
    theme: "amber",
    quoteBg: "#fef3c7",
    quoteColor: "#9f793e",
    badgeType: "heart",
    title: "Memorable Trousseau Hampers",
    text: "Maison Du Hamper curated 40 bridesmaid and family welcome hampers for my sister's wedding. Every detail from the wax seal to the macarons was perfection.",
    author: "Rhea D'Souza",
    role: "Creative Director",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 4,
    theme: "gold",
    quoteBg: "#faf3e8",
    quoteColor: "#b89352",
    badgeType: "gift",
    title: "Royal Festive Presentation",
    text: "Ordered the Royal Festive Dry-Fruit & Mithai Trunks for Diwali gifting across Kerala. The brass-lid jars and saffron almonds looked heirloom-grade.",
    author: "Zayd Rahman",
    role: "Hospitality Entrepreneur",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 5,
    theme: "noir",
    quoteBg: "#f4ede1",
    quoteColor: "#1c1917",
    badgeType: "heart",
    title: "Thoughtful Spa & Wellness Edit",
    text: "Sent the Serenity Botanical Spa Basket to my mother on her 60th birthday. The waffle linen, bath salts, and ceramic mug felt deeply personal.",
    author: "Meera Nair",
    role: "Interior Architect",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80"
  },
  {
    id: 6,
    theme: "amber",
    quoteBg: "#fef3c7",
    quoteColor: "#9f793e",
    badgeType: "bag",
    title: "White-Glove Punctual Delivery",
    text: "Even on a tight 24-hour deadline in Kasaragod, Maison Du Hamper delivered our custom-curated anniversary box in spotless, ribbon-tied condition.",
    author: "Kabir Menon",
    role: "Private Banker",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=150&q=80"
  }
];

export const megaMenuData = {
  birthday: {
    title: "Celebration Hampers",
    sections: [
      {
        heading: "For Him",
        links: [
          { name: "Executive Noir Box", url: "/shop?cat=Corporate%20Hampers" },
          { name: "Espresso & Praline Edit", url: "/shop?cat=Signature%20Hampers" }
        ]
      },
      {
        heading: "For Her",
        links: [
          { name: "Botanical Spa Basket", url: "/shop?cat=Wellness%20%26%20Spa" },
          { name: "High-Tea Connoisseur", url: "/shop?cat=Gourmet%20%26%20Tea" }
        ]
      }
    ]
  },
  anniversary: {
    title: "Wedding & Anniversary",
    sections: [
      {
        heading: "Milestones",
        links: [
          { name: "Trousseau & Champagne", url: "/engagement-gifts" },
          { name: "Bridesmaid Keepsakes", url: "/shop?cat=Wedding%20%26%20Trousseau" }
        ]
      }
    ]
  }
};

export const dealsAndCollectionsData = {
  newCollection: [
    {
      id: 'prod_sig_1',
      name: "L'Atelier Gold Ribbon Hamper",
      cat_name: "Signature Hampers",
      price: 3499,
      old_price: 4499,
      rating: 5,
      reviews_count: 84,
      image_url: "/assets/images/hamper-hero-1.jpg"
    },
    {
      id: 'prod_well_1',
      name: "Serenity Botanical Spa Basket",
      cat_name: "Wellness & Spa",
      price: 2999,
      old_price: 3799,
      rating: 5,
      reviews_count: 64,
      image_url: "/assets/images/hamper-wellness.jpg"
    },
    {
      id: 'prod_wed_1',
      name: "Maison Ivory Trousseau Hamper",
      cat_name: "Wedding & Trousseau",
      price: 4999,
      old_price: 6299,
      rating: 5,
      reviews_count: 68,
      image_url: "/assets/images/hamper-wedding.jpg"
    }
  ],
  topRated: [
    {
      id: 'prod_corp_1',
      name: "Executive Noir Desk Hamper",
      cat_name: "Corporate Hampers",
      price: 4299,
      old_price: 5499,
      rating: 5,
      reviews_count: 93,
      image_url: "/assets/images/hamper-corporate.jpg"
    },
    {
      id: 'prod_fest_1',
      name: "Royal Festive Dry-Fruit Trunk",
      cat_name: "Festive Hampers",
      price: 3299,
      old_price: 4199,
      rating: 5,
      reviews_count: 112,
      image_url: "/assets/images/hamper-festive.jpg"
    },
    {
      id: 'prod_besp_1',
      name: "Build Your Own Bespoke Hamper",
      cat_name: "Bespoke Curations",
      price: 1499,
      old_price: 1999,
      rating: 5,
      reviews_count: 109,
      image_url: "/assets/images/hamper-hero-1.jpg"
    }
  ],
  bestSellers: [
    {
      id: 'prod_fest_1',
      name: "Royal Festive Dry-Fruit Trunk",
      cat_name: "Festive Hampers",
      price: 3299,
      old_price: 4199,
      rating: 5,
      reviews_count: 112,
      image_url: "/assets/images/hamper-festive.jpg"
    },
    {
      id: 'prod_sig_1',
      name: "L'Atelier Gold Ribbon Hamper",
      cat_name: "Signature Hampers",
      price: 3499,
      old_price: 4499,
      rating: 5,
      reviews_count: 84,
      image_url: "/assets/images/hamper-hero-1.jpg"
    },
    {
      id: 'prod_corp_1',
      name: "Executive Noir Desk Hamper",
      cat_name: "Corporate Hampers",
      price: 4299,
      old_price: 5499,
      rating: 5,
      reviews_count: 93,
      image_url: "/assets/images/hamper-corporate.jpg"
    }
  ]
};
