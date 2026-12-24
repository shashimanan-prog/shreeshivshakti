export const PRODUCT_CATEGORIES = [
  {
    id: 'wallpapers',
    name: 'Wallpapers',
    slug: 'wallpapers',
    imageKey: 'catWallpaper',
    description:
      'Luxury, 3D, designer, textured, floral, modern, kids room and customized wallpapers with professional installation.',
  },
  {
    id: 'flooring',
    name: 'Flooring',
    slug: 'flooring',
    imageKey: 'catFlooringWood',
    description:
      'Vinyl, PVC, wooden, laminate, designer, residential and commercial flooring solutions.',
  },
  {
    id: 'curtains-and-blinds',
    name: 'Curtains and Blinds',
    slug: 'curtains-and-blinds',
    imageKey: 'catCurtains',
    description:
      'Designer and blackout curtains alongside roller, zebra, vertical, Roman and custom window blinds.',
  },
  {
    id: 'carpets',
    name: 'Carpets',
    slug: 'carpets',
    imageKey: 'catOfficeCarpet',
    description:
      'Wall-to-wall, designer, bedroom, office and customized carpet solutions for homes and workplaces.',
  },
  {
    id: 'uv-marble-sheets',
    name: 'UV Marble Sheets',
    slug: 'uv-marble-sheets',
    imageKey: 'catUvMarble',
    description:
      'High-gloss UV marble finish sheets and decorative marble wall cladding for striking feature walls.',
  },
  {
    id: 'wall-panels',
    name: 'Wall Panels',
    slug: 'wall-panels',
    imageKey: 'catWallPanels',
    description:
      'PVC, decorative, 3D and designer fluted wall panels for modern wall cladding.',
  },
  {
    id: 'artificial-grass',
    name: 'Artificial Grass',
    slug: 'artificial-grass',
    imageKey: 'catGrassGarden',
    description:
      'Balcony, garden and terrace artificial grass along with decorative green wall solutions.',
  },
  {
    id: 'home-office-interiors',
    name: 'Home and Office Interiors',
    slug: 'home-office-interiors',
    imageKey: 'heroLiving',
    description:
      'Cohesive living room, bedroom, office and customized wall decoration solutions across Delhi NCR.',
  },
  {
    id: 'decorative-artwork',
    name: 'Decorative Artwork',
    slug: 'decorative-artwork',
    imageKey: 'catArtwork',
    description:
      'Shiv Parivar artwork, spiritual wall art and customized decorative wall designs.',
  },
  {
    id: 'home-decor',
    name: 'Home Decor',
    slug: 'home-decor',
    imageKey: 'catHomeDecor',
    description:
      'Premium home decoration accents, modern wall decor and curated interior styling pieces.',
  },
  {
    id: 'pamphlet-printing',
    name: 'Pamphlet Printing',
    slug: 'pamphlet-printing',
    imageKey: 'catPamphlet',
    description:
      'Customized pamphlet printing, business promotional designs and product or service brochures.',
  },
];

