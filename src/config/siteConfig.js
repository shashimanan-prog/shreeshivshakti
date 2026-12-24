export const DEFAULT_SITE_CONFIG = {
  businessName: 'SHREE SHIV SHAKTI',
  tagline: 'Transforming Your Home',
  phoneDisplay: '+91 97115 55675',
  phoneRaw: '+919711555675',
  whatsappNumber: '919711555675',
  email: '',
  addressLine1: 'C-394, Ramphal Chowk Road',
  addressLine2: 'Block C, Palam Extension, Sector 7, Dwarka',
  cityStatePin: 'New Delhi – 110077, India',
  fullAddress:
    'C-394, Ramphal Chowk Road, Block C, Palam Extension, Sector 7, Dwarka, New Delhi – 110077, India',
  serviceArea: 'Delhi NCR',
  businessHours: 'Please call or WhatsApp to confirm showroom timings before visiting.',
  googleProfileUrl: 'https://www.google.com/search?q=Shree+Shiv+Shakti',
  googleMapsDirectionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Shree+Shiv+Shakti,+C-394,+Ramphal+Chowk+Road,+Block+C,+Palam+Extension,+Sector+7,+Dwarka,+New+Delhi+110077',
  googleMapsEmbedUrl:
    import.meta.env.VITE_GOOGLE_MAPS_EMBED_URL ||
    'https://maps.google.com/maps?q=Shree+Shiv+Shakti,+C-394,+Ramphal+Chowk+Road,+Block+C,+Palam+Extension,+Sector+7,+Dwarka,+New+Delhi+110077&t=&z=16&ie=UTF8&iwloc=&output=embed',
  googleRating: '4.7',
  googleReviewCount: 38,
  googleVerifiedNote:
    'Rating (4.7/5) and review count (38 reviews) referenced from the Shree Shiv Shakti Google Business Profile listing. Configure the Google Places API in server/.env for automatic live updates.',
  socialLinks: {
    instagram: '',
    facebook: '',
    youtube: '',
  },
  serviceLocations: [
    'Dwarka',
    'Palam',
    'Janakpuri',
    'Uttam Nagar',
    'Najafgarh',
    'South Delhi',
    'West Delhi',
    'Gurugram',
    'Noida',
    'Greater Noida',
    'Ghaziabad',
    'Faridabad',
  ],
  heroBanners: [
    {
      id: 'hero-1',
      imageKey: 'heroLiving',
      headline: 'Transform Your Space Into Something Extraordinary',
      subheading:
        'Discover Premium Wallpapers, Elegant Flooring, Designer Curtains, Modern Blinds and Complete Interior Decoration Solutions.',
      label: 'Living Room Interiors',
    },
    {
      id: 'hero-2',
      imageKey: 'heroBedroom',
      headline: 'Refined Sanctuaries Crafted For Everyday Calm',
      subheading:
        'Textured feature wallpapers, warm wooden flooring and layered blackout curtains tailored to your bedroom.',
      label: 'Master Bedrooms',
    },
    {
      id: 'hero-3',
      imageKey: 'heroOffice',
      headline: 'Executive Offices Designed With Precision',
      subheading:
        'Fluted wall panels, modern window blinds, laminate flooring and commercial carpet solutions across Delhi NCR.',
      label: 'Office Interiors',
    },
    {
      id: 'hero-4',
      imageKey: 'heroLounge',
      headline: 'Signature Finishes That Define Modern Luxury',
      subheading:
        'UV marble accent walls, plush carpets and curated home decor thoughtfully brought together for your space.',
      label: 'Luxury Lounges',
    },
  ],
};
