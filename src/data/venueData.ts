import goldenPalmEntrance from '../assets/images/golden_palm_entrance_1785240442088.jpg';
import redRoseStage from '../assets/images/red_rose_stage_1785240463109.jpg';
import wisteriaHallInterior from '../assets/images/wisteria_hall_interior_1785240488117.jpg';
import goldTrussStage from '../assets/images/gold_truss_stage_1785240506860.jpg';
import farmhouseLawn from '../assets/images/farmhouse_lawn_1785240525605.jpg';

export interface MenuPackage {
  id: string;
  name: string;
  nameUrdu: string;
  pricePerHead: number;
  popular?: boolean;
  tagline: string;
  description: string;
  items: string[];
}

export interface Facility {
  id: string;
  title: string;
  titleUrdu: string;
  description: string;
  iconName: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'all' | 'entrance' | 'marquee' | 'stage' | 'farmhouse';
  imageUrl: string;
  description: string;
}

export interface EventType {
  title: string;
  titleUrdu: string;
  subtitle: string;
  description: string;
  recommendedSpace: string;
  capacity: string;
  icon: string;
}

export const VENUE_INFO = {
  name: "Golden Palm Marquee & Farmhouse",
  nameUrdu: "گولڈن پام مارکی اینڈ فارم ہاؤس - فیصل آباد",
  location: "Faisalabad, Pakistan",
  fullAddress: "83V3+7R4, Main Samundri Road, Yasir Town, Faisalabad 38000, Pakistan",
  primaryPhone: "+92 300 4436033",
  primaryPhoneClean: "923004436033",
  altPhone: "+92 310 4786033",
  altPhoneClean: "923104786033",
  landline: "041-2660233",
  rating: 4.4,
  reviewCount: 899,
  openingHours: "Monday – Sunday: 11:00 AM – 11:00 PM",
  nearbyLandmarks: "Near Four Seasons, Main Samundri Road, Yasir Town, Faisalabad",
  facebookUrl: "https://www.facebook.com/GoldenPalmMarquee",
  googleMapsDirectionsUrl: "https://maps.google.com/?q=Golden+Palm+Marquee+Main+Samundri+Road+Faisalabad",
  pricing: {
    perHeadMin: 2200,
    perHeadMax: 4500,
    stageDecorStart: 15000,
    djCost: 5000,
    advanceBooking: 30000,
  }
};

export const IMAGES = {
  entrance: goldenPalmEntrance,
  redRoseStage: redRoseStage,
  wisteriaHall: wisteriaHallInterior,
  goldTrussStage: goldTrussStage,
  farmhouseLawn: farmhouseLawn,
};

