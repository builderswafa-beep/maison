import { useEffect } from 'react';

const REVEAL_SELECTORS = [
  '.hero-quick-card',
  '.category-strip-item',
  '.featured-categories-header',
  '.premium-category-card',
  '.occasion-banner-card',
  '.deals-header',
  '.prod-card',
  '.weekend-discount-banner',
  '.why-choose-header',
  '.why-feature-card',
  '.corporate-bulk-banner',
  '.dc-arch-header',
  '.dc-arch-col',
  '.testimonials-header',
  '.testimonial-card',
  '.footer-express-banner',
  '.footer-top-card',
  '.contact-channel-pill',
  '.about-highlight-card',
].join(', ');

export default function ScrollReveal() {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const revealVisibleInViewport = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight || 900;
      document.querySelectorAll('.sr-reveal:not(.sr-visible)').forEach((el) => {
        const rect = el.getBoundingClientRect();
        // Reveal if in viewport, within 140px below, or already scrolled above
        if (rect.top <= vh + 140) {
          el.classList.add('sr-visible');
        }
      });
    };

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('sr-visible');
            io.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0,
        rootMargin: '140px 0px 140px 0px',
      }
    );

    const registerElements = () => {
      const nodes = document.querySelectorAll(REVEAL_SELECTORS);
      nodes.forEach((el) => {
        if (el.dataset.srBound === '1') return;
        el.dataset.srBound = '1';

        if (prefersReduced) {
          el.classList.add('sr-visible');
          return;
        }

        const parent = el.parentElement;
        if (parent) {
          const siblings = Array.from(parent.children).filter((c) =>
            c.matches(REVEAL_SELECTORS)
          );
          const idx = siblings.indexOf(el);
          if (idx >= 0) {
            el.style.setProperty('--sr-delay', `${Math.min(idx * 65, 360)}ms`);
          }
        }

        el.classList.add('sr-reveal');

        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight || 900;
        if (rect.top <= vh + 100) {
          requestAnimationFrame(() => {
            el.classList.add('sr-visible');
          });
        } else {
          io.observe(el);
        }
      });
    };

    registerElements();

    const onScroll = () => {
      revealVisibleInViewport();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    const mo = new MutationObserver(() => {
      registerElements();
      revealVisibleInViewport();
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return null;
}
