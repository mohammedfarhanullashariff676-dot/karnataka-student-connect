import {
  ConditionCheck,
  EligibilityOutcome,
  EligibilityResult,
  EntranceExam,
  Scholarship,
  ScholarshipLevel,
  StudentCategory,
  StudentProfile,
} from '../types';

const RESERVED_KARNATAKA_CATEGORIES: StudentCategory[] = [
  'SC',
  'ST',
  'OBC - Category 1',
  'OBC - Category 2A',
  'OBC - Category 2B',
  'OBC - Category 3A',
  'OBC - Category 3B',
];

const STRICT_SC_ST_CAT1: StudentCategory[] = ['SC', 'ST', 'OBC - Category 1'];

function resolveOutcome(checks: ConditionCheck[], passMsg: string): {
  outcome: EligibilityOutcome;
  summaryReason: string;
} {
  const failed = checks.filter((c) => c.status === 'fail');
  if (failed.length > 0) {
    return {
      outcome: 'not_eligible',
      summaryReason: failed.map((f) => f.detail).join(' '),
    };
  }
  const unknown = checks.filter((c) => c.status === 'unknown');
  if (unknown.length > 0) {
    return {
      outcome: 'potential',
      summaryReason: `More information needed: ${unknown.map((u) => u.label).join(', ')}.`,
    };
  }
  return {
    outcome: 'eligible',
    summaryReason: passMsg,
  };
}

function hasEngineeringScienceSubjects(profile: StudentProfile): 'pass' | 'fail' | 'unknown' {
  const subjects = profile.subjectsStudied;
  if (subjects.length > 0) {
    const hasPhysics = subjects.includes('Physics');
    const hasMath = subjects.includes('Mathematics');
    const hasOptional = ['Chemistry', 'Biotechnology', 'Biology', 'Computer Science', 'Electronics'].some((s) =>
      subjects.includes(s)
    );
    return hasPhysics && hasMath && hasOptional ? 'pass' : 'fail';
  }

  if (
    profile.pucStream === 'Science (PCM)' ||
    profile.pucStream === 'Science (PCMB)' ||
    profile.pucStream === 'Science (PCME / PCMC)'
  ) {
    return 'pass';
  }
  if (profile.pucStream === 'Commerce' || profile.pucStream === 'Arts / Humanities') {
    return 'fail';
  }
  return 'unknown';
}

function getRelevantScholarshipLevels(qualification: StudentProfile['qualificationLevel']): ScholarshipLevel[] {
  switch (qualification) {
    case 'Class 10 (SSLC / Equivalent)':
      return ['Pre-Matric (Classes 1-10)'];
    case 'Class 12 / 2nd PUC':
      return ['Post-Matric (Class 11-12 / PUC)', 'Undergraduate (Engineering / Degree)'];
    case 'Diploma (3-Year Polytechnic)':
      return ['Diploma', 'Undergraduate (Engineering / Degree)'];
    case 'Undergraduate (B.E./B.Tech/Degree)':
      return ['Undergraduate (Engineering / Degree)'];
    case 'Postgraduate (M.Tech/MBA/MCA)':
      return ['Postgraduate'];
    default:
      return [];
  }
}

