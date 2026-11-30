import React, { useState } from 'react';
import { CheckSquare, FileCheck2, Info, Square } from 'lucide-react';
import { DOCUMENT_CHECKLIST_ITEMS } from '../data/documents';

interface DocumentChecklistPageProps {
  completedDocumentIds: string[];
  onToggleDocument: (docId: string) => void;
}

export const DocumentChecklistPage: React.FC<DocumentChecklistPageProps> = ({
  completedDocumentIds,
  onToggleDocument,
}) => {
  const [routeFilter, setRouteFilter] = useState<string>('All');

  const routes = ['All', 'KCET', 'COMEDK', 'DCET', 'PGCET', 'SSP', 'NSP'];

  const filteredDocs = DOCUMENT_CHECKLIST_ITEMS.filter(
    (doc) =>
      routeFilter === 'All' ||
      doc.applicableRoutes.some((r) => r.toLowerCase().includes(routeFilter.toLowerCase()))
  );

  const doneCount = DOCUMENT_CHECKLIST_ITEMS.filter((d) =>
    completedDocumentIds.includes(d.id)
  ).length;

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-10">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="flex items-center gap-2 text-2xl font-extrabold text-slate-900">
              <FileCheck2 className="h-6 w-6 text-emerald-700" />
              Karnataka Admissions & Scholarship Document Checklist
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Track essential documents ready for KEA, COMEDK, SSP, and NSP applications.
            </p>
          </div>

          <div className="rounded-xl bg-emerald-50 px-4 py-2 text-right">
            <p className="text-xs font-medium text-emerald-800">Checklist Progress</p>
            <p className="text-lg font-extrabold text-emerald-900">
              {doneCount} / {DOCUMENT_CHECKLIST_ITEMS.length} Ready
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-blue-200 bg-blue-50/70 p-3.5 text-xs text-blue-950">
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
          <span>
            <strong>Requirements differ by scheme & admission route:</strong> For example, a 7-year
            Karnataka Study Certificate is mandatory for KCET Clause A government seats, whereas
            COMEDK UGET All-India seats do not require Karnataka domicile. SSP/NSP scholarships
            additionally require an NPCI/Aadhaar-seeded bank account.
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {routes.map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => setRouteFilter(r)}
              className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition ${
                routeFilter === r
                  ? 'bg-navy-900 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {r === 'All' ? 'All Routes' : r}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {filteredDocs.map((doc) => {
          const isChecked = completedDocumentIds.includes(doc.id);
          return (
            <div
              key={doc.id}
              onClick={() => onToggleDocument(doc.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onToggleDocument(doc.id);
                }
              }}
              className={`cursor-pointer rounded-2xl border p-4 transition ${
                isChecked
                  ? 'border-emerald-300 bg-emerald-50/50'
                  : 'border-slate-200 bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5 shrink-0">
                  {isChecked ? (
                    <CheckSquare className="h-5 w-5 text-emerald-700" />
                  ) : (
                    <Square className="h-5 w-5 text-slate-400" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2
                      className={`text-sm font-bold ${
                        isChecked ? 'text-emerald-950 line-through' : 'text-slate-900'
                      }`}
                    >
                      {doc.name}
                    </h2>
                    <div className="flex flex-wrap gap-1">
                      {doc.applicableRoutes.map((route) => (
                        <span
                          key={route}
                          className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700"
                        >
                          {route}
                        </span>
                      ))}
                    </div>
                  </div>
                  <p className="mt-1 text-xs text-slate-600">{doc.description}</p>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-500">
                    <span>
                      <strong>Issued by:</strong> {doc.issuingAuthority}
                    </span>
                    <span>
                      <strong>Note:</strong> {doc.mandatoryNote}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
