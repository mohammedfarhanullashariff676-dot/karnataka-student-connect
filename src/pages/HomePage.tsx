import React, { useState } from 'react';
import {
  ArrowRight,
  Award,
  Bell,
  Building2,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Compass,
  ExternalLink,
  GraduationCap,
  ShieldCheck,
} from 'lucide-react';
import { Announcement, NavPage } from '../types';
import { VerificationBadge } from '../components/VerificationBadge';
import { DisclaimerBanner } from '../components/DisclaimerBanner';

interface HomePageProps {
  announcements: Announcement[];
  onNavigate: (page: NavPage) => void;
  scholarshipCount: number;
  collegeCount: number;
}

const FAQS = [
  {
    q: 'What is the difference between KCET and COMEDK UGET?',
    a: 'KCET is conducted by KEA primarily for Karnataka domicile students (meeting KEA Clauses A–Y) seeking Government and Government-quota seats. COMEDK UGET is conducted by COMEDK on an All-India basis (no Karnataka domicile required) for private unaided engineering college consortium seats.',
  },
  {
    q: 'Does Karnataka Student Connect guarantee scholarship approval or college admission?',
    a: 'No. Our rule-based eligibility checker evaluates transparent baseline criteria (qualification, domicile, category, family income, and marks) to guide you. Official seat allotment and scholarship disbursement depend strictly on KEA, COMEDK, SSP, and NSP document verification.',
  },
  {
    q: 'Can Diploma and Class 10 students also use this portal?',
    a: 'Yes. Class 10 students can explore Pre-Matric SSP schemes and plan PUC/Diploma pathways; 2nd PUC students can check KCET, COMEDK, and Post-Matric/CSSS/AICTE scholarships; Diploma students can check Karnataka DCET lateral entry and Diploma scholarships.',
  },
  {
    q: 'Why do some dates, fees, or amounts show "Needs Official Verification"?',
    a: 'We never invent exam schedules, cutoffs, fees, or scholarship deadlines. Whenever current-year official notifications must be checked live on KEA, COMEDK, SSP, or NSP, we label them transparently.',
  },
  {
    q: 'Where is my student profile data stored?',
    a: 'In this first version, all profile data, saved scholarships, saved colleges, and checklists are stored locally in your browser (LocalStorage). The service layer is architected so Firebase Auth and Firestore can be connected later without changing the UI.',
  },
];

