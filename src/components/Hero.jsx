import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { WhatsAppButton } from './WhatsAppButton';

export default function Hero({ onOpenWhatsAppPlaceholder }) {
  return (
    <section id="home" className="hero" aria-label="Welcome to Rampally Hi Street">
      <div className="hero__media" aria-hidden="true">
        <img
          src={`${import.meta.env.BASE_URL}assets/hero-dining.jpg`}
          alt=""
          className="hero__img"
          fetchPriority="high"
        />
        <div className="hero__overlay" />
      </div>

      <div className="container">
        <div className="hero__content">
          <div className="hero__meta-row">
            <span className="hero__location">
              <MapPin size={14} strokeWidth={2} aria-hidden="true" />
              NAGARAM, HYDERABAD
            </span>
            <span className="hero__brand-pill">{SITE_CONFIG.brandWordmark}</span>
          </div>

          <h1 className="hero__title">
            GOOD FOOD.{' '}
            <span className="hero__title-accent">GREAT COMPANY.</span>{' '}
            UNFORGETTABLE MOMENTS.
          </h1>

          <p className="hero__subtitle">
            Discover a place where delicious food, warm hospitality and memorable
            moments come together.
          </p>

          <div className="hero__cta-group">
            <a href="#menu" className="btn btn--primary">
              EXPLORE OUR MENU
              <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
            </a>

            <a href="#contact" className="btn btn--outline-light">
              FIND OUR LOCATION
            </a>

            <WhatsAppButton
              variant="outline"
              onPlaceholderClick={onOpenWhatsAppPlaceholder}
            />
          </div>

          <div className="hero__bottom-strip">
            <div className="hero__bottom-item">
              <strong>{SITE_CONFIG.tagline}</strong> &mdash; Families, Friends &amp; Group Dining
            </div>
            <div className="hero__bottom-item">
              <strong>Address:</strong> Sy.No.30, Rampally X Road, Opposite Union Bank
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