export const SEED_PRODUCTS = [
  // 1. WALLPAPERS
  {
    id: 'wp-luxury',
    slug: 'luxury-wallpapers',
    name: 'Luxury Wallpapers',
    category: 'wallpapers',
    featured: true,
    shortDescription: 'Refined embossed and metallic-accented wallpapers tailored for statement living rooms and foyers.',
    description:
      'Elevate feature walls with our curated Luxury Wallpapers collection. Available in warm champagne, ivory, textured linen and subtle metallic finishes suited to modern homes and executive spaces across Delhi NCR.',
    images: ['catWallpaper', 'catWallpaperFloral', 'heroLiving'],
    highlights: ['Curated modern textures', 'Custom wall-size guidance', 'Professional installation available', 'Residential & commercial use'],
  },
  {
    id: 'wp-3d',
    slug: '3d-wallpapers',
    name: '3D Wallpapers',
    category: 'wallpapers',
    featured: true,
    shortDescription: 'Dimensional sculptural, golden tree and architectural motifs that add depth to accent walls.',
    description:
      'Create an eye-catching focal point behind TV units, sofas or beds with our 3D Wallpaper range featuring layered relief textures, flowing waves and metallic gold accents.',
    images: ['catWallpaper3d', 'catWallpaper3dMoon', 'catWallpaper', 'heroLounge'],
    highlights: ['Depth-enhancing patterns', 'Ideal for feature walls', 'Multiple shade options', 'Measured fitting support'],
  },
  {
    id: 'wp-designer',
    slug: 'designer-wallpapers',
    name: 'Designer Wallpapers',
    category: 'wallpapers',
    featured: false,
    shortDescription: 'Contemporary artistic and metallic-accented motifs bringing studio-level styling to living rooms and bedrooms.',
    description:
      'Handpicked Designer Wallpapers blending muted neutrals, distressed gold sunbursts and timeless palettes that complement curtains, carpets and wooden flooring.',
    images: ['catWallpaperDesigner', 'catWallpaperFloral', 'catWallpaper'],
    highlights: ['Modern interior palettes', 'Coordinated room styling', 'Showroom catalogue viewing', 'Clean finish installation'],
  },
  {
    id: 'wp-textured',
    slug: 'textured-wallpapers',
    name: 'Textured Wallpapers',
    category: 'wallpapers',
    featured: false,
    shortDescription: 'Soft plaster, silk-weave and fabric-inspired textured finishes for understated elegance.',
    description:
      'Bring warmth and richness to walls without overwhelming decor. Textured Wallpapers pair gracefully with cove lighting and neutral upholstery.',
    images: ['catWallpaper', 'heroBedroom'],
    highlights: ['Subtle tactile surface', 'Warm light diffusion', 'Complements minimalist interiors', 'Home & office suitable'],
  },
  {
    id: 'wp-floral',
    slug: 'floral-wallpapers',
    name: 'Floral Wallpapers',
    category: 'wallpapers',
    featured: true,
    shortDescription: 'Luminous ivory-gold 3D blossoms, vintage garden roses and heritage bougainvillea floral murals.',
    description:
      'From golden-ivory 3D blossoms and butterflies to lush botanical garden scenes, warm rose murals and heritage arch bougainvillea designs, our Floral Wallpapers bring serene elegance to bedrooms, living rooms and dining spaces.',
    images: [
      'catWallpaperFloralGold',
      'catWallpaperFloralGarden',
      'catWallpaperFloralArch',
      'catWallpaperFloralRoses',
    ],
    highlights: ['Botanical & floral themes', 'Calm neutral tones', 'Ideal for bedrooms & dining', 'Available in custom wall scale'],
  },
  {
    id: 'wp-modern',
    slug: 'modern-wallpapers',
    name: 'Modern Wallpapers',
    category: 'wallpapers',
    featured: false,
    shortDescription: 'Clean linear, abstract and contemporary patterns crafted for urban interiors.',
    description:
      'Designed for contemporary Delhi NCR residences and workspaces, our Modern Wallpapers emphasize balanced geometry and timeless hues.',
    images: ['heroLiving', 'catWallpaper'],
    highlights: ['Minimalist contemporary styles', 'Subtle neutral palettes', 'Easy decor pairing', 'Expert fitting team'],
  },
  {
    id: 'wp-kids',
    slug: 'kids-room-wallpapers',
    name: 'Kids Room Wallpapers',
    category: 'wallpapers',
    featured: false,
    shortDescription: 'Playful yet tasteful themed wallpapers designed to inspire young imaginations.',
    description:
      'Refresh children’s bedrooms and study areas with cheerful, tasteful wallpaper designs available in soft pastels and custom room murals.',
    images: [
      'customWpKidsTurtleParty',
      'customWpKidsSuperheroes',
      'customWpKidsPinkElephant',
      'customWpKidsUnderwater',
      'customWpKidsAlphabet',
      'customWpKidsCastle',
      'customWpKidsFairies',
      'customWpKidsJungle',
      'customWpKidsCaptain',
      'customWpKidsPrincess',
      'customWpKidsSpace',
      'customWpKidsDeerGiraffe',
      'catWallpaperFloral',
      'heroBedroom',
    ],
    highlights: ['Cheerful age-friendly themes', 'Custom wall dimension options', 'Smooth clean installation', 'Design selection assistance'],
  },
  {
    id: 'wp-custom',
    slug: 'customized-wallpapers',
    name: 'Customized Wallpapers',
    category: 'wallpapers',
    featured: false,
    shortDescription: 'Made-to-measure misty palm forest and vintage botanical murals printed to your exact wall size.',
    description:
      'Share your preferred theme, artwork or space dimensions and our team will assist with Customized Wallpaper options tailored specifically for your home or office.',
    images: [
      'catWallpaperCustomPalms',
      'catWallpaperCustomTropical',
    ],
    highlights: ['Tailored to wall dimensions', 'Residential & brand murals', 'Design consultation included', 'Seamless panel alignment'],
  },

  // 2. FLOORING
  {
    id: 'fl-vinyl',
    slug: 'vinyl-flooring',
    name: 'Vinyl Flooring',
    category: 'flooring',
    featured: true,
    shortDescription: 'Versatile wood-look and modern vinyl flooring suitable for residential and office interiors.',
    description:
      'Discover practical and stylish Vinyl Flooring options offering refined wood-grain and stone-inspired looks with neat, efficient installation across Delhi NCR.',
    images: ['catFlooringWood', 'heroOffice'],
    highlights: ['Wood & neutral finishes', 'Residential & commercial use', 'Neat edge finishing', 'Professional laying support'],
  },
  {
    id: 'fl-pvc',
    slug: 'pvc-flooring',
    name: 'PVC Flooring',
    category: 'flooring',
    featured: false,
    shortDescription: 'Practical PVC floor coverings suited to everyday living spaces, shops and workplaces.',
    description:
      'PVC Flooring provides a clean, uniform surface ideal for quick interior upgrades in homes, clinics, showrooms and office floors.',
    images: ['catFlooringWood', 'catOfficeCarpet'],
    highlights: ['Low-fuss maintenance', 'Wide texture selection', 'Suitable for quick upgrades', 'Custom room measurement'],
  },
  {
    id: 'fl-wooden',
    slug: 'wooden-flooring',
    name: 'Wooden Flooring',
    category: 'flooring',
    featured: true,
    shortDescription: 'Rich walnut, oak and warm timber-toned flooring for inviting luxury interiors.',
    description:
      'Transform bedrooms, living areas and executive cabins with our Wooden Flooring collection, delivering timeless warmth and cohesive architectural appeal.',
    images: ['catFlooringWood', 'heroBedroom'],
    highlights: ['Classic oak & walnut tones', 'Warm natural aesthetics', 'Coordinated skirting options', 'Precision installation'],
  },
  {
    id: 'fl-laminate',
    slug: 'laminate-flooring',
    name: 'Laminate Flooring',
    category: 'flooring',
    featured: false,
    shortDescription: 'Sleek interlocking plank aesthetics designed for modern homes and offices.',
    description:
      'Our Laminate Flooring brings crisp wood-grain realism and refined tones suited to contemporary Delhi NCR apartments and workspaces.',
    images: ['catFlooringWood', 'heroOffice'],
    highlights: ['Clean interlocking planks', 'Contemporary wood shades', 'Complements modern decor', 'Expert installation service'],
  },
  {
    id: 'fl-designer',
    slug: 'designer-flooring',
    name: 'Designer Flooring',
    category: 'flooring',
    featured: false,
    shortDescription: 'Curated flooring tones and patterns aligned to luxury residential and boutique spaces.',
    description:
      'Pair your walls and furnishings with coordinated Designer Flooring selections available to view at our Dwarka showroom.',
    images: ['catFlooringWood', 'heroLounge'],
    highlights: ['Studio-curated shades', 'Balanced grain patterns', 'Complete decor matching', 'Site-specific guidance'],
  },
  {
    id: 'fl-residential',
    slug: 'residential-flooring',
    name: 'Residential Flooring',
    category: 'flooring',
    featured: false,
    shortDescription: 'Comfortable, elegant flooring choices tailored for living rooms, bedrooms and hallways.',
    description:
      'Thoughtfully selected Residential Flooring solutions balancing daily practicality with refined warmth for families across Delhi NCR.',
    images: ['catFlooringWood', 'heroLiving'],
    highlights: ['Ideal for homes & apartments', 'Warm underfoot appearance', 'Multiple neutral hues', 'Professional finishing'],
  },
  {
    id: 'fl-commercial',
    slug: 'commercial-flooring',
    name: 'Commercial Flooring',
    category: 'flooring',
    featured: false,
    shortDescription: 'Smart flooring options for corporate offices, showrooms, studios and retail spaces.',
    description:
      'Upgrade business interiors with polished Commercial Flooring selections tailored to modern workplace aesthetics and professional presentation.',
    images: ['heroOffice', 'catOfficeCarpet'],
    highlights: ['Professional office styling', 'Vinyl, laminate & carpet options', 'Clean corporate tones', 'Delhi NCR installation'],
  },

  // 3. CURTAINS AND BLINDS
  {
    id: 'cb-designer-curtains',
    slug: 'designer-curtains',
    name: 'Designer Curtains',
    category: 'curtains-and-blinds',
    featured: true,
    shortDescription: 'Tailored floor-to-ceiling pleated curtains in champagne, ivory and modern textures.',
    description:
      'Frame your windows with custom-stitched Designer Curtains combining rich drapery fabrics, refined pleating and harmonious sheer layering.',
    images: ['catCurtains', 'heroLiving'],
    highlights: ['Custom stitched to window size', 'Sheer & main drape pairing', 'Luxury neutral palettes', 'Track & rod guidance'],
  },
  {
    id: 'cb-premium-curtains',
    slug: 'premium-curtains',
    name: 'Premium Curtains',
    category: 'curtains-and-blinds',
    featured: false,
    shortDescription: 'Elevated drapery fabrics selected to enrich living rooms, dining areas and bedrooms.',
    description:
      'Explore textured weaves and soft luminous finishes in our Premium Curtains collection, available for bespoke home and villa installations.',
    images: ['catCurtains', 'heroBedroom'],
    highlights: ['Curated drapery fabrics', 'Refined fall & pleating', 'Showroom swatch browsing', 'Expert fitting support'],
  },
  {
    id: 'cb-blackout-curtains',
    slug: 'blackout-curtains',
    name: 'Blackout Curtains',
    category: 'curtains-and-blinds',
    featured: false,
    shortDescription: 'Privacy-focused heavy drapery designed to soften harsh daylight in bedrooms and lounges.',
    description:
      'Achieve serene rest and enhanced window privacy with our tailored Blackout Curtains, offered in muted beige, charcoal, taupe and classic ivory tones.',
    images: ['catCurtains', 'heroBedroom'],
    highlights: ['Enhanced privacy & light control', 'Coordinated neutral shades', 'Layered sheer compatibility', 'Measured custom tailoring'],
  },
  {
    id: 'cb-roller-blinds',
    slug: 'roller-blinds',
    name: 'Roller Blinds',
    category: 'curtains-and-blinds',
    featured: false,
    shortDescription: 'Minimalist clean-lined window blinds offering crisp daylight control.',
    description:
      'Ideal for contemporary homes and offices, Roller Blinds keep window silhouettes uncluttered while adding refined warmth and privacy.',
    images: ['heroOffice', 'catCurtains'],
    highlights: ['Sleek minimal profile', 'Smooth pull operation', 'Suited to homes & offices', 'Custom window sizing'],
  },
  {
    id: 'cb-zebra-blinds',
    slug: 'zebra-blinds',
    name: 'Zebra Blinds',
    category: 'curtains-and-blinds',
    featured: true,
    shortDescription: 'Dual-layer alternating sheer and opaque blinds for effortless day-to-night shading.',
    description:
      'Modern Zebra Blinds let you transition smoothly between softly filtered sunlight and complete privacy with a clean architectural look.',
    images: ['heroOffice', 'catCurtains'],
    highlights: ['Dual-layer light adjustment', 'Modern linear elegance', 'Ideal for cabins & living rooms', 'Tailored installation'],
  },
  {
    id: 'cb-vertical-blinds',
    slug: 'vertical-blinds',
    name: 'Vertical Blinds',
    category: 'curtains-and-blinds',
    featured: false,
    shortDescription: 'Structured vertical window vanes tailored for wide glass openings and office partitions.',
    description:
      'Practical and polished, Vertical Blinds suit floor-to-ceiling windows, sliding doors and corporate meeting rooms across Delhi NCR.',
    images: ['heroOffice', 'catOfficeCarpet'],
    highlights: ['Great for wide windows', 'Directional light tilt', 'Professional office look', 'Measured fitting'],
  },
  {
    id: 'cb-roman-blinds',
    slug: 'roman-blinds',
    name: 'Roman Blinds',
    category: 'curtains-and-blinds',
    featured: false,
    shortDescription: 'Softly folded fabric blinds uniting the warmth of drapery with compact convenience.',
    description:
      'Roman Blinds bring tailored fabric softness to compact windows, study corners, dining nooks and bedrooms.',
    images: ['catCurtains', 'heroBedroom'],
    highlights: ['Elegant stacked folds', 'Wide fabric choice', 'Compact window styling', 'Custom stitched'],
  },
  {
    id: 'cb-window-blinds',
    slug: 'window-blinds',
    name: 'Window Blinds',
    category: 'curtains-and-blinds',
    featured: false,
    shortDescription: 'Complete range of modern window blinds curated for residential and commercial spaces.',
    description:
      'Compare textures, opacity options and sleek operating mechanisms in our showroom Window Blinds range.',
    images: ['heroOffice', 'catCurtains'],
    highlights: ['Multiple blind styles', 'Neutral & accent tones', 'Site measurement support', 'Neat installation'],
  },
  {
    id: 'cb-custom-treatments',
    slug: 'customized-window-treatments',
    name: 'Customized Window Treatments',
    category: 'curtains-and-blinds',
    featured: false,
    shortDescription: 'Combined curtain, sheer and blind solutions planned around your room lighting.',
    description:
      'We help match window treatments directly with your wall finishes, flooring and furniture for a unified interior look.',
    images: ['catCurtains', 'heroLiving'],
    highlights: ['Room-matched styling', 'Layered curtain & blind combos', 'Personalized consultation', 'End-to-end execution'],
  },

  // 4. CARPETS
  {
    id: 'cp-wall-to-wall',
    slug: 'wall-to-wall-carpets',
    name: 'Wall-to-Wall Carpets',
    category: 'carpets',
    featured: true,
    shortDescription: 'Seamless carpeted floors adding softness, comfort and refined acoustics.',
    description:
      'Our Wall-to-Wall Carpets are tailored for bedrooms, lounges, auditoriums and corporate spaces seeking cohesive flooring comfort.',
    images: ['catOfficeCarpet', 'heroLounge'],
    highlights: ['Seamless edge-to-edge finish', 'Soft underfoot comfort', 'Residential & office options', 'Measured laying team'],
  },
  {
    id: 'cp-designer',
    slug: 'designer-carpets',
    name: 'Designer Carpets',
    category: 'carpets',
    featured: false,
    shortDescription: 'Refined patterns and tonal weaves that anchor modern living room seating.',
    description:
      'Define your seating zone with understated Designer Carpets in warm ivory, stone grey, beige and champagne-inspired tones.',
    images: ['heroLounge', 'heroLiving'],
    highlights: ['Statement neutral aesthetics', 'Complements modern sofas', 'Showroom selection', 'Tailored sizing options'],
  },
  {
    id: 'cp-bedroom',
    slug: 'bedroom-carpets',
    name: 'Bedroom Carpets',
    category: 'carpets',
    featured: false,
    shortDescription: 'Plush, serene carpet solutions bringing warmth to personal bedroom suites.',
    description:
      'Step into comfort with Bedroom Carpets thoughtfully curated to pair with upholstered beds, wooden tones and blackout drapery.',
    images: ['heroBedroom', 'catOfficeCarpet'],
    highlights: ['Soft welcoming texture', 'Calm harmonious tones', 'Coordinated with curtains', 'Professional installation'],
  },
  {
    id: 'cp-office',
    slug: 'office-carpets',
    name: 'Office Carpets',
    category: 'carpets',
    featured: false,
    shortDescription: 'Clean modular and commercial carpet solutions for modern corporate offices.',
    description:
      'Elevate conference rooms, executive lounges and open workspaces with textured charcoal, grey and beige Office Carpets.',
    images: ['catOfficeCarpet', 'heroOffice'],
    highlights: ['Corporate-ready textures', 'Clean modular look', 'Smart tonal palettes', 'Delhi NCR supply & laying'],
  },
  {
    id: 'cp-custom',
    slug: 'customized-carpet-solutions',
    name: 'Customized Carpet Solutions',
    category: 'carpets',
    featured: false,
    shortDescription: 'Bespoke carpet layouts tailored to your room dimensions and interior theme.',
    description:
      'Request a tailored carpet layout for residential lounges, offices or hospitality interiors with full measurement guidance.',
    images: ['catOfficeCarpet', 'heroLounge'],
    highlights: ['Tailored dimensions', 'Coordinated room tones', 'Supply & installation', 'Quotation on request'],
  },

  // 5. UV MARBLE SHEETS
  {
    id: 'uv-premium',
    slug: 'premium-uv-marble-sheets',
    name: 'Premium UV Marble Sheets',
    category: 'uv-marble-sheets',
    featured: true,
    shortDescription: 'High-gloss Calacatta and gold-veined UV marble sheets for dramatic feature walls.',
    description:
      'Achieve the timeless look of natural stone cladding on TV walls, lobbies and dining backdrops with our Premium UV Marble Sheets.',
    images: ['catUvMarble', 'heroLounge'],
    highlights: ['High-gloss luxury sheen', 'Elegant stone veining', 'Pairs with brass trims & LED', 'Clean modern installation'],
  },
  {
    id: 'uv-finish',
    slug: 'marble-finish-sheets',
    name: 'Marble Finish Sheets',
    category: 'uv-marble-sheets',
    featured: false,
    shortDescription: 'Refined decorative marble-look sheets suitable for residential and commercial feature walls.',
    description:
      'Create sleek contemporary surfaces with Marble Finish Sheets offered in classic white, ivory, grey and gold-accented veining.',
    images: ['catUvMarble'],
    highlights: ['Seamless vertical appeal', 'Versatile interior application', 'Multiple vein patterns', 'Trim coordination guidance'],
  },
  {
    id: 'uv-decorative',
    slug: 'decorative-marble-designs',
    name: 'Decorative Marble Designs',
    category: 'uv-marble-sheets',
    featured: false,
    shortDescription: 'Statement accent wall designs combining UV marble sheets with fluted panels and lighting.',
    description:
      'Combine Decorative Marble Designs with vertical wall louvers and warm profile lighting for an unforgettable living room or reception centerpiece.',
    images: ['catUvMarble', 'catWallPanels'],
    highlights: ['Designer panel pairing', 'Ideal for TV & foyer walls', 'Showroom sample viewing', 'Skilled installation'],
  },
  {
    id: 'uv-luxury-finishes',
    slug: 'luxury-wall-finishes',
    name: 'Luxury Wall Finishes',
    category: 'uv-marble-sheets',
    featured: false,
    shortDescription: 'Elevated stone-effect finishes crafted to enrich modern interiors effortlessly.',
    description:
      'Curated Luxury Wall Finishes help transform plain walls into refined architectural surfaces with balanced gloss and understated veining.',
    images: ['catUvMarble', 'heroLounge'],
    highlights: ['Refined modern aesthetic', 'Harmonizes with neutral decor', 'Custom layout planning', 'Delhi NCR coverage'],
  },

  // 6. WALL PANELS
  {
    id: 'wpn-pvc',
    slug: 'pvc-wall-panels',
    name: 'PVC Wall Panels',
    category: 'wall-panels',
    featured: true,
    shortDescription: 'Sleek vertical and textured PVC wall panels suited to contemporary Indian interiors.',
    description:
      'Upgrade plain walls with clean-lined PVC Wall Panels available in warm wood tones, matte neutrals and contemporary architectural profiles.',
    images: ['catWallPanels', 'heroOffice'],
    highlights: ['Modern wood & solid tones', 'Neat wall cladding', 'Residential & office friendly', 'Professional installation'],
  },
  {
    id: 'wpn-decorative',
    slug: 'decorative-wall-panels',
    name: 'Decorative Wall Panels',
    category: 'wall-panels',
    featured: false,
    shortDescription: 'Architectural wall panels adding rhythm, shadow play and warmth to key spaces.',
    description:
      'Frame TV consoles, bed backdrops or reception desks with Decorative Wall Panels crafted to complement cove and grazing lighting.',
    images: ['catWallPanels', 'catUvMarble'],
    highlights: ['Warm architectural rhythm', 'Ideal behind TV & sofas', 'Custom accent layouts', 'Precision fitting'],
  },
  {
    id: 'wpn-3d',
    slug: '3d-wall-panels',
    name: '3D Wall Panels',
    category: 'wall-panels',
    featured: false,
    shortDescription: 'Sculptural geometric and linear panel designs that catch ambient light gracefully.',
    description:
      'Introduce subtle depth and tactile sophistication with our curated 3D Wall Panels collection.',
    images: ['catWallPanels'],
    highlights: ['Tactile geometric relief', 'Enhances grazing lights', 'Feature wall focal point', 'Showroom viewing'],
  },
  {
    id: 'wpn-designer',
    slug: 'designer-wall-panels',
    name: 'Designer Wall Panels',
    category: 'wall-panels',
    featured: false,
    shortDescription: 'Curated fluted and slat profiles tailored to refined luxury interiors.',
    description:
      'Blend warm timber grains with clean vertical geometry using our Designer Wall Panels range.',
    images: ['catWallPanels', 'heroOffice'],
    highlights: ['Refined fluted profiles', 'Pairs with UV marble', 'Home & executive spaces', 'Clean edge finishing'],
  },
  {
    id: 'wpn-cladding',
    slug: 'modern-wall-cladding',
    name: 'Modern Wall Cladding',
    category: 'wall-panels',
    featured: false,
    shortDescription: 'Complete wall cladding solutions uniting panels, trims and balanced finishes.',
    description:
      'Give corridors, living walls and office lobbies a polished cohesive look with Modern Wall Cladding.',
    images: ['catWallPanels', 'heroLounge'],
    highlights: ['Cohesive room styling', 'Matched trim finishes', 'Customized wall coverage', 'Delhi NCR service'],
  },

  // 7. ARTIFICIAL GRASS
  {
    id: 'ag-balcony',
    slug: 'balcony-artificial-grass',
    name: 'Balcony Artificial Grass',
    category: 'artificial-grass',
    featured: true,
    shortDescription: 'Lush green turf tailored to transform urban apartment balconies into serene retreats.',
    description:
      'Create a refreshing morning-coffee corner with soft, neat-finish Balcony Artificial Grass designed for Delhi NCR apartments.',
    images: ['catGrassBalcony', 'catGrassRoll', 'catGrassGarden', 'catGrassWall'],
    highlights: ['Lush natural-look greenery', 'Ideal for apartment balconies', 'Neat custom fitting', 'Low everyday upkeep'],
  },
  {
    id: 'ag-garden',
    slug: 'garden-artificial-grass',
    name: 'Garden Artificial Grass',
    category: 'artificial-grass',
    featured: false,
    shortDescription: 'Clean evergreen lawn alternatives for courtyards, sit-outs and outdoor spaces.',
    description:
      'Keep courtyard and sit-out zones looking tidy year-round with Garden Artificial Grass.',
    images: ['catGrassGarden', 'catGrassRoll', 'catGrassBalcony', 'catGrassWall'],
    highlights: ['Year-round green appearance', 'Clean outdoor seating zones', 'Custom measurement', 'Supply & installation'],
  },
  {
    id: 'ag-terrace',
    slug: 'terrace-artificial-grass',
    name: 'Terrace Artificial Grass',
    category: 'artificial-grass',
    featured: false,
    shortDescription: 'Inviting green turf surfaces tailored for rooftop terraces and lounge decks.',
    description:
      'Turn bare concrete terraces into relaxing outdoor lounges with Terrace Artificial Grass.',
    images: ['catGrassRoll', 'catGrassGarden', 'catGrassBalcony', 'catGrassWall'],
    highlights: ['Enhances rooftop lounges', 'Soft welcoming surface', 'Pairs with outdoor decor', 'Delhi NCR coverage'],
  },
  {
    id: 'ag-green-walls',
    slug: 'decorative-green-walls',
    name: 'Decorative Green Walls',
    category: 'artificial-grass',
    featured: false,
    shortDescription: 'Vertical faux foliage wall panels adding refreshing botanical accents indoors or out.',
    description:
      'Bring calm vertical greenery to balconies, cafés, reception backdrops and home foyers with Decorative Green Walls.',
    images: ['catGrassWall', 'catGrassBalcony', 'catGrassGarden', 'catGrassRoll'],
    highlights: ['Striking vertical greenery', 'Balcony & lobby friendly', 'Custom wall framing', 'Clean installation'],
  },

  // 8. HOME AND OFFICE INTERIORS
  {
    id: 'hi-living',
    slug: 'living-room-interiors',
    name: 'Living Room Interiors',
    category: 'home-office-interiors',
    featured: true,
    shortDescription: 'Harmonized living room transformations combining walls, flooring, curtains and decor.',
    description:
      'Bring together wallpapers, fluted wall panels, UV marble TV walls, flooring, designer curtains and rugs into one cohesive living room experience.',
    images: ['heroLiving', 'heroLounge'],
    highlights: ['End-to-end styling coordination', 'Material & palette matching', 'Warm luxury aesthetic', 'Serving Delhi NCR'],
  },
  {
    id: 'hi-bedroom',
    slug: 'bedroom-interiors',
    name: 'Bedroom Interiors',
    category: 'home-office-interiors',
    featured: false,
    shortDescription: 'Calm, personalized bedroom interiors pairing textured walls, flooring and blackout drapery.',
    description:
      'Design restful bedroom sanctuaries featuring tailored headboard feature walls, cozy flooring and refined layered window treatments.',
    images: ['heroBedroom', 'catCurtains'],
    highlights: ['Serene cohesive palettes', 'Feature wall & drapery pairing', 'Customized room layout', 'Quality-focused execution'],
  },
  {
    id: 'hi-office',
    slug: 'office-interiors',
    name: 'Office Interiors',
    category: 'home-office-interiors',
    featured: true,
    shortDescription: 'Polished executive cabins and commercial workspaces built for focus and distinction.',
    description:
      'Create an inspiring workplace with fluted wall panels, laminate or carpet flooring, sleek zebra blinds and refined wall finishes.',
    images: ['heroOffice', 'catOfficeCarpet'],
    highlights: ['Executive & studio solutions', 'Acoustic carpet & blind options', 'Clean modern finishing', 'Delhi NCR coverage'],
  },
  {
    id: 'hi-wall-decor',
    slug: 'wall-decoration',
    name: 'Wall Decoration',
    category: 'home-office-interiors',
    featured: false,
    shortDescription: 'Integrated feature wall styling with wallpapers, panels, marble sheets and art.',
    description:
      'Transform plain walls across homes and workplaces into tailored design highlights reflecting your taste.',
    images: ['catWallPanels', 'catUvMarble'],
    highlights: ['Multi-material combinations', 'Balanced visual proportions', 'Guided material selection', 'Professional fitting'],
  },
  {
    id: 'hi-custom',
    slug: 'customized-interior-solutions',
    name: 'Customized Interior Solutions',
    category: 'home-office-interiors',
    featured: false,
    shortDescription: 'Personalized home and office furnishing guidance matched to your space and preferences.',
    description:
      'Visit our Dwarka showroom or connect on WhatsApp to plan customized interior decoration packages suited to your specific rooms.',
    images: ['heroLounge', 'heroLiving'],
    highlights: ['Personalized guidance', 'Coordinated product sourcing', 'Flexible room scopes', 'Quotation on enquiry'],
  },

  // 9. DECORATIVE ARTWORK
  {
    id: 'da-shiv-parivar',
    slug: 'shiv-parivar-artwork',
    name: 'Shiv Parivar Artwork',
    category: 'decorative-artwork',
    featured: true,
    shortDescription: 'Graceful sacred Shiv Parivar wall artwork curated for serene homes and prayer spaces.',
    description:
      'Bring timeless devotion and refined artistic elegance to your foyer, living area or mandir wall with our curated Shiv Parivar Artwork collection.',
    images: ['catArtwork'],
    highlights: ['Sacred refined composition', 'Ideal for foyers & mandirs', 'Multiple frame aesthetics', 'Custom sizing enquiry'],
  },
  {
    id: 'da-spiritual',
    slug: 'spiritual-wall-artwork',
    name: 'Spiritual Wall Artwork',
    category: 'decorative-artwork',
    featured: false,
    shortDescription: 'Tasteful devotional and sacred geometry wall pieces in muted luxury tones.',
    description:
      'Harmonize spirituality with modern interior design using Spiritual Wall Artwork finished in calm ivory, charcoal and antique gold hues.',
    images: ['catArtwork'],
    highlights: ['Modern devotional aesthetic', 'Balanced neutral & gold tones', 'Refined wall focal point', 'Enquire for sizes'],
  },
  {
    id: 'da-decorative',
    slug: 'decorative-wall-art',
    name: 'Decorative Wall Art',
    category: 'decorative-artwork',
    featured: false,
    shortDescription: 'Curated framed artworks to anchor sofas, consoles and executive cabins.',
    description:
      'Complete bare walls with thoughtfully proportioned Decorative Wall Art complementing modern wallpapers and paneling.',
    images: ['catArtwork', 'catHomeDecor'],
    highlights: ['Curated statement art', 'Complements neutral walls', 'Home & office friendly', 'Custom pairing guidance'],
  },
  {
    id: 'da-custom',
    slug: 'customized-decorative-designs',
    name: 'Customized Decorative Designs',
    category: 'decorative-artwork',
    featured: false,
    shortDescription: 'Tailored decorative wall art themes sized to your room and wall proportions.',
    description:
      'Discuss your desired sacred, abstract or architectural theme and wall measurements with our team for customized decorative artwork.',
    images: ['catArtwork'],
    highlights: ['Custom scale & theme', 'Showroom consultation', 'Harmonized wall styling', 'WhatsApp enquiry available'],
  },

  // 10. HOME DECOR
  {
    id: 'hd-premium',
    slug: 'premium-home-decoration',
    name: 'Premium Home Decoration',
    category: 'home-decor',
    featured: true,
    shortDescription: 'Curated luxury decor pieces bringing warmth, depth and finishing polish.',
    description:
      'Finish every corner thoughtfully with Premium Home Decoration accents curated around warm metallic, ceramic and travertine tones.',
    images: ['catHomeDecor', 'heroLiving'],
    highlights: ['Sculptural luxury styling', 'Cohesive neutral palettes', 'Ideal for consoles & tables', 'Curated showroom range'],
  },
  {
    id: 'hd-accessories',
    slug: 'decorative-accessories',
    name: 'Decorative Accessories',
    category: 'home-decor',
    featured: false,
    shortDescription: 'Refined vases, ceramic vessels, accents and tabletop styling pieces.',
    description:
      'Add tasteful character to coffee tables, sideboards and open shelving with our curated Decorative Accessories.',
    images: ['catHomeDecor'],
    highlights: ['Brass & ceramic accents', 'Balanced minimal forms', 'Giftable home elegance', 'Showroom collection'],
  },
  {
    id: 'hd-wall-decor',
    slug: 'modern-wall-decor',
    name: 'Modern Wall Decor',
    category: 'home-decor',
    featured: false,
    shortDescription: 'Elegant mirrors and modern wall styling elements tailored to luxury homes.',
    description:
      'Reflect light and expand visual space with Modern Wall Decor pieces designed to complement textured walls and consoles.',
    images: ['catHomeDecor', 'catArtwork'],
    highlights: ['Light-enhancing mirrors', 'Clean contemporary frames', 'Foyer & living room ready', 'Styling guidance'],
  },
  {
    id: 'hd-styling',
    slug: 'interior-styling-solutions',
    name: 'Interior Styling Solutions',
    category: 'home-decor',
    featured: false,
    shortDescription: 'Coordinated finishing touches bringing walls, textiles and accents into harmony.',
    description:
      'Receive practical styling guidance uniting your chosen wallpapers, curtains, carpets and decor pieces seamlessly.',
    images: ['catHomeDecor', 'heroLounge'],
    highlights: ['Unified room palette', 'Curated accent placement', 'Home & office styling', 'Enquiry-based support'],
  },

  // 11. PAMPHLET PRINTING
  {
    id: 'pp-custom',
    slug: 'customized-pamphlet-printing',
    name: 'Customized Pamphlet Printing',
    category: 'pamphlet-printing',
    featured: false,
    shortDescription: 'Tailored promotional pamphlet printing designed for clear, refined brand presentation.',
    description:
      'Present your business offerings with neat, professionally printed Customized Pamphlet Printing tailored to your messaging and preferred layout.',
    images: ['catPamphlet'],
    highlights: ['Custom sizes & folds', 'Clean print presentation', 'Enquiry for quantities', 'Design support available'],
  },
  {
    id: 'pp-business',
    slug: 'business-promotional-designs',
    name: 'Business Promotional Designs',
    category: 'pamphlet-printing',
    featured: false,
    shortDescription: 'Structured promotional layouts created to communicate services clearly to customers.',
    description:
      'From local marketing handouts to showroom service overviews, our Business Promotional Designs support clear brand visibility.',
    images: ['catPamphlet'],
    highlights: ['Clear visual hierarchy', 'Tailored brand styling', 'Ready for local campaigns', 'Direct WhatsApp enquiry'],
  },
  {
    id: 'pp-service',
    slug: 'product-and-service-pamphlets',
    name: 'Product and Service Pamphlets',
    category: 'pamphlet-printing',
    featured: false,
    shortDescription: 'Organized catalogue-style pamphlets highlighting your core products and services.',
    description:
      'Share concise, attractive product and service highlights with clients using custom Product and Service Pamphlets.',
    images: ['catPamphlet'],
    highlights: ['Organized service overview', 'Custom layout options', 'Ideal for showrooms & events', 'Quotation on request'],
  },
];
