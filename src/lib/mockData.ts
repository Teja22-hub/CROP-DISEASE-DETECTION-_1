export interface CropInfo {
  id: string;
  name: string;
  scientificName: string;
  category: 'Vegetable' | 'Fruit' | 'Grain' | 'Cash Crop';
  icon: string;
  image: string;
  description: string;
  optimalTemp: string;
  season: string;
}

export interface DiseaseInfo {
  id: string;
  cropId: string;
  cropName: string;
  name: string;
  scientificName: string;
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  image: string;
  description: string;
  symptoms: string[];
  causes: string[];
  diseaseCycle: string;
  weatherConditions: string;
  organicTreatment: string[];
  chemicalTreatment: string[];
  recommendedPesticides: string[];
  fertilizers: string[];
  prevention: string[];
  recoveryTime: string;
  faqs: { question: string; answer: string }[];
}

export interface AgriCenter {
  id: string;
  name: string;
  type: 'Soil Testing Lab' | 'Fertilizer Store' | 'Government Office' | 'Veterinary & Agri Clinic' | 'Seed Store';
  address: string;
  phone: string;
  rating: number;
  distance: string;
  lat: number;
  lng: number;
}

export interface ForumPost {
  id: string;
  author: string;
  authorRole: 'Farmer' | 'Agriculture Expert' | 'Admin';
  authorAvatar: string;
  title: string;
  crop: string;
  content: string;
  image?: string;
  date: string;
  likes: number;
  commentsCount: number;
  category: 'Disease Diagnosis' | 'Organic Farming' | 'Government Schemes' | 'General Care';
  comments: {
    id: string;
    author: string;
    authorRole: 'Farmer' | 'Agriculture Expert' | 'Admin';
    text: string;
    date: string;
    isVerifiedExpert?: boolean;
  }[];
}

export interface Article {
  id: string;
  title: string;
  author: string;
  authorTitle: string;
  date: string;
  category: string;
  readTime: string;
  summary: string;
  content: string;
  image: string;
}

