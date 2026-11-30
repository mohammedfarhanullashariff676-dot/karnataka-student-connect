export type VerificationStatus = 'verified_reference' | 'needs_verification' | 'demo_record';

export type NavPage =
  | 'home'
  | 'kcet'
  | 'comedk'
  | 'other-routes'
  | 'colleges'
  | 'scholarships'
  | 'eligibility'
  | 'dashboard'
  | 'profile'
  | 'documents'
  | 'admin';

export type StudentCategory =
  | 'General'
  | 'EWS'
  | 'OBC - Category 1'
  | 'OBC - Category 2A'
  | 'OBC - Category 2B'
  | 'OBC - Category 3A'
  | 'OBC - Category 3B'
  | 'SC'
  | 'ST'
  | 'Minority';

export type QualificationLevel =
  | 'Class 10 (SSLC / Equivalent)'
  | 'Class 12 / 2nd PUC'
  | 'Diploma (3-Year Polytechnic)'
  | 'Undergraduate (B.E./B.Tech/Degree)'
  | 'Postgraduate (M.Tech/MBA/MCA)';

export type PucStream =
  | 'Science (PCM)'
  | 'Science (PCMB)'
  | 'Science (PCME / PCMC)'
  | 'Commerce'
  | 'Arts / Humanities'
  | 'Diploma Engineering'
  | 'Not Applicable';

export type ExamApplicationStatus =
  | 'Not Started'
  | 'Planning to Apply'
  | 'Applied'
  | 'Appeared / Rank Available'
  | 'Not Applicable';

export type GenderOption = 'Female' | 'Male' | 'Other' | 'Prefer not to say';

export interface ApplicationTrackerItem {
  id: string;
  title: string;
  type: 'Entrance Exam' | 'Scholarship' | 'Admission';
  status: 'Not Started' | 'In Progress' | 'Submitted' | 'Verification Pending';
  notes?: string;
}

export interface StudentProfile {
  name: string;
  dateOfBirth?: string;
  gender?: GenderOption;
  karnatakaDomicile: 'yes' | 'no' | 'unsure';
  yearsStudiedInKarnataka?: number | null;
  district: string;
  category: StudentCategory | '';
  isMinorityCommunity?: boolean;
  annualFamilyIncomeINR: number | null;
  qualificationLevel: QualificationLevel | '';
  pucStream: PucStream | '';
  subjectsStudied: string[];
  percentageOrMarks: number | null;
  hasDisability: boolean;
  disabilityPercentage?: number | null;
  kcetStatus: ExamApplicationStatus;
  kcetRank?: number | null;
  comedkStatus: ExamApplicationStatus;
  comedkRank?: number | null;
  currentCourseAndCollege?: string;
  savedScholarshipIds: string[];
  savedCollegeIds: string[];
  completedDocumentIds: string[];
  applicationTracker: ApplicationTrackerItem[];
  updatedAt: string;
}

export interface ExamPatternRow {
  subject: string;
  questions: string;
  marks: string;
  duration: string;
}

export interface EntranceExam {
  id: 'kcet' | 'comedk' | 'dcet' | 'pgcet';
  name: string;
  shortName: string;
  conductingBody: string;
  targetAudience: string;
  overview: string;
  keyDistinction: string;
  eligibilitySummary: string[];
  applicationSteps: string[];
  examMode: string;
  markingScheme: string;
  examPattern: ExamPatternRow[];
  importantDatesNote: string;
  datesVerificationStatus: VerificationStatus;
  counsellingSteps: string[];
  documentsRequired: string[];
  seatAllotmentProcess: string[];
  officialUrl: string;
  verificationStatus: VerificationStatus;
  historicalReferenceNote: string;
}

export type InstitutionType = 'Government' | 'Aided' | 'Private';
export type AdmissionRoute = 'KCET' | 'COMEDK' | 'KCET & COMEDK' | 'DCET' | 'PGCET';

export interface College {
  id: string;
  name: string;
  shortName: string;
  district: string;
  city: string;
  institutionType: InstitutionType;
  admissionRoute: AdmissionRoute;
  acceptsKcet: boolean;
  acceptsComedk: boolean;
  branches: string[];
  officialUrl: string;
  admissionInfoNote: string;
  isDemoRecord: boolean;
  verificationStatus: VerificationStatus;
}

export type ScholarshipProviderType =
  | 'Karnataka Government'
  | 'Central Government'
  | 'AICTE (Central)'
  | 'Private / Institutional';

export type ScholarshipLevel =
  | 'Pre-Matric (Classes 1-10)'
  | 'Post-Matric (Class 11-12 / PUC)'
  | 'Diploma'
  | 'Undergraduate (Engineering / Degree)'
  | 'Postgraduate';

export interface Scholarship {
  id: string;
  name: string;
  department: string;
  providerType: ScholarshipProviderType;
  portalName: string;
  summary: string;
  eligibleCategories: StudentCategory[];
  maxIncomeINR: number | null;
  incomeConditionText: string;
  educationLevels: ScholarshipLevel[];
  meritRequirement: string;
  minPercentageRequired: number | null;
  disabilityRequired: boolean;
  minDisabilityPercentage: number | null;
  femaleOnly?: boolean;
  domicileRequired: boolean;
  domicileConditionText: string;
  benefitsText: string;
  benefitsVerified: boolean;
  requiredDocuments: string[];
  deadlineText: string;
  deadlineVerified: boolean;
  officialUrl: string;
  verificationStatus: VerificationStatus;
  notes?: string;
}

export interface Announcement {
  id: string;
  title: string;
  category: 'KCET / KEA' | 'COMEDK' | 'SSP Scholarship' | 'NSP / Central' | 'General';
  summary: string;
  dateNote: string;
  officialUrl: string;
  verificationStatus: VerificationStatus;
}

export interface DocumentChecklistItem {
  id: string;
  name: string;
  description: string;
  applicableRoutes: string[];
  issuingAuthority: string;
  mandatoryNote: string;
}

export type EligibilityOutcome = 'eligible' | 'potential' | 'not_eligible';

export interface ConditionCheck {
  label: string;
  status: 'pass' | 'fail' | 'unknown';
  detail: string;
}

export interface EligibilityResult {
  itemId: string;
  itemTitle: string;
  itemSubtitle: string;
  itemType: 'exam' | 'scholarship';
  outcome: EligibilityOutcome;
  checks: ConditionCheck[];
  summaryReason: string;
  officialUrl: string;
  verificationStatus: VerificationStatus;
}
