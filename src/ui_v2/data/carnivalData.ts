"use client";
import { CulturalPillar, EventItem, GalleryItem, IgboProverb, TicketTier } from '../types';

const heroEnuguImg = '/images/hero_enugu_hills_1785074518044.jpg';
const masqueradeImg = '/images/igbo_masquerade_royal_1785074531047.jpg';
const danceImg = '/images/igbo_festival_dance_1785074543709.jpg';
const cuisineImg = '/images/igbo_cuisine_crafts_1785074558205.jpg';

export { heroEnuguImg, masqueradeImg, danceImg, cuisineImg };

export const CARNIVAL_METADATA = {
  title: 'Ndi Igbo Worldwide Cultural Carnival',
  edition: '2026 Maiden Global Edition',
  motto: 'Igbo Kwezuenu: Unity, Heritage & Global Distinction',
  dates: 'December 28–30, 2026',
  targetDate: '2026-12-18T09:00:00+01:00', // Carnival Start Date
  hostCity: 'Enugu (Coal City Capital)',
  hostState: 'Enugu State, Nigeria',
  venueMain: 'Michael Okpara Square & Enugu Cultural Center',
  expectedAttendees: '500,000+',
  participatingCountries: '45+',
};

export const CULTURAL_PILLARS: CulturalPillar[] = [
  {
    id: 'iri-ji',
    title: 'The Royal New Yam Tradition',
    igboName: 'Iri Ji Ohuru',
    subtitle: 'Celebrating Abundance, Gratitude & Agrarian Heritage',
    description: 'The ancient harvest thanksgiving ritual honoring Ahiajoku (the deity of yam). A royal procession of title holders, traditional prayers, roasted yam, and palm oil feasts.',
    fullStory: 'In Igbo cosmos, yam (Ji) is regarded as the king of crops. Iri Ji Ohuru marks the end of the farming cycle and the arrival of harvest. The celebration begins with the paramount ruler or oldest elders consecrating the new yam before anyone partakes. It is an enduring symbol of agrarian dignity, communal gratitude, and prosperity across all 36 Igbo kingdoms.',
    category: 'Tradition',
    image: cuisineImg,
    keyHighlights: ['Ahiajoku Royal Consecration', 'Masquerade Guard of Honor', 'Traditional Yam Roast with Ukpaka', 'King of Yam Farming Awards'],
  },
  {
    id: 'mmanwu',
    title: 'Sacred Masquerade Traditions',
    igboName: 'Mmanwu & Ijele',
    subtitle: 'Ancestral Spirits, Majesty & Spiritual Artistry',
    description: 'Witness over 100 sacred masquerade troupes including the colossal Ijele—the largest masquerade in Sub-Saharan Africa—representing ancestral wisdom and cosmic majesty.',
    fullStory: 'Mmanwu are not mere costumes; they are sacred embodiments of ancestors returning to instruct, entertain, enforce justice, and bless the land. The magnificent Ijele stands over 12 feet tall, adorned with hand-woven silks, carved mirrors, figurines, and intricate symbolic motifs that tell the universe’s story in motion.',
    category: 'Arts',
    image: masqueradeImg,
    keyHighlights: ['Grand Ijele Tower Unveiling', 'Ekpe & Okoroshi Spirit Dances', 'Akataka & Agaba Physical Competitions', 'Nighttime Secret Spirit Chants'],
  },
  {
    id: 'ogene-music',
    title: 'Rhythms of Igbo Land',
    igboName: 'Egwu Ogene, Ekwe & Atilogwu',
    subtitle: 'Acrobatic Mastery, Highlife & Sonic Vibrations',
    description: 'Feel the earth-shaking vibrations of metal Ogene gongs, Ekwe slit drums, Oja bamboo flutes, and the world-renowned Atilogwu acrobatic dance ensembles.',
    fullStory: 'Igbo music is an intricate acoustic language where the Oja flute mimics human speech to praise royalty and direct dancers mid-air. Combined with highlife legends, modern Igbo Afrobeats icons, and traditional choir acoustics, the carnival presents an unparalleled auditory voyage.',
    category: 'Music',
    image: danceImg,
    keyHighlights: ['Grand Ogene Symphony of 1,000 Gongs', 'Atilogwu Acrobatics World Championship', 'Legendary Highlife Gala Night', 'Modern Afrobeats x Folk Fusion'],
  },
  {
    id: 'textiles-fashion',
    title: 'Textiles & Body Artistry',
    igboName: 'Akwete, Isiagu & Uli Art',
    subtitle: 'Royal Fabrics, Intricate Weaves & Body Canvas',
    description: 'Explore the hand-woven Akwete textiles of Ndoki, the iconic Isiagu lion-head brocade, and ancient Uli geometric body murals created with natural botanical dyes.',
    fullStory: 'Long before modern fashion runways, Igbo women in Ndoki mastered Akwete weaving—creating intricate double-sided patterns with geometric symbolism. Uli art, applied with natural bamboo stylus using plant pigments, is the precursor to modern minimalist abstract design, celebrating grace, power, and identity.',
    category: 'Fashion',
    image: masqueradeImg,
    keyHighlights: ['Akwete Royal Fashion Runway', 'Uli Master Body Painting Showcase', 'Modern Igbo Diaspora Designer Expo', 'Isiagu & Coral Bead Royalty Contest'],
  },
  {
    id: 'iluu-wisdom',
    title: 'Ancient Wisdom & Literature',
    igboName: 'Ilu Igbo & Akuko Omenala',
    subtitle: 'Proverbs, Storytelling & Moral Philosophy',
    description: 'Delve into the palm-oil that lubricates Igbo speech: proverbs (Ilu) passed down through centuries, tribute to Chinua Achebe, Flora Nwapa, and oral historians.',
    fullStory: 'Proverbs in Igbo culture are revered as "Amanwulu", the deep wisdom of the forefathers. A speech without proverbs is like stew without salt. The Carnival celebrates literature, philosophy, language preservation, and oral storytelling under the ancient night fires.',
    category: 'Tradition',
    image: heroEnuguImg,
    keyHighlights: ['Achebe International Literary Lecture', 'Grand Ilu Igbo (Proverb) Duel', 'Children Oral Storytelling Tree', 'Igbo Language Digitization Summit'],
  },
  {
    id: 'culinary-heritage',
    title: 'Flavors of the Coal City',
    igboName: 'Abacha, Nkwobi & Ofe Owerri',
    subtitle: 'Gastronomic Wonders & Palm Wine Connoisseurship',
    description: 'Savor authentic Igbo culinary masterpieces: African salad (Abacha), spicy cow foot delicacies (Nkwobi), Ofe Owerri, Ofe Onugbu, and fresh morning palm wine.',
    fullStory: 'Igbo cuisine is a harmonious fusion of local herbs, leaves like Utazi and Uziza, fermented oil bean (Ugba), smoked fish, and aromatic spices cooked in traditional clay pots over open wood fires. The culinary fair offers live cooking duels among top chefs across Igbo land.',
    category: 'Cuisine',
    image: cuisineImg,
    keyHighlights: ['Abacha & Nkwobi Masterclass Expo', 'The Palm Wine Tapping & Tasting Pavilion', 'Ofe Owerri vs Ofe Nsala Cook-Off', 'Spice & Herbal Medicine Fair'],
  },
  {
    id: 'entrepreneurship',
    title: 'Innovation & Economic Powerhouse',
    igboName: 'Igba Boyi & Tech Diaspora Summit',
    subtitle: 'The World’s Largest Informal Incubator & Future Tech',
    description: 'Unpacking the Harvard-studied Igbo Apprenticeship Scheme (Igba Boyi), venture capital networking, global diaspora investments, and innovation in Igboland.',
    fullStory: 'The Igbo Apprenticeship Scheme is universally recognized as the world’s most successful organic wealth-distribution and entrepreneurship incubator system. This pillar connects traditional business magnates with young diaspora tech founders, venture capitalists, and industrialists to build Coal City Silicon Valley.',
    category: 'Summit',
    image: heroEnuguImg,
    keyHighlights: ['Igba Boyi Harvard Business Case Panel', 'Diaspora Investment & Real Estate Expo', 'Enugu Tech & Green Energy Pitch', 'Igbo Chamber of Commerce World Gala'],
  },
];