export const MENU_PACKAGES: MenuPackage[] = [
  {
    id: 'bronze',
    name: 'Traditional Royal Package',
    nameUrdu: 'روایتی شاہی پیکیج',
    pricePerHead: 2200,
    tagline: 'Authentic Pakistani Wedding Banquet',
    description: 'Classic & delicious Pakistani wedding banquet menu with traditional favorites.',
    items: [
      'Chicken Biryani / Degi Pulao',
      'Special Chicken Qorma / Karahi',
      'Rogni Nan & Khameeri Roti',
      'Fresh Garden Salad & Mint Raita',
      'Shahi Kheer OR Gajar Halwa',
      'Assorted Cold Drinks & Mineral Water'
    ]
  },
  {
    id: 'silver',
    name: 'Executive Regal Package',
    nameUrdu: 'ایگزیکٹو ریگل پیکیج',
    pricePerHead: 3200,
    popular: true,
    tagline: 'Our Most Demanded Wedding Menu',
    description: 'Most popular choice featuring mutton delicacy, live tandoor nan counter, and barbecue kebabs.',
    items: [
      'Mutton Degi Qorma / Mutton Kunna',
      'Special Chicken Biryani (Long Grain Basmati)',
      'Live Chicken Seekh Kabab Counter',
      'Live Tandoori Nan / Taftan & Sesame Roti',
      'Executive Fresh Salad Bar & Special Dips',
      'Custard Tart OR Hot Gulab Jamun with Ice Cream',
      'Doodh Patti Tea OR Green Tea',
      'Assorted Soft Drinks & Mineral Water'
    ]
  },
  {
    id: 'gold',
    name: 'Imperial Grand Feast',
    nameUrdu: 'امپیریل گرینڈ فیسٹ',
    pricePerHead: 4500,
    tagline: 'VIP Royal Experience with Live BBQ',
    description: 'Ultimate grand luxury feast with live BBQ counters, mutton delicacy, and lavish dessert buffet.',
    items: [
      'Special Mutton Kunna / Mutton White Karahi',
      'Special Chicken Mughlai Handi',
      'Special Kabuli Pulao / Mutton Yakhni Biryani',
      'Live BBQ Station (Reshmi Kabab & Malai Boti)',
      'Assorted Luxury Naans (Garlic, Roghani, Kalonji)',
      'Grand Dessert Buffet (Kulfa Ice Cream, Live Jalebi, Shahi Kheer, Halwa)',
      'Signature Mocktail Welcome Drinks',
      'Green Tea / Kashmiri Chai',
      'Chilled Soft Drinks & Premium Water'
    ]
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'item-1',
    title: 'Golden Palm Illuminated Facade',
    category: 'entrance',
    imageUrl: goldenPalmEntrance,
    description: 'Main night entrance featuring the signature Golden Palm emblem and glowing architectural spotlights on Main Samundri Road.'
  },
  {
    id: 'item-2',
    title: 'Grand Red Rose Stage Canopy',
    category: 'stage',
    imageUrl: redRoseStage,
    description: 'Lavish stage decoration framed with thousands of fresh red roses, crystal chandeliers, and warm ambient spotlights.'
  },
  {
    id: 'item-3',
    title: 'Wisteria Floral Ceiling Hall',
    category: 'marquee',
    imageUrl: wisteriaHallInterior,
    description: 'Air-conditioned main marquee with hanging wisteria flower ceiling, polished wooden walkway, and luxury couch seating.'
  },
  {
    id: 'item-4',
    title: 'Gold Truss & Disco Lighting Stage',
    category: 'stage',
    imageUrl: goldTrussStage,
    description: 'Modern metallic gold truss structure equipped with stage spot lights, disco mirror ball, and marble pattern walkway.'
  },
  {
    id: 'item-5',
    title: 'Spacious Outdoor Farmhouse Lawn',
    category: 'farmhouse',
    imageUrl: farmhouseLawn,
    description: 'Lush green farmhouse lawn lit by romantic fairy lights, hosting up to 2,000 guests under open skies.'
  }
];

export const FACILITIES: Facility[] = [
  {
    id: 'ac',
    title: 'Fully Air-Conditioned Marquee',
    titleUrdu: 'مکمل ایئر کنڈیشنڈ ہال',
    description: 'Heavy-duty commercial chillers ensuring optimal temperature control during all seasons for indoor comfort.',
    iconName: 'Snowflake'
  },
  {
    id: 'farmhouse',
    title: 'Spacious Farmhouse Lawn',
    titleUrdu: 'وسیع فارم ہاؤس لان',
    description: 'Vast open-air green lawn accommodating up to 2,000 guests for open sky celebrations.',
    iconName: 'Trees'
  },
  {
    id: 'parking',
    title: '500+ Car Parking Capacity',
    titleUrdu: '500+ گاڑیوں کی پارکنگ',
    description: 'Massive, secure paved parking area with dedicated valet drivers and security attendants.',
    iconName: 'Car'
  },
  {
    id: 'bridal',
    title: 'Private Executive Bridal Room',
    titleUrdu: 'خصوصی برائیڈل روم',
    description: 'Air-conditioned, plush bridal dressing suite with full mirrors, private restroom, and seating.',
    iconName: 'Crown'
  },
  {
    id: 'stage',
    title: 'Modern Stage Decoration',
    titleUrdu: 'جدید سٹیج ڈیکوریشن',
    description: 'In-house floral designers and lighting engineers for customized Baraat, Walima, and Mehndi stages.',
    iconName: 'Sparkles'
  },
  {
    id: 'catering',
    title: 'Professional Catering Services',
    titleUrdu: 'اعلیٰ کوالٹی کیٹرنگ',
    description: 'Master chefs preparing authentic, hygienic Pakistani, Mughlai, and BBQ cuisine live.',
    iconName: 'Utensils'
  },
  {
    id: 'generator',
    title: '100% Generator Power Backup',
    titleUrdu: '100% جنریٹر بیک اپ',
    description: 'Heavy commercial power generators ensuring seamless, uninterrupted event execution.',
    iconName: 'Zap'
  },
  {
    id: 'security',
    title: '24/7 Security & CCTV',
    titleUrdu: '24/7 سیکورٹی اور سی سی ٹی وی',
    description: 'Trained security staff, walk-through gates, and active CCTV surveillance across the venue.',
    iconName: 'ShieldCheck'
  },
  {
    id: 'sound',
    title: 'High-Fidelity Sound & DJ',
    titleUrdu: 'ساؤنڈ سسٹم اور ڈی جے',
    description: 'State-of-the-art sound system, wireless microphones, and DJ floor lighting setups.',
    iconName: 'Music'
  },
  {
    id: 'event-mgmt',
    title: 'Full Event Management',
    titleUrdu: 'مکمل ایونٹ مینجمنٹ',
    description: 'Dedicated event coordinators taking care of entry fireworks, guest welcome, and schedule.',
    iconName: 'UserCheck'
  }
];

