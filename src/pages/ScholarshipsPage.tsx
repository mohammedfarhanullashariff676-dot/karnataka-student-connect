import React, { useMemo, useState } from 'react';
import {
  Award,
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  ExternalLink,
  Filter,
  Search,
  X,
} from 'lucide-react';
import {
  NavPage,
  Scholarship,
  ScholarshipLevel,
  ScholarshipProviderType,
  StudentCategory,
} from '../types';
import { VerificationBadge } from '../components/VerificationBadge';
import { formatINR } from '../utils/formatters';

interface ScholarshipsPageProps {
  scholarships: Scholarship[];
  savedScholarshipIds: string[];
  onToggleSaveScholarship: (id: string) => void;
  onNavigate: (page: NavPage) => void;
}

const CATEGORY_OPTIONS: StudentCategory[] = [
  'SC',
  'ST',
  'OBC - Category 1',
  'OBC - Category 2A',
  'OBC - Category 2B',
  'OBC - Category 3A',
  'OBC - Category 3B',
  'EWS',
  'General',
  'Minority',
];

const LEVEL_OPTIONS: ScholarshipLevel[] = [
  'Pre-Matric (Classes 1-10)',
  'Post-Matric (Class 11-12 / PUC)',
  'Diploma',
  'Undergraduate (Engineering / Degree)',
  'Postgraduate',
];

