import React from 'react';
import './CategoryStrip.css';

export default function CategoryStrip({ onCategoryClick = () => {} }) {
  const items = [
    {
      id: 'signature-hampers',
      name: 'Signature Hampers',
      image: '/assets/images/strip-signature.png',
      catId: 1,
    },
    {
      id: 'corporate-hampers',
      name: 'Corporate Hampers',
      image: '/assets/images/strip-corporate.png',
      catId: 2,
    },
    {
      id: 'wedding-trousseau',
      name: 'Wedding & Trousseau',
      image: '/assets/images/strip-wedding.png',
      catId: 3,
    },
    {
      id: 'festive-hampers',
      name: 'Festive Hampers',
      image: '/assets/images/strip-festive.png',
      catId: 4,
    },
    {
      id: 'wellness-spa',
      name: 'Wellness & Spa',
      image: '/assets/images/strip-wellness.png',
      catId: 5,
    },
  ];

  return (
    <section className="category-strip-section">
      <div className="container">
        <div className="category-strip-card strip-editorial-parchment">
          {/* Flowing Champagne-Gold Ribbon SVG animated from start to end */}
          <svg
            className="strip-gold-ribbon-svg"
            viewBox="0 0 1200 120"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {/* Subtle base ribbon thread */}
            <path
              d="M0,78 C90,18 175,112 275,65 C375,18 460,115 570,58 C680,4 765,112 875,62 C985,12 1085,108 1200,52"
              stroke="#0b4f54"
              strokeOpacity="0.28"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            {/* Animated flowing gold ribbon from start to end */}
            <path
              className="strip-gold-ribbon-flow"
              d="M0,78 C90,18 175,112 275,65 C375,18 460,115 570,58 C680,4 765,112 875,62 C985,12 1085,108 1200,52"
              pathLength="100"
              stroke="url(#stripGoldGrad)"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="stripGoldGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0b4f54" stopOpacity="0.4" />
                <stop offset="35%" stopColor="#0b4f54" stopOpacity="0.95" />
                <stop offset="65%" stopColor="#0b4f54" stopOpacity="1" />
                <stop offset="100%" stopColor="#0b4f54" stopOpacity="0.6" />
              </linearGradient>
            </defs>
          </svg>

          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              className="category-strip-item strip-illustrated-item"
              onClick={() => onCategoryClick({ id: item.catId, name: item.name })}
            >
              <div className="strip-illustrated-media">
                <img
                  src={item.image}
                  alt={item.name}
                  className="strip-illustrated-img"
                />
              </div>
              <h4 className="strip-illustrated-title">{item.name}</h4>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
