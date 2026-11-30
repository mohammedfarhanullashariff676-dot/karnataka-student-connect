import { StudentProfile } from '../types';

export function formatINR(amount: number | null | undefined): string {
  if (amount === null || amount === undefined || Number.isNaN(amount)) {
    return 'Not specified';
  }
  return `₹${amount.toLocaleString('en-IN')}`;
}

export function calculateProfileCompletion(profile: StudentProfile): {
  percent: number;
  completedCount: number;
  totalCount: number;
  missingFields: string[];
} {
  const checks: { label: string; filled: boolean }[] = [
    { label: 'Full Name', filled: profile.name.trim().length > 0 },
    { label: 'Karnataka Domicile Status', filled: profile.karnatakaDomicile !== 'unsure' },
    { label: 'District', filled: profile.district.trim().length > 0 },
    { label: 'Category', filled: profile.category !== '' },
    { label: 'Annual Family Income', filled: profile.annualFamilyIncomeINR !== null },
    { label: 'Qualification Level', filled: profile.qualificationLevel !== '' },
    { label: 'Stream / Branch Focus', filled: profile.pucStream !== '' },
    { label: 'Percentage / Marks', filled: profile.percentageOrMarks !== null },
  ];

  const completedCount = checks.filter((c) => c.filled).length;
  const totalCount = checks.length;
  const percent = Math.round((completedCount / totalCount) * 100);
  const missingFields = checks.filter((c) => !c.filled).map((c) => c.label);

  return { percent, completedCount, totalCount, missingFields };
}
