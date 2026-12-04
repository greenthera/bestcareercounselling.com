import riimLogo from '@/assets/expo-logos/riim.webp'
import pcuLogo from '@/assets/expo-logos/pcu.webp'
import mileLogo from '@/assets/expo-logos/mile.webp'
import ismsLogo from '@/assets/expo-logos/isms.webp'
import asmLogo from '@/assets/expo-logos/asm.webp'
import iesLogo from '@/assets/expo-logos/ies.webp'
import timsrLogo from '@/assets/expo-logos/timsr.webp'
import aerenLogo from '@/assets/expo-logos/aeren.webp'
import itmLogo from '@/assets/expo-logos/itm.webp'
import uaiLogo from '@/assets/expo-logos/uai.webp'
import auroLogo from '@/assets/expo-logos/auro.webp'
import alampatLogo from '@/assets/expo-logos/alampat.webp'
import allianceLogo from '@/assets/expo-logos/alliance.webp'
import iilmLogo from '@/assets/expo-logos/iilm.webp'
import doonLogo from '@/assets/expo-logos/doon.webp'
import vikrantLogo from '@/assets/expo-logos/vikrant.webp'
import bssLogo from '@/assets/expo-logos/bss.webp'
import gotoLogo from '@/assets/expo-logos/goto.png'
import brookstoneLogo from '@/assets/expo-logos/brookstone.webp'

// Content for the Best MBA Expo 2026 event page (/events/best-mba-expo-2026).
// Kept in one place so the event details in the hero, venue section, registration form
// and Event JSON-LD can't drift apart. The FAQs live with the other FAQs in faqs.ts.

import { SITE_URL } from '@/lib/seo'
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
// What the Share buttons send to the device's share sheet (WhatsApp, Messages, Mail, ...).
export const EXPO_SHARE = {
  title: 'Best MBA Expo 2026 – Surat',
  text: 'Meet 20+ MBA colleges at Best MBA Expo 2026, Surat. Sunday, 20 December, 10 AM – 8 PM. Free entry with pre-registration. Hosted by Best Career Counselling.',
  url: `${SITE_URL}/events/best-mba-expo-2026`,
}

// Calendar file (.ics) for "Add to calendar"; opening it adds the event to the visitor's calendar.
export const EXPO_CALENDAR_FILE = '/events/best-mba-expo-2026.ics'

export const PAST_EVENTS = [
  'Annual Higher Education Fair 2026',
  'DISHA 2025 – University Fair, NPSI Chennai',
  'TV9 Education Expo 2026, Hyderabad',
  'Career Conclave 2023 – Career Trends: Blurring Knowledge Borders',
]

// Expo videos for the carousel, played in order and looped. YouTube video IDs (the part
// after /shorts/, youtu.be/ or ?v= in a YouTube link). One placeholder Short in every
// slot for now; swap in the real expo videos once they're uploaded to YouTube.
export const EXPO_VIDEOS = [
  {
    id: 'VSl_BeToGns',
    title: 'Best MBA Expo 2026 – Surat',
    description: 'Meet 20+ MBA and PGDM colleges under one roof on 20 December 2026. Free entry with pre-registration.',
  },
  {
    id: 'VSl_BeToGns',
    title: 'Why students attend',
    description: 'Compare colleges, specialisations and fees, and talk directly to admission representatives.',
  },
  {
    id: 'VSl_BeToGns',
    title: 'For parents',
    description: 'Understand admission processes, placements and costs before your child chooses a management programme.',
  },
  {
    id: 'VSl_BeToGns',
    title: 'Previous education events',
    description: 'Moments from education fairs and admission sessions organised by Best Career Counselling.',
  },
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
  /** Logo downloaded from the institution's official website. */
  logo?: string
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
      { name: 'Ramachandran International Institute of Management', short: 'RIIM', logo: riimLogo, city: 'Pune', url: 'https://riimpune.edu.in' },
      { name: 'Pimpri Chinchwad University', short: 'PCU', logo: pcuLogo, city: 'Pune', url: 'https://pcu.edu.in' },
      { name: 'Lexicon Management Institute of Leadership and Excellence', short: 'MILE', logo: mileLogo, city: 'Pune', url: 'https://lexiconmile.com' },
      { name: 'ISMS Group of Institutions', short: 'ISMS', logo: ismsLogo, city: 'Pune', url: 'https://ismspune.in' },
      { name: 'ASM Group of Institutes', short: 'ASM', logo: asmLogo, city: 'Pune', url: 'https://asmgroup.edu.in' },
    ],
  },
  {
    region: 'Mumbai region',
    institutions: [
      { name: "IES's Management College and Research Centre", short: 'IES', logo: iesLogo, city: 'Mumbai', url: 'https://www.mcrc.ies.edu' },
      { name: 'Thakur Institute of Management Studies & Research', short: 'TIMSR', logo: timsrLogo, city: 'Mumbai', url: 'https://thakureducation.org' },
      { name: 'Aeren Business School', short: 'ABS', logo: aerenLogo, city: 'Mumbai', url: 'https://aerenbschool.com' },
      { name: 'ITM Business School', short: 'ITM', logo: itmLogo, city: 'Navi Mumbai', url: 'https://itm.edu' },
      { name: 'Universal AI University', short: 'UAI', logo: uaiLogo, city: 'Karjat', url: 'https://universalai.in' },
    ],
  },
  {
    region: 'Gujarat',
    institutions: [
      { name: 'Auro University', short: 'AURO', logo: auroLogo, city: 'Surat', url: 'https://www.aurouniversity.edu.in' },
      { name: 'Alampat Complete Business School', short: 'ACBS', logo: alampatLogo, city: 'Gandhinagar', url: 'https://alampatcompletebusiness.school' },
    ],
  },
  {
    region: 'Across India',
    institutions: [
      { name: 'Alliance University – School of Business', short: 'AU', logo: allianceLogo, city: 'Bengaluru', url: 'https://alliance.edu.in' },
      { name: 'IILM University', short: 'IILM', logo: iilmLogo, city: 'Delhi NCR', url: 'https://iilm.edu' },
      { name: 'Doon Business School', short: 'DBS', logo: doonLogo, city: 'Dehradun', url: 'https://doonbusinessschool.com' },
      { name: 'Vikrant University', short: 'VU', logo: vikrantLogo, city: 'Gwalior', url: 'https://vikrantuniversity.ac.in' },
      { name: 'Goto Overseas Studies', short: 'GOS', logo: gotoLogo, city: 'Indore', url: 'https://www.gostudyoverseas.in', category: 'International education' },
      { name: 'BSS Foundation – School of Management', short: 'BSS', logo: bssLogo, url: 'https://bssfoundation.net' },
    ],
  },
  {
    region: 'International',
    institutions: [
      {
        name: 'Brookstone Institute of Global Studies',
        short: 'BIGS', logo: brookstoneLogo,
        city: 'Dubai',
        url: 'https://www.brookstone.ae',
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
