/**
 * ============================================================================
 * RAMPALLY HI STREET — CENTRAL SITE CONFIGURATION
 * ============================================================================
 * Edit this file to update business details, contact numbers, Google Maps
 * links, Instagram profile URL, opening hours, and the WhatsApp ordering URL.
 *
 * IMPORTANT:
 * - Only verified restaurant details are pre-filled below.
 * - Placeholder fields (such as WHATSAPP_ORDER_URL, OPENING_HOURS,
 *   GOOGLE_MAPS_EMBED_URL, and INSTAGRAM_URL) are clearly marked for owner
 *   verification before final launch.
 * ============================================================================
 */

export const WHATSAPP_CONFIG = {
  /**
   * SINGLE CONFIGURABLE CONSTANT FOR EXISTING WHATSAPP ORDERING LINK
   * --------------------------------------------------------------------------
   * Replace `PLACEHOLDER_PENDING_OWNER_URL` with the restaurant's verified
   * WhatsApp ordering link (e.g. "https://wa.me/918121009760" or your existing
   * catalog/order short link).
   *
   * Until a valid URL starting with "https://" or "http://" is supplied,
   * WhatsApp order buttons will preserve integrity by displaying an informative
   * setup & direct-call prompt rather than inventing a link.
   */
  WHATSAPP_ORDER_URL: 'PLACEHOLDER_PENDING_OWNER_URL',
  buttonLabel: 'Order on WhatsApp',
  helperNote: 'Direct WhatsApp ordering channel — link pending owner confirmation.'
};

export function isWhatsAppUrlConfigured() {
  const url = WHATSAPP_CONFIG.WHATSAPP_ORDER_URL;
  return (
    typeof url === 'string' &&
    (url.startsWith('https://') || url.startsWith('http://'))
  );
}

export const SITE_CONFIG = {
  brandName: 'Rampally Hi Street',
  brandWordmark: 'RAMPALLY HI STREET',
  tagline: 'Eat, Meet & Enjoy',
  shortDescription:
    'A warm contemporary dining destination in Nagaram, Hyderabad — bringing together soulful Indian flavours, welcoming hospitality, and unhurried moments around the table.',

  location: {
    areaShort: 'Nagaram, Hyderabad',
    addressLines: [
      'Sy.No.30, Rampally X Road,',
      'Opposite Union Bank,',
      'Nagaram, Hyderabad, Telangana.'
    ],
    fullAddress:
      'Sy.No.30, Rampally X Road, Opposite Union Bank, Nagaram, Hyderabad, Telangana, India',
    /**
     * Google Maps Directions URL built strictly from the supplied address.
     */
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Rampally+Hi+Street,+Sy.No.30,+Rampally+X+Road,+Opposite+Union+Bank,+Nagaram,+Hyderabad,+Telangana',
    /**
     * Optional Google Maps Embed iframe URL.
     * Leave empty ("") until an official Google Maps Embed URL is obtained.
     * When empty, a clean architectural location preview with a direct
     * "Get Directions" button is displayed instead.
     */
    googleMapsEmbedUrl: '',
    /**
     * Google Business / Listing URL for guest reviews and location discovery.
     * Uses the verified address search until a dedicated Google Place URL is provided.
     */
    googleListingUrl:
      'https://www.google.com/maps/search/?api=1&query=Rampally+Hi+Street,+Sy.No.30,+Rampally+X+Road,+Opposite+Union+Bank,+Nagaram,+Hyderabad,+Telangana'
  },

  contact: {
    phoneDisplay: '+91 81210 09760',
    phoneHref: 'tel:+918121009760'
  },

  social: {
    /**
     * Instagram URL — leave empty ("") unless an actual verified Instagram
     * profile URL is provided by the restaurant owner.
     */
    instagramUrl: ''
  },

  /**
   * Opening Hours — EDITABLE / PENDING OWNER VERIFICATION
   * Update `schedule` and set `isVerified: true` once confirmed by the owner.
   */
  openingHours: {
    isVerified: false,
    verificationNote: 'Hours to be confirmed with the restaurant team prior to launch.',
    schedule: [
      { days: 'Monday – Sunday', hours: 'Hours pending owner confirmation' }
    ]
  },

  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Menu', href: '#menu' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Contact', href: '#contact' }
  ],

  copyrightYear: new Date().getFullYear()
};
