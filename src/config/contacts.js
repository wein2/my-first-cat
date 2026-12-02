// =============================================================================
// SHELTER & EMERGENCY CONTACTS — maintained by the shelter.
// Leave a value as null to hide it. Never invent contact details.
// Clinic details were supplied by the project owner. Opening hours change:
// re-check every clinic by phone and update LAST_CHECKED (e.g. '2026-12-01').
// =============================================================================

export const CONTACTS = {
  shelter: {
    name: null,      // e.g. 'Happy Paws Rescue'
    phone: null,     // e.g. '+60 4-000 0000'
    email: null,
    website: null,
    address: null,
  },
  emergencyVet: {
    name: null,      // fill in ONLY if a clinic is confirmed to offer 24-hour emergency care
    phone: null,
    address: null,
    hours: null,
  },
};

// Date the clinic list was last confirmed by phone (null = not yet confirmed).
export const LAST_CHECKED = null;

export const REGIONS = [
  { id: 'island', label: 'Penang Island' },
  { id: 'mainland', label: 'Mainland (Seberang Perai)' },
];

// openLate: true when the clinic is open until 9:00 PM or later on at least one day.
export const CLINICS = [
  // ---------------------------------------------------------------- ISLAND
  {
    id: 'penang-veterinary-centre', region: 'island',
    name: 'Penang Veterinary Centre',
    address: '16, Jalan Sultan Azlan Shah, Minden Heights, 11700 Gelugor',
    phones: ['+60 4-668 1100'],
    hours: ['Mon-Sun: 9:00 AM - 12:00 AM'],
    note: null, openLate: true,
  },
  {
    id: 'peng-aun-sungai-dua', region: 'island',
    name: 'Peng Aun Veterinary Clinic (Sungai Dua)',
    address: '728, Jalan Sungai Dua, Taman Sri Bunga, 11700 Bayan Lepas',
    phones: ['+60 4-646 0137'],
    hours: ['Mon-Sat: 9:00 AM - 6:30 PM'],
    note: null, openLate: false,
  },
  {
    id: 'happy-cats', region: 'island',
    name: 'Happy Cats Veterinary Clinic',
    address: '1-02-05, SummerSkye Residences, Jalan Sungai Tiram 8, 11900 Bayan Lepas',
    phones: ['+60 4-297 4327', '+60 4-297 4328'],
    hours: ['Mon-Tue, Fri-Sun: 10:00 AM - 6:00 PM'],
    note: 'Cats only · Appointment required', openLate: false,
  },
  {
    id: 'grace-sungai-nibong', region: 'island',
    name: 'Grace Veterinary Centre (Sungai Nibong)',
    address: '11 & 12, Jalan Pantai Jerjak, Taman Pantai Jerjak, 11900 Sungai Nibong',
    phones: ['+60 4-656 0113', '+60 17-855 6865'],
    hours: ['Mon, Fri-Sun: 9:00 AM - 6:00 PM', 'Tue-Thu: 9:00 AM - 9:00 PM'],
    note: null, openLate: true,
  },
  {
    id: 'grace-relau', region: 'island',
    name: 'Grace Veterinary Centre (Relau Branch)',
    address: '6, Medan Bayan, 11900 Bayan Lepas',
    phones: ['+60 12-375 6865', '+60 4-637 0113'],
    hours: ['Tue-Sun: 9:00 AM - 1:00 PM, 2:00 PM - 6:00 PM'],
    note: null, openLate: false,
  },
  {
    id: 'hs-veterinary', region: 'island',
    name: 'HS Veterinary Clinic',
    address: '37F, Jalan Cantonment, 10250 George Town',
    phones: ['+60 4-229 0252'],
    hours: ['Mon-Wed, Fri-Sun: 10:00 AM - 6:30 PM'],
    note: null, openLate: false,
  },
  {
    id: 'cuddles', region: 'island',
    name: 'Cuddles Veterinary Clinic',
    address: '150, Jalan Kelawai, 10250 George Town',
    phones: ['+60 12-714 1538'],
    hours: ['Mon-Sun: 9:00 AM - 12:00 AM'],
    note: null, openLate: true,
  },
  {
    id: 'kenique', region: 'island',
    name: 'Kenique Veterinary Centre',
    address: '88i, Jalan Masjid Negeri, Taman Greenview, 11600 Jelutong',
    phones: ['+60 12-318 3426'],
    hours: ['Mon, Wed-Sun: 9:00 AM - 1:00 PM, 2:00 PM - 6:00 PM'],
    note: null, openLate: false,
  },
  {
    id: 'acuvet-george-town', region: 'island',
    name: 'AcuVet Veterinary Clinic (George Town)',
    address: '25E, Jalan Gottlieb, 10350 George Town',
    phones: ['+60 17-479 4552'],
    hours: ['Mon-Sun: 9:00 AM - 1:00 PM, 2:00 PM - 6:00 PM'],
    note: null, openLate: false,
  },
  {
    id: 'acuvet-sungai-ara', region: 'island',
    name: 'AcuVet Veterinary Clinic (Sungai Ara)',
    address: '35-02-15, Jalan Dato Ismail Hashim, Golden Triangle 2, Sungai Ara, 11900 Bayan Lepas',
    phones: ['+60 10-918 3858'],
    hours: ['Mon-Thu, Sat-Sun: 9:00 AM - 1:00 PM, 2:00 PM - 6:00 PM'],
    note: 'Fri: Pharmacy only', openLate: false,
  },
  {
    id: 'ark', region: 'island',
    name: 'ARK Veterinary Centre',
    address: '25, Lebuh Lembah Permai 1, 11200 Tanjung Bungah',
    phones: ['+60 4-898 2328'],
    hours: ['Mon, Wed-Sat: 9:30 AM - 6:00 PM', 'Sun: 10:00 AM - 3:00 PM'],
    note: null, openLate: false,
  },
  {
    id: 'island-veterinary', region: 'island',
    name: 'Island Veterinary Clinic and Surgery',
    address: '381A-G-5, Jalan Perak, Jelutong, 11600 George Town',
    phones: ['+60 4-280 4393', '+60 17-951 1775'],
    hours: ['Mon-Sat: 10:00 AM - 1:00 PM, 2:30 PM - 7:00 PM', 'Sun: 10:00 AM - 1:00 PM, 2:00 PM - 5:30 PM'],
    note: null, openLate: false,
  },
  {
    id: 'crittcare', region: 'island',
    name: 'Crittcare Veterinary Centre',
    address: '63A, 63B, 63C, Lintang Angsana, Bandar Baru Air Itam, 11500 Ayer Itam',
    phones: ['+60 18-225 5708', '+60 4-828 8262'],
    hours: ['Tue-Sun: 9:00 AM - 1:00 PM, 2:00 PM - 6:00 PM'],
    note: null, openLate: false,
  },
  {
    id: 'joyful-pet', region: 'island',
    name: 'Joyful Pet Veterinary Clinic',
    address: '23-I, Mukim 13, Jalan Air Itam, 11500 Air Itam',
    phones: ['+60 4-827 4006'],
    hours: ['Mon-Fri: 12:00 PM - 6:00 PM, 7:00 PM - 9:00 PM', 'Sat: 9:00 AM - 1:00 PM, 2:00 PM - 6:00 PM'],
    note: null, openLate: true,
  },
  {
    id: 'windsor-island', region: 'island',
    name: 'Windsor Animal Hospital',
    address: 'C-G-7, Vantage Desiran, Jalan Seri Tanjung Pinang 1, Seri Tanjung Pinang, 10470 Tanjung Tokong, Pulau Pinang',
    phones: ['+60 4-899 0055'],
    hours: ['Mon-Sun: 9:00 AM - 12:00 AM'],
    note: null, openLate: true,
  },
  // -------------------------------------------------------------- MAINLAND
  {
    id: 'petwellness', region: 'mainland',
    name: 'Pet Wellness Veterinary Clinic',
    address: 'Tingkat Bawah, 7463, Jln Bagan Lalang, Kawasan Perindustrian Mak Mandin, 13400 Butterworth, Pulau Pinang',
    phones: ['+6012-716 8606'],
    hours: ['Mon-Sat: 10:00 AM - 1:00 PM, 2:30 PM - 7:00 PM', 'Sun: 10:00 AM - 2:00 PM'],
    note: null, openLate: false,
  },
  
  {
    id: 'introvet', region: 'mainland',
    name: 'Introvet Animal Clinic',
    address: 'No. 3340, Ground Floor, Jalan Perniagaan 1, Pusat Perniagaan Alma, 14000 Bukit Mertajam',
    phones: ['+60 4-539 8339'],
    hours: ['Mon-Tue, Sat-Sun: 10:00 AM - 1:00 PM, 2:30 PM - 6:30 PM', 'Wed-Fri: 10:00 AM - 1:00 PM, 2:30 PM - 6:30 PM, 8:30 PM - 10:30 PM'],
    note: null, openLate: true,
  },
  {
    id: 'animal-paradise', region: 'mainland',
    name: 'Animal Paradise Veterinary Clinic',
    address: '12, Ground Floor, Jalan Kikik, Taman Inderawasih, 13600 Perai',
    phones: ['+60 12-631 3930'],
    hours: ['Mon-Tue, Thu-Sun: 12:00 PM - 8:00 PM'],
    note: null, openLate: false,
  },
  {
    id: 'vet-palms', region: 'mainland',
    name: 'Vet Palms Animal Centre',
    address: '10-G, Jalan Oren, Pusat Perniagaan Oren, 13000 Butterworth',
    phones: ['+60 4-313 2085'],
    hours: ['Mon, Wed-Fri: 10:00 AM - 10:00 PM', 'Tue, Sat-Sun: 10:00 AM - 8:00 PM'],
    note: null, openLate: true,
  },
  {
    id: 'windsor-mainland', region: 'mainland',
    name: 'Windsor Animal Clinic Simpang Ampat',
    address: 'No 1, Ground Floor, Pulau Pinang MY, Taman Idaman, 14100 Simpang Ampat, Pulau Pinang',
    phones: ['+60 4-506 2238'],
    hours: ['Mon-Sun: 9:00 AM - 9:00 PM'],
    note: null, openLate: true,
  },
];

// "+60 4-668 1100" -> "tel:+6046681100"
export const telHref = (phone) => `tel:${phone.replace(/[^\d+]/g, '')}`;

// Google Maps search link for an address (opens the maps app on phones).
export const mapsHref = (name, address) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${name}, ${address}`)}`;

export const hasAnyContact = () =>
  CLINICS.length > 0 ||
  Object.values(CONTACTS).some((group) => Object.values(group).some((v) => v));