/**
 * ============================================================================
 * RAMPALLY HI STREET — PROVISIONAL SAMPLE MENU DATA
 * ============================================================================
 * STATUS: PROVISIONAL / SAMPLE DATA ONLY
 * ----------------------------------------------------------------------------
 * These dishes, descriptions, and category assignments are curated samples
 * created for website presentation and layout demonstration. They do NOT
 * represent confirmed final dishes, daily availability, or verified pricing.
 *
 * HOW TO EDIT:
 * 1. Update `SIGNATURE_DISHES` to adjust the 6 featured culinary highlights.
 * 2. Update `MENU_ITEMS` to add, remove, or edit dishes across categories.
 * 3. Set `price` to a formatted string (e.g. "₹320") once confirmed, or keep
 *    `price: null` to display without unverified pricing.
 * 4. Set `IS_PROVISIONAL_MENU` to `false` once the owner finalizes the menu.
 * ============================================================================
 */

export const IS_PROVISIONAL_MENU = true;

export const MENU_NOTICE =
  'Sample menu showcase — final dishes, seasonal specials, and verified pricing are subject to confirmation by Rampally Hi Street.';

export const MENU_CATEGORIES = [
  'All',
  'South Indian',
  'North Indian',
  'Biryani',
  'Starters',
  'Kebabs',
  'Chinese',
  'Beverages'
];

export const SIGNATURE_DISHES = [
  {
    id: 'sig-chicken-biryani',
    title: 'Chicken Biryani',
    category: 'Biryani',
    description:
      'Long-grain fragrant basmati rice slow-cooked on dum with aromatic whole spices, saffron, tender marinated chicken, and crisp caramelised onions.',
    image: '/assets/dish-biryani.jpg',
    imagePosition: 'center 58%',
    alt: 'Aromatic Hyderabadi Chicken Biryani garnished with crispy fried onions, fresh mint, and raita'
  },
  {
    id: 'sig-paneer-tikka',
    title: 'Paneer Tikka',
    category: 'Kebabs',
    description:
      'Cottage cheese cubes marinated in hung curd, roasted gram flour, and warm tandoori spices, flame-charred alongside bell peppers and red onions.',
    image: '/assets/dish-paneer-tikka.jpg',
    imagePosition: 'center center',
    alt: 'Flame-charred Paneer Tikka skewers with grilled bell peppers, onions, and fresh mint chutney'
  },
  {
    id: 'sig-chicken-65',
    title: 'Chicken 65',
    category: 'Starters',
    description:
      'Crisp, spice-tossed boneless chicken finished with fragrant curry leaves, slit green chillies, and toasted garlic for an unmistakable South Indian kick.',
    image: '/assets/dish-chicken-65.jpg',
    imagePosition: 'center center',
    alt: 'Crispy South Indian Chicken 65 garnished with fried curry leaves, green chillies, and sliced red onions'
  },
  {
    id: 'sig-kebabs',
    title: 'Kebabs',
    category: 'Kebabs',
    description:
      'Succulent tandoor-fired skewers and creamy char-grilled cuts served hot off the grill with house mint-coriander chutney and pickled onions.',
    image: '/assets/dish-kebabs.jpg',
    imagePosition: 'center center',
    alt: 'Assorted Indian tandoori seekh kebabs and malai chicken tikka on a dark slate board with mint chutney'
  },
  {
    id: 'sig-south-indian',
    title: 'South Indian Specialities',
    category: 'South Indian',
    description:
      'Golden, crisp dosas, steamed classics, and regional favourites paired with slow-simmered sambar and freshly ground coconut and tomato chutneys.',
    image: '/assets/dish-south-indian.jpg',
    imagePosition: 'center center',
    alt: 'Crisp golden South Indian Masala Dosa served on a banana leaf tray with sambar and chutneys'
  },
  {
    id: 'sig-chinese',
    title: 'Chinese Specialities',
    category: 'Chinese',
    description:
      'High-flame wok-tossed noodles, fried rice, and bold Indo-Chinese plates crafted to share around the table with family and friends.',
    image: '/assets/dish-chinese.jpg',
    imagePosition: 'center 68%',
    alt: 'Wok-tossed Indo-Chinese spiced noodles garnished with chillies and onions'
  }
];

