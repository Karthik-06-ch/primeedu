export interface HoursConfig {
  opensLabel: string;
  opensHour: number;
  opensMinute: number;
  /** Set closing hour (24h, e.g. 19 for 7:00 PM) once confirmed */
  closesHour: number | null;
  /** Set closing minute (e.g. 0) once confirmed */
  closesMinute: number | null;
  /** Weekday indices 0 (Sun) - 6 (Sat) once confirmed, e.g. [1,2,3,4,5,6] */
  daysOpen: number[] | null;
  timeZone: string;
  /** Flip to true once closing time and open days are confirmed */
  isConfirmed: boolean;
}

export interface ReviewItem {
  id: string;
  author: string | null;
  sourceLabel: 'Google review';
  quote: string;
}

export interface CourseItem {
  id: string;
  name: string;
  stream: string;
  summary: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
}

export const BUSINESS_CONFIG = {
  name: 'PRIMEedu Global Consultancy',
  styledLogoText: 'PRIMEedu GLOBAL CONSULTANCY',
  shortName: 'PRIMEedu',
  tagline: 'Your Dream. Our Guidance. Global Opportunities.',
  type: 'Pan India and abroad education consultancy, based in Ranchi',
  location: {
    city: 'Ranchi',
    area: 'Lalpur',
    state: 'Jharkhand',
    postalCode: '834001',
    country: 'IN',
    addressLine1: 'First Floor 104, Le Desire Complex, opposite Hariom Tower Road,',
    addressLine2: 'Upper Burdwan Compound, P&T Colony, Lalpur, Ranchi, Jharkhand 834001',
    fullAddress:
      'First Floor 104, Le Desire Complex, opposite Hariom Tower Road, Upper Burdwan Compound, P&T Colony, Lalpur, Ranchi, Jharkhand 834001',
  },
  phones: {
    primaryDisplay: '+91 91421 08434',
    primaryTel: '+919142108434',
    whatsappNumber: '919142108434',
    secondaryDisplay: '+91 91552 12225',
    secondaryTel: '+919155212225',
  },
  hours: {
    opensLabel: 'Opens 10 AM',
    opensHour: 10,
    opensMinute: 0,
    closesHour: null,
    closesMinute: null,
    daysOpen: null,
    timeZone: 'Asia/Kolkata',
    isConfirmed: false,
  } as HoursConfig,
  googleRating: {
    score: '4.8',
    reviewCount: 18,
    listingUrl:
      'https://www.google.com/maps?q=PRIMEedu+Global+Consultancy+Le+Desire+Complex+Lalpur+Ranchi+834001',
  },
  maps: {
    // [GOOGLE MAPS PLACE LINK: replace the address embed when confirmed]
    embedUrl:
      'https://www.google.com/maps?q=PRIMEedu+Global+Consultancy+Le+Desire+Complex+Lalpur+Ranchi+834001&output=embed',
    directionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=PRIMEedu+Global+Consultancy+Le+Desire+Complex+Lalpur+Ranchi+834001',
  },
  social: {
    instagramHandle: '@primeedu.global_official',
    instagramUrl: 'https://www.instagram.com/primeedu.global_official/',
    facebookName: 'PRIMEedu Global Consultancy',
    facebookUrl:
      'https://www.facebook.com/search/top/?q=PRIMEedu%20Global%20Consultancy',
  },
  courses: [
    {
      id: 'mbbs',
      name: 'MBBS',
      stream: 'Medical',
      summary: 'Admission guidance for medical aspirants targeting programmes across India and abroad.',
    },
    {
      id: 'btech',
      name: 'B.Tech',
      stream: 'Engineering',
      summary: 'Support with engineering branch selection, college shortlisting, and admissions.',
    },
    {
      id: 'bds',
      name: 'BDS',
      stream: 'Dental',
      summary: 'Counselling and admission support for Bachelor of Dental Surgery pathways.',
    },
    {
      id: 'nursing',
      name: 'Nursing',
      stream: 'Healthcare',
      summary: 'Guidance on nursing colleges, documentation, and admission procedures.',
    },
    {
      id: 'pharmacy',
      name: 'Pharmacy',
      stream: 'Pharmaceuticals',
      summary: 'Course counselling and college shortlisting for pharmacy programmes.',
    },
    {
      id: 'mba',
      name: 'MBA',
      stream: 'Postgraduate Management',
      summary: 'Career counselling, application documentation, and admissions across India and abroad.',
    },
    {
      id: 'bba',
      name: 'BBA',
      stream: 'Undergraduate Management',
      summary: 'Guidance for undergraduate business administration colleges and admissions.',
    },
    {
      id: 'law',
      name: 'Law',
      stream: 'Legal Studies',
      summary: 'Structured admissions guidance for law programmes and documentation support.',
    },
  ] as CourseItem[],
  services: [
    {
      id: 'admission-guidance',
      title: 'Admission Guidance',
      description: 'Course and college selection support across India and abroad.',
    },
    {
      id: 'visa-assistance',
      title: 'Visa Assistance',
      description: 'Step-by-step guidance for student visa filing and readiness.',
    },
    {
      id: 'travel-support',
      title: 'Travel Support',
      description: 'Pre-departure planning and travel coordination for students.',
    },
    {
      id: 'accommodation-assistance',
      title: 'Accommodation Assistance',
      description: 'Support in finding suitable student housing options.',
    },
    {
      id: 'career-counselling',
      title: 'Career Counselling',
      description: 'One-on-one discussions to match academic goals with the right course.',
    },
    {
      id: 'documentation-support',
      title: 'Documentation Support',
      description: 'Clear checklists and verification for applications and admissions.',
    },
    {
      id: 'post-arrival-support',
      title: 'Post-Arrival Support',
      description: 'Continued guidance to help students settle in after arrival.',
    },
  ] as ServiceItem[],
  branches: ['Bangalore', 'Guwahati', 'Noida', 'Lucknow', 'Varanasi'] as const,
  reviews: [
    {
      id: 'ashwin-raj',
      author: 'Ashwin Raj',
      sourceLabel: 'Google review',
      quote:
        'I had a great experience with PRIMEedu Global Consultancy. The team was professional, supportive, and guided me through every step of the process with patience. They were always available to answer my questions and provided clear, honest advice. Their personalized approach made the entire experience smooth and stress-free. I would definitely recommend PRIMEedu Global Consultancy to anyone looking for reliable guidance.',
    },
    {
      id: 'arpna-prabhakar',
      author: 'Arpna Prabhakar',
      sourceLabel: 'Google review',
      quote:
        'I liked the work of the coulstancy very much they helped my younger brother and sister both for choosing bpt colleges nd btech colleges from all over india and suggested us the top colleges we are happy to connect with them highly recommend',
    },
    {
      id: 'ehtesham-rock',
      author: 'Ehtesham Rock',
      sourceLabel: 'Google review',
      quote: "Excellent service. They all are active and genuine person's.",
    },
    {
      id: 'unnamed-1',
      author: null,
      sourceLabel: 'Google review',
      quote: 'Great place to consult for future.',
    },
    {
      id: 'unnamed-2',
      author: null,
      sourceLabel: 'Google review',
      quote: 'Smart team and fast work',
    },
  ] as ReviewItem[],
  processSteps: [
    {
      id: 'counselling',
      stepLabel: 'Step 01',
      title: 'Counselling',
      image: '/images/process-1.jpg',
      alt: 'Counsellor guiding a student and parent during an education counselling session',
      description:
        'Discuss your academic background, preferred courses, and India or abroad study goals with our Ranchi team.',
    },
    {
      id: 'shortlist',
      stepLabel: 'Step 02',
      title: 'Shortlist',
      image: '/images/process-2.jpg',
      alt: 'Student reviewing shortlisted universities and course options on a laptop',
      description:
        'Review suitable courses and colleges tailored to your interests across India and international destinations.',
    },
    {
      id: 'documents-admission',
      stepLabel: 'Step 03',
      title: 'Documents and Admission',
      image: '/images/process-3.jpg',
      alt: 'Student submitting admission and visa documentation folders at the consultancy desk',
      description:
        'Prepare required paperwork with structured documentation support, admission filing, and visa assistance.',
    },
    {
      id: 'travel-post-arrival',
      stepLabel: 'Step 04',
      title: 'Travel and Post-Arrival',
      image: '/images/process-4.jpg',
      alt: 'Student arriving on university campus with luggage and backpack',
      description:
        'Coordinate travel plans, accommodation assistance, and post-arrival support as you begin your programme.',
    },
  ],
  credits: 'Designed by Karthik',
  /**
   * Asset flags reflecting files present in public/images/.
   */
  assetsAvailable: {
    logoColor: true,
    logoWhite: true,
    officeStorefront: false,
    hero: true,
    coursesBg: true,
    process1: true,
    process2: true,
    process3: true,
    process4: true,
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_CONFIG.phones.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
