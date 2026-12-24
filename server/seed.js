// Seed metadata synced with src/data/ — image keys correspond to bundled assets
// Admin uploads save to /uploads/<file> and override seamlessly.

export function createSeedDatabase() {
  return {
    settings: {
      businessName: 'SHREE SHIV SHAKTI',
      tagline: 'Transforming Your Home',
      phoneDisplay: '+91 97115 55675',
      phoneRaw: '+919711555675',
      whatsappNumber: '919711555675',
      email: '',
      addressLine1: 'C-394, Ramphal Chowk Road',
      addressLine2: 'Block C, Palam Extension, Sector 7, Dwarka',
      cityStatePin: 'New Delhi – 110077, India',
      serviceArea: 'Delhi NCR',
      businessHours: 'Please call or WhatsApp to confirm showroom timings before visiting.',
      googleProfileUrl: 'https://www.google.com/search?q=Shree+Shiv+Shakti',
      googleMapsDirectionsUrl:
        'https://www.google.com/maps/dir/?api=1&destination=Shree+Shiv+Shakti,+C-394,+Ramphal+Chowk+Road,+Block+C,+Palam+Extension,+Sector+7,+Dwarka,+New+Delhi+110077',
      googleRating: '4.7',
      googleReviewCount: 38,
      googleVerifiedNote:
        'Rating and review count as referenced from the Shree Shiv Shakti Google Business Profile listing.',
      socialLinks: {
        instagram: '',
        facebook: '',
        youtube: '',
      },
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
            'UV marble accent walls, plush carpets and curated home decor thoughtfully brought together for your home.',
          label: 'Luxury Lounges',
        },
      ],
    },
    categories: [
      { id: 'wallpapers', name: 'Wallpapers', slug: 'wallpapers', imageKey: 'catWallpaper', description: 'Luxury, 3D, designer, textured, floral, modern, kids room and customized wallpapers.' },
      { id: 'flooring', name: 'Flooring', slug: 'flooring', imageKey: 'catFlooringWood', description: 'Vinyl, PVC, wooden, laminate, designer, residential and commercial flooring.' },
      { id: 'curtains-and-blinds', name: 'Curtains and Blinds', slug: 'curtains-and-blinds', imageKey: 'catCurtains', description: 'Designer & blackout curtains, roller, zebra, vertical, Roman and custom window blinds.' },
      { id: 'carpets', name: 'Carpets', slug: 'carpets', imageKey: 'catOfficeCarpet', description: 'Wall-to-wall, designer, bedroom, office and customized carpet solutions.' },
      { id: 'uv-marble-sheets', name: 'UV Marble Sheets', slug: 'uv-marble-sheets', imageKey: 'catUvMarble', description: 'Premium high-gloss UV marble finish sheets and decorative luxury wall cladding.' },
      { id: 'wall-panels', name: 'Wall Panels', slug: 'wall-panels', imageKey: 'catWallPanels', description: 'PVC, decorative, 3D, fluted designer wall panels and modern wall cladding.' },
      { id: 'artificial-grass', name: 'Artificial Grass', slug: 'artificial-grass', imageKey: 'catGrassGarden', description: 'Balcony, garden, terrace artificial grass and decorative vertical green walls.' },
      { id: 'home-office-interiors', name: 'Home and Office Interiors', slug: 'home-office-interiors', imageKey: 'heroLiving', description: 'Complete living room, bedroom, office and customized wall decoration solutions.' },
      { id: 'decorative-artwork', name: 'Decorative Artwork', slug: 'decorative-artwork', imageKey: 'catArtwork', description: 'Shiv Parivar artwork, spiritual wall art and customized decorative designs.' },
      { id: 'home-decor', name: 'Home Decor', slug: 'home-decor', imageKey: 'catHomeDecor', description: 'Premium home decoration, sculptural accessories, modern wall decor and interior styling.' },
      { id: 'pamphlet-printing', name: 'Pamphlet Printing', slug: 'pamphlet-printing', imageKey: 'catPamphlet', description: 'Customized pamphlet printing, business promotional designs and product brochures.' },
    ],
    products: [],
    gallery: [],
    enquiries: [],
  };
}
