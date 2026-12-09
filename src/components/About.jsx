import React from 'react';
import { useReveal } from '../hooks/useReveal';
import { SITE_CONFIG } from '../data/siteConfig';

export default function About() {
  const [ref, isVisible] = useReveal();

  return (
    <section
      id="about"
      ref={ref}
      className={`section section--ivory reveal ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="about-heading"
    >
      <div className="container">
        <div className="about-grid">
          <div className="about-media">
            <figure className="about-media__frame">
              <img
                src={`${import.meta.env.BASE_URL}assets/about-hospitality.jpg`}
                alt="Friends and family sharing fresh naan, aromatic biryani, and Indian curries around a warmly lit table"
                className="about-media__img"
                loading="lazy"
              />
            </figure>
          </div>

          <div className="about-content">
            <span className="eyebrow">{SITE_CONFIG.tagline}</span>
            <h2 id="about-heading" className="section-heading">
              MORE THAN JUST A MEAL.
            </h2>

            <div className="about-content__body">
              <p>
                At {SITE_CONFIG.brandName}, dining is shaped around a simple idea:
                good food tastes even better when the table is full. Whether it
                is a relaxed weeknight dinner with family, an evening catch-up with
                friends, or a weekend celebration, every plate is meant to bring
                people closer.
              </p>
              <p>
                From comforting Indian classics and smoky tandoor favourites to
                crowd-pleasing Indo-Chinese plates, our kitchen celebrates
                generous flavours served with attentive, unhurried hospitality.
              </p>
            </div>

            <div className="about-pillars">
              <div>
                <h3 className="about-pillar__title">Eat</h3>
                <p className="about-pillar__text">
                  Flavour-forward dishes crafted across beloved regional and
                  contemporary favourites.
                </p>
              </div>
              <div>
                <h3 className="about-pillar__title">Meet</h3>
                <p className="about-pillar__text">
                  A welcoming neighbourhood setting in Nagaram for families,
                  friends, and groups.
                </p>
              </div>
              <div>
                <h3 className="about-pillar__title">Enjoy</h3>
                <p className="about-pillar__text">
                  Warm service, inviting tables, and unhurried conversations over
                  every course.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
