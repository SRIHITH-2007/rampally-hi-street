import React from 'react';
import { Sparkles, Users, UtensilsCrossed } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

const HIGHLIGHTS = [
  {
    id: 'connect',
    title: 'A PLACE TO CONNECT.',
    description:
      'Designed as an inviting neighbourhood gathering spot in Nagaram where conversations flow naturally over unhurried dinners.',
    Icon: Users
  },
  {
    id: 'craving',
    title: 'SOMETHING FOR EVERY CRAVING.',
    description:
      'From aromatic biryanis and smoky tandoori kebabs to South Indian tiffins, North Indian curries, and Indo-Chinese classics, everyone at the table finds a favourite.',
    Icon: UtensilsCrossed
  },
  {
    id: 'moments',
    title: 'MOMENTS WORTH SHARING.',
    description:
      'Whether it is a casual evening bite or a family get-together, thoughtful hospitality turns everyday dining into lasting memories.',
    Icon: Sparkles
  }
];

export default function Experience() {
  const [ref, isVisible] = useReveal();

  return (
    <section
      id="experience"
      ref={ref}
      className={`section section--warm-black reveal ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="experience-heading"
    >
      <div className="container">
        <span className="eyebrow">Why Visit Us</span>
        <h2 id="experience-heading" className="section-heading">
          CRAFTED FOR FAMILIES, FRIENDS &amp; GATHERINGS.
        </h2>

        <div className="experience-grid">
          {HIGHLIGHTS.map(({ id, title, description, Icon }) => (
            <article key={id} className="experience-item">
              <div className="experience-item__icon" aria-hidden="true">
                <Icon size={20} strokeWidth={1.6} />
              </div>
              <h3 className="experience-item__title">{title}</h3>
              <p className="experience-item__text">{description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