export const SUITABLE_EVENTS: EventType[] = [
  {
    title: 'Baraat & Wedding Ceremonies',
    titleUrdu: 'بارات کی تقریب',
    subtitle: 'Grand Traditional Celebrations',
    description: 'Royal decor, red rose stage setups, and grand entrance walkways for the most memorable wedding day.',
    recommendedSpace: 'Main Marquee / Farmhouse Lawn',
    capacity: '1,000 – 2,000 Guests',
    icon: 'Heart'
  },
  {
    title: 'Walima Receptions',
    titleUrdu: 'ولیمہ کی تقریب',
    subtitle: 'Elegant Evening Banquets',
    description: 'Sophisticated lighting, wisteria ceilings, and lavish multi-course buffet arrangements.',
    recommendedSpace: 'Main Marquee',
    capacity: 'Up to 1,000 Guests',
    icon: 'Sparkles'
  },
  {
    title: 'Mehndi & Sangeet Night',
    titleUrdu: 'مہندی اور نائٹ فنکشن',
    subtitle: 'Vibrant Music & Dance Galas',
    description: 'Colorful drapery, truss lighting, DJ dance floor, and open lawn seating for energetic festivities.',
    recommendedSpace: 'Farmhouse Lawn',
    capacity: 'Up to 2,000 Guests',
    icon: 'Music'
  },
  {
    title: 'Engagement & Nikkah',
    titleUrdu: 'منگنی اور نکاح',
    subtitle: 'Intimate & Family Gatherings',
    description: 'Cozy, high-class setups with delicate flower arrangements and personalized catering.',
    recommendedSpace: 'Marquee Executive Hall',
    capacity: '200 – 500 Guests',
    icon: 'Users'
  },
  {
    title: 'Corporate Events & Dinners',
    titleUrdu: 'کارپوریٹ ایونٹس',
    subtitle: 'Professional Conferences & Galas',
    description: 'Projector screens, podiums, professional PA system, and structured seating for corporate banquets.',
    recommendedSpace: 'Air-Conditioned Hall',
    capacity: 'Up to 1,000 Guests',
    icon: 'Briefcase'
  },
  {
    title: 'Birthday Parties & Milestones',
    titleUrdu: 'سالگرہ کی پارٹیز',
    subtitle: 'Joyful Celebrations',
    description: 'Custom themed decor, balloon archways, sound setup, and flexible catering options.',
    recommendedSpace: 'Farmhouse Lawn / Hall',
    capacity: '100 – 400 Guests',
    icon: 'Gift'
  }
];

export const COMPARISON_MATRIX = [
  {
    feature: 'Maximum Capacity',
    marquee: 'Around 1,000 Guests',
    farmhouse: 'Up to 2,000 Guests',
  },
  {
    feature: 'Climate Control',
    marquee: '100% Commercial Chillers (AC)',
    farmhouse: 'Open Air Lawn with Coolers / Heaters',
  },
  {
    feature: 'Decor Style',
    marquee: 'Hanging Wisteria & Crystal Chandeliers',
    farmhouse: 'Fairy Light Canopy & Greenery Backdrop',
  },
  {
    feature: 'Best Suited For',
    marquee: 'Royal Baraat, Walima & Formal Dinners',
    farmhouse: 'Grand Mehndi, Open Sky Walima & Parties',
  },
  {
    feature: 'Bridal Room Access',
    marquee: 'Included (Private Suite)',
    farmhouse: 'Included (Private Suite)',
  },
  {
    feature: 'Power Backup',
    marquee: '100% Heavy Generator Backup',
    farmhouse: '100% Heavy Generator Backup',
  },
  {
    feature: 'Car Parking',
    marquee: 'Shared 500+ Car Parking',
    farmhouse: 'Shared 500+ Car Parking',
  }
];