export const CROPS_DATA: CropInfo[] = [
  {
    id: 'tomato',
    name: 'Tomato',
    scientificName: 'Solanum lycopersicum',
    category: 'Vegetable',
    icon: '🍅',
    image: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=600&q=80',
    description: 'Popular nightshade crop vulnerable to blights, wilts, and leaf mold.',
    optimalTemp: '20°C - 27°C',
    season: 'Warm Season / Year-round in greenhouse',
  },
  {
    id: 'potato',
    name: 'Potato',
    scientificName: 'Solanum tuberosum',
    category: 'Vegetable',
    icon: '🥔',
    image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=600&q=80',
    description: 'Major tuber crop prone to Phytophthora infestans (Late Blight) and Early Blight.',
    optimalTemp: '15°C - 20°C',
    season: 'Cool Season / Winter Crop',
  },
  {
    id: 'rice',
    name: 'Rice',
    scientificName: 'Oryza sativa',
    category: 'Grain',
    icon: '🌾',
    image: 'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=600&q=80',
    description: 'Staple grain subject to Rice Blast, Bacterial Leaf Blight, and Sheath Blight.',
    optimalTemp: '24°C - 32°C',
    season: 'Kharif / Monsoon Season',
  },
  {
    id: 'wheat',
    name: 'Wheat',
    scientificName: 'Triticum aestivum',
    category: 'Grain',
    icon: '🌾',
    image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=80',
    description: 'Crucial cereal crop affected by Rusts, Powdery Mildew, and Loose Smut.',
    optimalTemp: '12°C - 25°C',
    season: 'Rabi / Winter Season',
  },
  {
    id: 'cotton',
    name: 'Cotton',
    scientificName: 'Gossypium hirsutum',
    category: 'Cash Crop',
    icon: '☁️',
    image: 'https://images.unsplash.com/photo-1606041008023-472dfb5e530f?auto=format&fit=crop&w=600&q=80',
    description: 'Important fiber crop susceptible to Leaf Curl Virus and Alternaria Leaf Spot.',
    optimalTemp: '25°C - 35°C',
    season: 'Summer / Kharif',
  },
  {
    id: 'corn',
    name: 'Corn (Maize)',
    scientificName: 'Zea mays',
    category: 'Grain',
    icon: '🌽',
    image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=600&q=80',
    description: 'Versatile grain vulnerable to Common Rust, Northern Leaf Blight, and Smut.',
    optimalTemp: '18°C - 30°C',
    season: 'Kharif & Spring',
  },
  {
    id: 'soybean',
    name: 'Soybean',
    scientificName: 'Glycine max',
    category: 'Grain',
    icon: '🫛',
    image: 'https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=600&q=80',
    description: 'Protein-rich legume prone to Soybean Rust and Frogeye Leaf Spot.',
    optimalTemp: '20°C - 30°C',
    season: 'Kharif / Monsoon',
  },
  {
    id: 'apple',
    name: 'Apple',
    scientificName: 'Malus domestica',
    category: 'Fruit',
    icon: '🍎',
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=600&q=80',
    description: 'Temperate fruit susceptible to Apple Scab, Cedar Apple Rust, and Powdery Mildew.',
    optimalTemp: '10°C - 24°C',
    season: 'Temperate Climate / Perennial',
  },
  {
    id: 'banana',
    name: 'Banana',
    scientificName: 'Musa acuminata',
    category: 'Fruit',
    icon: '🍌',
    image: 'https://images.unsplash.com/photo-1528825871115-3581a5387919?auto=format&fit=crop&w=600&q=80',
    description: 'Tropical fruit vulnerable to Black Sigatoka and Panama Wilt.',
    optimalTemp: '26°C - 30°C',
    season: 'Year-round Tropical',
  },
  {
    id: 'mango',
    name: 'Mango',
    scientificName: 'Mangifera indica',
    category: 'Fruit',
    icon: '🥭',
    image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?auto=format&fit=crop&w=600&q=80',
    description: 'King of fruits susceptible to Anthracnose, Powdery Mildew, and Sooty Mold.',
    optimalTemp: '24°C - 30°C',
    season: 'Summer Harvest',
  },
  {
    id: 'grapes',
    name: 'Grapes',
    scientificName: 'Vitis vinifera',
    category: 'Fruit',
    icon: '🍇',
    image: 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=600&q=80',
    description: 'High-value fruit prone to Downy Mildew, Black Rot, and Esca.',
    optimalTemp: '15°C - 30°C',
    season: 'Spring / Summer',
  },
  {
    id: 'chili',
    name: 'Chili / Pepper',
    scientificName: 'Capsicum annuum',
    category: 'Vegetable',
    icon: '🌶️',
    image: 'https://images.unsplash.com/photo-1588252303782-7ccf8fba8264?auto=format&fit=crop&w=600&q=80',
    description: 'Spicy pepper crop prone to Chili Leaf Curl Virus and Cercospora Leaf Spot.',
    optimalTemp: '20°C - 30°C',
    season: 'Year-round in warm areas',
  },
  {
    id: 'cucumber',
    name: 'Cucumber',
    scientificName: 'Cucumis sativus',
    category: 'Vegetable',
    icon: '🥒',
    image: 'https://images.unsplash.com/photo-1449300079323-02e209d9d3a6?auto=format&fit=crop&w=600&q=80',
    description: 'Fast-growing vine vegetable vulnerable to Downy Mildew and Gummy Stem Blight.',
    optimalTemp: '18°C - 28°C',
    season: 'Summer / Spring',
  },
  {
    id: 'onion',
    name: 'Onion',
    scientificName: 'Allium cepa',
    category: 'Vegetable',
    icon: '🧅',
    image: 'https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&w=600&q=80',
    description: 'Essential culinary crop affected by Purple Blotch and Stemphylium Leaf Blight.',
    optimalTemp: '13°C - 24°C',
    season: 'Rabi & Kharif',
  },
  {
    id: 'sugarcane',
    name: 'Sugarcane',
    scientificName: 'Saccharum officinarum',
    category: 'Cash Crop',
    icon: '🎋',
    image: 'https://images.unsplash.com/photo-1590005354167-6da97870c757?auto=format&fit=crop&w=600&q=80',
    description: 'Major industrial cash crop prone to Red Rot and Rust.',
    optimalTemp: '20°C - 35°C',
    season: 'Perennial (12-18 months)',
  },
  {
    id: 'tea',
    name: 'Tea / Coffee',
    scientificName: 'Camellia sinensis',
    category: 'Cash Crop',
    icon: '☕',
    image: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80',
    description: 'Highland plantation crop prone to Blister Blight and Coffee Rust (Hemileia vastatrix).',
    optimalTemp: '18°C - 25°C',
    season: 'Perennial Plantation',
  }
];

