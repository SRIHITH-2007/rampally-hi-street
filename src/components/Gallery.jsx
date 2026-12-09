import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import { GALLERY_IMAGES } from '../data/menuData';

export default function Gallery() {
  const [activeIndex, setActiveIndex] = useState(null);
  const [ref, isVisible] = useReveal();
  const closeBtnRef = useRef(null);
  const lastTriggerRef = useRef(null);

  const isOpen = activeIndex !== null;
  const activeItem = isOpen ? GALLERY_IMAGES[activeIndex] : null;

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
    if (lastTriggerRef.current) {
      lastTriggerRef.current.focus();
      lastTriggerRef.current = null;
    }
  }, []);

  const showPrev = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length
    );
  }, []);

  const showNext = useCallback(() => {
    setActiveIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_IMAGES.length
    );
  }, []);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    if (closeBtnRef.current) {
      closeBtnRef.current.focus();
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeLightbox();
      } else if (event.key === 'ArrowLeft') {
        showPrev();
      } else if (event.key === 'ArrowRight') {
        showNext();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, closeLightbox, showPrev, showNext]);

  return (
    <section
      id="gallery"
      ref={ref}
      className={`section section--ivory reveal ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="gallery-heading"
    >
      <div className="container">
        <div className="section-header-row">
          <div>
            <span className="eyebrow">Ambience &amp; Atmosphere</span>
            <h2 id="gallery-heading" className="section-heading">
              GOOD TIMES HAPPEN HERE.
            </h2>
          </div>

          <p className="section-lead">
            A glimpse into warm evening tables, generous spreads, and spaces
            shaped for families and friends. Representative imagery shown until
            venue photography is supplied.
          </p>
        </div>

        <div className="gallery-grid">
          {GALLERY_IMAGES.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={`gallery-tile gallery-tile--${item.span}`}
              aria-label={`View larger image: ${item.title}`}
              onClick={(event) => {
                lastTriggerRef.current = event.currentTarget;
                setActiveIndex(index);
              }}
            >
              <img
                src={item.image}
                alt={item.alt}
                className="gallery-tile__img"
                style={{ objectPosition: item.imagePosition || 'center center' }}
                loading="lazy"
              />
              <div className="gallery-tile__caption">
                <span className="gallery-tile__title">{item.title}</span>
                <span className="gallery-tile__zoom" aria-hidden="true">
                  <Expand size={15} strokeWidth={1.8} />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {isOpen && activeItem && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              closeLightbox();
            }
          }}
        >
          <div className="lightbox__dialog">
            <div className="lightbox__header">
              <span className="lightbox__counter">
                {activeIndex + 1} / {GALLERY_IMAGES.length}
              </span>
              <button
                ref={closeBtnRef}
                type="button"
                className="lightbox__close"
                aria-label="Close gallery lightbox"
                onClick={closeLightbox}
              >
                <X size={20} strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>

            <div className="lightbox__stage">
              <button
                type="button"
                className="lightbox__nav lightbox__nav--prev"
                aria-label="Previous image"
                onClick={showPrev}
              >
                <ChevronLeft size={22} strokeWidth={1.8} aria-hidden="true" />
              </button>

              <img
                src={activeItem.image}
                alt={activeItem.alt}
                className="lightbox__img"
              />

              <button
                type="button"
                className="lightbox__nav lightbox__nav--next"
                aria-label="Next image"
                onClick={showNext}
              >
                <ChevronRight size={22} strokeWidth={1.8} aria-hidden="true" />
              </button>
            </div>

            <div className="lightbox__footer">
              <h3 className="lightbox__title">{activeItem.title}</h3>
              <p className="lightbox__desc">{activeItem.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
