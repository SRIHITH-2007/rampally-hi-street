import React from 'react';
import { ExternalLink } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import { SITE_CONFIG } from '../data/siteConfig';

export default function Testimonials() {
  const [ref, isVisible] = useReveal();

  return (
    <section
      id="reviews"
      ref={ref}
      className={`section section--charcoal reveal ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="testimonials-heading"
    >
      <div className="container">
        <div className="testimonials-box">
          <div>
            <span className="eyebrow">Guest Impressions</span>
            <h2 id="testimonials-heading" className="testimonials-box__title">
              DISCOVER WHAT GUESTS SHARE ON GOOGLE.
            </h2>
            <p className="testimonials-box__text">
              We believe in genuine feedback from real diners. Explore{' '}
              {SITE_CONFIG.brandName}&apos;s Google listing for directions, guest
              photos, and authentic reviews from visitors in Nagaram and across
              Hyderabad.
            </p>
            <p className="testimonials-box__note">
              Verified guest testimonials can be featured here once approved by
              the restaurant owner.
            </p>
          </div>

          <div>
            <a
              href={SITE_CONFIG.location.googleListingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline-light"
            >
              View Google Listing
              <ExternalLink size={16} strokeWidth={1.8} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
