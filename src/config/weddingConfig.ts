export interface IntroClipConfig {
  id: string;
  src: string;
  chapterNumber: string;
  tamilTitle: string;
  title: string;
  subtitle: string;
  fallbackDurationMs: number;
  themeAccent: 'gold' | 'peacock' | 'maroon' | 'lotus';
}

export interface WeddingEventItem {
  id: string;
  name: string;
  tamilName: string;
  date: string;
  time: string;
  venue: string;
  address: string;
  attire: string;
  description: string;
  mapsQuery: string;
  mapsUrl?: string;
  isMuhurtham?: boolean;
}

export interface StoryMilestone {
  id: string;
  chapter: string;
  title: string;
  dateLabel: string;
  description: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: 'Sanctum' | 'Mandapam' | 'Traditions' | 'Portrait Slot';
  aspect: 'landscape' | 'portrait';
}

export interface WeddingConfig {
  siteTitle: string;
  tamilInvocation: string;
  tamilWeddingTitle: string;
  englishWeddingTitle: string;
  couple: {
    bride: {
      name: string;
      tamilName: string;
      title: string;
      parentsLine: string;
      hometown: string;
      bio: string;
      portraitSrc: string;
    };
    groom: {
      name: string;
      tamilName: string;
      title: string;
      parentsLine: string;
      hometown: string;
      bio: string;
      portraitSrc: string;
    };
  };
  date: {
    displayDate: string;
    tamilMonthDay: string;
    muhurthamWindow: string;
    /** ISO 8601 date-time string used for the live countdown timer */
    countdownTargetISO: string;
  };
  venue: {
    name: string;
    hall: string;
    addressLine1: string;
    addressLine2: string;
    cityStatePin: string;
    landmark: string;
    coordinates: {
      lat: number;
      lng: number;
    };
    googleMapsDirectionsUrl: string;
    googleMapsEmbedQuery: string;
    receptionVenue: {
      name: string;
      hall: string;
      addressLine1: string;
      addressLine2: string;
      cityStatePin: string;
      landmark: string;
      googleMapsDirectionsUrl: string;
      googleMapsEmbedQuery: string;
    };
    amenities: string[];
  };
  divineBlessings: {
    heading: string;
    tamilVerse: string;
    verseTranslation: string;
    narrative: string;
  };
  story: {
    heading: string;
    intro: string;
    milestones: StoryMilestone[];
  };
  events: WeddingEventItem[];
  gallery: GalleryItem[];
  familyMessage: {
    heading: string;
    salutation: string;
    message: string;
    brideFamilySignature: string;
    groomFamilySignature: string;
    hostsContactPlaceholder: string;
  };
  thankYou: {
    tamilBlessing: string;
    heading: string;
    message: string;
  };
  audio: {
    /** Optional path to an MP3/OGG devotional Nadaswaram or Veena track in /public/audio/. Leave empty to use the built-in serene Tanpura harmonic synthesis. */
    trackUrl: string;
    trackLabel: string;
  };
  videos: {
    introSequence: IntroClipConfig[];
    ambient: {
      divineReveal: string;
      flowers: string;
      mascot: string;
      lamps: string;
    };
  };
}

/**
 * SINGLE EDITABLE CONFIGURATION FILE
 * Replace all bracketed placeholders (e.g. "[Bride's Full Name]", "[Wedding Date]")
 * with your actual wedding details and place your 10 .mp4 clips inside /public/videos/.
 */
