import React, { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <>
      <header
        className={`navbar ${isScrolled ? 'navbar--scrolled' : ''}`}
        role="banner"
      >
        <div className="container navbar__inner">
          <a
            href="#home"
            className="navbar__brand"
            aria-label={`${SITE_CONFIG.brandWordmark} — ${SITE_CONFIG.tagline}`}
            onClick={handleNavClick}
          >
            <span className="navbar__wordmark">{SITE_CONFIG.brandWordmark}</span>
            <span className="navbar__tagline">{SITE_CONFIG.tagline}</span>
          </a>

          <nav className="navbar__links" aria-label="Primary Navigation">
            {SITE_CONFIG.navigation.map((item) => (
              <a key={item.href} href={item.href} className="navbar__link">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="navbar__actions">
            <a href="#menu" className="btn btn--primary navbar__cta">
              Explore Menu
            </a>
          </div>

          <button
            type="button"
            className="navbar__toggle"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <X size={20} strokeWidth={1.8} aria-hidden="true" />
            ) : (
              <Menu size={20} strokeWidth={1.8} aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      <div
        id="mobile-navigation-drawer"
        className={`mobile-drawer ${mobileOpen ? 'mobile-drawer--open' : ''}`}
        aria-hidden={!mobileOpen}
      >
        <nav aria-label="Mobile Navigation">
          <ul className="mobile-drawer__list">
            {SITE_CONFIG.navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="mobile-drawer__link"
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={handleNavClick}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight size={18} strokeWidth={1.6} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mobile-drawer__footer">
          <a
            href="#menu"
            className="btn btn--primary"
            tabIndex={mobileOpen ? 0 : -1}
            onClick={handleNavClick}
          >
            Explore Menu
          </a>
          <p className="mobile-drawer__meta">
            {SITE_CONFIG.location.areaShort} &middot;{' '}
            <a
              href={SITE_CONFIG.contact.phoneHref}
              tabIndex={mobileOpen ? 0 : -1}
            >
              {SITE_CONFIG.contact.phoneDisplay}
            </a>
          </p>
        </div>
      </div>
    </>
  );
}
