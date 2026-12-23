import React, { useState, useEffect } from 'react';
import './Preloader.css';

export default function Preloader({ onComplete = () => {} }) {
  const [phase, setPhase] = useState('loading'); // 'loading' | 'revealing' | 'done'

  useEffect(() => {
    const revealTimer = setTimeout(() => {
      setPhase('revealing');
      const headerLogo = document.getElementById('headerMainLogo');
      if (headerLogo) {
        headerLogo.classList.add('header-logo-revealed');
      }
    }, 1850);

    const doneTimer = setTimeout(() => {
      setPhase('done');
      if (onComplete) onComplete();
    }, 2500);

    return () => {
      clearTimeout(revealTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  if (phase === 'done') return null;

  return (
    <div
      className={`atelier-preloader ${phase === 'revealing' ? 'is-revealing' : ''}`}
      aria-label="Loading Maison Du Hamper"
    >
      {/* Top & Bottom Split Reveal Curtains */}
      <div className="atelier-curtain atelier-curtain-top"></div>
      <div className="atelier-curtain atelier-curtain-bottom"></div>

      {/* Custom Brand Video Preloader */}
      <div className="atelier-preloader-center">
        <div className="atelier-video-wrap">
          <video
            src="/assets/video/maison-preloader.mp4"
            autoPlay
            muted
            playsInline
            loop
            className="atelier-preloader-video"
          />
        </div>
      </div>
    </div>
  );
}
