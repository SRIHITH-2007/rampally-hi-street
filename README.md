# Rampally Hi Street — Restaurant Website

Website - https://srihith-2007.github.io/rampally-hi-street/

A modern, editorial restaurant website concept for **Rampally Hi Street** (*Eat, Meet & Enjoy*), located at Sy.No.30, Rampally X Road, Opposite Union Bank, Nagaram, Hyderabad, Telangana.

Built with React, Vite, JavaScript, Lucide React icons, and modular CSS — ready for static deployment on Cloudflare Pages with zero backend dependencies.

---

## Project Structure

```text
├── index.html                  # SEO meta tags, Open Graph, JSON-LD, Google Fonts
├── public/
│   ├── favicon.svg             # Minimal RH monogram favicon
│   └── assets/                 # Food & dining photography
├── src/
│   ├── App.jsx                 # Main page assembly
│   ├── main.jsx                # React root & global stylesheet imports
│   ├── components/
│   │   ├── Navbar.jsx          # Sticky header + accessible mobile menu drawer
│   │   ├── Hero.jsx            # Full-width editorial hero section
│   │   ├── About.jsx           # Brand introduction ("More Than Just A Meal.")
│   │   ├── SignatureDishes.jsx # 6 sample signature dish cards
│   │   ├── MenuSection.jsx     # Interactive category-filtered menu
│   │   ├── Gallery.jsx         # Asymmetrical ambience gallery + lightbox modal
│   │   ├── Experience.jsx      # Three "Why Visit Us" editorial pillars
│   │   ├── Testimonials.jsx    # Google listing invitation (no fabricated reviews)
│   │   ├── Location.jsx        # Address, click-to-call, map/directions, editable hours
│   │   ├── Footer.jsx          # Dark editorial footer
│   │   └── WhatsAppButton.jsx  # Configurable WhatsApp CTA + placeholder setup modal
│   ├── data/
│   │   ├── siteConfig.js       # Central configuration (contact, maps, WhatsApp URL, hours)
│   │   └── menuData.js         # Provisional sample menu & gallery data
│   ├── hooks/
│   │   └── useReveal.js        # Reduced-motion-aware scroll reveal hook
│   └── styles/
│       ├── variables.css       # Brand palette & typography tokens
│       ├── global.css          # Reset, typography, buttons, reveal utilities
│       └── sections.css        # Section-specific responsive layouts
└── vite.config.js              # Vite configuration (build output: dist/)
```

---

## Local Development

### Prerequisites
- Node.js 18+ and npm

### Setup & Run
```bash
npm install
npm run dev
```
The development server starts on `http://localhost:3000`.

### Production Build & Preview
```bash
npm run build
npm run preview
```
Production static assets are emitted to `dist/`.

---

## How to Customize Content

### 1. Connect the Existing WhatsApp Ordering Link
Open `src/data/siteConfig.js` and update the single constant inside `WHATSAPP_CONFIG`:
```js
export const WHATSAPP_CONFIG = {
  WHATSAPP_ORDER_URL: 'https://your-verified-whatsapp-ordering-link',
  ...
};
```
Once replaced with a valid `https://` URL, all WhatsApp buttons (Floating button, Hero, Menu, and Footer) automatically open that link in a new tab with `rel="noopener noreferrer"`.

### 2. Update Contact Details, Hours, Maps & Instagram
In `src/data/siteConfig.js`:
- **Address / Phone:** Update `SITE_CONFIG.location` and `SITE_CONFIG.contact`.
- **Google Maps Embed:** Paste an official Google Maps `<iframe>` embed URL into `SITE_CONFIG.location.googleMapsEmbedUrl`. If left blank (`''`), a clean architectural location card with a working **Get Directions** button is displayed.
- **Opening Hours:** Update `SITE_CONFIG.openingHours.schedule` and set `isVerified: true` once confirmed by the owner.
- **Instagram:** Add the verified URL to `SITE_CONFIG.social.instagramUrl` to automatically display the Instagram button in the footer.

### 3. Edit Menu Items & Pricing
Open `src/data/menuData.js`:
- Edit `SIGNATURE_DISHES` or `MENU_ITEMS`.
- Set `price: '₹320'` (or `null` while unconfirmed).
- Change `IS_PROVISIONAL_MENU` to `false` once the final menu is approved.

### 4. Replace Photography
Replace images inside `public/assets/` using the same filenames (or update the paths in `src/data/menuData.js`, `src/components/Hero.jsx`, and `src/components/About.jsx`):
- `hero-dining.jpg`
- `about-hospitality.jpg`
- `gallery-interior.jpg`
- `gallery-group.jpg`
- `dish-biryani.jpg`, `dish-paneer-tikka.jpg`, `dish-chicken-65.jpg`, `dish-kebabs.jpg`, `dish-south-indian.jpg`, `dish-north-indian.jpg`, `dish-chinese.jpg`, `dish-beverages.jpg`

---

## Deploying to Cloudflare Pages

1. Push this repository to GitHub or GitLab.
2. In the Cloudflare Dashboard, open **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Configure the build settings:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
4. Deploy. No environment variables or server functions are required.
