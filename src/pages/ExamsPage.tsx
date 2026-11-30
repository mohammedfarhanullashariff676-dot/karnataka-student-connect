import React from 'react';
import {
  AlertCircle,
  BookOpen,
  Calendar,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  FileText,
  GraduationCap,
  Layers,
  Scale,
} from 'lucide-react';
import { EntranceExam, NavPage } from '../types';
import { VerificationBadge } from '../components/VerificationBadge';
import { DisclaimerBanner } from '../components/DisclaimerBanner';

interface ExamsPageProps {
  mode: 'kcet' | 'comedk' | 'other-routes';
  exams: EntranceExam[];
  onNavigate: (page: NavPage) => void;
}

const ExamDetailSection: React.FC<{ exam: EntranceExam; onNavigate: (p: NavPage) => void }> = ({
  exam,
  onNavigate,
}) => {
  return (
    <div className="space-y-6">
      {/* Header card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-navy-900 px-2.5 py-1 text-xs font-bold text-white">
                {exam.shortName}
              </span>
              <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                {exam.conductingBody}
              </span>
              <VerificationBadge status={exam.verificationStatus} />
            </div>
            <h1 className="text-2xl font-extrabold text-slate-900 sm:text-3xl">{exam.name}</h1>
            <p className="text-sm leading-relaxed text-slate-600">{exam.overview}</p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-2.5">
            <a
              href={exam.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-navy-900 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-navy-800"
            >
              Official Website <ExternalLink className="h-3.5 w-3.5" />
            </a>
            <button
              type="button"
              onClick={() => onNavigate('eligibility')}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-800"
            >
              Check My {exam.shortName} Eligibility
            </button>
          </div>
        </div>

        {/* Distinction alert */}
        <div className="mt-5 rounded-xl border border-blue-200 bg-blue-50/70 p-4 text-sm text-blue-950">
          <p className="flex items-center gap-2 font-semibold">
            <Scale className="h-4 w-4 text-blue-700" />
            Key Admission Route Distinction
          </p>
          <p className="mt-1 text-xs leading-relaxed text-blue-900">{exam.keyDistinction}</p>
        </div>
      </div>

      {/* Eligibility & Application Process */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <CheckCircle2 className="h-5 w-5 text-emerald-700" />
            Eligibility Requirements
          </h2>
          <p className="mt-1 text-xs font-medium text-slate-500">Target: {exam.targetAudience}</p>
          <ul className="mt-4 space-y-2.5">
            {exam.eligibilitySummary.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <ClipboardList className="h-5 w-5 text-navy-800" />
            Application Process
          </h2>
          <ol className="mt-4 space-y-2.5">
            {exam.applicationSteps.map((step, i) => (
              <li key={step} className="flex items-start gap-3 text-sm text-slate-700">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-navy-900/10 text-xs font-bold text-navy-900">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Exam Pattern */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <BookOpen className="h-5 w-5 text-navy-800" />
            Examination Pattern
          </h2>
          <span className="text-xs font-medium text-slate-600">{exam.examMode}</span>
        </div>
        <p className="mt-1 text-xs font-semibold text-emerald-700">{exam.markingScheme}</p>

        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[480px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 uppercase">
                <th className="px-4 py-3">Subject / Paper</th>
                <th className="px-4 py-3">Questions</th>
                <th className="px-4 py-3">Max Marks</th>
                <th className="px-4 py-3">Duration</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {exam.examPattern.map((row) => (
                <tr key={row.subject} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3 font-medium text-slate-900">{row.subject}</td>
                  <td className="px-4 py-3 text-slate-700">{row.questions}</td>
                  <td className="px-4 py-3 text-slate-700">{row.marks}</td>
                  <td className="px-4 py-3 text-slate-700">{row.duration}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Important Dates & Historical Reference */}
      <div className="rounded-2xl border border-amber-200 bg-amber-50/60 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 text-base font-bold text-amber-950">
            <Calendar className="h-5 w-5 text-amber-700" />
            Important Dates & Schedule Status
          </h2>
          <VerificationBadge status={exam.datesVerificationStatus} />
        </div>
        <p className="mt-2 text-sm text-amber-950">{exam.importantDatesNote}</p>
        <p className="mt-2 flex items-start gap-1.5 text-xs text-amber-900/90">
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          <span>
            <strong>Historical vs Current-Year Note:</strong> {exam.historicalReferenceNote}
          </span>
        </p>
      </div>

      {/* Counselling, Seat Allotment & Documents */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <Layers className="h-5 w-5 text-navy-800" />
            Counselling & Option Entry
          </h2>
          <ol className="mt-4 space-y-2.5 text-sm text-slate-700">
            {exam.counsellingSteps.map((step, idx) => (
              <li key={step} className="flex items-start gap-2.5">
                <span className="mt-0.5 text-xs font-bold text-navy-800">{idx + 1}.</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <GraduationCap className="h-5 w-5 text-emerald-700" />
            Seat Allotment Process
          </h2>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
            {exam.seatAllotmentProcess.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="flex items-center gap-2 text-base font-bold text-slate-900">
            <FileText className="h-5 w-5 text-navy-800" />
            Required Documents
          </h2>
          <ul className="mt-4 space-y-2 text-sm text-slate-700">
            {exam.documentsRequired.map((doc) => (
              <li key={doc} className="flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                <span>{doc}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export const ExamsPage: React.FC<ExamsPageProps> = ({ mode, exams, onNavigate }) => {
  const kcet = exams.find((e) => e.id === 'kcet');
  const comedk = exams.find((e) => e.id === 'comedk');
  const dcet = exams.find((e) => e.id === 'dcet');
  const pgcet = exams.find((e) => e.id === 'pgcet');

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-10">
      {/* Sub-navigation bar clearly separating the exams */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-xs">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => onNavigate('kcet')}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
              mode === 'kcet'
                ? 'bg-navy-900 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            KCET (KEA State Quota)
          </button>
          <button
            type="button"
            onClick={() => onNavigate('comedk')}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
              mode === 'comedk'
                ? 'bg-navy-900 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            COMEDK UGET (Private Consortium)
          </button>
          <button
            type="button"
            onClick={() => onNavigate('other-routes')}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition ${
              mode === 'other-routes'
                ? 'bg-navy-900 text-white'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            DCET, PGCET & Other KEA Routes
          </button>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('colleges')}
          className="text-xs font-semibold text-emerald-700 hover:text-emerald-900"
        >
          Browse Accepting Colleges →
        </button>
      </div>

      {mode === 'kcet' && kcet && <ExamDetailSection exam={kcet} onNavigate={onNavigate} />}
      {mode === 'comedk' && comedk && <ExamDetailSection exam={comedk} onNavigate={onNavigate} />}
      {mode === 'other-routes' && (
        <div className="space-y-10">
          {/* Quick Comparison Table */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h1 className="text-2xl font-extrabold text-slate-900">
              Karnataka State Admission Routes Comparison
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              KEA manages multiple distinct state-level admission processes alongside COMEDK UGET.
              Never confuse lateral-entry DCET or postgraduate PGCET with 1st-year KCET.
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-left text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 font-semibold text-slate-600 uppercase">
                    <th className="px-4 py-3">Exam / Route</th>
                    <th className="px-4 py-3">Conducting Body</th>
                    <th className="px-4 py-3">Entry Stage</th>
                    <th className="px-4 py-3">Domicile Rule</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <td className="px-4 py-3 font-bold text-navy-900">KCET (UGCET)</td>
                    <td className="px-4 py-3">KEA</td>
                    <td className="px-4 py-3">1st Year UG (after 12th / 2nd PUC)</td>
                    <td className="px-4 py-3">Karnataka KEA Clauses A–Y</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-bold text-blue-800">COMEDK UGET</td>
                    <td className="px-4 py-3">COMEDK Consortium</td>
                    <td className="px-4 py-3">1st Year B.E./B.Tech (after 12th / 2nd PUC)</td>
                    <td className="px-4 py-3">All-India (No domicile restriction)</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-bold text-emerald-800">Karnataka DCET</td>
                    <td className="px-4 py-3">KEA</td>
                    <td className="px-4 py-3">2nd Year Lateral Entry (after 3-yr Diploma)</td>
                    <td className="px-4 py-3">Karnataka KEA Clauses</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-3 font-bold text-slate-900">Karnataka PGCET</td>
                    <td className="px-4 py-3">KEA</td>
                    <td className="px-4 py-3">PG (M.Tech / MBA / MCA after Degree)</td>
                    <td className="px-4 py-3">Karnataka KEA Clauses (Govt quota)</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-700">
              <strong>Other KEA Admission Processes:</strong> KEA also conducts centralized
              counselling for <strong>NEET-UG</strong> (MBBS/BDS/AYUSH in Karnataka using NEET rank),{' '}
              <strong>B.Arch</strong> (using NATA score via KEA), and{' '}
              <strong>B.Sc. Nursing / Allied Health Sciences</strong>. Check{' '}
              <a
                href="https://cetonline.karnataka.gov.in/kea/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-navy-800 underline"
              >
                cetonline.karnataka.gov.in/kea/
              </a>{' '}
              for active bulletins.
            </div>
          </div>

          {dcet && <ExamDetailSection exam={dcet} onNavigate={onNavigate} />}
          {pgcet && <ExamDetailSection exam={pgcet} onNavigate={onNavigate} />}
        </div>
      )}

      <DisclaimerBanner compact />
    </div>
  );
};
