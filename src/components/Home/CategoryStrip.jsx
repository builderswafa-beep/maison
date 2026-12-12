import React from 'react';
import './CategoryStrip.css';

export default function CategoryStrip({ onCategoryClick = () => {}, onNavigate = () => {} }) {
  const items = [
    {
      id: 'signature-hampers',
      name: 'Signature\nHampers',
      image: '/assets/images/hamper-hero-1.jpg',
      catId: 1,
      popular: false,
    },
    {
      id: 'corporate-hampers',
      name: 'Corporate\nHampers',
      image: '/assets/images/hamper-corporate.jpg',
      catId: 2,
      popular: false,
    },
    {
      id: 'wedding-trousseau',
      name: 'Wedding &\nTrousseau',
      image: '/assets/images/hamper-wedding.jpg',
      catId: 3,
      popular: false,
    },
    {
      id: 'festive-hampers',
      name: 'Festive\nHampers',
      image: '/assets/images/hamper-festive.jpg',
      catId: 4,
      popular: true,
    },
    {
      id: 'wellness-spa',
      name: 'Wellness\n& Spa',
      image: '/assets/images/hamper-wellness.jpg',
      catId: 5,
      popular: false,
    },
    {
      id: 'gourmet-tea',
      name: 'Gourmet\n& Tea',
      image: '/assets/images/hamper-hero-1.jpg',
      catId: 6,
      popular: false,
    },
    {
      id: 'baby-milestone',
      name: 'Baby &\nMilestone',
      image: '/assets/images/hamper-wedding.jpg',
      catId: 7,
      popular: false,
    },
    {
      id: 'all-categories',
      name: 'All Collections',
      isAppGrid: true,
      url: '/shop',
      popular: false,
    },
  ];

  const handleClick = (item) => {
    if (item.url) {
      onNavigate(item.url);
    } else {
      onCategoryClick({ id: item.catId, name: item.name });
    }
  };

  return (
    <section className="category-strip-section">
      <div className="container">
        <div className="category-strip-card">
          {items.map((item) => (
            <div
              key={item.id}
              className={`category-strip-item ${item.popular ? 'is-popular-card' : ''}`}
              onClick={() => handleClick(item)}
            >
              {/* Popular Badge */}
              {item.popular && (
                <div className="strip-popular-badge">
                  <i className="fa-solid fa-fire"></i>
                  <span>Popular</span>
                </div>
              )}

              {/* Circle Bubble Image / Visual */}
              <div className="strip-circle-wrapper" style={{ overflow: 'hidden', padding: item.isAppGrid ? undefined : 0 }}>
                {item.isAppGrid ? (
                  <div className="strip-app-grid-icon">
                    <span className="app-tile tile-purple"></span>
                    <span className="app-tile tile-pink"></span>
                    <span className="app-tile tile-blue"></span>
                    <span className="app-tile tile-magenta"></span>
                  </div>
                ) : (
                  <img
                    src={item.image}
                    alt={item.name.replace('\n', ' ')}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      borderRadius: '50%',
                      display: 'block',
                    }}
                  />
                )}
              </div>

              {/* Title */}
              <h4 className="strip-item-title">
                {item.name.split('\n').map((line, i) => (
                  <React.Fragment key={i}>
                    {line}
                    {i !== item.name.split('\n').length - 1 && <br />}
                  </React.Fragment>
                ))}
              </h4>

              {/* Arrow Button */}
              <button
                type="button"
                className={`strip-arrow-action ${item.popular ? 'popular-arrow' : ''}`}
                aria-label={`Browse ${item.name}`}
              >
                <i className="fa-solid fa-arrow-right"></i>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