export function evaluateExamEligibility(profile: StudentProfile, exam: EntranceExam): EligibilityResult {
  const checks: ConditionCheck[] = [];

  if (exam.id === 'kcet') {
    // 1. Qualification
    if (!profile.qualificationLevel) {
      checks.push({
        label: 'Academic Qualification',
        status: 'unknown',
        detail: 'Select your current/completed qualification level (Class 12 / 2nd PUC required for KCET).',
      });
    } else if (profile.qualificationLevel === 'Class 12 / 2nd PUC') {
      checks.push({
        label: 'Academic Qualification',
        status: 'pass',
        detail: 'Class 12 / 2nd PUC matches KCET UG eligibility.',
      });
    } else if (profile.qualificationLevel === 'Diploma (3-Year Polytechnic)') {
      checks.push({
        label: 'Academic Qualification',
        status: 'fail',
        detail: 'Diploma holders seeking 2nd-year engineering entry apply via Karnataka DCET, not KCET.',
      });
    } else {
      checks.push({
        label: 'Academic Qualification',
        status: 'fail',
        detail: `KCET requires Class 12 / 2nd PUC qualification (selected: ${profile.qualificationLevel}).`,
      });
    }

    // 2. Domicile / KEA Clause
    if (profile.karnatakaDomicile === 'yes') {
      checks.push({
        label: 'Karnataka Domicile / KEA Clause',
        status: 'pass',
        detail: 'Karnataka domicile indicated (ensure valid 7-year study / KEA Clause proof during verification).',
      });
    } else if (profile.karnatakaDomicile === 'no') {
      checks.push({
        label: 'Karnataka Domicile / KEA Clause',
        status: 'fail',
        detail: 'KCET government-quota seats require meeting KEA Karnataka domicile/study clauses. Non-Karnataka students can check COMEDK UGET.',
      });
    } else {
      checks.push({
        label: 'Karnataka Domicile / KEA Clause',
        status: 'unknown',
        detail: 'Confirm Karnataka domicile or KEA Clause A–Y eligibility.',
      });
    }

    // 3. Engineering Subjects
    const subjStatus = hasEngineeringScienceSubjects(profile);
    if (subjStatus === 'pass') {
      checks.push({
        label: 'Required Engineering Subjects (PCM / Optional)',
        status: 'pass',
        detail: 'Physics, Mathematics, and an eligible optional science subject satisfied.',
      });
    } else if (subjStatus === 'fail') {
      checks.push({
        label: 'Required Engineering Subjects (PCM / Optional)',
        status: 'fail',
        detail: 'KCET Engineering requires Physics & Mathematics with Chemistry/Biotech/Biology/CS/Electronics.',
      });
    } else {
      checks.push({
        label: 'Required Engineering Subjects (PCM / Optional)',
        status: 'unknown',
        detail: 'Specify your PUC stream or studied subjects to verify PCM eligibility.',
      });
    }

    // 4. Minimum Marks (45% GM / 40% Karnataka Reserved)
    const isReserved =
      profile.category !== '' &&
      RESERVED_KARNATAKA_CATEGORIES.includes(profile.category) &&
      profile.karnatakaDomicile === 'yes';
    const minMarks = isReserved ? 40 : 45;

    if (profile.percentageOrMarks === null) {
      checks.push({
        label: `Minimum Aggregate Marks (${minMarks}%)`,
        status: 'unknown',
        detail: `Enter your 2nd PUC / PCM aggregate percentage to check the ${minMarks}% threshold.`,
      });
    } else if (profile.percentageOrMarks >= minMarks) {
      checks.push({
        label: `Minimum Aggregate Marks (${minMarks}%)`,
        status: 'pass',
        detail: `${profile.percentageOrMarks}% meets the ${minMarks}% threshold (${isReserved ? 'Karnataka reserved category' : 'General Merit'}).`,
      });
    } else {
      checks.push({
        label: `Minimum Aggregate Marks (${minMarks}%)`,
        status: 'fail',
        detail: `${profile.percentageOrMarks}% is below the required ${minMarks}% aggregate in qualifying subjects.`,
      });
    }
  } else if (exam.id === 'comedk') {
    // 1. Domicile (Open to all India)
    checks.push({
      label: 'Domicile Requirement',
      status: 'pass',
      detail: 'No Karnataka domicile restriction for COMEDK UGET general merit seats (open All-India).',
    });

    // 2. Qualification
    if (!profile.qualificationLevel) {
      checks.push({
        label: 'Academic Qualification',
        status: 'unknown',
        detail: 'Select your qualification level (Class 12 / 2nd PUC required for COMEDK UGET).',
      });
    } else if (profile.qualificationLevel === 'Class 12 / 2nd PUC') {
      checks.push({
        label: 'Academic Qualification',
        status: 'pass',
        detail: 'Class 12 / 2nd PUC matches COMEDK UGET B.E./B.Tech qualification.',
      });
    } else {
      checks.push({
        label: 'Academic Qualification',
        status: 'fail',
        detail: `COMEDK UGET requires Class 12 / 2nd PUC (selected: ${profile.qualificationLevel}).`,
      });
    }

    // 3. Subjects
    const subjStatus = hasEngineeringScienceSubjects(profile);
    if (subjStatus === 'pass') {
      checks.push({
        label: 'Required PCM / Optional Subjects',
        status: 'pass',
        detail: 'Physics, Mathematics, and eligible optional science subject satisfied.',
      });
    } else if (subjStatus === 'fail') {
      checks.push({
        label: 'Required PCM / Optional Subjects',
        status: 'fail',
        detail: 'COMEDK UGET Engineering requires Physics & Mathematics with Chemistry/Biotech/Biology/CS/Electronics.',
      });
    } else {
      checks.push({
        label: 'Required PCM / Optional Subjects',
        status: 'unknown',
        detail: 'Select your PUC stream or studied subjects to verify PCM requirements.',
      });
    }

    // 4. Minimum Marks (45% GM / 40% ONLY for Karnataka SC/ST/OBC)
    const isKarnatakaReserved =
      profile.karnatakaDomicile === 'yes' &&
      profile.category !== '' &&
      RESERVED_KARNATAKA_CATEGORIES.includes(profile.category);
    const minMarks = isKarnatakaReserved ? 40 : 45;

    if (profile.percentageOrMarks === null) {
      checks.push({
        label: `Minimum PCM Marks (${minMarks}%)`,
        status: 'unknown',
        detail: `Enter your 12th/PCM percentage to check the ${minMarks}% threshold.`,
      });
    } else if (profile.percentageOrMarks >= minMarks) {
      checks.push({
        label: `Minimum PCM Marks (${minMarks}%)`,
        status: 'pass',
        detail: `${profile.percentageOrMarks}% meets the ${minMarks}% COMEDK requirement.`,
      });
    } else {
      checks.push({
        label: `Minimum PCM Marks (${minMarks}%)`,
        status: 'fail',
        detail: `${profile.percentageOrMarks}% is below the required ${minMarks}% aggregate.`,
      });
    }
  } else if (exam.id === 'dcet') {
    // 1. Qualification
    if (!profile.qualificationLevel) {
      checks.push({
        label: 'Diploma Qualification',
        status: 'unknown',
        detail: 'Select your qualification level (3-Year Polytechnic Diploma required for DCET).',
      });
    } else if (profile.qualificationLevel === 'Diploma (3-Year Polytechnic)') {
      checks.push({
        label: 'Diploma Qualification',
        status: 'pass',
        detail: '3-Year Polytechnic Diploma matches DCET lateral entry route.',
      });
    } else {
      checks.push({
        label: 'Diploma Qualification',
        status: 'fail',
        detail: `DCET is specifically for 3-Year Diploma holders seeking 2nd-year engineering entry (selected: ${profile.qualificationLevel}).`,
      });
    }

    // 2. Domicile
    if (profile.karnatakaDomicile === 'yes') {
      checks.push({
        label: 'Karnataka Domicile / KEA Clause',
        status: 'pass',
        detail: 'Karnataka domicile indicated for KEA DCET seats.',
      });
    } else if (profile.karnatakaDomicile === 'no') {
      checks.push({
        label: 'Karnataka Domicile / KEA Clause',
        status: 'fail',
        detail: 'KEA DCET government-quota lateral entry requires Karnataka domicile/study compliance.',
      });
    } else {
      checks.push({
        label: 'Karnataka Domicile / KEA Clause',
        status: 'unknown',
        detail: 'Confirm Karnataka domicile/study eligibility for KEA DCET.',
      });
    }

    // 3. Marks (45% GM / 40% SC, ST, Cat-1)
    const isRelaxed =
      profile.karnatakaDomicile === 'yes' &&
      profile.category !== '' &&
      STRICT_SC_ST_CAT1.includes(profile.category);
    const minMarks = isRelaxed ? 40 : 45;

    if (profile.percentageOrMarks === null) {
      checks.push({
        label: `Final-Year Diploma Aggregate (${minMarks}%)`,
        status: 'unknown',
        detail: `Enter your 5th & 6th semester Diploma percentage to verify the ${minMarks}% threshold.`,
      });
    } else if (profile.percentageOrMarks >= minMarks) {
      checks.push({
        label: `Final-Year Diploma Aggregate (${minMarks}%)`,
        status: 'pass',
        detail: `${profile.percentageOrMarks}% meets the ${minMarks}% DCET requirement.`,
      });
    } else {
      checks.push({
        label: `Final-Year Diploma Aggregate (${minMarks}%)`,
        status: 'fail',
        detail: `${profile.percentageOrMarks}% is below the required ${minMarks}% final-year Diploma aggregate.`,
      });
    }
  } else {
    // PGCET
    if (!profile.qualificationLevel) {
      checks.push({
        label: 'Undergraduate Degree Qualification',
        status: 'unknown',
        detail: 'Select your qualification level (Undergraduate Bachelor’s degree required for PGCET).',
      });
    } else if (
      profile.qualificationLevel === 'Undergraduate (B.E./B.Tech/Degree)' ||
      profile.qualificationLevel === 'Postgraduate (M.Tech/MBA/MCA)'
    ) {
      checks.push({
        label: 'Undergraduate Degree Qualification',
        status: 'pass',
        detail: 'Bachelor’s degree background matches Karnataka PGCET eligibility.',
      });
    } else {
      checks.push({
        label: 'Undergraduate Degree Qualification',
        status: 'fail',
        detail: `PGCET requires a recognized Bachelor’s degree (selected: ${profile.qualificationLevel}).`,
      });
    }

    if (profile.karnatakaDomicile === 'yes') {
      checks.push({
        label: 'Karnataka Domicile / KEA Clause',
        status: 'pass',
        detail: 'Karnataka domicile indicated for KEA PGCET government-quota seats.',
      });
    } else if (profile.karnatakaDomicile === 'no') {
      checks.push({
        label: 'Karnataka Domicile / KEA Clause',
        status: 'fail',
        detail: 'KEA PGCET government-quota seats require Karnataka study/domicile eligibility.',
      });
    } else {
      checks.push({
        label: 'Karnataka Domicile / KEA Clause',
        status: 'unknown',
        detail: 'Confirm Karnataka domicile status for KEA PGCET.',
      });
    }

    const isRelaxed =
      profile.karnatakaDomicile === 'yes' &&
      profile.category !== '' &&
      STRICT_SC_ST_CAT1.includes(profile.category);
    const minMarks = isRelaxed ? 45 : 50;

    if (profile.percentageOrMarks === null) {
      checks.push({
        label: `Bachelor’s Degree Aggregate (${minMarks}%)`,
        status: 'unknown',
        detail: `Enter your degree aggregate percentage to check the ${minMarks}% PGCET threshold.`,
      });
    } else if (profile.percentageOrMarks >= minMarks) {
      checks.push({
        label: `Bachelor’s Degree Aggregate (${minMarks}%)`,
        status: 'pass',
        detail: `${profile.percentageOrMarks}% meets the ${minMarks}% PGCET aggregate requirement.`,
      });
    } else {
      checks.push({
        label: `Bachelor’s Degree Aggregate (${minMarks}%)`,
        status: 'fail',
        detail: `${profile.percentageOrMarks}% is below the required ${minMarks}% degree aggregate.`,
      });
    }
  }

  const { outcome, summaryReason } = resolveOutcome(
    checks,
    `All checked baseline rules for ${exam.shortName} are satisfied. Verify current-year brochure & documents on the official portal.`
  );

  return {
    itemId: exam.id,
    itemTitle: exam.name,
    itemSubtitle: exam.conductingBody,
    itemType: 'exam',
    outcome,
    checks,
    summaryReason,
    officialUrl: exam.officialUrl,
    verificationStatus: exam.verificationStatus,
  };
}

