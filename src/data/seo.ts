export interface PageSeo {
  title: string
  description: string
  path: string
  /** Set true for pages that shouldn't be indexed (e.g. a post-submission confirmation page). Defaults to indexable. */
  noindex?: boolean
  /** Comma-separated topics. Optional; omitted pages don't get a keywords tag. */
  keywords?: string
}

export const pageSeo = {
  home: {
    title: 'Best Career Counsellor in Surat | Career Counselling Services',
    description:
      'Best career counsellor in Surat? Get career counselling after 10th and 12th, plus career assessment to choose the right path.',
    path: '/',
    keywords:
      'Best career counsellor in Surat, Career counselling services in Surat, Career counselling after 10th in Surat, Career counselling after 12th in Surat, Career Assessment in Surat',
  },
  whoWeAre: {
    title: 'Who We Are | Kishan & Meeta Patel Career Counselling',
    description:
      '30+ years, 1,00,000+ students guided. Meet Kishan & Meeta Patel and learn how we help families make informed career decisions.',
    path: '/who-we-are',
  },
  whatWeDo: {
    title: 'What We Do | Career Counselling Services',
    description:
      'Career counselling for every stage: after 10th, after 12th, UG & PG admission, MBA, study abroad and career change.',
    path: '/what-we-do',
  },
  contactUs: {
    title: 'Contact Us | Book a Free Consultation',
    description: 'Book a free 15-minute consultation with Kishan or Meeta. No cost, no obligation, no sales pitch.',
    path: '/contact-us',
  },
  blogs: {
    title: 'Blog | Best Career Counselling',
    description: 'Career guidance, stream selection and admission advice from Kishan & Meeta Patel, Surat.',
    path: '/blogs',
  },
  thankYou: {
    title: 'Thank You | Kishan & Meeta Patel',
    description: 'Thank you for reaching out. Your WhatsApp message is ready to send.',
    path: '/thank-you',
    noindex: true,
  },
  admissionConsulting: {
    title: 'Admission Counselling in Surat | Best Career Counselling',
    description:
      'Admission consulting in Surat, from college shortlisting to enrolment. We handle applications, documents and deadlines for you.',
    path: '/admission-consulting',
  },
  onlineAdmissions: {
    title: 'Online University Admissions | Best Career Counselling',
    description:
      'Compare online universities, fees, eligibility and specializations with a dedicated admission counsellor. NMIMS, Manipal, DPU, Amity, ATLAS and more.',
    path: '/admission-consulting/online-admissions',
  },
  careerCounselling: {
    title: 'Career Counselling | Best Career Counselling',
    description:
      'Career counselling backed by 30 years of aptitude testing. Understand your strengths, weigh real options and leave with a practical plan.',
    path: '/career-counselling',
  },
  mbaAdmissionCounselling: {
    title: 'MBA Consultant in Surat | Best Career Counselling',
    description:
      'MBA consultant in Surat for CAT, XAT, GMAT and other entrance exams. Get help with specialisation, college shortlisting and final admission.',
    path: '/mba-admission-counselling',
  },
  ugAdmissionCounselling: {
    title: 'UG Admission Counselling in Surat | Best Career Counselling',
    description:
      'UG admission counselling in Surat for the right course and college. Get expert help with course selection, college shortlisting, forms and deadlines.',
    path: '/ug-admission-counselling',
  },
  schoolStudentCareerAssessment: {
    title: 'Career Assessment for School Students | Best Career Counselling',
    description:
      'A free 3-minute self-assessment for school students. Answer 20 quick questions to see how much clarity you already have about your career direction.',
    path: '/school-student-career-assessment',
  },
  parentCareerClarityAssessment: {
    title: 'Parent Career Clarity Assessment | Best Career Counselling',
    description:
      "A free 3-4 minute assessment for parents. Answer 12 quick questions to see how clear you are about your child's career direction.",
    path: '/parent-career-clarity-assessment',
  },
  bestMbaExpo2026: {
    title: 'Best MBA Expo 2026 Surat – Meet 20+ Colleges',
    description:
      'Attend Best MBA Expo 2026 in Surat on 20 December. Meet MBA and PGDM college representatives, explore management courses and get admission guidance. Free registration.',
    path: '/events/best-mba-expo-2026',
    keywords:
      'MBA Expo in Surat 2026, MBA admission fair Surat, MBA colleges exhibition Surat, PGDM colleges in Surat, MBA admission counselling Gujarat, MBA Expo near Piplod Surat',
  },
  privacyPolicy: {
    title: 'Privacy Policy | Best Career Counselling',
    description: 'How Best Career Counselling collects, uses and protects your personal information.',
    path: '/privacy-policy',
  },
  terms: {
    title: 'Terms of Service | Best Career Counselling',
    description: "The terms governing your use of Best Career Counselling's services.",
    path: '/terms',
  },
} satisfies Record<string, PageSeo>
