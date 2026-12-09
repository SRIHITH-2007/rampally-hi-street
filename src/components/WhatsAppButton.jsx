import React, { useEffect } from 'react';
import { MessageCircle, Phone, X } from 'lucide-react';
import {
  SITE_CONFIG,
  WHATSAPP_CONFIG,
  isWhatsAppUrlConfigured
} from '../data/siteConfig';

export function WhatsAppButton({
  variant = 'primary',
  label = WHATSAPP_CONFIG.buttonLabel,
  className = '',
  onPlaceholderClick
}) {
  const configured = isWhatsAppUrlConfigured();

  const variantClass =
    variant === 'floating'
      ? 'whatsapp-float'
      : variant === 'outline'
        ? 'btn btn--ghost-gold'
        : variant === 'secondary'
          ? 'btn btn--outline-light'
          : 'btn btn--primary';

  const combinedClass = `${variantClass} ${className}`.trim();

  if (configured) {
    return (
      <a
        href={WHATSAPP_CONFIG.WHATSAPP_ORDER_URL}
        target="_blank"
        rel="noopener noreferrer"
        className={combinedClass}
        aria-label={`${label} (opens in a new tab)`}
      >
        <MessageCircle size={18} strokeWidth={1.8} aria-hidden="true" />
        <span className={variant === 'floating' ? 'whatsapp-float__label' : undefined}>
          {label}
        </span>
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onPlaceholderClick}
      className={combinedClass}
      aria-label={`${label} — open WhatsApp ordering details`}
    >
      <MessageCircle size={18} strokeWidth={1.8} aria-hidden="true" />
      <span className={variant === 'floating' ? 'whatsapp-float__label' : undefined}>
        {label}
      </span>
    </button>
  );
}

export function WhatsAppConfigModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="wa-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="modal-panel">
        <div className="modal-panel__header">
          <div>
            <span className="eyebrow">WhatsApp Ordering</span>
            <h2 id="wa-modal-title" className="modal-panel__title">
              Direct Ordering Channel
            </h2>
          </div>
          <button
            type="button"
            className="modal-panel__close"
            onClick={onClose}
            aria-label="Close WhatsApp ordering dialog"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <div className="modal-panel__body">
          <p>
            {SITE_CONFIG.brandName} uses an existing WhatsApp-based ordering
            workflow. To preserve accuracy, this preview uses a configurable
            placeholder until the verified ordering URL is connected.
          </p>
          <p>
            Owner / Developer setup: replace the single constant in{' '}
            <code>src/data/siteConfig.js</code>:
          </p>
          <div className="modal-panel__code">
            WHATSAPP_CONFIG.WHATSAPP_ORDER_URL = &apos;https://...&apos;
          </div>
          <p>
            Once updated, every WhatsApp order button across the site will link
            directly to your existing ordering channel in a new tab.
          </p>
        </div>

        <div className="modal-panel__actions">
          <a href={SITE_CONFIG.contact.phoneHref} className="btn btn--primary">
            <Phone size={16} strokeWidth={1.8} aria-hidden="true" />
            Call {SITE_CONFIG.contact.phoneDisplay}
          </a>
          <button
            type="button"
            className="btn btn--outline-light"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