export const DISEASES_DATA: DiseaseInfo[] = [
  {
    id: 'tomato-late-blight',
    cropId: 'tomato',
    cropName: 'Tomato',
    name: 'Late Blight',
    scientificName: 'Phytophthora infestans',
    severity: 'High',
    image: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=600&q=80',
    description: 'A devastating oomycete pathogen causing rapid water-soaked leaf lesions, white fungal growth, and complete plant defoliation.',
    symptoms: [
      'Irregular water-soaked dark green to brownish lesions on upper leaves',
      'White downy fungal growth on underside of leaves in humid conditions',
      'Dark brown to black lesions on petioles and stems',
      'Rapid wilting and rotting of fruit with firm brown patches'
    ],
    causes: [
      'Extended leaf wetness (>10 hours)',
      'High relative humidity (>90%)',
      'Cool to moderate temperatures (15°C - 22°C)',
      'Wind-blown sporangia from infected potato or tomato fields'
    ],
    diseaseCycle: 'Sporangia germinate directly or release motile zoospores under free moisture, penetrating host tissues within 2 hours.',
    weatherConditions: 'Favorable under cool, rainy, overcast conditions with heavy morning dews.',
    organicTreatment: [
      'Apply Copper Octanoate or Bordeaux mixture (1%) every 5-7 days.',
      'Spray Neem leaf extract with Trichoderma viride biopesticide.',
      'Remove and burn infected leaves immediately.'
    ],
    chemicalTreatment: [
      'Spray Mancozeb 75% WP @ 2.5 g/L water or Chlorothalonil @ 2 g/L.',
      'Systemic spray: Metalaxyl 8% + Mancozeb 64% WP (Ridomil Gold) @ 2 g/L.'
    ],
    recommendedPesticides: ['Ridomil Gold MZ', 'Kocide 3000', 'Equus 720'],
    fertilizers: ['Balanced N-P-K (10-26-26)', 'Calcium Nitrate foliage spray to strengthen cell walls'],
    prevention: [
      'Maintain wide crop row spacing (60cm) for optimal air ventilation.',
      'Use drip irrigation instead of overhead sprinklers.',
      'Plant resistant cultivars such as Mountain Magic or Defiant PHR.'
    ],
    recoveryTime: '10 - 14 Days with immediate systemic treatment',
    faqs: [
      {
        question: 'Can fruit infected with Late Blight be eaten?',
        answer: 'Infected fruit develops a bitter taste and rots quickly; it is not recommended for consumption or seed storage.'
      },
      {
        question: 'How fast does Late Blight spread?',
        answer: 'Under wet conditions, Late Blight can destroy an entire tomato field within 7 to 10 days.'
      }
    ]
  },
  {
    id: 'potato-early-blight',
    cropId: 'potato',
    cropName: 'Potato',
    name: 'Early Blight',
    scientificName: 'Alternaria solani',
    severity: 'Medium',
    image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=600&q=80',
    description: 'Fungal disease characterized by target-board concentric dark spots on older leaves, leading to premature senescing.',
    symptoms: [
      'Concentric circular target-board spots on lower leaves',
      'Yellow chlorotic halo around leaf spots',
      'Premature leaf drop starting from plant base upward',
      'Sunken brown leathery spots on tubers'
    ],
    causes: [
      'Alternating wet and dry weather cycles',
      'Nutrient deficiency (low nitrogen or potassium)',
      'Plant stress during tuber bulking stage'
    ],
    diseaseCycle: 'Conidia survive in crop residue and soil, dispersed by wind and rain splash onto vulnerable lower foliage.',
    weatherConditions: 'Warm temperatures (24°C - 29°C) with high humidity and intermittent rain.',
    organicTreatment: [
      'Apply Bacillus subtilis bio-fungicide weekly.',
      'Foliar spray of Potassium Bicarbonate (5g/L) + horticultural soap.'
    ],
    chemicalTreatment: [
      'Apply Azoxystrobin 23% SC @ 1 ml/L or Difenoconazole 25% EC @ 0.5 ml/L.',
      'Mancozeb 75% WP @ 2g/L as preventative barrier.'
    ],
    recommendedPesticides: ['Quadris', 'Score 250 EC', 'Antracol'],
    fertilizers: ['Potassium Sulfate (SOP)', 'Ammonium Sulfate for balanced vegetative growth'],
    prevention: [
      'Practice 3-year crop rotation away from solanaceous crops.',
      'Apply thick straw mulch to prevent soil-to-leaf spore splashing.',
      'Ensure balanced NPK fertilization.'
    ],
    recoveryTime: '7 - 10 Days',
    faqs: [
      {
        question: 'What is the difference between Early and Late Blight?',
        answer: 'Early Blight shows concentric target-like rings on older leaves in warm weather, whereas Late Blight forms wet dark lesions with white mold in cool, wet weather.'
      }
    ]
  },
  {
    id: 'rice-blast',
    cropId: 'rice',
    cropName: 'Rice',
    name: 'Rice Blast',
    scientificName: 'Magnaporthe oryzae',
    severity: 'Critical',
    image: 'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?auto=format&fit=crop&w=600&q=80',
    description: 'Destructive fungal pathogen attacking leaf, neck, and node parts, causing spindle-shaped diamond lesions and panicle breakage.',
    symptoms: [
      'Spindle or diamond-shaped lesions with gray/white centers and reddish-brown borders',
      'Blackening and rot at the panicle neck (Neck Blast)',
      'Empty or partially filled sterile grains (Whiteheads)',
      'Node necrosis causing tillers to break easily'
    ],
    causes: [
      'Excessive nitrogenous fertilization',
      'Low nighttime temperatures with high humidity (>90%)',
      'Drought stress followed by heavy dew formation'
    ],
    diseaseCycle: 'Wind-borne airborne spores infect leaves through stomata or direct cuticle penetration.',
    weatherConditions: 'Night temp 17°C - 23°C, leaf wetness duration >12 hours.',
    organicTreatment: [
      'Spray Pseudomonas fluorescens @ 10g/L or 2% Neem oil solution.',
      'Apply wood ash dusted over wet leaves in early morning.'
    ],
    chemicalTreatment: [
      'Spray Tricyclazole 75% WP @ 0.6 g/L water at tillering stage.',
      'Apply Isoprothiolane 40% EC @ 1.5 ml/L or Kasugamycin 3% SL @ 2 ml/L.'
    ],
    recommendedPesticides: ['Beam 75 WP', 'Fuji-One', 'Kasumin'],
    fertilizers: ['Silicon fertilizers (Calcium Silicate @ 200 kg/ha)', 'Split Nitrogen application'],
    prevention: [
      'Avoid heavy single applications of nitrogenous fertilizers.',
      'Maintain continuous shallow water depth in rice paddies.',
      'Use blast-resistant varieties like IR64 or Swarna Sub-1.'
    ],
    recoveryTime: '12 - 18 Days',
    faqs: [
      {
        question: 'When is Rice Blast most dangerous?',
        answer: 'During the booting and panicle emergence stages, as neck blast directly damages grain yields.'
      }
    ]
  },
  {
    id: 'corn-common-rust',
    cropId: 'corn',
    cropName: 'Corn (Maize)',
    name: 'Common Rust',
    scientificName: 'Puccinia sorghi',
    severity: 'Medium',
    image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=600&q=80',
    description: 'Rust fungus producing golden-brown to cinnamon pustules on both upper and lower leaf surfaces.',
    symptoms: [
      'Small oval pustules powdery golden-brown on leaves',
      'Pustules turn black late in season as teliospores form',
      'Yellowing and premature necrosis of leaf tips'
    ],
    causes: [
      'Cool temperatures (16°C - 23°C)',
      'High humidity (>95%) and prolonged dew',
      'Spores blown in on wind currents from southern regions'
    ],
    diseaseCycle: 'Urediniospores infect maize foliage and reproduce rapidly in cycles of 7-14 days.',
    weatherConditions: 'Cool, humid weather with frequent cloud cover.',
    organicTreatment: [
      'Spray wettable sulfur @ 3g/L water.',
      'Apply compost tea rich in beneficial micro-organisms.'
    ],
    chemicalTreatment: [
      'Spray Pyraclostrobin + Fluxapyroxad (Headline AMP) @ 1 ml/L.',
      'Propiconazole 25% EC @ 1 ml/L.'
    ],
    recommendedPesticides: ['Headline AMP', 'Tilt 250 EC', 'Stratego YLD'],
    fertilizers: ['Potash (MOP) to improve leaf turgor and cell wall resistance'],
    prevention: [
      'Plant rust-resistant hybrid seed varieties.',
      'Plant early in season to avoid peak spore migration windows.'
    ],
    recoveryTime: '7 - 12 Days',
    faqs: [
      {
        question: 'Does Common Rust kill the corn plant?',
        answer: 'Rarely kills adult plants, but severe early infection reduces photosynthesis and ear fill size.'
      }
    ]
  },
  {
    id: 'apple-scab',
    cropId: 'apple',
    cropName: 'Apple',
    name: 'Apple Scab',
    scientificName: 'Venturia inaequalis',
    severity: 'High',
    image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?auto=format&fit=crop&w=600&q=80',
    description: 'Fungal infection causing olive-green velvety leaf spots and corky scabs on developing fruit.',
    symptoms: [
      'Olive-green to brown velvety spots on leaf surface',
      'Leaves turn yellow and drop prematurely',
      'Sunken corky brown scabs on fruit skin leading to fruit cracking'
    ],
    causes: ['Spring rain splash carrying over-wintered ascospores from fallen orchard leaves.'],
    diseaseCycle: 'Primary spores infect tender new green leaves during spring rain events.',
    weatherConditions: 'Wet foliage at 10°C - 24°C for 9-18 hours continuous wetness.',
    organicTreatment: ['Apply Liquid Lime Sulfur during green tip stage', 'Spray Copper hydroxide before bud burst.'],
    chemicalTreatment: ['Spray Myclobutanil 10% WP @ 0.4 g/L', 'Captan 50% WP @ 2.5 g/L water.'],
    recommendedPesticides: ['Rally 40W', 'Captan 80WDG', 'Inspire Super'],
    fertilizers: ['Urea 5% foliar spray post-harvest to speed up leaf decomposition'],
    prevention: ['Rake and compost or destroy leaf litter under trees during winter.', 'Prune orchard canopy for sunlight penetration.'],
    recoveryTime: '14 - 21 Days',
    faqs: [{ question: 'Are scabby apples safe to eat?', answer: 'Yes, peel the scabbed outer skin off; the flesh underneath is non-toxic.' }]
  }
];

