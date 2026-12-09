import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import { SIGNATURE_DISHES } from '../data/menuData';

export default function SignatureDishes() {
  const [ref, isVisible] = useReveal();

  return (
    <section
      id="signature-dishes"
      ref={ref}
      className={`section section--warm-black reveal ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="signature-heading"
    >
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="eyebrow">Culinary Highlights</span>
            <h2 id="signature-heading" className="section-heading">
              MADE TO MAKE YOU CRAVE MORE.
            </h2>
          </div>

          <a href="#menu" className="btn btn--outline-light">
            View Full Menu
            <ArrowRight size={16} strokeWidth={1.8} aria-hidden="true" />
          </a>
        </div>

        <div className="signature-grid">
          {SIGNATURE_DISHES.map((dish) => (
            <article key={dish.id} className="signature-card">
              <div className="signature-card__media">
                <img
                  src={dish.image}
                  alt={dish.alt}
                  className="signature-card__img"
                  style={{ objectPosition: dish.imagePosition || 'center center' }}
                  loading="lazy"
                />
              </div>

              <div className="signature-card__body">
                <span className="signature-card__cat">{dish.category}</span>
                <h3 className="signature-card__title">{dish.title}</h3>
                <p className="signature-card__desc">{dish.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="provisional-note" role="note">
          <span>
            Sample dish showcase presented for concept preview — final dish
            selection and pricing will be confirmed with Rampally Hi Street.
          </span>
          <a href="#menu" className="btn btn--ghost-gold">
            Explore Categories
          </a>
        </div>
      </div>
    </section>
  );
}