export function evaluateScholarshipEligibility(
  profile: StudentProfile,
  scholarship: Scholarship
): EligibilityResult {
  const checks: ConditionCheck[] = [];

  // 1. Domicile requirement
  if (scholarship.domicileRequired) {
    if (profile.karnatakaDomicile === 'yes') {
      checks.push({
        label: 'Karnataka Domicile',
        status: 'pass',
        detail: 'Karnataka domicile confirmed.',
      });
    } else if (profile.karnatakaDomicile === 'no') {
      checks.push({
        label: 'Karnataka Domicile',
        status: 'fail',
        detail: 'This Karnataka State scheme requires permanent Karnataka domicile.',
      });
    } else {
      checks.push({
        label: 'Karnataka Domicile',
        status: 'unknown',
        detail: 'Confirm whether you hold Karnataka domicile.',
      });
    }
  } else {
    checks.push({
      label: 'Domicile Requirement',
      status: 'pass',
      detail: 'Central / All-India scheme open to eligible students in Karnataka.',
    });
  }

  // 2. Education Level
  if (!profile.qualificationLevel) {
    checks.push({
      label: 'Education / Course Level',
      status: 'unknown',
      detail: 'Select your current qualification level to match eligible scheme levels.',
    });
  } else {
    const mappedLevels = getRelevantScholarshipLevels(profile.qualificationLevel);
    const matchesLevel = mappedLevels.some((lvl) => scholarship.educationLevels.includes(lvl));
    if (matchesLevel) {
      checks.push({
        label: 'Education / Course Level',
        status: 'pass',
        detail: `Matches eligible level(s): ${scholarship.educationLevels.join(', ')}.`,
      });
    } else {
      checks.push({
        label: 'Education / Course Level',
        status: 'fail',
        detail: `Applicable only for ${scholarship.educationLevels.join(', ')} (your profile: ${profile.qualificationLevel}).`,
      });
    }
  }

  // 3. Category requirement
  if (!profile.category) {
    checks.push({
      label: 'Category / Community',
      status: 'unknown',
      detail: 'Select your category (General, SC, ST, OBC Cat-1/2A/2B/3A/3B, EWS, or Minority).',
    });
  } else {
    const categoryMatch =
      scholarship.eligibleCategories.includes(profile.category) ||
      (Boolean(profile.isMinorityCommunity) && scholarship.eligibleCategories.includes('Minority'));

    if (categoryMatch) {
      checks.push({
        label: 'Category / Community',
        status: 'pass',
        detail: `Category "${profile.category}"${profile.isMinorityCommunity ? ' (Minority)' : ''} is eligible under this scheme.`,
      });
    } else {
      checks.push({
        label: 'Category / Community',
        status: 'fail',
        detail: `Scheme is restricted to: ${scholarship.eligibleCategories.join(', ')}.`,
      });
    }
  }

  // 4. Income limit (with Karnataka BCWD Cat-1 vs 2A/3A/3B nuance)
  let effectiveMaxIncome = scholarship.maxIncomeINR;
  if (
    (scholarship.id === 'ssp-bcw-post-matric' || scholarship.id === 'ssp-bcw-vidyasiri') &&
    profile.category &&
    ['OBC - Category 2A', 'OBC - Category 2B', 'OBC - Category 3A', 'OBC - Category 3B'].includes(
      profile.category
    )
  ) {
    effectiveMaxIncome = 100000;
  }

  if (effectiveMaxIncome === null) {
    checks.push({
      label: 'Annual Family Income Limit',
      status: 'pass',
      detail: 'No upper income limit specified for this scheme.',
    });
  } else if (profile.annualFamilyIncomeINR === null) {
    checks.push({
      label: 'Annual Family Income Limit',
      status: 'unknown',
      detail: `Enter your annual family income to verify the ₹${effectiveMaxIncome.toLocaleString('en-IN')} limit.`,
    });
  } else if (profile.annualFamilyIncomeINR <= effectiveMaxIncome) {
    checks.push({
      label: 'Annual Family Income Limit',
      status: 'pass',
      detail: `₹${profile.annualFamilyIncomeINR.toLocaleString('en-IN')} is within the ₹${effectiveMaxIncome.toLocaleString('en-IN')} ceiling.`,
    });
  } else {
    checks.push({
      label: 'Annual Family Income Limit',
      status: 'fail',
      detail: `Annual family income ₹${profile.annualFamilyIncomeINR.toLocaleString('en-IN')} exceeds the ₹${effectiveMaxIncome.toLocaleString('en-IN')} limit.`,
    });
  }

  // 5. Minimum Academic Merit
  if (scholarship.minPercentageRequired !== null) {
    if (profile.percentageOrMarks === null) {
      checks.push({
        label: `Academic Merit (>= ${scholarship.minPercentageRequired}%)`,
        status: 'unknown',
        detail: `Enter your qualifying percentage to verify the ${scholarship.minPercentageRequired}% merit condition.`,
      });
    } else if (profile.percentageOrMarks >= scholarship.minPercentageRequired) {
      checks.push({
        label: `Academic Merit (>= ${scholarship.minPercentageRequired}%)`,
        status: 'pass',
        detail: `${profile.percentageOrMarks}% meets the ${scholarship.minPercentageRequired}% threshold.`,
      });
    } else {
      checks.push({
        label: `Academic Merit (>= ${scholarship.minPercentageRequired}%)`,
        status: 'fail',
        detail: `${profile.percentageOrMarks}% is below the ${scholarship.minPercentageRequired}% threshold.`,
      });
    }
  }

  // 6. Disability requirement
  if (scholarship.disabilityRequired) {
    const minPct = scholarship.minDisabilityPercentage ?? 40;
    if (!profile.hasDisability) {
      checks.push({
        label: `Disability Requirement (>= ${minPct}%)`,
        status: 'fail',
        detail: `This scheme is exclusively for specially-abled students with >= ${minPct}% certified disability.`,
      });
    } else if (profile.disabilityPercentage === null || profile.disabilityPercentage === undefined) {
      checks.push({
        label: `Disability Requirement (>= ${minPct}%)`,
        status: 'unknown',
        detail: `Disability indicated — enter certified percentage to verify the >= ${minPct}% requirement.`,
      });
    } else if (profile.disabilityPercentage >= minPct) {
      checks.push({
        label: `Disability Requirement (>= ${minPct}%)`,
        status: 'pass',
        detail: `${profile.disabilityPercentage}% certified disability meets the >= ${minPct}% requirement.`,
      });
    } else {
      checks.push({
        label: `Disability Requirement (>= ${minPct}%)`,
        status: 'fail',
        detail: `${profile.disabilityPercentage}% is below the >= ${minPct}% benchmark disability threshold.`,
      });
    }
  }

  // 7. Female-only check (e.g. AICTE Pragati)
  if (scholarship.femaleOnly) {
    if (profile.gender === 'Female') {
      checks.push({
        label: 'Gender Requirement (Female)',
        status: 'pass',
        detail: 'Female candidate condition satisfied.',
      });
    } else if (profile.gender === 'Male') {
      checks.push({
        label: 'Gender Requirement (Female)',
        status: 'fail',
        detail: 'This scheme is exclusively for female students.',
      });
    } else {
      checks.push({
        label: 'Gender Requirement (Female)',
        status: 'unknown',
        detail: 'Specify gender in profile to verify female-only eligibility.',
      });
    }
  }

  const { outcome, summaryReason } = resolveOutcome(
    checks,
    'Meets all rule-based baseline criteria checked here. Final approval depends on official portal documents & verification.'
  );

  return {
    itemId: scholarship.id,
    itemTitle: scholarship.name,
    itemSubtitle: scholarship.department,
    itemType: 'scholarship',
    outcome,
    checks,
    summaryReason,
    officialUrl: scholarship.officialUrl,
    verificationStatus: scholarship.verificationStatus,
  };
}

export function evaluateAllEligibility(
  profile: StudentProfile,
  exams: EntranceExam[],
  scholarships: Scholarship[]
): {
  examResults: EligibilityResult[];
  scholarshipResults: EligibilityResult[];
} {
  return {
    examResults: exams.map((exam) => evaluateExamEligibility(profile, exam)),
    scholarshipResults: scholarships.map((sch) => evaluateScholarshipEligibility(profile, sch)),
  };
}
