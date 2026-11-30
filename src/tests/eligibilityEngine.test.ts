import { describe, expect, it } from 'vitest';
import { DEFAULT_EXAMS } from '../data/exams';
import { DEFAULT_SCHOLARSHIPS } from '../data/scholarships';
import { DEFAULT_STUDENT_PROFILE } from '../services/storageService';
import { StudentProfile } from '../types';
import {
  evaluateExamEligibility,
  evaluateScholarshipEligibility,
} from '../utils/eligibilityEngine';

const kcetExam = DEFAULT_EXAMS.find((e) => e.id === 'kcet')!;
const comedkExam = DEFAULT_EXAMS.find((e) => e.id === 'comedk')!;
const dcetExam = DEFAULT_EXAMS.find((e) => e.id === 'dcet')!;
const pgcetExam = DEFAULT_EXAMS.find((e) => e.id === 'pgcet')!;

const sspSc = DEFAULT_SCHOLARSHIPS.find((s) => s.id === 'ssp-post-matric-sc')!;
const sspBcw = DEFAULT_SCHOLARSHIPS.find((s) => s.id === 'ssp-bcw-post-matric')!;
const nspCsss = DEFAULT_SCHOLARSHIPS.find((s) => s.id === 'nsp-csss')!;
const aictePragati = DEFAULT_SCHOLARSHIPS.find((s) => s.id === 'nsp-aicte-pragati')!;
const aicteSaksham = DEFAULT_SCHOLARSHIPS.find((s) => s.id === 'nsp-aicte-saksham')!;

function makeProfile(overrides: Partial<StudentProfile>): StudentProfile {
  return {
    ...DEFAULT_STUDENT_PROFILE,
    name: 'Test Student',
    ...overrides,
  };
}