export const HomePage: React.FC<HomePageProps> = ({
  announcements,
  onNavigate,
  scholarshipCount,
  collegeCount,
}) => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-6xl space-y-10 pb-10">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 px-6 py-10 text-white shadow-lg sm:px-10 sm:py-14">
        <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-emerald-500/15 blur-3xl" />
        <div className="absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-blue-400/10 blur-3xl" />

        <div className="relative z-10 max-w-3xl space-y-5">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-emerald-300 ring-1 ring-inset ring-white/15">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            Built for Karnataka Students • Class 10, 2nd PUC, Diploma & Higher Education
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Your Future Starts Here.
          </h1>

          <p className="text-base leading-relaxed text-slate-200 sm:text-lg">
            Discover verified pathways for{' '}
            <strong className="font-semibold text-white">KCET</strong>,{' '}
            <strong className="font-semibold text-white">COMEDK UGET</strong>,{' '}
            <strong className="font-semibold text-white">DCET & PGCET</strong> admissions,
            explore Karnataka engineering colleges, and run transparent rule-based eligibility
            checks for <strong className="font-semibold text-white">Karnataka SSP</strong> &{' '}
            <strong className="font-semibold text-white">Central NSP</strong> scholarships.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('eligibility')}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-500"
            >
              Check My Eligibility
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('profile')}
              className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
            >
              Create Student Profile
            </button>
          </div>
        </div>
      </section>

      {/* Four Core Action Cards */}
      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md">
          <div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900/10 text-navy-900">
              <GraduationCap className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-slate-900">KCET (KEA) Guide</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Karnataka state-quota engineering, pharmacy & agri admissions. Covers KEA clauses,
              OMR pattern, option entry & documents.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('kcet')}
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-emerald-700"
          >
            Explore KCET Details
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md">
          <div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-800">
              <Compass className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-slate-900">COMEDK UGET</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              All-India CBT entrance exam for participating private unaided engineering colleges in
              Karnataka. Separate from KCET.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('comedk')}
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-emerald-700"
          >
            Explore COMEDK Details
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-emerald-200 bg-emerald-50/40 p-6 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md">
          <div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-700 text-white">
              <ClipboardCheck className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-slate-900">
              Scholarship Eligibility Checker
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Transparent rule-based matching across {scholarshipCount} Karnataka SSP, Central NSP
              & AICTE schemes with exact conditions checked.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('eligibility')}
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 hover:text-emerald-950"
          >
            Run Eligibility Check
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition hover:-translate-y-0.5 hover:shadow-md">
          <div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-navy-800">
              <Building2 className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-lg font-bold text-slate-900">College Discovery</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Filter {collegeCount} Karnataka engineering institutions by district, city, branch,
              Govt/Aided/Private type & KCET/COMEDK route.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('colleges')}
            className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-emerald-700"
          >
            Browse Colleges
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>

      <DisclaimerBanner />

      {/* Important Announcements */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-2.5">
            <Bell className="h-5 w-5 text-navy-800" />
            <h2 className="text-xl font-bold text-slate-900">Important Announcements</h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('other-routes')}
            className="text-xs font-semibold text-navy-800 hover:text-emerald-700"
          >
            View DCET, PGCET & Other KEA Routes →
          </button>
        </div>

        <div className="mt-4 grid gap-4 md:grid-cols-2">
          {announcements.map((ann) => (
            <div
              key={ann.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-slate-50/70 p-4"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-md bg-navy-900/10 px-2 py-0.5 text-xs font-semibold text-navy-900">
                    {ann.category}
                  </span>
                  <VerificationBadge status={ann.verificationStatus} />
                </div>
                <h3 className="mt-2.5 text-sm font-bold text-slate-900">{ann.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{ann.summary}</p>
              </div>
              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-2.5">
                <span className="text-[11px] font-medium text-slate-500">{ann.dateNote}</span>
                <a
                  href={ann.officialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-navy-800 hover:text-emerald-700"
                >
                  Official Portal <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How the Platform Works */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <h2 className="text-xl font-bold text-slate-900">How Karnataka Student Connect Works</h2>
        <p className="mt-1 text-sm text-slate-600">
          Four simple, transparent steps from profile setup to official portal applications.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              step: '01',
              title: 'Build Student Profile',
              desc: 'Enter your Karnataka domicile, district, category, family income, and Class 10 / PUC / Diploma details. Optional fields stay optional.',
              action: () => onNavigate('profile'),
              cta: 'Open Profile',
            },
            {
              step: '02',
              title: 'Run Rule-Based Check',
              desc: 'Our deterministic engine checks KCET, COMEDK, DCET, PGCET, SSP & NSP rules and explains every pass, fail, or missing field.',
              action: () => onNavigate('eligibility'),
              cta: 'Open Checker',
            },
            {
              step: '03',
              title: 'Explore Colleges & Schemes',
              desc: 'Filter Karnataka engineering colleges and bookmark scholarships matching your level and income bracket.',
              action: () => onNavigate('scholarships'),
              cta: 'Explore Scholarships',
            },
            {
              step: '04',
              title: 'Track Documents & Apply',
              desc: 'Use the document checklist (Aadhaar, RD Certificates, Study Certificate) and apply directly on official govt portals.',
              action: () => onNavigate('documents'),
              cta: 'View Checklist',
            },
          ].map((item) => (
            <div
              key={item.step}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/50 p-4"
            >
              <div>
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-navy-900 text-xs font-bold text-white">
                  {item.step}
                </span>
                <h3 className="mt-3 text-sm font-bold text-slate-900">{item.title}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{item.desc}</p>
              </div>
              <button
                type="button"
                onClick={item.action}
                className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-900"
              >
                {item.cta} <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* FAQs */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex items-center gap-2">
          <Award className="h-5 w-5 text-emerald-700" />
          <h2 className="text-xl font-bold text-slate-900">Frequently Asked Questions</h2>
        </div>
        <div className="mt-4 divide-y divide-slate-200">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.q} className="py-3.5">
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm font-semibold text-slate-900">{faq.q}</span>
                  {isOpen ? (
                    <ChevronUp className="h-4 w-4 shrink-0 text-slate-500" />
                  ) : (
                    <ChevronDown className="h-4 w-4 shrink-0 text-slate-500" />
                  )}
                </button>
                {isOpen && (
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{faq.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Footer with Official Resource Links */}
      <footer className="rounded-2xl bg-navy-950 px-6 py-8 text-slate-300">
        <div className="grid gap-6 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-400" />
              <span className="text-base font-bold text-white">Karnataka Student Connect</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-400">
              Independent student guidance platform for Karnataka entrance examinations, engineering
              college discovery, and state/central scholarships.
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Official Entrance & Admission Portals
            </p>
            <ul className="mt-2.5 space-y-2 text-xs">
              <li>
                <a
                  href="https://cetonline.karnataka.gov.in/kea/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-200 hover:text-emerald-400"
                >
                  KEA — KCET / DCET / PGCET Official Portal <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.comedk.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-200 hover:text-emerald-400"
                >
                  COMEDK UGET Official Portal <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Official Scholarship Portals
            </p>
            <ul className="mt-2.5 space-y-2 text-xs">
              <li>
                <a
                  href="https://ssp.postmatric.karnataka.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-200 hover:text-emerald-400"
                >
                  Karnataka SSP Post-Matric Portal <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://scholarships.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-200 hover:text-emerald-400"
                >
                  National Scholarship Portal (NSP) <ExternalLink className="h-3 w-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.myscheme.gov.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-200 hover:text-emerald-400"
                >
                  myScheme Govt of India Portal <ExternalLink className="h-3 w-3" />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
};
