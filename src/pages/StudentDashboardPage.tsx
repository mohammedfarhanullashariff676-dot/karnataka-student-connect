import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  Bell,
  Bookmark,
  Building2,
  CheckCircle2,
  ClipboardList,
  ExternalLink,
  FileCheck2,
  GraduationCap,
  Plus,
  Trash2,
  UserCircle,
} from 'lucide-react';
import {
  Announcement,
  ApplicationTrackerItem,
  College,
  EntranceExam,
  NavPage,
  Scholarship,
  StudentProfile,
} from '../types';
import { evaluateAllEligibility } from '../utils/eligibilityEngine';
import { calculateProfileCompletion } from '../utils/formatters';
import { DOCUMENT_CHECKLIST_ITEMS } from '../data/documents';

interface StudentDashboardPageProps {
  profile: StudentProfile;
  exams: EntranceExam[];
  scholarships: Scholarship[];
  colleges: College[];
  announcements: Announcement[];
  onSaveProfile: (updated: StudentProfile) => void;
  onNavigate: (page: NavPage) => void;
}

export const StudentDashboardPage: React.FC<StudentDashboardPageProps> = ({
  profile,
  exams,
  scholarships,
  colleges,
  announcements,
  onSaveProfile,
  onNavigate,
}) => {
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskType, setNewTaskType] = useState<ApplicationTrackerItem['type']>('Scholarship');

  const completion = useMemo(() => calculateProfileCompletion(profile), [profile]);
  const { examResults, scholarshipResults } = useMemo(
    () => evaluateAllEligibility(profile, exams, scholarships),
    [profile, exams, scholarships]
  );

  const relevantExams = examResults.filter((r) => r.outcome !== 'not_eligible');
  const matchedScholarships = scholarshipResults.filter((r) => r.outcome === 'eligible');
  const potentialScholarships = scholarshipResults.filter((r) => r.outcome === 'potential');

  const savedScholarships = scholarships.filter((s) =>
    profile.savedScholarshipIds.includes(s.id)
  );
  const savedColleges = colleges.filter((c) => profile.savedCollegeIds.includes(c.id));

  const docsReadyCount = DOCUMENT_CHECKLIST_ITEMS.filter((d) =>
    profile.completedDocumentIds.includes(d.id)
  ).length;

  const updateTrackerStatus = (
    id: string,
    status: ApplicationTrackerItem['status']
  ) => {
    const next = profile.applicationTracker.map((item) =>
      item.id === id ? { ...item, status } : item
    );
    onSaveProfile({ ...profile, applicationTracker: next });
  };

  const addTrackerItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    const nextItem: ApplicationTrackerItem = {
      id: `track-${Date.now()}`,
      title: newTaskTitle.trim(),
      type: newTaskType,
      status: 'Not Started',
    };
    onSaveProfile({
      ...profile,
      applicationTracker: [...profile.applicationTracker, nextItem],
    });
    setNewTaskTitle('');
  };

  const removeTrackerItem = (id: string) => {
    onSaveProfile({
      ...profile,
      applicationTracker: profile.applicationTracker.filter((item) => item.id !== id),
    });
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-10">
      {/* Welcome & Profile Completion */}
      <div className="rounded-2xl bg-gradient-to-r from-navy-950 to-navy-800 p-6 text-white shadow-md">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-xs font-semibold tracking-wider text-emerald-300 uppercase">
              Student Dashboard
            </p>
            <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">
              Welcome, {profile.name || 'Karnataka Student'}
            </h1>
            <p className="mt-1 text-sm text-slate-300">
              {profile.qualificationLevel || 'Set your qualification level'} •{' '}
              {profile.district || 'Select district'} •{' '}
              {profile.category || 'Category not set'}
            </p>
          </div>

          <div className="w-full rounded-xl bg-white/10 p-4 backdrop-blur-xs lg:w-80">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="flex items-center gap-1.5">
                <UserCircle className="h-4 w-4 text-emerald-300" /> Profile Completion
              </span>
              <span className="text-emerald-300">{completion.percent}%</span>
            </div>
            <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full bg-emerald-400 transition-all"
                style={{ width: `${completion.percent}%` }}
              />
            </div>
            <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-300">
              <span>
                {completion.completedCount}/{completion.totalCount} key fields
              </span>
              <button
                type="button"
                onClick={() => onNavigate('profile')}
                className="font-semibold text-emerald-300 underline hover:text-white"
              >
                Update Profile
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Top Metrics */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Relevant Entrance Exams</span>
            <GraduationCap className="h-5 w-5 text-navy-800" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-slate-900">{relevantExams.length}</p>
          <button
            type="button"
            onClick={() => onNavigate('eligibility')}
            className="mt-2 text-xs font-semibold text-navy-800 hover:text-emerald-700"
          >
            View exam eligibility →
          </button>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Scholarship Matches</span>
            <Award className="h-5 w-5 text-emerald-700" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-emerald-700">
            {matchedScholarships.length}{' '}
            <span className="text-xs font-medium text-amber-700">
              (+{potentialScholarships.length} potential)
            </span>
          </p>
          <button
            type="button"
            onClick={() => onNavigate('eligibility')}
            className="mt-2 text-xs font-semibold text-emerald-700 hover:text-emerald-900"
          >
            Inspect matched schemes →
          </button>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Saved Items</span>
            <Bookmark className="h-5 w-5 text-navy-800" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-slate-900">
            {savedScholarships.length + savedColleges.length}
          </p>
          <p className="mt-2 text-xs text-slate-500">
            {savedScholarships.length} scholarships • {savedColleges.length} colleges
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">Document Checklist</span>
            <FileCheck2 className="h-5 w-5 text-emerald-700" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-slate-900">
            {docsReadyCount}/{DOCUMENT_CHECKLIST_ITEMS.length}
          </p>
          <button
            type="button"
            onClick={() => onNavigate('documents')}
            className="mt-2 text-xs font-semibold text-navy-800 hover:text-emerald-700"
          >
            Open checklist →
          </button>
        </div>
      </div>

      {/* Main Dashboard Grid */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Relevant Exams & Scholarship Matches */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-slate-900">
              Entrance Exams & Scholarship Matches
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('eligibility')}
              className="text-xs font-semibold text-emerald-700 hover:underline"
            >
              Full Report
            </button>
          </div>

          <div className="mt-4 space-y-3">
            {relevantExams.map((ex) => (
              <div
                key={ex.itemId}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-3"
              >
                <div>
                  <p className="text-sm font-bold text-slate-900">{ex.itemTitle}</p>
                  <p className="text-xs text-slate-600">{ex.summaryReason}</p>
                </div>
                <span
                  className={`ml-3 shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    ex.outcome === 'eligible'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {ex.outcome === 'eligible' ? 'Eligible' : 'Needs Info'}
                </span>
              </div>
            ))}

            {[...matchedScholarships, ...potentialScholarships].slice(0, 4).map((sch) => (
              <div
                key={sch.itemId}
                className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3"
              >
                <div>
                  <p className="text-sm font-semibold text-slate-900">{sch.itemTitle}</p>
                  <p className="text-xs text-slate-500">{sch.itemSubtitle}</p>
                </div>
                <span
                  className={`ml-3 shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                    sch.outcome === 'eligible'
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {sch.outcome === 'eligible' ? 'Match' : 'Potential'}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Application Progress Tracker */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <ClipboardList className="h-5 w-5 text-navy-800" />
            Application Progress Tracker
          </h2>

          <div className="mt-4 space-y-2.5">
            {profile.applicationTracker.map((item) => (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/50 p-3"
              >
                <div className="min-w-0 flex-1">
                  <span className="rounded bg-navy-900/10 px-1.5 py-0.5 text-[10px] font-bold text-navy-900">
                    {item.type}
                  </span>
                  <p className="mt-1 truncate text-sm font-semibold text-slate-900">{item.title}</p>
                </div>

                <div className="flex items-center gap-2">
                  <select
                    value={item.status}
                    onChange={(e) =>
                      updateTrackerStatus(
                        item.id,
                        e.target.value as ApplicationTrackerItem['status']
                      )
                    }
                    className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-medium text-slate-800"
                  >
                    <option value="Not Started">Not Started</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Submitted">Submitted</option>
                    <option value="Verification Pending">Verification Pending</option>
                  </select>
                  <button
                    type="button"
                    onClick={() => removeTrackerItem(item.id)}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                    aria-label="Remove tracker item"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={addTrackerItem} className="mt-4 flex flex-wrap gap-2">
            <input
              type="text"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              placeholder="Add application task (e.g. NSP OTR Registration)"
              className="min-w-[180px] flex-1 rounded-xl border border-slate-300 px-3 py-2 text-xs"
            />
            <select
              value={newTaskType}
              onChange={(e) => setNewTaskType(e.target.value as ApplicationTrackerItem['type'])}
              className="rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs"
            >
              <option value="Scholarship">Scholarship</option>
              <option value="Entrance Exam">Entrance Exam</option>
              <option value="Admission">Admission</option>
            </select>
            <button
              type="submit"
              className="inline-flex items-center gap-1 rounded-xl bg-navy-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-navy-800"
            >
              <Plus className="h-3.5 w-3.5" /> Add
            </button>
          </form>
        </div>

        {/* Saved Scholarships */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
              <Award className="h-5 w-5 text-emerald-700" /> Saved Scholarships
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('scholarships')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-navy-800"
            >
              Explore <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
          {savedScholarships.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500">
              No scholarships bookmarked yet. Save schemes from the Scholarship Explorer to track
              them here.
            </p>
          ) : (
            <ul className="mt-4 space-y-2.5">
              {savedScholarships.map((s) => (
                <li
                  key={s.id}
                  className="flex items-center justify-between rounded-xl border border-slate-200 p-3 text-xs"
                >
                  <div>
                    <p className="font-bold text-slate-900">{s.name}</p>
                    <p className="text-slate-500">{s.department}</p>
                  </div>
                  <a
                    href={s.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-2 inline-flex shrink-0 items-center gap-1 font-semibold text-emerald-700"
                  >
                    Portal <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Saved Colleges */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
          <div className="flex items-center justify-between">
            <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
              <Building2 className="h-5 w-5 text-navy-800" /> Saved Colleges
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('colleges')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-navy-800"
            >
              Explore <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
          {savedColleges.length === 0 ? (
            <p className="mt-4 text-sm text-slate-500">
              No colleges saved yet. Bookmark colleges in the College Explorer to compare routes.
            </p>
          ) : (
            <ul className="mt-4 space-y-2.5">
              {savedColleges.map((c) => (
                <li
                  key={c.id}
                  className="flex items-center justify-between rounded-xl border border-slate-200 p-3 text-xs"
                >
                  <div>
                    <p className="font-bold text-slate-900">{c.name}</p>
                    <p className="text-slate-500">
                      {c.city}, {c.district} • {c.institutionType} • {c.admissionRoute}
                    </p>
                  </div>
                  <a
                    href={c.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ml-2 inline-flex shrink-0 items-center gap-1 font-semibold text-navy-800"
                  >
                    Site <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Announcements Strip */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <Bell className="h-5 w-5 text-navy-800" /> Latest Announcements
          </h2>
          <span className="flex items-center gap-1 text-xs text-slate-500">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" /> LocalStorage Sync Active
          </span>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {announcements.slice(0, 4).map((a) => (
            <div key={a.id} className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5">
              <p className="text-xs font-bold text-navy-900">{a.category}</p>
              <p className="mt-1 text-sm font-semibold text-slate-900">{a.title}</p>
              <p className="mt-1 text-xs text-slate-600">{a.dateNote}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
