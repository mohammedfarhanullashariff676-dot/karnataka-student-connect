import React, { useState } from 'react';
import {
  CheckCircle2,
  Edit3,
  Plus,
  RotateCcw,
  Settings,
  ShieldAlert,
} from 'lucide-react';
import {
  AdmissionRoute,
  Announcement,
  College,
  EntranceExam,
  InstitutionType,
  Scholarship,
  ScholarshipLevel,
  ScholarshipProviderType,
  StudentCategory,
  VerificationStatus,
} from '../types';
import { ENGINEERING_BRANCHES, KARNATAKA_DISTRICTS } from '../data/karnatakaDistricts';
import { VerificationBadge } from '../components/VerificationBadge';

interface AdminDashboardPageProps {
  scholarships: Scholarship[];
  colleges: College[];
  exams: EntranceExam[];
  announcements: Announcement[];
  onUpdateScholarships: (items: Scholarship[]) => void;
  onUpdateColleges: (items: College[]) => void;
  onUpdateExams: (items: EntranceExam[]) => void;
  onUpdateAnnouncements: (items: Announcement[]) => void;
  onResetAllData: () => void;
}

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({
  scholarships,
  colleges,
  exams,
  announcements,
  onUpdateScholarships,
  onUpdateColleges,
  onUpdateExams,
  onUpdateAnnouncements,
  onResetAllData,
}) => {
  const [tab, setTab] = useState<'scholarships' | 'colleges' | 'exams' | 'announcements'>(
    'scholarships'
  );
  const [statusMessage, setStatusMessage] = useState('');

  // Add/Edit Scholarship state
  const [editingSchId, setEditingSchId] = useState<string | null>(null);
  const [schName, setSchName] = useState('');
  const [schDept, setSchDept] = useState('');
  const [schProvider, setSchProvider] = useState<ScholarshipProviderType>('Karnataka Government');
  const [schIncome, setSchIncome] = useState('');
  const [schUrl, setSchUrl] = useState('https://ssp.postmatric.karnataka.gov.in/');
  const [schStatus, setSchStatus] = useState<VerificationStatus>('needs_verification');
  const [schSummary, setSchSummary] = useState('');

  // Add College state
  const [colName, setColName] = useState('');
  const [colDistrict, setColDistrict] = useState('Bengaluru Urban');
  const [colCity, setColCity] = useState('');
  const [colType, setColType] = useState<InstitutionType>('Private');
  const [colRoute, setColRoute] = useState<AdmissionRoute>('KCET & COMEDK');
  const [colUrl, setColUrl] = useState('https://cetonline.karnataka.gov.in/kea/');
  const [colStatus, setColStatus] = useState<VerificationStatus>('needs_verification');

  // Exam edit state
  const [selectedExamId, setSelectedExamId] = useState<EntranceExam['id']>('kcet');
  const selectedExam = exams.find((e) => e.id === selectedExamId) ?? exams[0];
  const [examDatesNote, setExamDatesNote] = useState(selectedExam.importantDatesNote);
  const [examUrl, setExamUrl] = useState(selectedExam.officialUrl);
  const [examStatus, setExamStatus] = useState<VerificationStatus>(selectedExam.verificationStatus);

  // Announcement state
  const [annTitle, setAnnTitle] = useState('');
  const [annCategory, setAnnCategory] = useState<Announcement['category']>('KCET / KEA');
  const [annSummary, setAnnSummary] = useState('');
  const [annDateNote, setAnnDateNote] = useState('Needs Official Verification');
  const [annUrl, setAnnUrl] = useState('https://cetonline.karnataka.gov.in/kea/');
  const [annStatus, setAnnStatus] = useState<VerificationStatus>('needs_verification');

  const notify = (msg: string) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(''), 3500);
  };

  const handleSaveScholarship = (e: React.FormEvent) => {
    e.preventDefault();
    if (!schName.trim() || !schDept.trim() || !schUrl.trim()) return;

    const maxInc = schIncome.trim() ? Number(schIncome) : null;
    if (editingSchId) {
      const updated = scholarships.map((s) =>
        s.id === editingSchId
          ? {
              ...s,
              name: schName.trim(),
              department: schDept.trim(),
              providerType: schProvider,
              maxIncomeINR: maxInc,
              officialUrl: schUrl.trim(),
              verificationStatus: schStatus,
              summary: schSummary.trim() || s.summary,
            }
          : s
      );
      onUpdateScholarships(updated);
      notify('Scholarship updated.');
      setEditingSchId(null);
    } else {
      const newItem: Scholarship = {
        id: `custom-sch-${Date.now()}`,
        name: schName.trim(),
        department: schDept.trim(),
        providerType: schProvider,
        portalName: 'Official Portal',
        summary: schSummary.trim() || 'Added via Demo Admin Dashboard.',
        eligibleCategories: ['General', 'EWS', 'OBC - Category 1', 'OBC - Category 2A', 'SC', 'ST'] as StudentCategory[],
        maxIncomeINR: maxInc,
        incomeConditionText: maxInc
          ? `Up to ₹${maxInc.toLocaleString('en-IN')} per annum`
          : 'Needs Official Verification',
        educationLevels: ['Undergraduate (Engineering / Degree)'] as ScholarshipLevel[],
        meritRequirement: 'Needs Official Verification',
        minPercentageRequired: null,
        disabilityRequired: false,
        minDisabilityPercentage: null,
        domicileRequired: schProvider === 'Karnataka Government',
        domicileConditionText:
          schProvider === 'Karnataka Government'
            ? 'Karnataka domicile required'
            : 'Check official scheme guidelines',
        benefitsText: 'Needs Official Verification on official portal.',
        benefitsVerified: false,
        requiredDocuments: ['Aadhaar Card', 'Marks Card', 'Income Certificate'],
        deadlineText: 'Needs Official Verification',
        deadlineVerified: false,
        officialUrl: schUrl.trim(),
        verificationStatus: schStatus,
      };
      onUpdateScholarships([newItem, ...scholarships]);
      notify('New scholarship added.');
    }

    setSchName('');
    setSchDept('');
    setSchIncome('');
    setSchSummary('');
  };

  const loadScholarshipForEdit = (s: Scholarship) => {
    setEditingSchId(s.id);
    setSchName(s.name);
    setSchDept(s.department);
    setSchProvider(s.providerType);
    setSchIncome(s.maxIncomeINR !== null ? String(s.maxIncomeINR) : '');
    setSchUrl(s.officialUrl);
    setSchStatus(s.verificationStatus);
    setSchSummary(s.summary);
  };

  const toggleScholarshipVerification = (id: string) => {
    onUpdateScholarships(
      scholarships.map((s) =>
        s.id === id
          ? {
              ...s,
              verificationStatus:
                s.verificationStatus === 'verified_reference'
                  ? 'needs_verification'
                  : 'verified_reference',
            }
          : s
      )
    );
    notify('Scholarship verification status toggled.');
  };

  const handleAddCollege = (e: React.FormEvent) => {
    e.preventDefault();
    if (!colName.trim() || !colCity.trim()) return;
    const newCollege: College = {
      id: `custom-col-${Date.now()}`,
      name: colName.trim(),
      shortName: colName.trim().slice(0, 18),
      district: colDistrict,
      city: colCity.trim(),
      institutionType: colType,
      admissionRoute: colRoute,
      acceptsKcet: colRoute === 'KCET' || colRoute === 'KCET & COMEDK',
      acceptsComedk: colRoute === 'COMEDK' || colRoute === 'KCET & COMEDK',
      branches: ENGINEERING_BRANCHES.slice(0, 5),
      officialUrl: colUrl.trim(),
      admissionInfoNote: 'Added via Demo Admin Dashboard. Verify seat matrix on KEA/COMEDK.',
      isDemoRecord: true,
      verificationStatus: colStatus,
    };
    onUpdateColleges([newCollege, ...colleges]);
    setColName('');
    setColCity('');
    notify('College record added.');
  };

  const handleExamSelect = (id: EntranceExam['id']) => {
    setSelectedExamId(id);
    const found = exams.find((e) => e.id === id);
    if (found) {
      setExamDatesNote(found.importantDatesNote);
      setExamUrl(found.officialUrl);
      setExamStatus(found.verificationStatus);
    }
  };

  const handleSaveExam = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateExams(
      exams.map((ex) =>
        ex.id === selectedExamId
          ? {
              ...ex,
              importantDatesNote: examDatesNote.trim(),
              officialUrl: examUrl.trim(),
              verificationStatus: examStatus,
            }
          : ex
      )
    );
    notify(`Updated ${selectedExam.shortName} official information.`);
  };

  const handleAddAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle.trim() || !annSummary.trim()) return;
    const item: Announcement = {
      id: `ann-${Date.now()}`,
      title: annTitle.trim(),
      category: annCategory,
      summary: annSummary.trim(),
      dateNote: annDateNote.trim() || 'Needs Official Verification',
      officialUrl: annUrl.trim(),
      verificationStatus: annStatus,
    };
    onUpdateAnnouncements([item, ...announcements]);
    setAnnTitle('');
    setAnnSummary('');
    notify('Announcement published.');
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6 pb-10">
      {/* Mandatory Security Banner */}
      <div className="rounded-2xl border border-rose-200 bg-rose-50 p-5 text-rose-950">
        <div className="flex items-start gap-3">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-rose-700" />
          <div className="text-sm">
            <p className="font-bold text-rose-900">
              Demo Admin Dashboard — Security Notice
            </p>
            <p className="mt-1 text-xs leading-relaxed text-rose-900/90">
              This is a local browser-only demo admin interface stored in{' '}
              <code>localStorage</code>. In production, admin authentication, role-based access
              control (RBAC), and write operations <strong>must be secured through a backend</strong>{' '}
              (for example, Firebase Authentication + Firestore Security Rules / server API). Never
              embed admin passwords or secret API keys in frontend code.
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="flex items-center gap-2 text-2xl font-extrabold text-slate-900">
              <Settings className="h-6 w-6 text-navy-800" />
              Content & Verification Admin Portal (Demo)
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Add or update scholarships, colleges, entrance exam notices, official URLs, and
              verification statuses.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              onResetAllData();
              notify('All demo catalog data restored to defaults.');
            }}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Restore Default Data
          </button>
        </div>

        {statusMessage && (
          <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-900">
            <CheckCircle2 className="h-4 w-4 text-emerald-700" />
            {statusMessage}
          </div>
        )}

        <div className="mt-5 flex flex-wrap gap-2">
          {(['scholarships', 'colleges', 'exams', 'announcements'] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold capitalize transition ${
                tab === t
                  ? 'bg-navy-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Scholarships Tab */}
      {tab === 'scholarships' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <form
            onSubmit={handleSaveScholarship}
            className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
          >
            <h2 className="text-base font-bold text-slate-900">
              {editingSchId ? 'Edit Scholarship Record' : 'Add New Scholarship'}
            </h2>
            <input
              type="text"
              required
              value={schName}
              onChange={(e) => setSchName(e.target.value)}
              placeholder="Scholarship Name *"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              type="text"
              required
              value={schDept}
              onChange={(e) => setSchDept(e.target.value)}
              placeholder="Department / Provider *"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <select
                value={schProvider}
                onChange={(e) => setSchProvider(e.target.value as ScholarshipProviderType)}
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="Karnataka Government">Karnataka Government</option>
                <option value="Central Government">Central Government</option>
                <option value="AICTE (Central)">AICTE (Central)</option>
                <option value="Private / Institutional">Private / Institutional</option>
              </select>
              <input
                type="number"
                min={0}
                value={schIncome}
                onChange={(e) => setSchIncome(e.target.value)}
                placeholder="Income limit ₹ (optional)"
                className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <input
              type="url"
              required
              value={schUrl}
              onChange={(e) => setSchUrl(e.target.value)}
              placeholder="Official Application URL *"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <select
              value={schStatus}
              onChange={(e) => setSchStatus(e.target.value as VerificationStatus)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="needs_verification">Needs Official Verification</option>
              <option value="verified_reference">Verified Official Reference</option>
              <option value="demo_record">Demo Record</option>
            </select>
            <textarea
              rows={2}
              value={schSummary}
              onChange={(e) => setSchSummary(e.target.value)}
              placeholder="Short summary..."
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <div className="flex gap-2">
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
              >
                <Plus className="h-4 w-4" />
                {editingSchId ? 'Update Scholarship' : 'Add Scholarship'}
              </button>
              {editingSchId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingSchId(null);
                    setSchName('');
                    setSchDept('');
                    setSchIncome('');
                    setSchSummary('');
                  }}
                  className="rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold text-slate-600"
                >
                  Cancel Edit
                </button>
              )}
            </div>
          </form>

          <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="text-base font-bold text-slate-900">
              Manage Scholarships ({scholarships.length})
            </h2>
            <div className="max-h-[420px] space-y-2.5 overflow-y-auto pr-1">
              {scholarships.map((s) => (
                <div
                  key={s.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-bold text-slate-900">{s.name}</p>
                    <div className="flex shrink-0 gap-1.5">
                      <button
                        type="button"
                        onClick={() => loadScholarshipForEdit(s)}
                        className="inline-flex items-center gap-1 rounded-lg border border-slate-300 bg-white px-2 py-1 font-semibold text-slate-700 hover:bg-slate-100"
                      >
                        <Edit3 className="h-3 w-3" /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleScholarshipVerification(s.id)}
                        className="rounded-lg border border-slate-300 bg-white px-2 py-1 font-semibold text-navy-800 hover:bg-slate-100"
                      >
                        Toggle Status
                      </button>
                    </div>
                  </div>
                  <div className="mt-2">
                    <VerificationBadge status={s.verificationStatus} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Colleges Tab */}
      {tab === 'colleges' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <form
            onSubmit={handleAddCollege}
            className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
          >
            <h2 className="text-base font-bold text-slate-900">Add Engineering College</h2>
            <input
              type="text"
              required
              value={colName}
              onChange={(e) => setColName(e.target.value)}
              placeholder="College Full Name *"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <div className="grid gap-3 sm:grid-cols-2">
              <select
                value={colDistrict}
                onChange={(e) => setColDistrict(e.target.value)}
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                {KARNATAKA_DISTRICTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
              <input
                type="text"
                required
                value={colCity}
                onChange={(e) => setColCity(e.target.value)}
                placeholder="City / Town *"
                className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <select
                value={colType}
                onChange={(e) => setColType(e.target.value as InstitutionType)}
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="Government">Government</option>
                <option value="Aided">Aided</option>
                <option value="Private">Private</option>
              </select>
              <select
                value={colRoute}
                onChange={(e) => setColRoute(e.target.value as AdmissionRoute)}
                className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="KCET">KCET</option>
                <option value="COMEDK">COMEDK</option>
                <option value="KCET & COMEDK">KCET & COMEDK</option>
              </select>
            </div>
            <input
              type="url"
              required
              value={colUrl}
              onChange={(e) => setColUrl(e.target.value)}
              placeholder="Official Website URL *"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <select
              value={colStatus}
              onChange={(e) => setColStatus(e.target.value as VerificationStatus)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="needs_verification">Needs Official Verification</option>
              <option value="verified_reference">Verified Official Reference</option>
              <option value="demo_record">Demo Record</option>
            </select>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
            >
              <Plus className="h-4 w-4" /> Add College
            </button>
          </form>

          <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="text-base font-bold text-slate-900">
              College Verification Status ({colleges.length})
            </h2>
            <div className="max-h-[380px] space-y-2.5 overflow-y-auto pr-1">
              {colleges.map((c) => (
                <div
                  key={c.id}
                  className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-xs"
                >
                  <div>
                    <p className="font-bold text-slate-900">{c.name}</p>
                    <p className="text-slate-500">
                      {c.city}, {c.district} • {c.institutionType}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onUpdateColleges(
                        colleges.map((col) =>
                          col.id === c.id
                            ? {
                                ...col,
                                verificationStatus:
                                  col.verificationStatus === 'verified_reference'
                                    ? 'needs_verification'
                                    : 'verified_reference',
                              }
                            : col
                        )
                      );
                      notify('College verification status updated.');
                    }}
                    className="shrink-0 rounded-lg border border-slate-300 bg-white px-2.5 py-1 font-semibold text-navy-800"
                  >
                    {c.verificationStatus === 'verified_reference' ? 'Verified' : 'Mark Verified'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Exams Tab */}
      {tab === 'exams' && (
        <form
          onSubmit={handleSaveExam}
          className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
        >
          <h2 className="text-base font-bold text-slate-900">
            Update Entrance Exam Schedule Note & Official URL
          </h2>
          <div className="flex flex-wrap gap-2">
            {exams.map((ex) => (
              <button
                key={ex.id}
                type="button"
                onClick={() => handleExamSelect(ex.id)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold ${
                  selectedExamId === ex.id
                    ? 'bg-navy-900 text-white'
                    : 'bg-slate-100 text-slate-700'
                }`}
              >
                {ex.shortName}
              </button>
            ))}
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Important Dates / Notification Note
            </label>
            <textarea
              rows={3}
              value={examDatesNote}
              onChange={(e) => setExamDatesNote(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Official Website URL
              </label>
              <input
                type="url"
                value={examUrl}
                onChange={(e) => setExamUrl(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-slate-700">
                Verification Status
              </label>
              <select
                value={examStatus}
                onChange={(e) => setExamStatus(e.target.value as VerificationStatus)}
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
              >
                <option value="verified_reference">Verified Official Reference</option>
                <option value="needs_verification">Needs Official Verification</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="rounded-xl bg-emerald-700 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-800"
          >
            Save Exam Update
          </button>
        </form>
      )}

      {/* Announcements Tab */}
      {tab === 'announcements' && (
        <div className="grid gap-6 lg:grid-cols-2">
          <form
            onSubmit={handleAddAnnouncement}
            className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
          >
            <h2 className="text-base font-bold text-slate-900">Add Official Announcement</h2>
            <input
              type="text"
              required
              value={annTitle}
              onChange={(e) => setAnnTitle(e.target.value)}
              placeholder="Announcement Title *"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <select
              value={annCategory}
              onChange={(e) => setAnnCategory(e.target.value as Announcement['category'])}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="KCET / KEA">KCET / KEA</option>
              <option value="COMEDK">COMEDK</option>
              <option value="SSP Scholarship">SSP Scholarship</option>
              <option value="NSP / Central">NSP / Central</option>
              <option value="General">General</option>
            </select>
            <textarea
              rows={3}
              required
              value={annSummary}
              onChange={(e) => setAnnSummary(e.target.value)}
              placeholder="Announcement details..."
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              type="text"
              value={annDateNote}
              onChange={(e) => setAnnDateNote(e.target.value)}
              placeholder="Date / Verification Note"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              type="url"
              required
              value={annUrl}
              onChange={(e) => setAnnUrl(e.target.value)}
              placeholder="Official Link URL *"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
            <select
              value={annStatus}
              onChange={(e) => setAnnStatus(e.target.value as VerificationStatus)}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm"
            >
              <option value="needs_verification">Needs Official Verification</option>
              <option value="verified_reference">Verified Official Reference</option>
            </select>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-700 px-4 py-2 text-xs font-semibold text-white"
            >
              <Plus className="h-4 w-4" /> Publish Announcement
            </button>
          </form>

          <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="text-base font-bold text-slate-900">
              Active Announcements ({announcements.length})
            </h2>
            <div className="max-h-[380px] space-y-2.5 overflow-y-auto pr-1">
              {announcements.map((a) => (
                <div
                  key={a.id}
                  className="rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-xs"
                >
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-bold text-slate-900">{a.title}</p>
                    <button
                      type="button"
                      onClick={() =>
                        onUpdateAnnouncements(announcements.filter((item) => item.id !== a.id))
                      }
                      className="text-rose-600 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                  <div className="mt-1.5">
                    <VerificationBadge status={a.verificationStatus} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
