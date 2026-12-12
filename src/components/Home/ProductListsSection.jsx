import React, { useState } from 'react';
import { dealsAndCollectionsData } from '../../data/mockData';

export default function ProductListsSection({
  content,
  newCollection = [],
  topRated = [],
  bestSellers = [],
  onProductClick = () => {},
  onNavigate = () => {},
}) {
  const col1Title = content?.col1Title || 'New Arrivals';
  const col1Sub = content?.col1Sub || 'Fresh designs just for you';
  const col2Title = content?.col2Title || 'Top Rated';
  const col2Sub = content?.col2Sub || "Customer's favourite picks";
  const col3Title = content?.col3Title || 'Best Sellers';
  const col3Sub = content?.col3Sub || 'Most loved gifts';

  const [openBoxId, setOpenBoxId] = useState(null);

  const listNew =
    newCollection && newCollection.length > 0
      ? newCollection
      : dealsAndCollectionsData.newCollection;
  const listTop =
    topRated && topRated.length > 0
      ? topRated
      : dealsAndCollectionsData.topRated;
  const listBest =
    bestSellers && bestSellers.length > 0
      ? bestSellers
      : dealsAndCollectionsData.bestSellers;

  const arches = [
    {
      id: 'new',
      title: col1Title,
      subtitle: col1Sub,
      icon: 'fa-solid fa-gift',
      variant: 'ivory',
      closedImg: '/assets/images/box-ivory-closed.png',
      openImg: '/assets/images/box-ivory-open.png',
      link: '/shop?sort=newest',
      products: listNew.slice(0, 4),
    },
    {
      id: 'top',
      title: col2Title,
      subtitle: col2Sub,
      icon: 'fa-solid fa-award',
      variant: 'emerald',
      closedImg: '/assets/images/box-noir-closed.png',
      openImg: '/assets/images/box-noir-open.png',
      link: '/shop?sort=rating',
      products: listTop.slice(0, 3),
    },
    {
      id: 'best',
      title: col3Title,
      subtitle: col3Sub,
      icon: 'fa-solid fa-crown',
      variant: 'ivory',
      closedImg: '/assets/images/box-ivory-closed.png',
      openImg: '/assets/images/box-ivory-open.png',
      link: '/shop?sort=popular',
      products: listBest.slice(0, 3),
    },
  ];

  return (
    <section className="deals-collections-section dc-arch-section">
      <div className="deals-bg-glow glow-1"></div>
      <div className="deals-bg-glow glow-2"></div>

      <div className="container deals-container">
        {/* Section Header */}
        <div className="dc-arch-header">
          <div className="dc-arch-eyebrow-row">
            <span className="dc-arch-line"></span>
            <span className="dc-arch-eyebrow">SPECIAL OFFERS</span>
            <span className="dc-arch-line"></span>
          </div>
          <h2 className="dc-arch-title">
            Deals &amp; <span>Collections</span>
          </h2>
          <p className="dc-arch-subtitle">
            Discover our latest arrivals, top-rated favourites and best-selling gifts in one place.
          </p>
        </div>

        {/* 3 Arched Pedestals with Hover-to-Open 3D Gift Boxes */}
        <div className="dc-arches-grid">
          {arches.map((arch) => {
            const isOpen = openBoxId === arch.id;
            return (
              <div
                key={arch.id}
                className={`dc-arch-col dc-arch-${arch.variant} ${isOpen ? 'is-box-open' : ''}`}
                onMouseEnter={() => setOpenBoxId(arch.id)}
                onMouseLeave={() => setOpenBoxId(null)}
              >
                {/* Arched Backdrop */}
                <div className="dc-arch-backdrop">
                  <div className="dc-arch-top-badge">
                    <i className={arch.icon}></i>
                  </div>

                  <h3 className="dc-arch-col-title">{arch.title}</h3>
                  <p className="dc-arch-col-sub">{arch.subtitle}</p>

                  <button
                    type="button"
                    className="dc-arch-view-btn"
                    onClick={() => onNavigate(arch.link)}
                  >
                    View All <i className="fa-solid fa-arrow-right"></i>
                  </button>

                  {/* Photorealistic Hover-to-Open Gift Box Stage */}
                  <div
                    className="dc-photo-box-stage"
                    onClick={() => setOpenBoxId(isOpen ? null : arch.id)}
                    title="Hover or tap to open hamper box"
                  >
                    <img
                      src={arch.closedImg}
                      alt={`${arch.title} Closed Luxury Hamper`}
                      className="dc-box-photo dc-box-photo-closed"
                    />
                    <img
                      src={arch.openImg}
                      alt={`${arch.title} Open Luxury Hamper`}
                      className="dc-box-photo dc-box-photo-open"
                    />
                  </div>
                </div>

                {/* Marble Plinth with Product Thumbnails */}
                <div className="dc-marble-plinth">
                  <div className="dc-plinth-thumbs">
                    {arch.products.map((prod) => (
                      <button
                        key={prod.id}
                        type="button"
                        className="dc-plinth-thumb-btn"
                        onClick={() => onProductClick(prod)}
                        title={`${prod.name} — ₹${prod.price}`}
                      >
                        <img
                          src={prod.image_url}
                          alt={prod.name}
                          loading="lazy"
                        />
                        <span className="dc-thumb-price">₹{prod.price}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
