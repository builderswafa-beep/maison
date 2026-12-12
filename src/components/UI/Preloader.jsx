import React, { useState, useEffect } from 'react';
import './Preloader.css';
import logoImg from '../../assets/maison-du-hamper-logo.png';

export default function Preloader({ onComplete = () => {} }) {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState('loading'); // 'loading' | 'revealing' | 'done'

  useEffect(() => {
    const safetyTimer = setTimeout(() => {
      setPhase('done');
      if (onComplete) onComplete();
    }, 2000);

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        const step = Math.floor(Math.random() * 18) + 14;
        const next = prev + step;
        return next > 100 ? 100 : next;
      });
    }, 85);

    return () => {
      clearInterval(interval);
      clearTimeout(safetyTimer);
    };
  }, [onComplete]);

  useEffect(() => {
    if (progress === 100 && phase === 'loading') {
      const revealTimer = setTimeout(() => {
        setPhase('revealing');
        const headerLogo = document.getElementById('headerMainLogo');
        if (headerLogo) {
          headerLogo.classList.add('header-logo-revealed');
        }
      }, 220);

      const doneTimer = setTimeout(() => {
        setPhase('done');
        if (onComplete) onComplete();
      }, 880);

      return () => {
        clearTimeout(revealTimer);
        clearTimeout(doneTimer);
      };
    }
  }, [progress, phase, onComplete]);

  if (phase === 'done') return null;

  return (
    <div
      className={`atelier-preloader ${phase === 'revealing' ? 'is-revealing' : ''}`}
      aria-label="Loading Maison Du Hamper"
    >
      {/* Top & Bottom Split Reveal Curtains */}
      <div className="atelier-curtain atelier-curtain-top"></div>
      <div className="atelier-curtain atelier-curtain-bottom"></div>

      {/* Center Monogram & Hairline Progress Stage */}
      <div className="atelier-preloader-center">
        <div className="atelier-seal-wrap">
          <span className="atelier-seal-ring ring-outer"></span>
          <span className="atelier-seal-ring ring-inner"></span>
          <div className="atelier-seal-core">
            <img
              src={logoImg}
              alt="Maison Du Hamper"
              className="atelier-seal-logo"
            />
          </div>
        </div>

        <div className="atelier-brand-caption">
          <span className="atelier-brand-name">MAISON DU HAMPER</span>
          <span className="atelier-brand-sub">CURATING LUXURY HAMPERS</span>
        </div>

        <div className="atelier-progress-wrap">
          <div className="atelier-progress-track">
            <div
              className="atelier-progress-fill"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <span className="atelier-progress-pct">{progress}%</span>
        </div>
      </div>
    </div>
  );
}