export const NEARBY_CENTERS: AgriCenter[] = [
  {
    id: '1',
    name: 'Krishi Vigyan Kendra (KVK) Central Lab',
    type: 'Soil Testing Lab',
    address: 'NH-44 Agricultural University Campus, Regional Zone',
    phone: '+91 98765 43210',
    rating: 4.8,
    distance: '3.2 km',
    lat: 17.3850,
    lng: 78.4867
  },
  {
    id: '2',
    name: 'GreenField Agri Inputs & Fertilizer Store',
    type: 'Fertilizer Store',
    address: 'Main Market Road, Shop #14, Green Market',
    phone: '+91 98123 88776',
    rating: 4.6,
    distance: '1.8 km',
    lat: 17.3920,
    lng: 78.4910
  },
  {
    id: '3',
    name: 'District Agriculture & Extension Office',
    type: 'Government Office',
    address: 'Collectorate Complex, Civil Lines',
    phone: '040-23456789',
    rating: 4.5,
    distance: '5.1 km',
    lat: 17.3780,
    lng: 78.4730
  },
  {
    id: '4',
    name: 'Kisan Bio-Pesticide & Certified Seed Depot',
    type: 'Seed Store',
    address: 'Opposite Grain Mandi Gate 2',
    phone: '+91 97788 11223',
    rating: 4.7,
    distance: '2.5 km',
    lat: 17.4010,
    lng: 78.4810
  },
  {
    id: '5',
    name: 'Pashu Swasthya & Crop Care Diagnostic Clinic',
    type: 'Veterinary & Agri Clinic',
    address: 'Station Road, Near Co-operative Bank',
    phone: '+91 94455 66778',
    rating: 4.9,
    distance: '4.0 km',
    lat: 17.3990,
    lng: 78.5020
  }
];

