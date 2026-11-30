import {
  Announcement,
  College,
  EntranceExam,
  Scholarship,
  StudentProfile,
} from '../types';
import { DEFAULT_ANNOUNCEMENTS } from '../data/announcements';
import { DEFAULT_COLLEGES } from '../data/colleges';
import { DEFAULT_EXAMS } from '../data/exams';
import { DEFAULT_SCHOLARSHIPS } from '../data/scholarships';

/**
 * Storage keys for LocalStorage persistence.
 * Architecture Note for Future Firebase Integration:
 * Replace the localStorage reads/writes in `StorageService` with Firestore
 * collections (`users/{uid}/profile`, `scholarships`, `colleges`, `exams`,
 * `announcements`) and Firebase Auth without modifying UI components.
 */
const KEYS = {
  PROFILE: 'ksc_student_profile_v1',
  SCHOLARSHIPS: 'ksc_scholarships_v1',
  COLLEGES: 'ksc_colleges_v1',
  EXAMS: 'ksc_exams_v1',
  ANNOUNCEMENTS: 'ksc_announcements_v1',
} as const;

export const DEFAULT_STUDENT_PROFILE: StudentProfile = {
  name: '',
  dateOfBirth: '',
  gender: 'Prefer not to say',
  karnatakaDomicile: 'yes',
  yearsStudiedInKarnataka: null,
  district: '',
  category: '',
  isMinorityCommunity: false,
  annualFamilyIncomeINR: null,
  qualificationLevel: '',
  pucStream: '',
  subjectsStudied: [],
  percentageOrMarks: null,
  hasDisability: false,
  disabilityPercentage: null,
  kcetStatus: 'Not Started',
  kcetRank: null,
  comedkStatus: 'Not Started',
  comedkRank: null,
  currentCourseAndCollege: '',
  savedScholarshipIds: [],
  savedCollegeIds: [],
  completedDocumentIds: [],
  applicationTracker: [
    {
      id: 'track-kcet',
      title: 'KCET / KEA Registration & Verification',
      type: 'Entrance Exam',
      status: 'Not Started',
      notes: 'Verify dates on cetonline.karnataka.gov.in/kea/',
    },
    {
      id: 'track-ssp',
      title: 'Karnataka SSP Scholarship Application',
      type: 'Scholarship',
      status: 'Not Started',
      notes: 'Keep Aadhaar, RD numbers & NPCI-seeded bank passbook ready',
    },
  ],
  updatedAt: new Date().toISOString(),
};

function safeRead<T>(key: string, fallback: T): T {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return fallback;
    }
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function safeWrite<T>(key: string, value: T): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) {
      return;
    }
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private mode failures gracefully
  }
}

export const storageService = {
  getProfile(): StudentProfile {
    const stored = safeRead<Partial<StudentProfile>>(KEYS.PROFILE, {});
    return { ...DEFAULT_STUDENT_PROFILE, ...stored };
  },
  saveProfile(profile: StudentProfile): StudentProfile {
    const next: StudentProfile = { ...profile, updatedAt: new Date().toISOString() };
    safeWrite(KEYS.PROFILE, next);
    return next;
  },
  resetProfile(): StudentProfile {
    const fresh = { ...DEFAULT_STUDENT_PROFILE, updatedAt: new Date().toISOString() };
    safeWrite(KEYS.PROFILE, fresh);
    return fresh;
  },

  getScholarships(): Scholarship[] {
    return safeRead<Scholarship[]>(KEYS.SCHOLARSHIPS, DEFAULT_SCHOLARSHIPS);
  },
  saveScholarships(items: Scholarship[]): void {
    safeWrite(KEYS.SCHOLARSHIPS, items);
  },

  getColleges(): College[] {
    return safeRead<College[]>(KEYS.COLLEGES, DEFAULT_COLLEGES);
  },
  saveColleges(items: College[]): void {
    safeWrite(KEYS.COLLEGES, items);
  },

  getExams(): EntranceExam[] {
    return safeRead<EntranceExam[]>(KEYS.EXAMS, DEFAULT_EXAMS);
  },
  saveExams(items: EntranceExam[]): void {
    safeWrite(KEYS.EXAMS, items);
  },

  getAnnouncements(): Announcement[] {
    return safeRead<Announcement[]>(KEYS.ANNOUNCEMENTS, DEFAULT_ANNOUNCEMENTS);
  },
  saveAnnouncements(items: Announcement[]): void {
    safeWrite(KEYS.ANNOUNCEMENTS, items);
  },

  resetAllCatalogData(): void {
    safeWrite(KEYS.SCHOLARSHIPS, DEFAULT_SCHOLARSHIPS);
    safeWrite(KEYS.COLLEGES, DEFAULT_COLLEGES);
    safeWrite(KEYS.EXAMS, DEFAULT_EXAMS);
    safeWrite(KEYS.ANNOUNCEMENTS, DEFAULT_ANNOUNCEMENTS);
  },
};
