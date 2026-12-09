import React, { useMemo, useState } from 'react';
import { useReveal } from '../hooks/useReveal';
import {
  IS_PROVISIONAL_MENU,
  MENU_CATEGORIES,
  MENU_ITEMS,
  MENU_NOTICE
} from '../data/menuData';
import { WhatsAppButton } from './WhatsAppButton';

export default function MenuSection({ onOpenWhatsAppPlaceholder }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [ref, isVisible] = useReveal();

  const filteredItems = useMemo(() => {
    if (selectedCategory === 'All') {
      return MENU_ITEMS;
    }
    return MENU_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="menu"
      ref={ref}
      className={`section section--charcoal reveal ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="menu-heading"
    >
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="eyebrow">Curated Selections</span>
            <h2 id="menu-heading" className="section-heading">
              EXPLORE OUR MENU.
            </h2>
          </div>

          <p className="section-lead">
            Browse sample dishes across South Indian, North Indian, Biryani,
            Starters, Kebabs, Chinese, and Beverages.
          </p>
        </div>

        <div
          className="menu-filters"
          role="group"
          aria-label="Filter menu by category"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                className={`menu-filter-btn ${isActive ? 'menu-filter-btn--active' : ''}`}
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="menu-grid" role="list" aria-live="polite">
          {filteredItems.map((item) => (
            <article key={item.id} className="menu-item" role="listitem">
              <div className="menu-item__thumb">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="menu-item__img"
                  style={{ objectPosition: item.imagePosition || 'center center' }}
                  loading="lazy"
                />
              </div>

              <div>
                <div className="menu-item__meta">
                  <span className="menu-item__cat">{item.category}</span>
                  {item.dietary && (
                    <span className="menu-item__dietary">{item.dietary}</span>
                  )}
                </div>

                <div className="menu-item__title-row">
                  <h3 className="menu-item__name">{item.name}</h3>
                  {item.price ? (
                    <span className="menu-item__price">{item.price}</span>
                  ) : (
                    <span className="menu-item__price--pending">
                      Price on confirmation
                    </span>
                  )}
                </div>

                <p className="menu-item__desc">{item.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="menu-footer-bar">
          <p className="menu-footer-bar__text">
            {IS_PROVISIONAL_MENU
              ? MENU_NOTICE
              : 'Ready to place an order? Connect directly via our WhatsApp ordering channel.'}
          </p>

          <WhatsAppButton
            variant="primary"
            onPlaceholderClick={onOpenWhatsAppPlaceholder}
          />
        </div>
      </div>
    </section>
  );
}
