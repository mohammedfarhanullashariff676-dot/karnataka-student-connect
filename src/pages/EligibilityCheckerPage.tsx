import React, { useMemo, useState } from 'react';
import {
  CheckCircle2,
  ClipboardCheck,
  HelpCircle,
  SlidersHorizontal,
  UserCheck,
  XCircle,
} from 'lucide-react';
import {
  EligibilityOutcome,
  EntranceExam,
  NavPage,
  PucStream,
  QualificationLevel,
  Scholarship,
  StudentCategory,
  StudentProfile,
} from '../types';
import { evaluateAllEligibility } from '../utils/eligibilityEngine';
import { EligibilityOutcomeCard } from '../components/EligibilityOutcomeCard';
import { DisclaimerBanner } from '../components/DisclaimerBanner';

interface EligibilityCheckerPageProps {
  profile: StudentProfile;
  exams: EntranceExam[];
  scholarships: Scholarship[];
  onSaveProfile: (updated: StudentProfile) => void;
  onNavigate: (page: NavPage) => void;
}

export const EligibilityCheckerPage: React.FC<EligibilityCheckerPageProps> = ({
  profile,
  exams,
  scholarships,
  onSaveProfile,
  onNavigate,
}) => {
  const [workingProfile, setWorkingProfile] = useState<StudentProfile>(profile);
  const [outcomeFilter, setOutcomeFilter] = useState<'all' | EligibilityOutcome>('all');
  const [activeTab, setActiveTab] = useState<'all' | 'exams' | 'scholarships'>('all');

  const { examResults, scholarshipResults } = useMemo(
    () => evaluateAllEligibility(workingProfile, exams, scholarships),
    [workingProfile, exams, scholarships]
  );

  const allResults = useMemo(
    () => [...examResults, ...scholarshipResults],
    [examResults, scholarshipResults]
  );

  const counts = useMemo(() => {
    return {
      eligible: allResults.filter((r) => r.outcome === 'eligible').length,
      potential: allResults.filter((r) => r.outcome === 'potential').length,
      notEligible: allResults.filter((r) => r.outcome === 'not_eligible').length,
    };
  }, [allResults]);

  const filterFn = (outcome: EligibilityOutcome) =>
    outcomeFilter === 'all' || outcome === outcomeFilter;

  const visibleExams =
    activeTab === 'scholarships' ? [] : examResults.filter((r) => filterFn(r.outcome));
  const visibleScholarships =
    activeTab === 'exams' ? [] : scholarshipResults.filter((r) => filterFn(r.outcome));

  const updateField = <K extends keyof StudentProfile>(key: K, value: StudentProfile[K]) => {
    setWorkingProfile((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-10">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="flex items-center gap-2 text-2xl font-extrabold text-slate-900">
              <ClipboardCheck className="h-6 w-6 text-emerald-700" />
              Rule-Based Eligibility Checker
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Deterministic rules check your academic qualification, domicile, category, annual
              income, and subjects across entrance exams and scholarships.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => onSaveProfile(workingProfile)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-800"
            >
              <UserCheck className="h-4 w-4" /> Save Inputs to Profile
            </button>
            <button
              type="button"
              onClick={() => onNavigate('profile')}
              className="rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Full Profile Editor
            </button>
          </div>
        </div>

        {/* Interactive Quick Parameters */}
        <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4">
          <p className="mb-3 flex items-center gap-1.5 text-xs font-bold tracking-wide text-slate-600 uppercase">
            <SlidersHorizontal className="h-3.5 w-3.5" /> Quick Check Parameters (Adjust Live)
          </p>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Karnataka Domicile
              </label>
              <select
                value={workingProfile.karnatakaDomicile}
                onChange={(e) =>
                  updateField('karnatakaDomicile', e.target.value as 'yes' | 'no' | 'unsure')
                }
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-800"
              >
                <option value="yes">Yes (Karnataka Domicile / Study Clause)</option>
                <option value="no">No (Outside Karnataka)</option>
                <option value="unsure">Unsure / Needs Verification</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Qualification Level
              </label>
              <select
                value={workingProfile.qualificationLevel}
                onChange={(e) =>
                  updateField('qualificationLevel', e.target.value as QualificationLevel | '')
                }
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-800"
              >
                <option value="">-- Select Qualification --</option>
                <option value="Class 10 (SSLC / Equivalent)">Class 10 (SSLC / Equivalent)</option>
                <option value="Class 12 / 2nd PUC">Class 12 / 2nd PUC</option>
                <option value="Diploma (3-Year Polytechnic)">Diploma (3-Year Polytechnic)</option>
                <option value="Undergraduate (B.E./B.Tech/Degree)">
                  Undergraduate (B.E./B.Tech/Degree)
                </option>
                <option value="Postgraduate (M.Tech/MBA/MCA)">
                  Postgraduate (M.Tech/MBA/MCA)
                </option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                PUC Stream / Background
              </label>
              <select
                value={workingProfile.pucStream}
                onChange={(e) => updateField('pucStream', e.target.value as PucStream | '')}
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-800"
              >
                <option value="">-- Select Stream --</option>
                <option value="Science (PCM)">Science (PCM)</option>
                <option value="Science (PCMB)">Science (PCMB)</option>
                <option value="Science (PCME / PCMC)">Science (PCME / PCMC)</option>
                <option value="Commerce">Commerce</option>
                <option value="Arts / Humanities">Arts / Humanities</option>
                <option value="Diploma Engineering">Diploma Engineering</option>
                <option value="Not Applicable">Not Applicable</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Category</label>
              <select
                value={workingProfile.category}
                onChange={(e) =>
                  updateField('category', e.target.value as StudentCategory | '')
                }
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-800"
              >
                <option value="">-- Select Category --</option>
                <option value="General">General</option>
                <option value="EWS">EWS</option>
                <option value="OBC - Category 1">OBC - Category 1</option>
                <option value="OBC - Category 2A">OBC - Category 2A</option>
                <option value="OBC - Category 2B">OBC - Category 2B</option>
                <option value="OBC - Category 3A">OBC - Category 3A</option>
                <option value="OBC - Category 3B">OBC - Category 3B</option>
                <option value="SC">SC</option>
                <option value="ST">ST</option>
                <option value="Minority">Minority</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Annual Family Income (₹)
              </label>
              <input
                type="number"
                min={0}
                value={workingProfile.annualFamilyIncomeINR ?? ''}
                onChange={(e) =>
                  updateField(
                    'annualFamilyIncomeINR',
                    e.target.value === '' ? null : Number(e.target.value)
                  )
                }
                placeholder="e.g. 180000"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Qualifying Percentage (%)
              </label>
              <input
                type="number"
                min={0}
                max={100}
                step="0.1"
                value={workingProfile.percentageOrMarks ?? ''}
                onChange={(e) =>
                  updateField(
                    'percentageOrMarks',
                    e.target.value === '' ? null : Number(e.target.value)
                  )
                }
                placeholder="e.g. 82.5"
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-900"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">Gender</label>
              <select
                value={workingProfile.gender ?? 'Prefer not to say'}
                onChange={(e) =>
                  updateField(
                    'gender',
                    e.target.value as StudentProfile['gender']
                  )
                }
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs text-slate-800"
              >
                <option value="Prefer not to say">Prefer not to say</option>
                <option value="Female">Female</option>
                <option value="Male">Male</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="flex flex-col justify-end gap-1.5">
              <label className="flex items-center gap-2 text-xs font-semibold text-slate-700">
                <input
                  type="checkbox"
                  checked={workingProfile.hasDisability}
                  onChange={(e) => updateField('hasDisability', e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300"
                />
                Specially-Abled (PwD &gt;= 40%)
              </label>
              {workingProfile.hasDisability && (
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={workingProfile.disabilityPercentage ?? ''}
                  onChange={(e) =>
                    updateField(
                      'disabilityPercentage',
                      e.target.value === '' ? null : Number(e.target.value)
                    )
                  }
                  placeholder="Disability %"
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs"
                />
              )}
            </div>
          </div>
        </div>

        {/* Summary Counters */}
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <button
            type="button"
            onClick={() => setOutcomeFilter(outcomeFilter === 'eligible' ? 'all' : 'eligible')}
            className={`flex items-center justify-between rounded-xl border p-4 text-left transition ${
              outcomeFilter === 'eligible'
                ? 'border-emerald-500 bg-emerald-50'
                : 'border-emerald-200 bg-emerald-50/40 hover:bg-emerald-50'
            }`}
          >
            <div>
              <p className="text-xs font-semibold text-emerald-800">1. Eligible</p>
              <p className="mt-1 text-2xl font-extrabold text-emerald-900">{counts.eligible}</p>
            </div>
            <CheckCircle2 className="h-7 w-7 text-emerald-600" />
          </button>

          <button
            type="button"
            onClick={() => setOutcomeFilter(outcomeFilter === 'potential' ? 'all' : 'potential')}
            className={`flex items-center justify-between rounded-xl border p-4 text-left transition ${
              outcomeFilter === 'potential'
                ? 'border-amber-500 bg-amber-50'
                : 'border-amber-200 bg-amber-50/40 hover:bg-amber-50'
            }`}
          >
            <div>
              <p className="text-xs font-semibold text-amber-800">
                2. Potentially Eligible (More Info)
              </p>
              <p className="mt-1 text-2xl font-extrabold text-amber-900">{counts.potential}</p>
            </div>
            <HelpCircle className="h-7 w-7 text-amber-600" />
          </button>

          <button
            type="button"
            onClick={() =>
              setOutcomeFilter(outcomeFilter === 'not_eligible' ? 'all' : 'not_eligible')
            }
            className={`flex items-center justify-between rounded-xl border p-4 text-left transition ${
              outcomeFilter === 'not_eligible'
                ? 'border-rose-500 bg-rose-50'
                : 'border-rose-200 bg-rose-50/40 hover:bg-rose-50'
            }`}
          >
            <div>
              <p className="text-xs font-semibold text-rose-800">3. Not Eligible</p>
              <p className="mt-1 text-2xl font-extrabold text-rose-900">{counts.notEligible}</p>
            </div>
            <XCircle className="h-7 w-7 text-rose-600" />
          </button>
        </div>

        {/* Category Tabs */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {(['all', 'exams', 'scholarships'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
                  activeTab === tab
                    ? 'bg-navy-900 text-white'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {tab === 'all'
                  ? 'All Results'
                  : tab === 'exams'
                  ? `Entrance Exams (${examResults.length})`
                  : `Scholarships (${scholarshipResults.length})`}
              </button>
            ))}
          </div>

          {outcomeFilter !== 'all' && (
            <button
              type="button"
              onClick={() => setOutcomeFilter('all')}
              className="text-xs font-semibold text-navy-800 underline"
            >
              Clear outcome filter
            </button>
          )}
        </div>
      </div>

      <DisclaimerBanner compact />

      {/* Exam Results */}
      {visibleExams.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900">Entrance Exam Eligibility Results</h2>
          <div className="space-y-4">
            {visibleExams.map((res) => (
              <EligibilityOutcomeCard
                key={res.itemId}
                result={res}
                onEditProfile={() => onNavigate('profile')}
              />
            ))}
          </div>
        </section>
      )}

      {/* Scholarship Results */}
      {visibleScholarships.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-lg font-bold text-slate-900">Scholarship Eligibility Results</h2>
          <div className="space-y-4">
            {visibleScholarships.map((res) => (
              <EligibilityOutcomeCard
                key={res.itemId}
                result={res}
                onEditProfile={() => onNavigate('profile')}
              />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