export const FESTIVAL_SCHEDULE: EventItem[] = [
  {
    id: 'evt-day1-1',
    title: 'Business Investment Summit',
    category: 'Summit',
    date: 'Dec 28, 2026',
    time: '09:00 AM',
    location: 'Michael Okpara Square, Enugu',
    description: 'Opening summit connecting global diaspora investors with local innovators. Keynotes on Igbo entrepreneurship, technology, and economic rebuilding.',
    speaker: 'Dr. Ngozi Okonjo-Iweala (Invited)',
    isHeadline: true,
  },
  {
    id: 'evt-day2-1',
    title: 'Grand Carnival / 7-State Cultural Display',
    category: 'Exhibition',
    date: 'Dec 29, 2026',
    time: '10:00 AM',
    location: 'Michael Okpara Square, Enugu',
    description: 'The monumental cultural parade featuring delegations from Abia, Anambra, Delta, Ebonyi, Enugu, Imo, and Rivers. Witness the Ijele, Atilogwu, and royal processions.',
    isHeadline: true,
  },
  {
    id: 'evt-day3-1',
    title: 'Award & Gala Night',
    category: 'Ceremony',
    date: 'Dec 30, 2026',
    time: '19:00 PM',
    location: 'Enugu Event Center',
    description: 'Closing ceremonies honouring legends of Igbo excellence in arts, business, and diaspora. Featuring Highlife performances and royal banquets.',
    isHeadline: true,
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'g1',
    title: 'The Legendary Ijele Masquerade',
    category: 'Masquerades',
    image: masqueradeImg,
    location: 'Enugu Cultural Square',
    caption: 'Standing 12 feet tall, the Ijele is crowned with hand-stitched mirrors and sacred velvet representations of universe creation.',
  },
  {
    id: 'g2',
    title: 'Atilogwu Acrobatic Dancers in Motion',
    category: 'Music & Dance',
    image: danceImg,
    location: 'Okpara Square',
    caption: 'High-octane energetic leaps synced with the Oja bamboo flute and Ekwe slit drum beats.',
  },
  {
    id: 'g3',
    title: 'Rolling Morning Hills of Enugu (Coal City)',
    category: 'Heritage Sites',
    image: heroEnuguImg,
    location: 'Udi Hills Plateau',
    caption: 'Serene green topography framing the historic city of Enugu where lush valleys meet morning mist.',
  },
  {
    id: 'g4',
    title: 'Royal Culinary Feast: Abacha & Nkwobi',
    category: 'Culinary',
    image: cuisineImg,
    location: 'Polo Park Pavilion',
    caption: 'A sensory explosion of shredded cassava, palm oil emulsion, Ugba, and aromatic Uziza leaves.',
  },
  {
    id: 'g5',
    title: 'Akwete Weavers & Royal Isiagu Garments',
    category: 'Fashion',
    image: masqueradeImg,
    location: 'Ndoki Heritage Center',
    caption: 'Intricate woven patterns crafted on vertical looms representing nobility and ancestral lineages.',
  },
  {
    id: 'g6',
    title: 'Ogene Master Drummers at Sunset',
    category: 'Music & Dance',
    image: danceImg,
    location: 'Michael Okpara Square',
    caption: 'Forged iron gongs ringing out echoing polyrhythms that resonate across Coal City.',
  },
];