export const FORUM_POSTS: ForumPost[] = [
  {
    id: 'post-1',
    author: 'Ramesh Patel',
    authorRole: 'Farmer',
    authorAvatar: '👨‍🌾',
    title: 'Severe yellowing on lower leaves of my Tomato crop - Is it Early Blight?',
    crop: 'Tomato',
    content: 'My 45-day-old tomato crop has circular dark brown spots with yellow rings on the lower leaves. Humidity has been high (88%) for the last 3 days. What is the organic remedy before it spreads to upper leaves?',
    image: 'https://images.unsplash.com/photo-1592841200221-a6898f307baa?auto=format&fit=crop&w=600&q=80',
    date: '2 hours ago',
    likes: 14,
    commentsCount: 3,
    category: 'Disease Diagnosis',
    comments: [
      {
        id: 'c1',
        author: 'Dr. Suresh Kumar (Agronomist)',
        authorRole: 'Agriculture Expert',
        text: 'Hello Ramesh, yes, these target-like concentric rings indicate Early Blight (Alternaria solani). Immediately remove affected lower leaves and spray Copper Oxychloride @ 3g/L or Neem oil 5ml/L + soap solution. Ensure lower drip irrigation to prevent soil splash.',
        date: '1 hour ago',
        isVerifiedExpert: true
      },
      {
        id: 'c2',
        author: 'Vikram Singh',
        authorRole: 'Farmer',
        text: 'I faced the same problem last week. Trichoderma viride bio-spray worked really well for me alongside removing infected bottom leaves!',
        date: '45 mins ago'
      }
    ]
  },
  {
    id: 'post-2',
    author: 'Sunita Devi',
    authorRole: 'Farmer',
    authorAvatar: '👩‍🌾',
    title: 'Best organic fertilizer schedule for Rice booting stage?',
    crop: 'Rice',
    content: 'Our Paddy field is entering panicle initiation stage. We want to avoid chemical urea overload to prevent blast attacks. Any bio-fertilizer recommendations?',
    date: '5 hours ago',
    likes: 22,
    commentsCount: 2,
    category: 'Organic Farming',
    comments: [
      {
        id: 'c3',
        author: 'Dr. Anita Verma',
        authorRole: 'Agriculture Expert',
        text: 'For organic booting stage management: Apply Azospirillum & Phosphobacteria bio-fertilizers @ 2kg/acre mixed with well-rotted vermicompost. Spray Vermiwash (10%) + Liquid Fermented Jeevamrut for nitrogen and micro-nutrients.',
        date: '3 hours ago',
        isVerifiedExpert: true
      }
    ]
  }
];

