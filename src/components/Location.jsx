import React from 'react';
import { Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import { SITE_CONFIG } from '../data/siteConfig';

export default function Location() {
  const [ref, isVisible] = useReveal();
  const { location, contact, openingHours, brandName } = SITE_CONFIG;
  const hasEmbedUrl =
    typeof location.googleMapsEmbedUrl === 'string' &&
    location.googleMapsEmbedUrl.startsWith('https://');

  return (
    <section
      id="contact"
      ref={ref}
      className={`section section--charcoal section--bordered-top reveal ${isVisible ? 'is-visible' : ''}`}
      aria-labelledby="location-heading"
    >
      <div className="container">
        <span className="eyebrow">Visit &amp; Contact</span>
        <h2 id="location-heading" className="section-heading">
          COME FIND YOUR HAPPY PLACE.
        </h2>

        <div className="location-grid">
          <div className="location-details">
            <div className="location-block">
              <span className="location-block__label">
                <MapPin size={14} strokeWidth={2} aria-hidden="true" />
                Address
              </span>
              <address
                className="location-block__value"
                style={{ fontStyle: 'normal' }}
              >
                <strong>{brandName}</strong>
                <br />
                {location.addressLines.map((line) => (
                  <React.Fragment key={line}>
                    {line}
                    <br />
                  </React.Fragment>
                ))}
              </address>
            </div>

            <div className="location-block">
              <span className="location-block__label">
                <Phone size={14} strokeWidth={2} aria-hidden="true" />
                Telephone
              </span>
              <a
                href={contact.phoneHref}
                className="location-phone-link"
                aria-label={`Call ${brandName} at ${contact.phoneDisplay}`}
              >
                {contact.phoneDisplay}
              </a>
            </div>

            <div className="location-block">
              <span className="location-block__label">
                <Clock size={14} strokeWidth={2} aria-hidden="true" />
                Opening Hours
              </span>
              {openingHours.schedule.map((row) => (
                <p key={row.days} className="location-block__value">
                  {row.days}: {row.hours}
                </p>
              ))}
              {!openingHours.isVerified && (
                <p className="location-hours-note">
                  {openingHours.verificationNote}
                </p>
              )}
            </div>

            <div className="location-actions">
              <a
                href={location.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
              >
                <Navigation size={16} strokeWidth={1.8} aria-hidden="true" />
                Get Directions
              </a>
              <a href={contact.phoneHref} className="btn btn--outline-light">
                <Phone size={16} strokeWidth={1.8} aria-hidden="true" />
                Call Now
              </a>
            </div>
          </div>

          <div className="location-map-frame">
            {hasEmbedUrl ? (
              <iframe
                title={`Map showing ${brandName} location`}
                src={location.googleMapsEmbedUrl}
                className="location-map-iframe"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            ) : (
              <div className="location-map-placeholder">
                <div className="location-map-placeholder__pin" aria-hidden="true">
                  <MapPin size={22} strokeWidth={1.8} />
                </div>

                <div>
                  <h3 className="location-map-placeholder__title">
                    {brandName} &mdash; {location.areaShort}
                  </h3>
                  <p className="location-map-placeholder__sub">
                    Sy.No.30, Rampally X Road, Opposite Union Bank, Nagaram,
                    Hyderabad, Telangana. Open directly in Google Maps for live
                    navigation and route guidance.
                  </p>
                </div>

                <div>
                  <a
                    href={location.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn--outline-light"
                  >
                    <Navigation size={16} strokeWidth={1.8} aria-hidden="true" />
                    Open in Google Maps
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