export const IGBO_PROVERBS: IgboProverb[] = [
  {
    id: 'p1',
    igbo: 'Igwebuike — Mmadụ belụ n’ọtụtụ, amaghii ihe ga-emebu.',
    englishTranslation: 'Unity is strength — when people come together in large numbers, great impossible feats are accomplished.',
    culturalMeaning: 'Emphasizes solidarity, community bonds, and collective power over individual isolation.',
    topic: 'Unity',
  },
  {
    id: 'p2',
    igbo: 'Onye kọro ji, ya ga-eri ji; onye kọro àkpà, ya ga-eri àkpà.',
    englishTranslation: 'He who plants yam shall eat yam; he who plants cocoyam shall eat cocoyam.',
    culturalMeaning: 'The fundamental law of harvest and integrity—you reap precisely what you sow in hard work and virtue.',
    topic: 'Hard Work',
  },
  {
    id: 'p3',
    igbo: 'Ehi nwere ọdụ na-enyere onwe ya aka; Chineke na-enyere onye na-enyere onwe ya aka.',
    englishTranslation: 'The cow with a tail uses it to swat flies; diligence begins with self-effort before divine blessings arrive.',
    culturalMeaning: 'Celebrates resilience, initiative, and resourceful action.',
    topic: 'Wisdom',
  },
  {
    id: 'p4',
    igbo: 'Onye wetara ọjị, wetara ndụ.',
    englishTranslation: 'He who brings the Kola nut brings life.',
    culturalMeaning: 'The sacred principle of Igbo hospitality. Breaking the Kola nut (Ọjị) signifies peace, welcome, and divine goodwill.',
    topic: 'Hospitality',
  },
  {
    id: 'p5',
    igbo: 'Oganiru Igbo bu ihe anaghi enyochacha enyocha.',
    englishTranslation: 'The progress and ascension of the Igbo spirit cannot be diminished or extinguished.',
    culturalMeaning: 'A testament to the undying Igbo enterprise, adaptability, and triumph over adversity.',
    topic: 'Leadership',
  },
];