export const ARTICLES_DATA: Article[] = [
  {
    id: 'art-1',
    title: 'Integrated Pest & Disease Management (IPM) for Rainy Season Crops',
    author: 'Dr. K. V. Sharma',
    authorTitle: 'Senior Plant Pathologist, ICAR',
    date: 'July 24, 2026',
    category: 'Crop Protection',
    readTime: '5 min read',
    summary: 'Essential strategies for preventing monsoon fungal blights, rusts, and bacterial soft rots using cultural, biological, and minimum chemical inputs.',
    content: 'Monsoon brings high relative humidity (above 85%) and temperature fluctuations between 22°C to 28°C—ideal breeding ground for phytopathogenic fungi and bacteria...',
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=600&q=80'
  },
  {
    id: 'art-2',
    title: 'Soil Health & Micro-Nutrient Management for High-Yield Tomato & Chili',
    author: 'Dr. Meena Reddy',
    authorTitle: 'Soil Scientist & Agronomist',
    date: 'July 18, 2026',
    category: 'Soil & Nutrition',
    readTime: '7 min read',
    summary: 'How Calcium, Magnesium, and Zinc deficiencies trigger leaf curl, blossom end rot, and reduced disease resistance in nightshade crops.',
    content: 'Balanced nutrition acts as the first line of immune defense in crops. Calcium deficiency weakens cell walls, allowing Phytophthora zoospores to easily penetrate host tissue...',
    image: 'https://images.unsplash.com/photo-1592417817098-8f3d6eb231fc?auto=format&fit=crop&w=600&q=80'
  }
];

export const AI_MODELS_INFO = [
  {
    id: 'model-v4',
    name: 'CropNet ResNet-50 Vision Transformer',
    version: '4.2.0',
    accuracy: '98.6%',
    classesSupported: 42,
    latency: '180 ms',
    status: 'ACTIVE_PRODUCTION',
    lastTrained: 'July 2026',
    framework: 'PyTorch / ONNX Runtime'
  },
  {
    id: 'model-lite',
    name: 'MobileNetV3 Edge Lite (Mobile/Offline)',
    version: '2.1.0',
    accuracy: '95.4%',
    classesSupported: 38,
    latency: '45 ms',
    status: 'STANDBY',
    lastTrained: 'June 2026',
    framework: 'TensorFlow Lite'
  }
];