export const REVIEWS = [
  {
    id: 'r1',
    author: 'Mohammad Farooq',
    rating: 5,
    date: '2 weeks ago',
    comment: 'Exceptional venue in Faisalabad! We hosted my brother’s Baraat at Golden Palm Marquee. The red rose stage and wisteria ceiling were breathtaking. The air conditioning was freezing cold even in peak July heat. Highly recommended!'
  },
  {
    id: 'r2',
    author: 'Usman Chaudhry',
    rating: 5,
    date: '1 month ago',
    comment: 'The farmhouse lawn easily accommodated over 1500 guests for our Walima. Excellent parking space for cars, food served hot and fresh, and management is extremely polite and cooperative.'
  },
  {
    id: 'r3',
    author: 'Dr. Rabia Tariq',
    rating: 5,
    date: '2 months ago',
    comment: 'Very professional event management. The generator backup worked seamlessly when electricity fluctuated. Stage decor was worth every penny. Golden Palm is definitely top tier in Faisalabad.'
  },
  {
    id: 'r4',
    author: 'Shahid Butt',
    rating: 4,
    date: '3 months ago',
    comment: 'Great location on Main Samundri Road, very easy to reach with no traffic hassle. Huge parking space and clean bridal room.'
  }
];

export const FAQS = [
  {
    q: 'What is the advance booking amount required?',
    qUrdu: 'ایڈوانس بکنگ کی کتنی رقم درکار ہوتی ہے؟',
    a: 'The advance booking amount is approximately PKR 30,000 to lock in your desired event date and shift.',
    aUrdu: 'اپنی پسندیدہ تاریخ اور شفٹ بک کرنے کے لیے تقریباً 30,000 روپے ایڈوانس رقم درکار ہوتی ہے۔'
  },
  {
    q: 'What are the guest capacities for Marquee and Farmhouse Lawn?',
    qUrdu: 'مارکی اور فارم ہاؤس لان میں مہمانوں کی گنجائش کتنی ہے؟',
    a: 'The fully air-conditioned Main Marquee accommodates around 1,000 guests, while the outdoor Farmhouse Lawn can host up to 2,000 guests.',
    aUrdu: 'ایئر کنڈیشنڈ مارکی ہال میں تقریباً 1,000 اور آؤٹ ڈور فارم ہاؤس لان میں 2,000 تک مہمانوں کی گنجائش موجود ہے۔'
  },
  {
    q: 'What are the event timings and shifts available?',
    qUrdu: 'ایونٹ کے اوقات اور شفٹس کیا ہیں؟',
    a: 'Golden Palm Marquee is open 7 days a week from 11:00 AM to 11:00 PM. We offer two primary shifts: Day/Lunch Shift (11:30 AM – 4:00 PM) and Night/Dinner Shift (7:00 PM – 11:00 PM).',
    aUrdu: 'گولڈن پام مارکی ہفتے کے ساتوں دن صبح 11:00 بجے سے رات 11:00 بجے تک کھلی رہتی ہے۔ دو شفٹس دستیاب ہیں: لنچ شفٹ (11:30 AM تا 4:00 PM) اور ڈنر شفٹ (7:00 PM تا 11:00 PM)۔'
  },
  {
    q: 'Is power generator backup guaranteed?',
    qUrdu: 'کیا پاور جنریٹر کا بیک اپ موجود ہے؟',
    a: 'Yes! We have heavy-duty industrial diesel generators that guarantee 100% uninterrupted power backup for air conditioning, stage lights, and sound.',
    aUrdu: 'جی ہاں! ہمارے پاس ہیوی انڈسٹریل جنریٹرز موجود ہیں جو ایئر کنڈیشنگ، لائیٹنگ اور ساؤنڈ کے لیے 100 فیصد بلا تعطل بجلی فراہم کرتے ہیں۔'
  },
  {
    q: 'How large is the car parking facility?',
    qUrdu: 'کار پارکنگ کی گنجائش کتنی ہے؟',
    a: 'Our spacious paved parking area can accommodate around 500 cars comfortably with active security personnel and valet service.',
    aUrdu: 'ہمارے پاس تقریباً 500 گاڑیوں کی محفوظ پارکنگ کی گنجائش موجود ہے جہاں سیکورٹی عملہ اور ویلے سروس دستیاب ہے۔'
  },
  {
    q: 'What is the starting per-head menu price?',
    qUrdu: 'پر ہیڈ مینو کی ابتدائی قیمت کیا ہے؟',
    a: 'Per-head menu packages range approximately from PKR 2,200 to PKR 4,500 depending on your selection of chicken/mutton dishes, live BBQ, and dessert spread.',
    aUrdu: 'پر ہیڈ مینو کی قیمتیں تقریباً 2,200 روپے سے 4,500 روپے تک ہیں جو آپ کے منتخب کردہ مینو پر منحصر ہیں۔'
  }
];