export const MENU_ITEMS = [
  // BIRYANI (Provisional sample items)
  {
    id: 'menu-chicken-dum-biryani',
    name: 'Hyderabadi Chicken Dum Biryani',
    category: 'Biryani',
    dietary: 'Non-Veg',
    description:
      'Fragrant basmati rice layered over spiced chicken, saffron milk, mint, and browned onions, sealed and steamed in traditional dum style.',
    price: null,
    image: '/assets/dish-biryani.jpg',
    imagePosition: 'center 58%',
    alt: 'Hyderabadi Chicken Dum Biryani served with mint and cooling raita'
  },
  {
    id: 'menu-veg-dum-biryani',
    name: 'Subz Zafrani Dum Biryani',
    category: 'Biryani',
    dietary: 'Veg',
    description:
      'Seasonal vegetables and paneer simmered in whole garam masala, layered with saffron-infused basmati rice and served with cooling raita.',
    price: null,
    image: '/assets/hero-dining.jpg',
    imagePosition: '28% 68%',
    alt: 'Aromatic saffron dum biryani served in a hammered copper handi'
  },

  // STARTERS (Provisional sample items)
  {
    id: 'menu-chicken-65',
    name: 'Chicken 65',
    category: 'Starters',
    dietary: 'Non-Veg',
    description:
      'Crisp marinated bites tossed with tempered curry leaves, garlic, and red chilli spice blend — an enduring crowd favourite.',
    price: null,
    image: '/assets/dish-chicken-65.jpg',
    imagePosition: 'center center',
    alt: 'Crispy Chicken 65 garnished with curry leaves and lime'
  },
  {
    id: 'menu-crispy-paneer-bites',
    name: 'Tandoor-Spiced Paneer Bites',
    category: 'Starters',
    dietary: 'Veg',
    description:
      'Char-finished cottage cheese medallions dusted with chaat masala, roasted cumin, and served with cooling mint-coriander dip.',
    price: null,
    image: '/assets/dish-paneer-tikka.jpg',
    imagePosition: 'center center',
    alt: 'Char-finished spiced paneer starter served with green chutney'
  },

  // KEBABS (Provisional sample items)
  {
    id: 'menu-paneer-tikka',
    name: 'Chargrilled Paneer Tikka',
    category: 'Kebabs',
    dietary: 'Veg',
    description:
      'Soft paneer marinated in spiced yoghurt and ajwain, blistered in the clay tandoor with bell peppers and sweet red onions.',
    price: null,
    image: '/assets/dish-paneer-tikka.jpg',
    imagePosition: 'center center',
    alt: 'Chargrilled Paneer Tikka with peppers and mint chutney'
  },
  {
    id: 'menu-assorted-kebabs',
    name: 'Tandoori Kebab Platter',
    category: 'Kebabs',
    dietary: 'Non-Veg',
    description:
      'A curated assortment of smoky seekh kebabs and tender malai tikka brushed with ghee, served with fresh mint chutney.',
    price: null,
    image: '/assets/dish-kebabs.jpg',
    imagePosition: 'center center',
    alt: 'Assorted tandoori kebabs on dark slate platter'
  },

  // NORTH INDIAN (Provisional sample items)
  {
    id: 'menu-butter-chicken',
    name: 'Classic Butter Chicken & Garlic Naan',
    category: 'North Indian',
    dietary: 'Non-Veg',
    description:
      'Char-grilled chicken simmered in a velvety tomato-cashew makhani gravy finished with butter and fenugreek, ideal with crisp garlic naan.',
    price: null,
    image: '/assets/dish-north-indian.jpg',
    imagePosition: 'center 62%',
    alt: 'Rich Butter Chicken curry bowl served with rice and chutneys'
  },
  {
    id: 'menu-paneer-butter-masala',
    name: 'Paneer Makhani & Tandoori Naan',
    category: 'North Indian',
    dietary: 'Veg',
    description:
      'Cottage cheese simmered in slow-reduced spiced tomato gravy with aromatic butter and cream, paired with warm clay-oven breads.',
    price: null,
    image: '/assets/about-hospitality.jpg',
    imagePosition: 'center 72%',
    alt: 'Creamy North Indian makhani curry served with fresh naan'
  },

  // SOUTH INDIAN (Provisional sample items)
  {
    id: 'menu-masala-dosa',
    name: 'Crisp Ghee Masala Dosa',
    category: 'South Indian',
    dietary: 'Veg',
    description:
      'Fermented golden crepe roasted with clarified butter, filled with tempered potato masala and served with sambar and dual chutneys.',
    price: null,
    image: '/assets/dish-south-indian.jpg',
    imagePosition: 'center center',
    alt: 'Crisp South Indian Masala Dosa with sambar and coconut chutney'
  },
  {
    id: 'menu-south-platter',
    name: 'Classic Tiffin & Chutney Trio',
    category: 'South Indian',
    dietary: 'Veg',
    description:
      'Comforting South Indian breakfast and evening tiffin staples served warm with freshly tempered lentil sambar and house chutneys.',
    price: null,
    image: '/assets/dish-south-indian.jpg',
    imagePosition: 'center 30%',
    alt: 'South Indian tiffin platter with sambar and chutneys'
  },

  // CHINESE (Provisional sample items)
  {
    id: 'menu-hakka-noodles',
    name: 'Wok-Tossed Chilli Garlic Noodles',
    category: 'Chinese',
    dietary: 'Veg',
    description:
      'Smoky wok-seared noodles tossed with shredded cabbage, peppers, scallions, and savoury soy-garlic seasoning.',
    price: null,
    image: '/assets/dish-chinese.jpg',
    imagePosition: 'center 68%',
    alt: 'Wok-tossed spicy garlic noodles in a bowl'
  },
  {
    id: 'menu-veg-manchurian',
    name: 'Crispy Indo-Chinese Specialities',
    category: 'Chinese',
    dietary: 'Veg',
    description:
      'Crisp vegetable dumplings and wok-tossed classics glazed in a bold ginger, garlic, and spring-onion soy reduction.',
    price: null,
    image: '/assets/dish-chinese.jpg',
    imagePosition: 'center 80%',
    alt: 'Indo-Chinese stir-fried noodles and savoury glaze'
  },

  // BEVERAGES (Provisional sample items)
  {
    id: 'menu-masala-chai',
    name: 'House Spiced Masala Chai',
    category: 'Beverages',
    dietary: 'Veg',
    description:
      'Slow-brewed Assam tea infused with crushed ginger, green cardamom, and warm whole spices — made for unhurried conversations.',
    price: null,
    image: '/assets/dish-beverages.jpg',
    imagePosition: 'center center',
    alt: 'Warm cup of spiced Indian masala chai with cardamom and tea leaves'
  },
  {
    id: 'menu-fresh-lime-cooler',
    name: 'Chilled Mango Lassi & Coolers',
    category: 'Beverages',
    dietary: 'Veg',
    description:
      'Refreshing house coolers and churned yoghurt drinks crafted to balance bold tandoori spices and coastal heat.',
    price: null,
    image: '/assets/dish-beverages.jpg',
    imagePosition: 'center 42%',
    alt: 'Craft Indian beverage served with aromatic whole spices'
  }
];

