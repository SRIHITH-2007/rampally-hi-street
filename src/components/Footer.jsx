import React from 'react';
import { Instagram, MapPin, Phone } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { WhatsAppButton } from './WhatsAppButton';

export default function Footer({ onOpenWhatsAppPlaceholder }) {
  const hasInstagram =
    typeof SITE_CONFIG.social.instagramUrl === 'string' &&
    SITE_CONFIG.social.instagramUrl.startsWith('https://');

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer__grid">
          <div>
            <div className="footer__wordmark">{SITE_CONFIG.brandWordmark}</div>
            <div className="footer__tagline">{SITE_CONFIG.tagline}</div>
            <p className="footer__desc">{SITE_CONFIG.shortDescription}</p>
          </div>

          <div>
            <h2 className="footer__heading">Explore</h2>
            <nav className="footer__nav" aria-label="Footer Navigation">
              {SITE_CONFIG.navigation.map((item) => (
                <a key={item.href} href={item.href} className="footer__link">
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h2 className="footer__heading">Visit &amp; Order</h2>
            <div className="footer__contact-list">
              <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'flex-start' }}>
                <MapPin
                  size={16}
                  strokeWidth={1.8}
                  style={{ color: 'var(--gold)', flexShrink: 0, marginTop: '0.25rem' }}
                  aria-hidden="true"
                />
                <span>{SITE_CONFIG.location.fullAddress}</span>
              </div>

              <div style={{ display: 'flex', gap: '0.6rem', alignItems: 'center' }}>
                <Phone
                  size={16}
                  strokeWidth={1.8}
                  style={{ color: 'var(--gold)', flexShrink: 0 }}
                  aria-hidden="true"
                />
                <a href={SITE_CONFIG.contact.phoneHref} className="footer__link">
                  {SITE_CONFIG.contact.phoneDisplay}
                </a>
              </div>
            </div>

            <div className="footer__cta-row">
              <WhatsAppButton
                variant="primary"
                onPlaceholderClick={onOpenWhatsAppPlaceholder}
              />

              {hasInstagram && (
                <a
                  href={SITE_CONFIG.social.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--outline-light"
                  aria-label="Follow Rampally Hi Street on Instagram"
                >
                  <Instagram size={16} strokeWidth={1.8} aria-hidden="true" />
                  Instagram
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <span>
            &copy; {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandName}. All
            rights reserved.
          </span>
          <span>
            {SITE_CONFIG.location.areaShort} &middot; {SITE_CONFIG.tagline}
          </span>
        </div>
      </div>
    </footer>
  );
}