export const TICKET_TIERS: TicketTier[] = [
  {
    id: 'ogene-general',
    name: 'Ogene Pass',
    igboTitle: 'Nwamadi General Access',
    price: '₦25,000',
    usdPrice: '$30',
    badgeColor: 'from-amber-600 to-amber-800',
    features: [
      'Access to 3-Day Carnival Street Parades',
      'Entry to Food Expo & Culinary Market',
      'General Seating for Highlife Concert',
      'Digital Festival Guide & Map',
      'Official Commemorative Carnival Wristband',
    ],
  },
  {
    id: 'ichie-vip',
    name: 'Ichie VIP Pass',
    igboTitle: 'Nze na Ozo Royal Tier',
    price: '₦150,000',
    usdPrice: '$180',
    badgeColor: 'from-yellow-500 via-amber-500 to-amber-700',
    popular: true,
    features: [
      'VIP Front-Row Seating at Okpara Square Main Stage',
      'Exclusive Access to Royal Ijele Viewing Deck',
      'Entry to Igbo Economic & Tech Summit',
      'VIP Lounge Access with Gourmet Abacha & Fine Wines',
      'Printed Hardcover Commemorative Book',
      'Fast-Track Festival Gate Entry',
    ],
  },
  {
    id: 'diaspora-patron',
    name: 'Diaspora Patron Pass',
    igboTitle: 'Umunna Global Executive',
    price: '₦450,000',
    usdPrice: '$500',
    badgeColor: 'from-emerald-600 to-teal-900',
    features: [
      'All VIP Ichie Privileges included',
      'Invitation to Private Governor’s Welcome Reception',
      'Reserved Seat at Grand Royal Gala & Awards Dinner',
      'Chauffeur Airport Shuttle Transfer in Enugu',
      'Personalized Engraved Akwa Ocha Sash & Coral Bead Gift',
      'Dedicated Diaspora Concierge Team',
    ],
  },
];

export const CARNIVAL_STATS = [
  { label: 'Global Diaspora Attendance', value: '500,000+', description: 'Visiting Coal City from 45+ Nations' },
  { label: 'Participating Kingdoms', value: '120+', description: 'Ancient Igbo Royal Councils United' },
  { label: 'Sacred Masquerade Troupes', value: '250+', description: 'Including the 12-foot Ijele Tower' },
  { label: 'Days of Uninterrupted Festival', value: '3 Days', description: 'December 28–30, 2026 in Enugu' },
];

export const SPONSORS_PARTNERS = [
  {
    name: 'Enugu State Government',
    category: 'Host State',
    logo: '/logos/enugu-state-government.jfif',
  },
  {
    name: 'Federal Ministry of Tourism & Culture',
    category: 'Federal Partner',
    logo: '/logos/federal-ministry-tourism.jpg',
  },
  {
    name: 'World Igbo Congress (WIC)',
    category: 'Global Diaspora Partner',
    logo: '/logos/world-igbo-congress.jfif',
  },
  {
    name: 'Air Peace Airlines',
    category: 'Official Aviation Sponsor',
    logo: '/logos/air-peace.svg',
  },
  {
    name: 'Zenith Bank PLC',
    category: 'Official Banking Partner',
    logo: '/logos/zenith-bank.png',
  },
  {
    name: 'Innoson Vehicle Manufacturing (IVM)',
    category: 'Official Automotive Partner',
    logo: '/logos/innoson.png',
  },
  {
    name: 'Guinness Nigeria / Hero Beer',
    category: 'Official Beverage Partner',
    logo: '/logos/guinness.jpeg',
  },
  {
    name: 'MTN Nigeria',
    category: 'Telecoms & Connectivity',
    logo: '/logos/mtn.png',
  },
];

