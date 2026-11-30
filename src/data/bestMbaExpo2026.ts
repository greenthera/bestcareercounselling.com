// Content for the Best MBA Expo 2026 event page (/events/best-mba-expo-2026).
// Kept in one place so the event details in the hero, venue section, registration form
// and Event JSON-LD can't drift apart. The FAQs live with the other FAQs in faqs.ts.

export const expoDetails = {
  name: 'Best MBA Expo 2026 – Surat',
  tagline: 'One Expo. 20+ Colleges. Endless Possibilities!',
  dateLabel: 'Sunday, 20 December 2026',
  shortDateLabel: '20 December 2026',
  timeLabel: '10:00 AM – 8:00 PM',
  shortTimeLabel: '10 AM – 8 PM',
  startDate: '2026-12-20T10:00:00+05:30',
  endDate: '2026-12-20T20:00:00+05:30',
  venueName: '1990 By Crazy Bite',
  streetAddress: 'Dumas Road, near Kargil Chowk, Himgiri Society, Piplod',
  addressLocality: 'Surat',
  addressRegion: 'Gujarat',
  postalCode: '395007',
  fullAddress: 'Dumas Road, near Kargil Chowk, Himgiri Society, Piplod, Surat, Gujarat 395007, India',
  mapQuery: '1990 By Crazy Bite, Dumas Road, Piplod, Surat, Gujarat 395007',
  phoneDisplay: '+91 8758175187',
  phoneHref: 'tel:+918758175187',
} as const

// Events Best Career Counselling has organised or been part of, shown under the
// previous-events photo gallery.
export const PAST_EVENTS = [
  'Annual Higher Education Fair 2026',
  'DISHA 2025 – University Fair, NPSI Chennai',
  'TV9 Education Expo 2026, Hyderabad',
  'Career Conclave 2023 – Career Trends: Blurring Knowledge Borders',
]

export const WHY_ATTEND = [
  'Meet representatives from participating colleges.',
  'Explore MBA, PGDM and management programmes.',
  'Compare colleges across multiple education destinations.',
  'Understand admission eligibility and application processes.',
  'Discover management specialisations and career opportunities.',
  'Receive personalised admission guidance.',
  'Explore special application-form benefits and discounts.',
]

export interface ExpoInstitution {
  name: string
  /** Short name / abbreviation shown in the badge next to the full name. */
  short: string
  city?: string
  /** Official website, from the institution directory in the expo brief. */
  url?: string
  /** Shown as a small tag when the institution isn't an MBA degree-awarding university. */
  category?: string
}

export interface ExpoRegion {
  region: string
  institutions: ExpoInstitution[]
}

export const INSTITUTION_REGIONS: ExpoRegion[] = [
  {
    region: 'Pune',
    institutions: [
      { name: 'Ramachandran International Institute of Management', short: 'RIIM', city: 'Pune', url: 'https://riimpune.edu.in' },
      { name: 'Pimpri Chinchwad University', short: 'PCU', city: 'Pune', url: 'https://pcu.edu.in' },
      { name: 'Lexicon Management Institute of Leadership and Excellence', short: 'MILE', city: 'Pune', url: 'https://lexiconmile.com' },
      { name: 'ISMS Group of Institutions', short: 'ISMS', city: 'Pune', url: 'https://ismspune.in' },
      { name: 'ASM Group of Institutes', short: 'ASM', city: 'Pune', url: 'https://asmgroup.edu.in' },
    ],
  },
  {
    region: 'Mumbai region',
    institutions: [
      { name: "IES's Management College and Research Centre", short: 'IES', city: 'Mumbai', url: 'https://mcrc.ies.edu' },
      { name: 'Thakur Institute of Management Studies & Research', short: 'TIMSR', city: 'Mumbai', url: 'https://thakureducation.org' },
      { name: 'Aeren Business School', short: 'ABS', city: 'Mumbai', url: 'https://aerenbschool.com' },
      { name: 'ITM Business School', short: 'ITM', city: 'Navi Mumbai', url: 'https://itm.edu' },
      { name: 'Universal AI University', short: 'UAI', city: 'Karjat', url: 'https://universalai.in' },
    ],
  },
  {
    region: 'Gujarat',
    institutions: [
      { name: 'Auro University', short: 'AURO', city: 'Surat' },
      { name: 'Alampat Complete Business School', short: 'ACBS', city: 'Gandhinagar', url: 'https://alampatcompletebusiness.school' },
    ],
  },
  {
    region: 'Across India',
    institutions: [
      { name: 'Alliance University – School of Business', short: 'AU', city: 'Bengaluru', url: 'https://alliance.edu.in' },
      { name: 'IILM University', short: 'IILM', city: 'Delhi NCR', url: 'https://iilm.edu' },
      { name: 'Doon Business School', short: 'DBS', city: 'Dehradun', url: 'https://doonbusinessschool.com' },
      { name: 'Vikrant University', short: 'VU', city: 'Gwalior', url: 'https://vikrantuniversity.ac.in' },
      { name: 'Goto Overseas Studies', short: 'GOS', city: 'Indore', category: 'International education' },
      { name: 'BSS Foundation – School of Management', short: 'BSS', url: 'https://bssfoundation.net' },
    ],
  },
  {
    region: 'International',
    institutions: [
      {
        name: 'Brookstone Institute of Global Studies',
        short: 'BIGS',
        city: 'Dubai',
        url: 'https://brookstone.ae',
        category: 'International professional management education',
      },
    ],
  },
]

export const INSTITUTIONS = INSTITUTION_REGIONS.flatMap((group) => group.institutions)

export const MBA_SPECIALISATIONS = [
  'General Management',
  'Marketing Management',
  'Finance & Banking',
  'Human Resource Management',
  'Business Analytics',
  'International Business',
  'Operations & Supply Chain',
  'Digital Marketing',
  'Entrepreneurship',
  'Healthcare Management',
  'Information Technology Management',
]

export const OTHER_PROGRAMMES = [
  'Executive Management Programmes',
  'Global Management Programmes',
  'Specialised Professional Programmes',
  'International Education Opportunities',
]

export const SCHEDULE = [
  { time: '10–11 AM', activity: 'Registration and welcome' },
  { time: '11 AM–12:30 PM', activity: 'Meet college representatives' },
  { time: '12:30–1:30 PM', activity: 'MBA career opportunities' },
  { time: '1:30–2:30 PM', activity: 'Break' },
  { time: '2:30–4 PM', activity: 'Admission masterclass' },
  { time: '4–5:30 PM', activity: 'Student and parent counselling' },
  { time: '5:30–7 PM', activity: 'Personalised college shortlisting' },
  { time: '7–8 PM', activity: 'Final interactions and closing' },
]
