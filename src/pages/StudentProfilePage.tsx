import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, RotateCcw, Save, UserCircle } from 'lucide-react';
import {
  ExamApplicationStatus,
  GenderOption,
  NavPage,
  PucStream,
  QualificationLevel,
  StudentCategory,
  StudentProfile,
} from '../types';
import { KARNATAKA_DISTRICTS, SUBJECT_OPTIONS } from '../data/karnatakaDistricts';
import { calculateProfileCompletion } from '../utils/formatters';

interface StudentProfilePageProps {
  profile: StudentProfile;
  onSaveProfile: (profile: StudentProfile) => void;
  onResetProfile: () => void;
  onNavigate: (page: NavPage) => void;
}

const CATEGORIES: StudentCategory[] = [
  'General',
  'EWS',
  'OBC - Category 1',
  'OBC - Category 2A',
  'OBC - Category 2B',
  'OBC - Category 3A',
  'OBC - Category 3B',
  'SC',
  'ST',
  'Minority',
];

const EXAM_STATUSES: ExamApplicationStatus[] = [
  'Not Started',
  'Planning to Apply',
  'Applied',
  'Appeared / Rank Available',
  'Not Applicable',
];

export const StudentProfilePage: React.FC<StudentProfilePageProps> = ({
  profile,
  onSaveProfile,
  onResetProfile,
  onNavigate,
}) => {
  const [form, setForm] = useState<StudentProfile>(profile);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [savedBanner, setSavedBanner] = useState(false);

  const completion = calculateProfileCompletion(form);

  const toggleSubject = (subject: string) => {
    setForm((prev) => {
      const exists = prev.subjectsStudied.includes(subject);
      return {
        ...prev,
        subjectsStudied: exists
          ? prev.subjectsStudied.filter((s) => s !== subject)
          : [...prev.subjectsStudied, subject],
      };
    });
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};

    if (!form.name.trim()) {
      nextErrors.name = 'Please enter your full name.';
    }
    if (form.annualFamilyIncomeINR !== null && form.annualFamilyIncomeINR < 0) {
      nextErrors.annualFamilyIncomeINR = 'Annual family income cannot be negative.';
    }
    if (
      form.percentageOrMarks !== null &&
      (form.percentageOrMarks < 0 || form.percentageOrMarks > 100)
    ) {
      nextErrors.percentageOrMarks = 'Percentage must be between 0 and 100.';
    }
    if (
      form.hasDisability &&
      form.disabilityPercentage !== null &&
      form.disabilityPercentage !== undefined &&
      (form.disabilityPercentage < 0 || form.disabilityPercentage > 100)
    ) {
      nextErrors.disabilityPercentage = 'Disability percentage must be between 0 and 100.';
    }
    if (form.kcetRank !== null && form.kcetRank !== undefined && form.kcetRank <= 0) {
      nextErrors.kcetRank = 'KCET rank must be a positive number.';
    }
    if (form.comedkRank !== null && form.comedkRank !== undefined && form.comedkRank <= 0) {
      nextErrors.comedkRank = 'COMEDK rank must be a positive number.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSaveProfile(form);
    setSavedBanner(true);
    setTimeout(() => setSavedBanner(false), 3500);
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6 pb-10">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="flex items-center gap-2 text-2xl font-extrabold text-slate-900">
              <UserCircle className="h-6 w-6 text-navy-800" />
              Student Profile
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Your profile powers the deterministic eligibility checker and student dashboard.
              Optional fields (Date of Birth, Exam Ranks, Current College) can be left blank.
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 px-4 py-2 text-right">
            <p className="text-xs font-medium text-slate-500">Profile Completion</p>
            <p className="text-lg font-extrabold text-emerald-700">{completion.percent}%</p>
          </div>
        </div>

        {savedBanner && (
          <div className="mt-4 flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-900">
            <span className="flex items-center gap-2 font-medium">
              <CheckCircle2 className="h-4 w-4 text-emerald-700" />
              Profile saved locally to your browser!
            </span>
            <button
              type="button"
              onClick={() => onNavigate('eligibility')}
              className="text-xs font-bold text-emerald-800 underline"
            >
              Run Eligibility Check →
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-6">
          {/* Basic Details */}
          <div className="space-y-4">
            <h2 className="border-b border-slate-100 pb-2 text-sm font-bold text-slate-800 uppercase">
              1. Personal & Domicile Details
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Full Name <span className="text-rose-600">*</span>
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="e.g. Ananya Rao"
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-navy-700 focus:outline-none"
                />
                {errors.name && (
                  <p className="mt-1 flex items-center gap-1 text-xs text-rose-600">
                    <AlertCircle className="h-3.5 w-3.5" /> {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Date of Birth <span className="text-slate-400">(Optional)</span>
                </label>
                <input
                  type="date"
                  value={form.dateOfBirth ?? ''}
                  onChange={(e) => setForm({ ...form, dateOfBirth: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-navy-700 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Karnataka Domicile Status
                </label>
                <select
                  value={form.karnatakaDomicile}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      karnatakaDomicile: e.target.value as 'yes' | 'no' | 'unsure',
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                >
                  <option value="yes">Yes — Karnataka Domicile / KEA Study Clause</option>
                  <option value="no">No — Outside Karnataka</option>
                  <option value="unsure">Unsure / Need to Verify</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Karnataka District
                </label>
                <select
                  value={form.district}
                  onChange={(e) => setForm({ ...form, district: e.target.value })}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                >
                  <option value="">-- Select District --</option>
                  {KARNATAKA_DISTRICTS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Gender <span className="text-slate-400">(Optional — used for AICTE Pragati)</span>
                </label>
                <select
                  value={form.gender ?? 'Prefer not to say'}
                  onChange={(e) => setForm({ ...form, gender: e.target.value as GenderOption })}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                >
                  <option value="Prefer not to say">Prefer not to say</option>
                  <option value="Female">Female</option>
                  <option value="Male">Male</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">Category</label>
                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value as StudentCategory | '' })
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                >
                  <option value="">-- Select Category --</option>
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Annual Family Income (₹ INR)
                </label>
                <input
                  type="number"
                  min={0}
                  value={form.annualFamilyIncomeINR ?? ''}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      annualFamilyIncomeINR:
                        e.target.value === '' ? null : Number(e.target.value),
                    })
                  }
                  placeholder="e.g. 150000"
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
                {errors.annualFamilyIncomeINR && (
                  <p className="mt-1 text-xs text-rose-600">{errors.annualFamilyIncomeINR}</p>
                )}
              </div>

              <div className="flex flex-col justify-center gap-2 pt-2">
                <label className="flex items-center gap-2 text-xs font-medium text-slate-700">
                  <input
                    type="checkbox"
                    checked={Boolean(form.isMinorityCommunity)}
                    onChange={(e) => setForm({ ...form, isMinorityCommunity: e.target.checked })}
                    className="h-4 w-4 rounded border-slate-300"
                  />
                  Belongs to Notified Minority Community (Muslim / Christian / Jain / Buddhist /
                  Sikh / Parsi)
                </label>
                <label className="flex items-center gap-2 text-xs font-medium text-slate-700">
                  <input
                    type="checkbox"
                    checked={form.hasDisability}
                    onChange={(e) => setForm({ ...form, hasDisability: e.target.checked })}
                    className="h-4 w-4 rounded border-slate-300"
                  />
                  Person with Benchmark Disability (PwD)
                </label>
              </div>

              {form.hasDisability && (
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Disability Percentage (%)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    value={form.disabilityPercentage ?? ''}
                    onChange={(e) =>
                      setForm({
                        ...form,
                        disabilityPercentage:
                          e.target.value === '' ? null : Number(e.target.value),
                      })
                    }
                    placeholder="e.g. 45"
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                  />
                  {errors.disabilityPercentage && (
                    <p className="mt-1 text-xs text-rose-600">{errors.disabilityPercentage}</p>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Academic Details */}
          <div className="space-y-4">
            <h2 className="border-b border-slate-100 pb-2 text-sm font-bold text-slate-800 uppercase">
              2. Academic Qualification & Subjects
            </h2>
            <div className="grid gap-4 sm:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Current / Completed Qualification
                </label>
                <select
                  value={form.qualificationLevel}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      qualificationLevel: e.target.value as QualificationLevel | '',
                    })
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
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
                  PUC / Qualifying Stream
                </label>
                <select
                  value={form.pucStream}
                  onChange={(e) =>
                    setForm({ ...form, pucStream: e.target.value as PucStream | '' })
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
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
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Percentage / Aggregate Marks (%)
                </label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  step="0.1"
                  value={form.percentageOrMarks ?? ''}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      percentageOrMarks: e.target.value === '' ? null : Number(e.target.value),
                    })
                  }
                  placeholder="e.g. 78.5"
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
                {errors.percentageOrMarks && (
                  <p className="mt-1 text-xs text-rose-600">{errors.percentageOrMarks}</p>
                )}
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-semibold text-slate-700">
                Subjects Studied <span className="text-slate-400">(Optional — refines PCM check)</span>
              </label>
              <div className="flex flex-wrap gap-2">
                {SUBJECT_OPTIONS.map((subj) => {
                  const selected = form.subjectsStudied.includes(subj);
                  return (
                    <button
                      key={subj}
                      type="button"
                      onClick={() => toggleSubject(subj)}
                      className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                        selected
                          ? 'border-emerald-600 bg-emerald-50 text-emerald-800'
                          : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {subj}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Entrance Exam & Current College */}
          <div className="space-y-4">
            <h2 className="border-b border-slate-100 pb-2 text-sm font-bold text-slate-800 uppercase">
              3. Entrance Exam Status & Current Course (Optional)
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  KCET Application Status
                </label>
                <select
                  value={form.kcetStatus}
                  onChange={(e) =>
                    setForm({ ...form, kcetStatus: e.target.value as ExamApplicationStatus })
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                >
                  {EXAM_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  KCET Rank <span className="text-slate-400">(Optional)</span>
                </label>
                <input
                  type="number"
                  min={1}
                  value={form.kcetRank ?? ''}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      kcetRank: e.target.value === '' ? null : Number(e.target.value),
                    })
                  }
                  placeholder="Leave blank if not available"
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
                {errors.kcetRank && (
                  <p className="mt-1 text-xs text-rose-600">{errors.kcetRank}</p>
                )}
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  COMEDK UGET Application Status
                </label>
                <select
                  value={form.comedkStatus}
                  onChange={(e) =>
                    setForm({ ...form, comedkStatus: e.target.value as ExamApplicationStatus })
                  }
                  className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
                >
                  {EXAM_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  COMEDK Rank <span className="text-slate-400">(Optional)</span>
                </label>
                <input
                  type="number"
                  min={1}
                  value={form.comedkRank ?? ''}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      comedkRank: e.target.value === '' ? null : Number(e.target.value),
                    })
                  }
                  placeholder="Leave blank if not available"
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
                {errors.comedkRank && (
                  <p className="mt-1 text-xs text-rose-600">{errors.comedkRank}</p>
                )}
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Current Course & College <span className="text-slate-400">(Optional)</span>
                </label>
                <input
                  type="text"
                  value={form.currentCourseAndCollege ?? ''}
                  onChange={(e) => setForm({ ...form, currentCourseAndCollege: e.target.value })}
                  placeholder="e.g. 1st Year B.E. CSE at UVCE Bengaluru (leave blank if in PUC/School)"
                  className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-5">
            <button
              type="button"
              onClick={() => {
                onResetProfile();
                setErrors({});
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              <RotateCcw className="h-4 w-4" /> Clear Demo Profile
            </button>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-emerald-800"
            >
              <Save className="h-4 w-4" /> Save Student Profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
