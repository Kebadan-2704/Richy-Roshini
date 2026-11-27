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

export const weddingData = {
  couple: {
    groom: {
      fullName: "Richy John Samuel",
      shortName: "Richy",
      profession: "Senior Manager, Target",
      father: "Mr. Ebenezer Nehamiah A",
      fatherTitle: "Retd. Headmaster",
      mother: "Mrs. Daisy Rani A",
      motherTitle: "Teacher, CCMAGGHS School, Coimbatore",
      location: "Coimbatore",
      parentsCombined: "Mr. Ebenezer Nehamiah A (Retd. HM) & Mrs. Daisy Rani A (Teacher, CCMAGGHS School), Coimbatore",
      image: "/images/couple/groom.jpg",
    },
    bride: {
      fullName: "Dr Roshini",
      shortName: "Dr. Roshini",
      profession: "Head of Department – Physiotherapy, Kinder Trust",
      father: "Mr. Loganathan R",
      mother: "Mrs. Kumudha L",
      location: "Coonoor",
      parentsCombined: "D/o Mr. Loganathan R & Mrs. Kumudha L, Coonoor",
      image: "/images/couple/bride.jpg",
    },
    tagline: "Two hearts, one beautiful journey, blessed by God.",
    subtext: "A celebration of love, faith and forever.",
    monogram: "R & R",
    togetherHeroImage: "/images/couple/couple_hero.jpg",
  },

  invitationWording: {
    benediction: "With praise and thanksgiving to God",
    invitationPreamble:
      "cordially solicit your esteemed presence with prayers and blessings at the joyous occasion of the marriage of their beloved son",
    celebrationText: "Together with our families, invite you to celebrate their wedding",
    closingThankYou:
      "With grateful hearts, we look forward to celebrating this beautiful beginning with you.",
    tamil: {
      benediction: "இறைவனின் திருவருளால்",
      solicitation:
        "கோயம்புத்தூர், திரு. எபினேசர் நெகேமியா A (ஓய்வுபெற்ற தலைமையாசிரியர்) மற்றும் திருமதி. டெய்சி ராணி A (ஆசிரியை, CCMAGGHS பள்ளி) ஆகிய நாங்கள், எங்களது அன்பு மகன்",
      groomName: "செல்வன். ரிச்சி ஜான் சாமுவேல்",
      groomProfession: "(முதுநிலை மேலாளர், Target)",
      connector: "மற்றும்",
      brideName: "செல்வி. மரு. ரோஷினி",
      brideProfession: "(துறைத் தலைவர் – பிசியோதெரபி, Kinder Trust)",
      brideParents: "குன்னூர், திரு. லோகநாதன் R & திருமதி. குமுதா L ஆகியோரின் அன்பு மகள்",
      marriageAnnouncement: "ஆகியோரின் புனித திருமண விழாவிற்கு தங்களை அன்போடு அழைக்கிறோம்.",
      dateTimeVenue:
        "2027 ஜனவரி 28, வியாழக்கிழமை | மாலை 5:00 மணி முதல் | TKV பழனி மஹால், மேட்டுப்பாளையம் – அன்னூர் ரோடு, கோயம்புத்தூர்",
      solemnization:
        "திருமணத்தை நடத்தி வைப்பவர்: அருள்திரு. வசந்த் சத்யநாதன் (Trinity Prayer House, மதுக்கரை)\nமுன்னிலையில்: போதகர். P. கிறிஸ்டோபர் (Miracle AG Church, வெலிங்டன்)",
      reception: "திருமணத்தைத் தொடர்ந்து அதே வளாகத்தில் வரவேற்பு நடைபெறும்.",
      compliments: "அன்புடன் நல்வரவேற்கும்: லிடியா கிரேஸ் பிரிஸ்ஸில்லா - ஷஜார் ஸ்டெலின், மரு. கேரன் சூசன்",
    },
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
      receptionInfo: "Reception follows immediately after the wedding ceremony at the same premises.",
      mapsSearchUrl:
        "https://www.google.com/maps/search/?api=1&query=11.27803,76.9797",
      directionsUrl:
        "https://www.google.com/maps/dir/?api=1&destination=11.27803,76.9797",
      embedMapUrl:
        "https://maps.google.com/maps?q=TKV+Palani+Mahal+Mettupalayam+Annur+Road+Pogalur+Coimbatore&ll=11.27803,76.9797&t=&z=16&ie=UTF8&iwloc=&output=embed",
      image: "/images/venue/tkv_palani_mahal.jpg",
      streetView360Url:
        "https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=11.27803,76.9797",
      transit: {
        airport: { name: "Coimbatore International Airport (CJB)", distance: "~38 km" },
        railwayJunction: { name: "Coimbatore Junction Railway Station (CBE)", distance: "~40 km" },
        mettupalayamStation: { name: "Mettupalayam Railway Station (MTP)", distance: "~10 km" },
      },
    },
    officiants: {
      solemnizedBy: "Rev. Vasanth Sathyanathan",
      solemnizedByChurch: "Trinity Prayer House, Madukkarai",
      solemnizedByImage: "/images/pastors/rev_vasanth.jpg",
      presenceOf: "Pastor P. Christopher",
      presenceOfChurch: "Miracle AG Church, Wellington",
      presenceOfImage: "/images/pastors/pastor_christopher.jpg",
    },
    compliments: [
      { name: "Lydia Grace Priscilla - Shajar Stelin" },
      { name: "Dr. Keran Susan" },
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
      year: "Chapter I",
      tag: "Nilgiri Hills",
      title: "Misty Mountain Roots • Coonoor",
      subtitle: "Where Dr. Roshini's Journey Began",
      description:
        "Growing up in the serene Nilgiri hills of Coonoor surrounded by tea gardens and Christian values, Dr. Roshini's path of healing and compassionate service was nurtured in faith and family warmth.",
      image: "/images/couple/bride_child.jpg",
      aspect: "portrait",
    },
    {
      id: "first-conversation",
      year: "Chapter II",
      tag: "Coimbatore Heritage",
      title: "Leadership & Family Legacy",
      subtitle: "Richy's Heart for Service",
      description:
        "Son of Headmaster Ebenezer Nehamiah and Teacher Daisy Rani in Coimbatore, Richy's journey has always been anchored in integrity, kindness, and deep devotion to family and church community.",
      image: "/images/couple/groom_child.jpg",
      aspect: "portrait",
    },
    {
      id: "journey",
      year: "Chapter III",
      tag: "Guided by Grace",
      title: "When Two Paths Converged",
      subtitle: "Shared Faith, Purpose & Laughter",
      description:
        "From their first conversations, shared values, faith in Christ, and mutual respect flowed effortlessly—blossoming through laughter, quiet prayers, and joyful companionship.",
      image: "/images/gallery/couple_selfie.jpg",
      aspect: "portrait",
    },
    {
      id: "promise",
      year: "Chapter IV",
      tag: "A Sacred Vow",
      title: "Walking Hand in Hand",
      subtitle: "Saying Yes to Forever",
      description:
        "Surrounded by the warmth of both families, the prayers of elders, and God's abundant grace, Richy and Roshini committed to walk through every season of life side by side.",
      image: "/images/gallery/couple_stroll.jpg",
      aspect: "landscape",
    },
    {
      id: "forever",
      year: "Chapter V",
      tag: "28 January 2027",
      title: "Our Forever Begins",
      subtitle: "Two Hearts United As One",
      description:
        "At TKV Palani Mahal, Richy John Samuel and Dr. Roshini unite in holy matrimony before God and their loved ones—a sacred beginning to a lifetime of love, grace, and service.",
      image: "/images/gallery/couple_traditional_gaze.jpg",
      aspect: "landscape",
    },
  ] as Milestone[],

  gallery: [
    {
      id: "photo-1",
      title: "A Covenant of Joy",
      caption: "Sharing a tender moment in traditional silk and ivory elegance before the big day.",
      src: "/images/gallery/couple_traditional_gaze.jpg",
      aspect: "landscape",
      featured: true,
    },
    {
      id: "photo-2",
      title: "Warmth & Companionship",
      caption: "Sharing radiant smiles on a festive afternoon together.",
      src: "/images/gallery/couple_smiling.jpg",
      aspect: "portrait",
    },
    {
      id: "photo-3",
      title: "Pastel Lilac Harmony",
      caption: "Richy & Dr. Roshini capturing timeless warmth in pastel elegance.",
      src: "/images/gallery/couple_navy_lilac.jpg",
      aspect: "portrait",
    },
    {
      id: "photo-4",
      title: "The Groom • Richy John Samuel",
      caption: "Senior Manager at Target, anchored in family heritage, service, and faith.",
      src: "/images/couple/groom.jpg",
      aspect: "portrait",
    },
    {
      id: "photo-5",
      title: "The Bride • Dr. Roshini",
      caption: "Head of Department – Physiotherapy at Kinder Trust, dedicated to healing and care.",
      src: "/images/couple/bride.jpg",
      aspect: "portrait",
    },
    {
      id: "photo-6",
      title: "Grace & Gentleness",
      caption: "Dr. Roshini in timeless ivory grace.",
      src: "/images/gallery/roshini_classic.jpg",
      aspect: "portrait",
    },
    {
      id: "photo-7",
      title: "Burgundy Tailored Elegance",
      caption: "Richy John Samuel dressed for celebratory milestones.",
      src: "/images/gallery/richy_burgundy.jpg",
      aspect: "portrait",
    },
    {
      id: "photo-8",
      title: "Together in Grace",
      caption: "Joyful moments leading up to 28 January 2027.",
      src: "/images/gallery/couple_selfie.jpg",
      aspect: "portrait",
    },
  ] as GalleryPhoto[],

  dressCode: {
    theme: "Pastel Elegance & Festive Formal",
    description:
      "Guests are invited to dress in harmony with our romantic pastel aesthetic. Soft tones of lilac, lavender, champagne gold, sage, and festive traditional or formal attire are warmly welcomed.",
    palette: [
      { name: "Pastel Lilac", hex: "#DCC9E8", note: "Primary Wedding Hue" },
      { name: "Soft Lavender", hex: "#E9DDF0", note: "Romantic Neutral" },
      { name: "Champagne Gold", hex: "#C7A77B", note: "Regal Accent" },
      { name: "Muted Mauve", hex: "#A78BAE", note: "Warm Contrast" },
      { name: "Pearl White", hex: "#FFFCFE", note: "Crisp & Classic" },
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
    rsvpDeadline: "Kindly respond at your earliest convenience",
    defaultMessageTemplate: (name: string, guests: number, status: string, notes?: string) =>
      `Hello! We are ${
        status === "attending" ? "joyfully confirming" : "regretfully declining"
      } our attendance for the wedding of Richy John Samuel & Dr Roshini on 28 January 2027.\n\n` +
      `Guest Name: ${name}\n` +
      `Number of Guests: ${guests}\n` +
      `Attendance: ${status === "attending" ? "Joyfully Accepting (Attending)" : "Regretfully Declining"}\n` +
      (notes ? `Message/Blessing: ${notes}\n` : "") +
      `\nThank you!`,
  },

  globalTimezones: [
    { city: "Coimbatore (IST)", time: "5:00 PM", offset: "Ceremony Time", code: "IND" },
    { city: "Dubai (GST)", time: "3:30 PM", offset: "-1.5 hrs", code: "UAE" },
    { city: "London (GMT)", time: "11:30 AM", offset: "-5.5 hrs", code: "UK" },
    { city: "Minneapolis / Chicago (CST)", time: "5:30 AM", offset: "-11.5 hrs", code: "USA" },
    { city: "Singapore (SGT)", time: "7:30 PM", offset: "+2.5 hrs", code: "SGP" },
  ],

  music: {
    title: "A Thousand Years",
    artist: "Romantic Orchestral Instrumental",
    src: "/audio/invitation_preview.mp3",
    note: "Volume and playback are user-controlled. Designed for a peaceful, immersive experience.",
  },

  seo: {
    title: "Richy & Roshini | Wedding Invitation | 28 January 2027",
    description:
      "With praise and thanksgiving to God, Richy John Samuel and Dr Roshini invite you to celebrate their wedding on Thursday, 28 January 2027 at TKV Palani Mahal, Coimbatore.",
    url: "https://richy-roshini.wedding",
    siteName: "Richy & Roshini Wedding Invitation",
    ogImage: "/images/og-wedding-preview.jpg",
    themeColor: "#DCC9E8",
  },
};
