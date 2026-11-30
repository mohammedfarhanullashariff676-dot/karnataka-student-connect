import React, { useMemo, useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  Building2,
  ExternalLink,
  Filter,
  MapPin,
  Search,
  X,
} from 'lucide-react';
import { College, InstitutionType } from '../types';
import { VerificationBadge } from '../components/VerificationBadge';
import { ENGINEERING_BRANCHES } from '../data/karnatakaDistricts';

interface CollegesPageProps {
  colleges: College[];
  savedCollegeIds: string[];
  onToggleSaveCollege: (collegeId: string) => void;
}

export const CollegesPage: React.FC<CollegesPageProps> = ({
  colleges,
  savedCollegeIds,
  onToggleSaveCollege,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('All');
  const [selectedCity, setSelectedCity] = useState('All');
  const [selectedBranch, setSelectedBranch] = useState('All');
  const [selectedType, setSelectedType] = useState<'All' | InstitutionType>('All');
  const [selectedRoute, setSelectedRoute] = useState<'All' | 'KCET' | 'COMEDK'>('All');

  const districts = useMemo(
    () => Array.from(new Set(colleges.map((c) => c.district))).sort(),
    [colleges]
  );

  const cities = useMemo(() => {
    const base =
      selectedDistrict === 'All'
        ? colleges
        : colleges.filter((c) => c.district === selectedDistrict);
    return Array.from(new Set(base.map((c) => c.city))).sort();
  }, [colleges, selectedDistrict]);

  const allBranches = useMemo(() => {
    const set = new Set<string>(ENGINEERING_BRANCHES);
    colleges.forEach((c) => c.branches.forEach((b) => set.add(b)));
    return Array.from(set).sort();
  }, [colleges]);

  const filteredColleges = useMemo(() => {
    return colleges.filter((college) => {
      const q = searchQuery.trim().toLowerCase();
      const matchesName =
        !q ||
        college.name.toLowerCase().includes(q) ||
        college.shortName.toLowerCase().includes(q) ||
        college.city.toLowerCase().includes(q) ||
        college.district.toLowerCase().includes(q);

      const matchesDistrict =
        selectedDistrict === 'All' || college.district === selectedDistrict;
      const matchesCity = selectedCity === 'All' || college.city === selectedCity;
      const matchesBranch =
        selectedBranch === 'All' || college.branches.includes(selectedBranch);
      const matchesType =
        selectedType === 'All' || college.institutionType === selectedType;
      const matchesRoute =
        selectedRoute === 'All' ||
        (selectedRoute === 'KCET' && college.acceptsKcet) ||
        (selectedRoute === 'COMEDK' && college.acceptsComedk);

      return (
        matchesName &&
        matchesDistrict &&
        matchesCity &&
        matchesBranch &&
        matchesType &&
        matchesRoute
      );
    });
  }, [
    colleges,
    searchQuery,
    selectedDistrict,
    selectedCity,
    selectedBranch,
    selectedType,
    selectedRoute,
  ]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedDistrict('All');
    setSelectedCity('All');
    setSelectedBranch('All');
    setSelectedType('All');
    setSelectedRoute('All');
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-10">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-extrabold text-slate-900">
              Karnataka Engineering College Explorer
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Discover Government, Aided, and Private engineering colleges across Karnataka. Filter
              by district, city, branch, institution type, and KCET / COMEDK admission routes.
            </p>
          </div>
          <span className="shrink-0 rounded-full bg-navy-900/10 px-3.5 py-1.5 text-xs font-semibold text-navy-900">
            Showing {filteredColleges.length} of {colleges.length} institutions
          </span>
        </div>

        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs text-amber-950">
          <strong>Accuracy Notice:</strong> We do <em>not</em> invent cutoff ranks, NIRF/private
          rankings, seat availability, or annual fee amounts. Demo directory entries are clearly
          tagged — verify exact seat matrix and fee structure on{' '}
          <a
            href="https://cetonline.karnataka.gov.in/kea/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline"
          >
            KEA
          </a>{' '}
          or{' '}
          <a
            href="https://www.comedk.org/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold underline"
          >
            COMEDK
          </a>
          .
        </div>

        {/* Filters Grid */}
        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div className="relative">
            <Search className="pointer-events-none absolute top-2.5 left-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search college name, short name, city..."
              className="w-full rounded-xl border border-slate-300 bg-white py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-navy-700 focus:outline-none"
            />
          </div>

          <select
            value={selectedDistrict}
            onChange={(e) => {
              setSelectedDistrict(e.target.value);
              setSelectedCity('All');
            }}
            aria-label="Filter by District"
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-navy-700 focus:outline-none"
          >
            <option value="All">All Districts</option>
            {districts.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>

          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            aria-label="Filter by City"
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-navy-700 focus:outline-none"
          >
            <option value="All">All Cities</option>
            {cities.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          <select
            value={selectedBranch}
            onChange={(e) => setSelectedBranch(e.target.value)}
            aria-label="Filter by Course or Branch"
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-navy-700 focus:outline-none"
          >
            <option value="All">All Engineering Branches</option>
            {allBranches.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>

          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value as 'All' | InstitutionType)}
            aria-label="Filter by Institution Type"
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-navy-700 focus:outline-none"
          >
            <option value="All">All Institution Types</option>
            <option value="Government">Government</option>
            <option value="Aided">Aided (Grant-in-Aid)</option>
            <option value="Private">Private</option>
          </select>

          <div className="flex gap-2">
            <select
              value={selectedRoute}
              onChange={(e) => setSelectedRoute(e.target.value as 'All' | 'KCET' | 'COMEDK')}
              aria-label="Filter by Admission Route"
              className="flex-1 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm text-slate-800 focus:border-navy-700 focus:outline-none"
            >
              <option value="All">All Admission Routes</option>
              <option value="KCET">Accepts KCET (KEA)</option>
              <option value="COMEDK">Accepts COMEDK UGET</option>
            </select>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100"
              title="Reset Filters"
            >
              <X className="h-3.5 w-3.5" /> Reset
            </button>
          </div>
        </div>
      </div>

      {/* Results List */}
      {filteredColleges.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
          <Filter className="mx-auto h-8 w-8 text-slate-400" />
          <h2 className="mt-3 text-base font-bold text-slate-900">
            No colleges match your selected filters
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Try clearing a district, branch, or admission route filter.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 rounded-xl bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-800"
          >
            Show All Colleges
          </button>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {filteredColleges.map((college) => {
            const isSaved = savedCollegeIds.includes(college.id);
            const typeBadgeClass =
              college.institutionType === 'Government'
                ? 'bg-emerald-50 text-emerald-800 ring-emerald-600/25'
                : college.institutionType === 'Aided'
                ? 'bg-blue-50 text-blue-800 ring-blue-600/25'
                : 'bg-slate-100 text-slate-700 ring-slate-300';

            return (
              <div
                key={college.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:shadow-md"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${typeBadgeClass}`}
                      >
                        {college.institutionType}
                      </span>
                      <span className="rounded-full bg-navy-900/10 px-2.5 py-0.5 text-xs font-semibold text-navy-900">
                        {college.admissionRoute}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleSaveCollege(college.id)}
                      className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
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

                  <div className="mt-3 flex items-start gap-2.5">
                    <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-navy-800" />
                    <div>
                      <h2 className="text-base font-bold text-slate-900">{college.name}</h2>
                      <p className="mt-0.5 flex items-center gap-1 text-xs font-medium text-slate-500">
                        <MapPin className="h-3.5 w-3.5" />
                        {college.city}, {college.district} District
                      </p>
                    </div>
                  </div>

                  <div className="mt-3">
                    <VerificationBadge
                      status={college.verificationStatus}
                      isDemoRecord={college.isDemoRecord}
                    />
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-slate-600">
                    {college.admissionInfoNote}
                  </p>

                  <div className="mt-3.5">
                    <p className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
                      Available Engineering Branches ({college.branches.length})
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {college.branches.map((branch) => (
                        <span
                          key={branch}
                          className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${
                            selectedBranch === branch
                              ? 'bg-emerald-700 text-white'
                              : 'bg-slate-100 text-slate-700'
                          }`}
                        >
                          {branch}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs">
                  <span className="text-slate-500">
                    Cutoffs & Fees: Check KEA / COMEDK Official Matrix
                  </span>
                  <a
                    href={college.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-navy-800 hover:text-emerald-700"
                  >
                    Website <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
