export interface Milestone {
  id: string;
  year?: string;
  title: string;
  subtitle: string;
  description: string;
  image?: string;
  aspect?: "landscape" | "portrait";
  tag?: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  src: string;
  aspect: "landscape" | "portrait" | "square";
  featured?: boolean;
}

const DEFAULT_SITE_URL = "https://richy-roshini.wedding";

export const weddingData = {
  couple: {
    groom: {
      fullName: "Richy John Samuel",
      shortName: "Richy",
      profession: "Product Manager",
      father: "Mr. Ebenezer Nehamiah A",
      fatherTitle: "Retd. Headmaster",
      mother: "Mrs. Daisy Rani A",
      motherTitle: "Teacher",
      location: "Coimbatore",
      parentsCombined: "Mr. Ebenezer Nehamiah A & Mrs. Daisy Rani A, Coimbatore",
    },
    bride: {
      fullName: "Roshini",
      shortName: "Roshini",
      profession: "Physiotherapist",
      father: "Mr. Loganathan R",
      mother: "Mrs. Kumudha L",
      location: "Coonoor",
      parentsCombined: "Mr. Loganathan R & Mrs. Kumudha L, Coonoor",
    },
    tagline: "Two hearts, one beautiful journey, blessed by God.",
    subtext: "A celebration of love, faith and forever.",
    monogram: "R & R",
    togetherHeroImage: "/images/couple/hero.webp",
  },

  invitationWording: {
    benediction: "With praise and thanksgiving to God",
    invitationPreamble:
      "cordially solicit your esteemed presence with prayers and blessings at the joyous occasion of the marriage of their beloved son",
    celebrationText: "Together with our families, invite you to celebrate their wedding",
    closingThankYou:
      "With grateful hearts, we look forward to celebrating this beautiful beginning with you.",
  },

  event: {
    name: "Wedding Ceremony & Reception",
    date: {
      dayOfWeek: "Thursday",
      day: "28",
      month: "January",
      year: "2027",
      fullDateString: "Thursday, 28 January 2027",
      time: "5:00 PM onwards",
      iso: "2027-01-28T17:00:00+05:30",
      timezone: "Asia/Kolkata",
    },
    venue: {
      name: "TKV Palani Mahal",
      road: "Mettupalayam – Annur Road",
      locality: "Pogalur / Belladi",
      city: "Coimbatore District",
      state: "Tamil Nadu",
      country: "India",
      pincode: "641301",
      fullAddress:
        "TKV Palani Mahal, Mettupalayam – Annur Road, Pogalur/Belladi, Coimbatore district, Tamil Nadu 641301, India",
      receptionInfo:
        "Reception follows immediately after the wedding ceremony at the same premises.",
      mapsSearchUrl:
        "https://www.google.com/maps/search/?api=1&query=11.27803,76.9797",
      directionsUrl:
        "https://www.google.com/maps/dir/?api=1&destination=11.27803,76.9797",
      embedMapUrl:
        "https://maps.google.com/maps?q=TKV+Palani+Mahal+Mettupalayam+Annur+Road+Pogalur+Coimbatore&ll=11.27803,76.9797&t=m&z=16&ie=UTF8&iwloc=&output=embed",
      streetView360Url:
        "https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=11.27803,76.9797",
      latitude: 11.27803,
      longitude: 76.9797,
    },
    officiants: {
      solemnizedBy: "Rev. Vasanth Sathyanathan",
      solemnizedByChurch: "Trinity Prayer House, Madukkarai",
      solemnizedByImage: "/images/pastors/rev_vasanth.webp",
      presenceOf: "Pastor P. Christopher",
      presenceOfChurch: "Miracle AG Church, Wellington",
      presenceOfImage: "/images/pastors/pastor_christopher.webp",
    },
    compliments: [
      { name: "Lydia Grace Priscilla - Shajar Stelin" },
      { name: "Dr. Keran Susan" },
      { name: "Sanjay Samuel" },
    ],
  },

  timeline: [
    {
      time: "5:00 PM Onwards",
      title: "Holy Matrimony Solemnization",
      description:
        "Solemnization of holy matrimony by Rev. Vasanth Sathyanathan in the presence of Pastor P. Christopher.",
      icon: "church",
    },
    {
      time: "Following Ceremony",
      title: "Wedding Reception & Feast",
      description:
        "Family felicitation, warm greetings, photography, and celebratory dinner held immediately following the ceremony at TKV Palani Mahal.",
      icon: "sparkles",
    },
  ],

  story: [
    {
      id: "beginning",
      title: "About Bride",
      subtitle: "",
      description:
        "Physiotherapist by profession. Raised in Ooty. Loves singing, travelling, and endless coffees.",
      image: "/images/couple/bride_child.webp",
      aspect: "portrait",
    },
    {
      id: "first-conversation",
      title: "About Groom",
      subtitle: "",
      description:
        "Product Manager by profession. Raised in Coimbatore. Loves music, live jamming, travelling, and occasionally a coffee.",
      image: "/images/couple/groom_child.webp",
      aspect: "portrait",
    },
    {
      id: "journey",
      title: "From Hello to Forever!!",
      subtitle: "",
      description:
        "What began as a simple conversation soon blossomed into a beautiful connection. We found comfort in each other, compatibility in our differences, and love in the little things. With our families' blessings, we are ready to begin our forever on January 28th, building a cosy home filled with shared dreams, endless love and laughter.",
      image: "/images/gallery/couple_selfie.webp",
      aspect: "portrait",
    },
  ] as Milestone[],

  gallery: [
    {
      id: "photo-1",
      title: "Richy John Samuel & Roshini outdoors",
      caption: "",
      src: "/images/gallery/couple_traditional_gaze.webp",
      aspect: "landscape",
    },
    {
      id: "photo-2",
      title: "Richy & Roshini smiling portrait",
      caption: "",
      src: "/images/gallery/couple_smiling.webp",
      aspect: "portrait",
    },
    {
      id: "photo-3",
      title: "Richy & Roshini joyful portrait",
      caption: "",
      src: "/images/gallery/couple_sunglasses.webp",
      aspect: "square",
    },
    {
      id: "photo-4",
      title: "Richy & Roshini festive attire",
      caption: "",
      src: "/images/gallery/couple_ivory_maroon.webp",
      aspect: "portrait",
    },
    {
      id: "photo-5",
      title: "Richy & Roshini outdoor memory",
      caption: "",
      src: "/images/gallery/couple_outdoor_smile.webp",
      aspect: "portrait",
    },
    {
      id: "photo-6",
      title: "Richy & Roshini selfie together",
      caption: "",
      src: "/images/gallery/couple_selfie.webp",
      aspect: "portrait",
    },
  ] as GalleryPhoto[],

  dressCode: {
    theme: "Shades of Blue & Festive Formal",
    description:
      "We would love to see our guests embrace the palette below. But please remember that your comfort is what matters the most to us! Feel free to wear whatever makes you feel fantastic!",
    palette: [
      { name: "Midnight Navy", hex: "#0F2547", note: "Deepest Regal Blue" },
      { name: "Royal Cobalt", hex: "#1E408A", note: "Bold Evening Blue" },
      { name: "Sapphire Blue", hex: "#2B5B84", note: "Classic Tailored Tone" },
      { name: "Cerulean Blue", hex: "#3B76B8", note: "Vibrant Ocean Shade" },
      { name: "Cornflower Blue", hex: "#6B93D6", note: "Soft Ceremonial" },
      { name: "Periwinkle Blue", hex: "#8CAEE3", note: "Delicate Blue-Lavender" },
      { name: "Powder Blue", hex: "#ADC8EA", note: "Serene Pastel" },
      { name: "Ice Sky Blue", hex: "#DCEAF7", note: "Crisp Daylight" },
    ],
  },

  scriptures: [
    {
      verse: "1 Corinthians 13:4-7",
      text: "Love is patient, love is kind. It does not envy, it does not boast, it is not proud... Love never fails.",
    },
    {
      verse: "Ecclesiastes 4:12",
      text: "Though one may be overpowered, two can defend themselves. A cord of three strands is not quickly broken.",
    },
    {
      verse: "Colossians 3:14",
      text: "And over all these virtues put on love, which binds them all together in perfect unity.",
    },
    {
      verse: "Proverbs 31:29",
      text: "Many women do noble things, but you surpass them all.",
    },
  ],

  rsvp: {
    whatsappNumber: "+919791737727",
    displayNumber: "+91 97917 37727",
  },

  music: {
    title: "A Thousand Years",
    artist: "Instrumental Background Score",
    src: "/audio/a-thousand-years.mp3",
  },

  seo: {
    title: "Richy & Roshini | Wedding Invitation | 28 January 2027",
    description:
      "With praise and thanksgiving to God, Richy John Samuel and Roshini invite you to celebrate their wedding on Thursday, 28 January 2027 at TKV Palani Mahal, Coimbatore.",
    url: DEFAULT_SITE_URL,
    siteName: "Richy & Roshini Wedding Invitation",
    ogImage: "/images/og-wedding-preview.jpg",
    themeColor: "#DCC9E8",
  },
};
