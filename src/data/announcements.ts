import { Announcement } from '../types';

export const DEFAULT_ANNOUNCEMENTS: Announcement[] = [
  {
    id: 'ann-kea-ugcet',
    title: 'KEA KCET / UGCET Official Bulletins & Counselling Updates',
    category: 'KCET / KEA',
    summary:
      'Always verify current-year KCET application dates, eligibility clauses, document verification schedules, and seat matrices directly on the official KEA portal.',
    dateNote: 'Needs Official Verification for current academic cycle',
    officialUrl: 'https://cetonline.karnataka.gov.in/kea/',
    verificationStatus: 'needs_verification',
  },
  {
    id: 'ann-comedk-uget',
    title: 'COMEDK UGET Information Brochure & CBT Schedule',
    category: 'COMEDK',
    summary:
      'COMEDK UGET is separate from KCET and applies to participating private unaided engineering colleges. Check comedk.org for current-year TAT, exam dates, and counselling fee rules.',
    dateNote: 'Needs Official Verification for current academic cycle',
    officialUrl: 'https://www.comedk.org/',
    verificationStatus: 'needs_verification',
  },
  {
    id: 'ann-ssp-karnataka',
    title: 'Karnataka SSP Post-Matric & Pre-Matric Portal Window',
    category: 'SSP Scholarship',
    summary:
      'Ensure your Aadhaar is seeded with your bank account (NPCI mapper active) and your Nadakacheri Caste/Income RD numbers are ready before SSP deadlines.',
    dateNote: 'Needs Official Verification on SSP portal',
    officialUrl: 'https://ssp.postmatric.karnataka.gov.in/',
    verificationStatus: 'needs_verification',
  },
  {
    id: 'ann-nsp-otr',
    title: 'NSP One-Time Registration (OTR) for Central & AICTE Scholarships',
    category: 'NSP / Central',
    summary:
      'Students applying for PM-USP CSSS, AICTE Pragati, or AICTE Saksham must complete One-Time Registration (OTR) and Aadhaar face-authentication on scholarships.gov.in.',
    dateNote: 'Reference Guideline — verify active deadlines on NSP',
    officialUrl: 'https://scholarships.gov.in/',
    verificationStatus: 'verified_reference',
  },
];