export const ScholarshipsPage: React.FC<ScholarshipsPageProps> = ({
  scholarships,
  savedScholarshipIds,
  onToggleSaveScholarship,
  onNavigate,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | StudentCategory>('All');
  const [incomeInput, setIncomeInput] = useState<string>('');
  const [selectedLevel, setSelectedLevel] = useState<'All' | ScholarshipLevel>('All');
  const [selectedProvider, setSelectedProvider] = useState<'All' | ScholarshipProviderType>('All');
  const [domicileFilter, setDomicileFilter] = useState<'All' | 'karnataka_only' | 'all_india'>('All');
  const [disabilityOnly, setDisabilityOnly] = useState(false);
  const [meritOnly, setMeritOnly] = useState<'All' | 'has_merit_cutoff' | 'no_cutoff'>('All');
  const [activeScholarship, setActiveScholarship] = useState<Scholarship | null>(null);

  const filteredScholarships = useMemo(() => {
    const incomeNum = incomeInput.trim() !== '' ? Number(incomeInput) : null;

    return scholarships.filter((sch) => {
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        sch.name.toLowerCase().includes(q) ||
        sch.department.toLowerCase().includes(q) ||
        sch.summary.toLowerCase().includes(q);

      const matchesCategory =
        selectedCategory === 'All' || sch.eligibleCategories.includes(selectedCategory);

      const matchesIncome =
        incomeNum === null ||
        Number.isNaN(incomeNum) ||
        sch.maxIncomeINR === null ||
        incomeNum <= sch.maxIncomeINR;

      const matchesLevel =
        selectedLevel === 'All' || sch.educationLevels.includes(selectedLevel);

      const matchesProvider =
        selectedProvider === 'All' || sch.providerType === selectedProvider;

      const matchesDomicile =
        domicileFilter === 'All' ||
        (domicileFilter === 'karnataka_only' && sch.domicileRequired) ||
        (domicileFilter === 'all_india' && !sch.domicileRequired);

      const matchesDisability = !disabilityOnly || sch.disabilityRequired;

      const matchesMerit =
        meritOnly === 'All' ||
        (meritOnly === 'has_merit_cutoff' && sch.minPercentageRequired !== null) ||
        (meritOnly === 'no_cutoff' && sch.minPercentageRequired === null);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesIncome &&
        matchesLevel &&
        matchesProvider &&
        matchesDomicile &&
        matchesDisability &&
        matchesMerit
      );
    });
  }, [
    scholarships,
    searchQuery,
    selectedCategory,
    incomeInput,
    selectedLevel,
    selectedProvider,
    domicileFilter,
    disabilityOnly,
    meritOnly,
  ]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setIncomeInput('');
    setSelectedLevel('All');
    setSelectedProvider('All');
    setDomicileFilter('All');
    setDisabilityOnly(false);
    setMeritOnly('All');
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-10">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">
              Karnataka & Central Scholarship Explorer
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Browse Karnataka SSP schemes (Social Welfare, Tribal Welfare, BCW, Minorities,
              Disability) and Central NSP / AICTE schemes.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('eligibility')}
            className="shrink-0 rounded-xl bg-emerald-700 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-emerald-800"
          >
            Run Rule-Based Eligibility Check
          </button>
        </div>

        {/* Official portal pills */}
        <div className="mt-4 flex flex-wrap gap-2 text-xs">
          <a
            href="https://ssp.postmatric.karnataka.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full bg-navy-900/5 px-3 py-1 font-semibold text-navy-900 hover:bg-navy-900/10"
          >
            SSP Karnataka <ExternalLink className="h-3 w-3" />
          </a>
          <a
            href="https://scholarships.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full bg-navy-900/5 px-3 py-1 font-semibold text-navy-900 hover:bg-navy-900/10"
          >
            National Scholarship Portal (NSP) <ExternalLink className="h-3 w-3" />
          </a>
          <a
            href="https://www.myscheme.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full bg-navy-900/5 px-3 py-1 font-semibold text-navy-900 hover:bg-navy-900/10"
          >
            myScheme Portal <ExternalLink className="h-3 w-3" />
          </a>
        </div>

        {/* Filter Controls */}
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="relative">
            <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search scholarship or dept..."
              className="w-full rounded-xl border border-slate-300 bg-white py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-navy-700 focus:outline-none"
            />
          </div>

          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value as 'All' | StudentCategory)}
            aria-label="Filter by Category"
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-navy-700 focus:outline-none"
          >
            <option value="All">All Categories (SC/ST/OBC/EWS/GM)</option>
            {CATEGORY_OPTIONS.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>

          <input
            type="number"
            min={0}
            value={incomeInput}
            onChange={(e) => setIncomeInput(e.target.value)}
            placeholder="Your annual family income (₹)"
            aria-label="Annual Family Income in INR"
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-navy-700 focus:outline-none"
          />

          <select
            value={selectedLevel}
            onChange={(e) => setSelectedLevel(e.target.value as 'All' | ScholarshipLevel)}
            aria-label="Filter by Course Level"
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-navy-700 focus:outline-none"
          >
            <option value="All">All Education Levels</option>
            {LEVEL_OPTIONS.map((lvl) => (
              <option key={lvl} value={lvl}>
                {lvl}
              </option>
            ))}
          </select>

          <select
            value={selectedProvider}
            onChange={(e) =>
              setSelectedProvider(e.target.value as 'All' | ScholarshipProviderType)
            }
            aria-label="Filter by Provider"
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-navy-700 focus:outline-none"
          >
            <option value="All">All Providers (State / Central / Private)</option>
            <option value="Karnataka Government">Karnataka Government (SSP)</option>
            <option value="Central Government">Central Government (NSP)</option>
            <option value="AICTE (Central)">AICTE Central Schemes</option>
            <option value="Private / Institutional">Private / Institutional</option>
          </select>

          <select
            value={domicileFilter}
            onChange={(e) =>
              setDomicileFilter(e.target.value as 'All' | 'karnataka_only' | 'all_india')
            }
            aria-label="Filter by Domicile Requirement"
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-navy-700 focus:outline-none"
          >
            <option value="All">All Domicile Rules</option>
            <option value="karnataka_only">Karnataka Domicile Required</option>
            <option value="all_india">All-India (No Domicile Barrier)</option>
          </select>

          <select
            value={meritOnly}
            onChange={(e) =>
              setMeritOnly(e.target.value as 'All' | 'has_merit_cutoff' | 'no_cutoff')
            }
            aria-label="Filter by Merit Requirement"
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-navy-700 focus:outline-none"
          >
            <option value="All">All Merit Rules</option>
            <option value="has_merit_cutoff">Has Percentage / Percentile Cutoff</option>
            <option value="no_cutoff">Pass / General Enrollment Only</option>
          </select>

          <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-300 px-3 py-2">
            <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-slate-700">
              <input
                type="checkbox"
                checked={disabilityOnly}
                onChange={(e) => setDisabilityOnly(e.target.checked)}
                className="h-4 w-4 rounded border-slate-300 text-emerald-700"
              />
              PwD / Disability Schemes
            </label>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-900"
            >
              <X className="h-3.5 w-3.5" /> Reset
            </button>
          </div>
        </div>

        <p className="mt-3 text-xs font-medium text-slate-500">
          Showing {filteredScholarships.length} of {scholarships.length} schemes
        </p>
      </div>

      {/* Cards Grid */}
      {filteredScholarships.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <Filter className="mx-auto h-8 w-8 text-slate-400" />
          <h2 className="mt-3 text-base font-bold text-slate-900">
            No scholarships match your filter combination
          </h2>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 rounded-xl bg-navy-900 px-4 py-2 text-xs font-semibold text-white"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-5 lg:grid-cols-2">
          {filteredScholarships.map((sch) => {
            const isSaved = savedScholarshipIds.includes(sch.id);
            return (
              <div
                key={sch.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-full bg-navy-900/10 px-2.5 py-0.5 text-xs font-semibold text-navy-900">
                        {sch.providerType}
                      </span>
                      <VerificationBadge status={sch.verificationStatus} />
                    </div>
                    <button
                      type="button"
                      onClick={() => onToggleSaveScholarship(sch.id)}
                      className={`inline-flex shrink-0 items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                        isSaved
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                          : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
                      }`}
                    >
                      {isSaved ? (
                        <>
                          <BookmarkCheck className="h-3.5 w-3.5 text-emerald-700" /> Saved
                        </>
                      ) : (
                        <>
                          <Bookmark className="h-3.5 w-3.5" /> Save
                        </>
                      )}
                    </button>
                  </div>

                  <h2 className="mt-3 flex items-start gap-2 text-base font-bold text-slate-900">
                    <Award className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
                    <span>{sch.name}</span>
                  </h2>
                  <p className="mt-1 text-xs font-medium text-slate-500">{sch.department}</p>
                  <p className="mt-2.5 text-xs leading-relaxed text-slate-600">{sch.summary}</p>

                  <dl className="mt-4 grid gap-2 rounded-xl bg-slate-50 p-3 text-xs">
                    <div className="flex flex-wrap justify-between gap-2">
                      <dt className="font-semibold text-slate-600">Income Limit:</dt>
                      <dd className="text-right font-medium text-slate-900">
                        {sch.maxIncomeINR ? `Up to ${formatINR(sch.maxIncomeINR)}` : 'No Upper Limit'}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-slate-600">Income Details:</dt>
                      <dd className="mt-0.5 text-slate-700">{sch.incomeConditionText}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-slate-600">Academic Requirement:</dt>
                      <dd className="mt-0.5 text-slate-700">{sch.meritRequirement}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-slate-600">
                        Benefits / Amount{' '}
                        {!sch.benefitsVerified && (
                          <span className="text-amber-700">(Needs Verification)</span>
                        )}
                        :
                      </dt>
                      <dd className="mt-0.5 text-slate-700">{sch.benefitsText}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-slate-600">
                        Deadline{' '}
                        {!sch.deadlineVerified && (
                          <span className="text-amber-700">(Needs Verification)</span>
                        )}
                        :
                      </dt>
                      <dd className="mt-0.5 text-slate-700">{sch.deadlineText}</dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3">
                  <button
                    type="button"
                    onClick={() => setActiveScholarship(sch)}
                    className="text-xs font-semibold text-navy-800 hover:text-emerald-700"
                  >
                    View Required Documents & Full Details →
                  </button>
                  <a
                    href={sch.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-navy-800"
                  >
                    Official Portal <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Detail Modal */}
      {activeScholarship && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <VerificationBadge status={activeScholarship.verificationStatus} />
                <h2 className="mt-2 text-xl font-bold text-slate-900">
                  {activeScholarship.name}
                </h2>
                <p className="mt-1 text-xs font-medium text-slate-500">
                  {activeScholarship.department} • {activeScholarship.portalName}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveScholarship(null)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
                aria-label="Close modal"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-sm text-slate-700">
              <div>
                <h3 className="text-xs font-bold tracking-wide text-slate-500 uppercase">
                  Eligible Categories
                </h3>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {activeScholarship.eligibleCategories.map((c) => (
                    <span
                      key={c}
                      className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-800"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold tracking-wide text-slate-500 uppercase">
                  Domicile & Education Levels
                </h3>
                <p className="mt-1 text-xs">{activeScholarship.domicileConditionText}</p>
                <p className="mt-1 text-xs font-medium text-slate-600">
                  Levels: {activeScholarship.educationLevels.join(' • ')}
                </p>
              </div>

              <div>
                <h3 className="text-xs font-bold tracking-wide text-slate-500 uppercase">
                  Required Documents
                </h3>
                <ul className="mt-2 space-y-1.5">
                  {activeScholarship.requiredDocuments.map((doc) => (
                    <li key={doc} className="flex items-start gap-2 text-xs">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {activeScholarship.notes && (
                <div className="rounded-xl bg-amber-50 p-3 text-xs text-amber-950">
                  <strong>Important Note:</strong> {activeScholarship.notes}
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-2 border-t border-slate-100 pt-4">
              <button
                type="button"
                onClick={() => setActiveScholarship(null)}
                className="rounded-xl border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Close
              </button>
              <a
                href={activeScholarship.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
              >
                Apply on Official Portal <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