export const weddingConfig: WeddingConfig = {
  siteTitle: 'Tirukkalyana Vaibhogam',
  tamilInvocation: 'ஓம் சரவணபவ · ஸ்ரீ முருகன் துணை',
  tamilWeddingTitle: 'சுப முகூர்த்தத் திருமண அழைப்பிதழ்',
  englishWeddingTitle: 'A Sacred Tamil Royal Wedding',

  couple: {
    bride: {
      name: 'Navya Shri.S',
      tamilName: 'நவ்யா ஸ்ரீ.S',
      title: 'The Bride',
      parentsLine: 'Daughter of Senthil Kumar & Vasanthi',
      hometown: 'Theni, Tamil Nadu',
      bio: 'Blessed by family elders and rooted in warm Tamil traditions, Navya Shri.S steps into this sacred union with grace, devotion, and joy.',
      portraitSrc: '/src/assets/images/kanchipuram_silk_offerings_1797404628595.jpg',
    },
    groom: {
      name: 'Bhuvaneshwaran.M',
      tamilName: 'புவனேஸ்வரன்.M',
      title: 'The Groom',
      parentsLine: 'Son of Muruganantham & Maheshwari',
      hometown: 'Theni, Tamil Nadu',
      bio: 'Guided by heritage, humility, and the grace of Lord Murugan, Bhuvaneshwaran.M welcomes loved ones to celebrate a lifelong bond of harmony and respect.',
      portraitSrc: '/src/assets/images/sacred_vel_peacock_altar_1797404626206.jpg',
    },
  },

  date: {
    displayDate: 'Thursday, 18 February 2027',
    tamilMonthDay: 'Subha Muhurtham · Kodangipatti & Veerapandi, Theni',
    muhurthamWindow: 'Muhurtham: 7:35 AM',
    countdownTargetISO: '2027-02-18T07:35:00+05:30',
  },

  venue: {
    name: 'Theertha Thotti Murugan Temple',
    hall: 'Sacred Temple Sanctum — Marriage Muhurtham',
    addressLine1: 'Theertha Thotti Murugan Temple',
    addressLine2: 'Kodangipatti',
    cityStatePin: 'Theni District, Tamil Nadu',
    landmark: 'Kodangipatti Sacred Murugan Shrine',
    coordinates: {
      lat: 10.0104,
      lng: 77.4768,
    },
    googleMapsDirectionsUrl: 'https://maps.app.goo.gl/FYq2oDfkvRzHZtfy5',
    googleMapsEmbedQuery: 'Theertha Thotti Murugan Temple, Kodangipatti, Tamil Nadu',
    receptionVenue: {
      name: 'TNHB Thirumana Mandapam',
      hall: 'Engagement & Wedding Reception Hall',
      addressLine1: 'TNHB Thirumana Mandapam',
      addressLine2: 'Near L.S Mill, Veerapandi',
      cityStatePin: 'Theni, Tamil Nadu',
      landmark: 'Near L.S Mill, Veerapandi',
      googleMapsDirectionsUrl: 'https://maps.app.goo.gl/5FtExPtkCcgrHig86?g_st=aw',
      googleMapsEmbedQuery: 'TNHB Thirumana Mandapam, Veerapandi, Theni, Tamil Nadu',
    },
    amenities: [
      'Traditional Guest Welcome & Reception',
      'Pure Vegetarian Kalyana Virundhu Dining Hall',
      'Elder-Friendly Mandapam & Temple Access',
      'Dedicated Family Seating & Parking',
    ],
  },

  divineBlessings: {
    heading: 'Under the Grace of Lord Murugan, Valli & Deivanai',
    tamilVerse:
      'யாமிருக்க பயமேன் · வள்ளி தெய்வானை சமேத சுப்பிரமணிய சுவாமி திருவருள்',
    verseTranslation:
      'Guided by the Golden Vel and sheltered beneath the royal peacock plumes, two families unite in sacred harmony.',
    narrative:
      'Inspired by the timeless celestial wedding of Lord Murugan, our celebration at Theertha Thotti Murugan Temple and TNHB Thirumana Mandapam honours cherished Tamil traditions—where jasmine garlands, brass kuthuvilakku lamps, and auspicious Nadaswaram melodies herald a lifelong bond.',
  },

  story: {
    heading: 'Our Sacred Journey',
    intro:
      'Every milestone leading to the Muhurtham sanctum is woven with the blessings of Senthil Kumar & Vasanthi and Muruganantham & Maheshwari.',
    milestones: [
      {
        id: 'milestone-1',
        chapter: '01. Engagement',
        title: 'Nichayathartham & Family Gathering',
        dateLabel: '17 February 2027 · 6:00 PM',
        description:
          'At TNHB Thirumana Mandapam in Veerapandi, Theni, both families gather for auspicious blessings, floral garlands, and joyful celebration.',
      },
      {
        id: 'milestone-2',
        chapter: '02. Marriage Muhurtham',
        title: 'Thirumangalyam at Theertha Thotti',
        dateLabel: '18 February 2027 · 7:35 AM',
        description:
          'At the sacred Theertha Thotti Murugan Temple in Kodangipatti, Navya Shri.S and Bhuvaneshwaran.M unite in marriage under Lord Murugan’s grace.',
      },
      {
        id: 'milestone-3',
        chapter: '03. Reception & Virundhu',
        title: 'Royal Reception & Kalyana Virundhu',
        dateLabel: '18 February 2027 · 8:00 AM',
        description:
          'Following the Muhurtham, we joyfully welcome relatives and friends at TNHB Thirumana Mandapam, Veerapandi, Theni for the reception and traditional feast.',
      },
    ],
  },

  events: [
    {
      id: 'engagement',
      name: 'Engagement',
      tamilName: 'நிச்சயதார்த்தம்',
      date: 'Wednesday, 17 February 2027',
      time: '6:00 PM onwards',
      venue: 'TNHB Thirumana Mandapam',
      address: 'Near L.S Mill, Veerapandi, Theni',
      attire: 'Traditional Kanchipuram Silk & Veshti',
      description:
        'An auspicious evening of betrothal blessings, Thamboolam exchange, and warm celebration with both families.',
      mapsQuery: 'TNHB Thirumana Mandapam, Veerapandi, Theni',
      mapsUrl: 'https://maps.app.goo.gl/5FtExPtkCcgrHig86?g_st=aw',
    },
    {
      id: 'marriage',
      name: 'Marriage (Subha Muhurtham)',
      tamilName: 'திருக்கல்யாண சுப முகூர்த்தம்',
      date: 'Thursday, 18 February 2027',
      time: '7:35 AM',
      venue: 'Theertha Thotti Murugan Temple',
      address: 'Kodangipatti, Tamil Nadu',
      attire: 'Auspicious Muhurtham Silk',
      description:
        'The sacred morning wedding ceremony and Mangalya Dharanam performed in the divine presence of Lord Murugan at Theertha Thotti Temple.',
      mapsQuery: 'Theertha Thotti Murugan Temple, Kodangipatti, Tamil Nadu',
      mapsUrl: 'https://maps.app.goo.gl/FYq2oDfkvRzHZtfy5',
      isMuhurtham: true,
    },
    {
      id: 'reception',
      name: 'Reception',
      tamilName: 'திருமண வரவேற்பு & விருந்து',
      date: 'Thursday, 18 February 2027',
      time: '8:00 AM onwards',
      venue: 'TNHB Thirumana Mandapam',
      address: 'Near L.S Mill, Veerapandi, Theni',
      attire: 'Festive Traditional Attire',
      description:
        'Join us immediately after the temple Muhurtham to greet the newlyweds and partake in a sumptuous traditional Kalyana Virundhu.',
      mapsQuery: 'TNHB Thirumana Mandapam, Veerapandi, Theni',
      mapsUrl: 'https://maps.app.goo.gl/5FtExPtkCcgrHig86?g_st=aw',
    },
  ],

  gallery: [
    {
      id: 'gal-1',
      src: '/src/assets/images/royal_temple_sanctum_1797404623511.jpg',
      alt: 'South Indian stone temple inner sanctum lit with brass kuthuvilakku lamps and jasmine garlands',
      caption: 'Sanctum Radiance — Brass Kuthuvilakku & Jasmine Garlands',
      category: 'Sanctum',
      aspect: 'landscape',
    },
    {
      id: 'gal-2',
      src: '/src/assets/images/muhurtham_mandapam_pavilion_1797404624044.jpg',
      alt: 'Royal South Indian Muhurtham mandapam adorned with pink lotus and white jasmine strings',
      caption: 'The Royal Mandapam — Lotus & Gold Canopy',
      category: 'Mandapam',
      aspect: 'landscape',
    },
    {
      id: 'gal-3',
      src: '/src/assets/images/sacred_vel_peacock_altar_1797404626206.jpg',
      alt: 'Traditional ceremonial altar with peacock blue silk, sandalwood, turmeric, kumkum, and lotus blossoms',
      caption: 'Sacred Thamboolam — Peacock Silk, Sandalwood & Lotus',
      category: 'Traditions',
      aspect: 'landscape',
    },
    {
      id: 'gal-4',
      src: '/src/assets/images/kanchipuram_silk_offerings_1797404628595.jpg',
      alt: 'Deep maroon and gold Kanchipuram silk saree with mallipoo jasmine and temple jewelry',
      caption: 'Kanchipuram Heritage — Maroon Zari, Mallipoo & Temple Gold',
      category: 'Portrait Slot',
      aspect: 'portrait',
    },
  ],

  familyMessage: {
    heading: 'With Warmest Blessings from Our Families',
    salutation: 'Dear Elders, Relatives & Cherished Friends,',
    message:
      'Your presence, prayers, and heartfelt blessings are the greatest gift we could ask for as we celebrate this sacred union. Please grace the auspicious Muhurtham with your family and share in the joy of our Kalyana Virundhu.',
    brideFamilySignature: 'Senthil Kumar & Vasanthi',
    groomFamilySignature: 'Muruganantham & Maheshwari',
    hostsContactPlaceholder: 'Veerapandi & Kodangipatti, Theni District, Tamil Nadu',
  },

  thankYou: {
    tamilBlessing: 'நன்றி · என்றும் அன்புடன்',
    heading: 'Thank You for Being Part of Our Sacred Celebration',
    message:
      'May Lord Murugan, Valli, and Deivanai shower peace, abundance, and timeless joy upon you and your loved ones.',
  },

  audio: {
    trackUrl: '/assets/aistudio/wedding_track.mp3_35610672.mpeg',
    trackLabel: 'Kalyana Nadaswaram Melam',
  },

  videos: {
    introSequence: [
      {
        id: 'intro-main',
        src: '/assets/aistudio/NAVYA_SAM__online-video-cutter.com__a259bcf9.mp4',
        chapterNumber: 'I',
        tamilTitle: 'திருமண அழைப்பிதழ்',
        title: 'Divine Royal Wedding Invitation',
        subtitle: 'With the blessings of Lord Murugan, Goddess Valli, and Goddess Deivanai.',
        fallbackDurationMs: 4500,
        themeAccent: 'gold',
      },
    ],
    ambient: {
      divineReveal: '',
      flowers: '',
      mascot: '',
      lamps: '',
    },
  },
};