describe('Deterministic Eligibility Engine', () => {
  describe('Entrance Examinations', () => {
    it('marks Karnataka 2nd PUC PCM student with 72% as Eligible for both KCET and COMEDK', () => {
      const profile = makeProfile({
        karnatakaDomicile: 'yes',
        qualificationLevel: 'Class 12 / 2nd PUC',
        pucStream: 'Science (PCM)',
        subjectsStudied: ['Physics', 'Chemistry', 'Mathematics', 'English'],
        category: 'General',
        percentageOrMarks: 72,
      });

      expect(evaluateExamEligibility(profile, kcetExam).outcome).toBe('eligible');
      expect(evaluateExamEligibility(profile, comedkExam).outcome).toBe('eligible');
    });

    it('marks non-Karnataka 2nd PUC PCM student as Not Eligible for KCET but Eligible for COMEDK', () => {
      const profile = makeProfile({
        karnatakaDomicile: 'no',
        qualificationLevel: 'Class 12 / 2nd PUC',
        pucStream: 'Science (PCM)',
        category: 'General',
        percentageOrMarks: 68,
      });

      const kcet = evaluateExamEligibility(profile, kcetExam);
      const comedk = evaluateExamEligibility(profile, comedkExam);
      expect(kcet.outcome).toBe('not_eligible');
      expect(kcet.summaryReason).toContain('Karnataka domicile');
      expect(comedk.outcome).toBe('eligible');
    });

    it('marks student with missing percentage as Potentially Eligible for KCET', () => {
      const profile = makeProfile({
        karnatakaDomicile: 'yes',
        qualificationLevel: 'Class 12 / 2nd PUC',
        pucStream: 'Science (PCMB)',
        category: 'OBC - Category 2A',
        percentageOrMarks: null,
      });

      const result = evaluateExamEligibility(profile, kcetExam);
      expect(result.outcome).toBe('potential');
      expect(result.summaryReason).toContain('More information needed');
    });

    it('routes 3-Year Diploma students to DCET (Eligible) and not KCET (Not Eligible)', () => {
      const profile = makeProfile({
        karnatakaDomicile: 'yes',
        qualificationLevel: 'Diploma (3-Year Polytechnic)',
        pucStream: 'Diploma Engineering',
        category: 'SC',
        percentageOrMarks: 42,
      });

      expect(evaluateExamEligibility(profile, dcetExam).outcome).toBe('eligible');
      expect(evaluateExamEligibility(profile, kcetExam).outcome).toBe('not_eligible');
    });

    it('evaluates Karnataka PGCET for Undergraduate degree holders with >=50% marks', () => {
      const eligibleGrad = makeProfile({
        karnatakaDomicile: 'yes',
        qualificationLevel: 'Undergraduate (B.E./B.Tech/Degree)',
        category: 'General',
        percentageOrMarks: 62,
      });
      const lowScoreGrad = makeProfile({
        karnatakaDomicile: 'yes',
        qualificationLevel: 'Undergraduate (B.E./B.Tech/Degree)',
        category: 'General',
        percentageOrMarks: 47,
      });

      expect(evaluateExamEligibility(eligibleGrad, pgcetExam).outcome).toBe('eligible');
      expect(evaluateExamEligibility(lowScoreGrad, pgcetExam).outcome).toBe('not_eligible');
    });
  });

  describe('Scholarships', () => {
    it('approves SSP SC Post-Matric for Karnataka SC student within ₹2.5L–₹10L income limit', () => {
      const profile = makeProfile({
        karnatakaDomicile: 'yes',
        qualificationLevel: 'Undergraduate (B.E./B.Tech/Degree)',
        category: 'SC',
        annualFamilyIncomeINR: 400000,
        percentageOrMarks: 65,
      });

      expect(evaluateScholarshipEligibility(profile, sspSc).outcome).toBe('eligible');
    });

    it('enforces Karnataka BCW Category-1 (<=₹2.5L) vs Category-2A (<=₹1L) income threshold accurately', () => {
      const cat1 = makeProfile({
        karnatakaDomicile: 'yes',
        qualificationLevel: 'Class 12 / 2nd PUC',
        category: 'OBC - Category 1',
        annualFamilyIncomeINR: 180000,
      });
      const cat2AOver = makeProfile({
        karnatakaDomicile: 'yes',
        qualificationLevel: 'Class 12 / 2nd PUC',
        category: 'OBC - Category 2A',
        annualFamilyIncomeINR: 180000,
      });
      const cat2AWithin = makeProfile({
        karnatakaDomicile: 'yes',
        qualificationLevel: 'Class 12 / 2nd PUC',
        category: 'OBC - Category 2A',
        annualFamilyIncomeINR: 90000,
      });

      expect(evaluateScholarshipEligibility(cat1, sspBcw).outcome).toBe('eligible');
      expect(evaluateScholarshipEligibility(cat2AOver, sspBcw).outcome).toBe('not_eligible');
      expect(evaluateScholarshipEligibility(cat2AWithin, sspBcw).outcome).toBe('eligible');
    });

    it('evaluates PM-USP CSSS merit (>=80%) and income (<=₹4.5L) rules', () => {
      const qualified = makeProfile({
        karnatakaDomicile: 'yes',
        qualificationLevel: 'Undergraduate (B.E./B.Tech/Degree)',
        category: 'General',
        annualFamilyIncomeINR: 350000,
        percentageOrMarks: 86,
      });
      const lowMarks = makeProfile({
        ...qualified,
        percentageOrMarks: 74,
      });

      expect(evaluateScholarshipEligibility(qualified, nspCsss).outcome).toBe('eligible');
      expect(evaluateScholarshipEligibility(lowMarks, nspCsss).outcome).toBe('not_eligible');
    });

    it('evaluates AICTE Pragati female-only condition and returns potential when gender is omitted', () => {
      const female = makeProfile({
        qualificationLevel: 'Undergraduate (B.E./B.Tech/Degree)',
        category: 'General',
        annualFamilyIncomeINR: 500000,
        gender: 'Female',
      });
      const male = makeProfile({ ...female, gender: 'Male' });
      const unspecified = makeProfile({ ...female, gender: 'Prefer not to say' });

      expect(evaluateScholarshipEligibility(female, aictePragati).outcome).toBe('eligible');
      expect(evaluateScholarshipEligibility(male, aictePragati).outcome).toBe('not_eligible');
      expect(evaluateScholarshipEligibility(unspecified, aictePragati).outcome).toBe('potential');
    });

    it('evaluates AICTE Saksham benchmark disability (>=40%) rule', () => {
      const pwdEligible = makeProfile({
        qualificationLevel: 'Diploma (3-Year Polytechnic)',
        category: 'General',
        annualFamilyIncomeINR: 300000,
        hasDisability: true,
        disabilityPercentage: 45,
      });
      const pwdBelowThreshold = makeProfile({
        ...pwdEligible,
        disabilityPercentage: 25,
      });

      expect(evaluateScholarshipEligibility(pwdEligible, aicteSaksham).outcome).toBe('eligible');
      expect(evaluateScholarshipEligibility(pwdBelowThreshold, aicteSaksham).outcome).toBe(
        'not_eligible'
      );
    });
  });
});
