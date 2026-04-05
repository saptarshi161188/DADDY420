import { useEffect, useRef } from 'react';

export default function Home() {
  const pinRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Custom cursor only on desktop (pointer: fine means precise pointing device like mouse)
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const pin = pinRef.current;
    if (!pin) return;

    let tx = -100, ty = -100, px = -100, py = -100;

    const handleMouseMove = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const loop = () => {
      px += (tx - px) * 0.38;
      py += (ty - py) * 0.38;
      pin.style.left = `${Math.round(px - 6.5)}px`;
      pin.style.top = `${Math.round(py - 15)}px`;
      requestAnimationFrame(loop);
    };

    loop();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <>
      {/* Custom Cursor */}
      <div id="pin" ref={pinRef}>
        <svg viewBox="0 0 13 17" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M6.5 0C2.91 0 0 2.91 0 6.5C0 11.13 6.5 17 6.5 17C6.5 17 13 11.13 13 6.5C13 2.91 10.09 0 6.5 0ZM6.5 8.81C5.23 8.81 4.19 7.77 4.19 6.5C4.19 5.23 5.23 4.19 6.5 4.19C7.77 4.19 8.81 5.23 8.81 6.5C8.81 7.77 7.77 8.81 6.5 8.81Z"
            fill="var(--lime)"
          />
        </svg>
      </div>

      {/* Background */}
      <div id="bg">
        <div className="grain"></div>
      </div>

      {/* Main Scene */}
      <div id="scene">
        <h1 className="title">
          <span className="title-line">Unlock</span>
          <span className="title-line">Bangkok</span>
        </h1>

        <p className="tagline">
          <span className="neon-text">The weedmap of Bangkok</span>
        </p>
        <p className="subtitle">
          <span className="neon-text">1000+</span> cannabis stores Tested. Rated. Ruthlessly Curated
        </p>

        <div className="cta-group">
          <div className="qr-wrapper">
            <div className="qr-box">
              <svg viewBox="0 0 29 29" className="qr-svg">
                <rect fill="var(--lime)" width="29" height="29" />
                <path
                  fill="var(--bg)"
                  d="M0,0h7v7h-7ZM1,1v5h5v-5ZM2,2h3v3h-3ZM8,0h1v1h1v-1h1v1h1v1h1v1h-1v1h-2v-2h-1v2h-1v1h-1v-1h-1v-1h1v-1h1v-1h1ZM11,1h1v1h-1ZM14,0h1v2h1v-1h1v-1h3v1h-1v1h-1v1h1v1h-1v1h1v2h-1v-1h-1v-1h-1v1h-2v-1h1v-2h-1v-1h1ZM17,1h1v1h-1ZM15,2h1v1h-1ZM21,1h1v1h1v1h-1v1h-1v1h1v1h-1v1h-1v-2h-1v1h-1v-1h1v-1h-1v-2h2v1h1ZM24,1h1v1h-1ZM11,3h2v1h-2ZM25,3h3v1h-3ZM0,4h1v3h-1ZM6,4h1v3h-1ZM13,5h1v1h-1ZM27,5h1v2h-1ZM1,6h1v1h-1ZM5,6h1v1h-1ZM9,6h2v1h-2ZM0,8h7v7h-7ZM1,9v5h5v-5ZM2,10h3v3h-3ZM21,8h7v7h-7ZM22,9v5h5v-5ZM23,10h3v3h-3ZM8,8h1v1h-1v1h-1v1h1v1h-1v2h1v1h-1v1h1v1h-1v1h-1v-1h-1v1h-1v-1h1v-1h-1v-1h1v-1h-1v-1h1v-1h-1v-2h1v1h1v-1h1v-1h1ZM10,8h2v2h-1v-1h-1ZM13,8h2v1h1v-1h1v2h-1v-1h-1v1h-1v1h-1v1h1v1h-2v-1h1v-2h-1v1h-1v-1h1v-1h1ZM17,9h1v2h-1v1h-1v-2h1ZM19,9h1v2h-1ZM11,10h1v1h-1ZM14,11h1v1h-1ZM20,11h1v2h-1v-1h-1v-1ZM16,12h1v1h-1ZM12,13h1v1h-1ZM18,13h2v1h1v1h-3ZM10,14h1v2h-2v-1h1ZM15,14h1v1h-1ZM0,15h1v1h1v1h-1v2h-1ZM3,15h3v1h1v1h-1v2h1v1h-1v1h-1v-1h-1v-1h1v-1h-1v-1h-1v1h-1v-2h1ZM6,16h1v1h-1ZM1,17h1v1h-1ZM12,17h1v1h-1v1h1v1h-1v1h-1v-3h-1v-1ZM14,17h2v1h-2ZM17,17h2v2h-1v-1h-1ZM25,17h3v1h-1v1h-1v-1h-1ZM21,18h1v1h-1ZM23,18h1v2h-1ZM0,19h1v2h-1ZM6,19h1v1h1v1h-2ZM24,19h1v1h-1ZM26,19h1v1h1v1h-1v1h-1v1h1v2h-1v2h1v-1h1v2h-2v-2h-1v2h-1v-1h1v-2h-1v-1h-1v-1h1v-2h1v-1h1ZM20,20h2v1h-2ZM10,21h1v1h1v-1h2v1h1v1h-1v1h-1v-1h-1v1h-1v1h-1v-1h1v-1h-1ZM24,21h1v1h-1ZM0,22h7v7h-7ZM17,22h2v1h-1v1h-1ZM21,22h2v1h-2ZM1,23v5h5v-5ZM2,24h3v3h-3ZM16,23h1v2h-1ZM20,23h1v3h-1ZM22,24h1v1h-1ZM8,25h3v1h-1v1h-1v-1h-1ZM14,25h1v1h-1ZM23,25h1v1h-1ZM15,26h1v2h-1ZM21,26h2v1h-1v1h-1ZM9,27h1v1h1v1h-1v-1h-1ZM12,27h2v1h-2ZM17,27h2v1h-2ZM24,27h1v1h-1Z"
                />
              </svg>
            </div>
            <p className="qr-label">Scan to Download</p>
          </div>

          <div className="store-buttons">
            <a
              href="https://apps.apple.com/app/daddy420"
              target="_blank"
              rel="noopener noreferrer"
              className="store-btn"
            >
              <svg viewBox="0 0 120 40" className="store-badge">
                <rect width="120" height="40" rx="5" fill="var(--bg)" stroke="var(--lime)" strokeWidth="1" />
                <text x="60" y="25" textAnchor="middle" fill="var(--text)" fontSize="14" fontWeight="500">
                  App Store
                </text>
              </svg>
            </a>

            <a
              href="https://play.google.com/store/apps/details?id=com.daddy420"
              target="_blank"
              rel="noopener noreferrer"
              className="store-btn"
            >
              <svg viewBox="0 0 120 40" className="store-badge">
                <rect width="120" height="40" rx="5" fill="var(--bg)" stroke="var(--lime)" strokeWidth="1" />
                <text x="60" y="25" textAnchor="middle" fill="var(--text)" fontSize="14" fontWeight="500">
                  Google Play
                </text>
              </svg>
            </a>
          </div>
        </div>

        <footer className="footer">
          <a href="/privacy" className="privacy-link">Privacy Policy</a>
          <p className="copyright">© 2026 Daddy 420</p>
        </footer>
      </div>

      {/* Desktop Logo Background */}
      <div className="logo-bg">
        <img src="/Daddy420_Logo_Transparent.png" alt="Daddy 420 Logo" className="logo-image" />
      </div>
    </>
  );
}