export const GALLERY_IMAGES = [
  {
    id: 'gal-interior',
    title: 'Warm Contemporary Dining Room',
    caption: 'Designed for relaxed family dinners, friend catch-ups, and unhurried evenings.',
    image: '/assets/gallery-interior.jpg',
    imagePosition: 'center center',
    alt: 'Contemporary restaurant interior with warm charcoal walls, gold accents, and soft pendant lighting',
    span: 'wide'
  },
  {
    id: 'gal-biryani',
    title: 'Handi Dum Biryani',
    caption: 'Fragrant saffron basmati rice and aromatic spices served warm to the table.',
    image: '/assets/dish-biryani.jpg',
    imagePosition: 'center 55%',
    alt: 'Hyderabadi Chicken Dum Biryani garnished with crispy onions and mint',
    span: 'tall'
  },
  {
    id: 'gal-hospitality',
    title: 'Shared Around the Table',
    caption: 'Moments made richer when plates, stories, and laughter are shared.',
    image: '/assets/about-hospitality.jpg',
    imagePosition: 'center center',
    alt: 'Friends and family sharing a warm Indian dinner spread around a dark wooden table',
    span: 'normal'
  },
  {
    id: 'gal-kebabs',
    title: 'Fresh From the Tandoor',
    caption: 'Smoky skewers and char-grilled favourites straight from the clay oven.',
    image: '/assets/dish-kebabs.jpg',
    imagePosition: 'center center',
    alt: 'Tandoori kebab platter served with mint chutney and charred lemon',
    span: 'normal'
  },
  {
    id: 'gal-group',
    title: 'Candlelit Group Tables',
    caption: 'Inviting table settings ready to welcome gatherings big and small in Nagaram.',
    image: '/assets/gallery-group.jpg',
    imagePosition: 'center 62%',
    alt: 'Warmly lit group dining table set with plates and glowing candles',
    span: 'normal'
  },
  {
    id: 'gal-spread',
    title: 'An Evening Spread',
    caption: 'Crafted dishes, warm lighting, and hospitality at the heart of every visit.',
    image: '/assets/hero-dining.jpg',
    imagePosition: 'center center',
    alt: 'Full Indian dining spread with copper handi, naan, and kebabs under warm evening light',
    span: 'wide'
  }
];
