import React, { useState } from 'react';
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  HelpCircle,
  XCircle,
} from 'lucide-react';
import { EligibilityResult } from '../types';
import { VerificationBadge } from './VerificationBadge';

interface EligibilityOutcomeCardProps {
  result: EligibilityResult;
  onEditProfile?: () => void;
}

export const EligibilityOutcomeCard: React.FC<EligibilityOutcomeCardProps> = ({
  result,
  onEditProfile,
}) => {
  const [expanded, setExpanded] = useState(true);

  const outcomeBadge = {
    eligible: {
      label: 'Eligible',
      classes: 'bg-emerald-50 text-emerald-800 ring-emerald-600/25',
      border: 'border-emerald-200',
      icon: <CheckCircle2 className="h-4 w-4 text-emerald-700" />,
    },
    potential: {
      label: 'Potentially Eligible — More Info Needed',
      classes: 'bg-amber-50 text-amber-800 ring-amber-600/25',
      border: 'border-amber-200',
      icon: <HelpCircle className="h-4 w-4 text-amber-600" />,
    },
    not_eligible: {
      label: 'Not Eligible',
      classes: 'bg-rose-50 text-rose-800 ring-rose-600/25',
      border: 'border-rose-200',
      icon: <XCircle className="h-4 w-4 text-rose-600" />,
    },
  }[result.outcome];

  return (
    <div
      className={`rounded-xl border bg-white p-5 shadow-sm transition-shadow hover:shadow-md ${outcomeBadge.border}`}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ring-1 ring-inset ${outcomeBadge.classes}`}
            >
              {outcomeBadge.icon}
              {outcomeBadge.label}
            </span>
            <VerificationBadge status={result.verificationStatus} />
          </div>
          <h3 className="text-base font-bold text-slate-900">{result.itemTitle}</h3>
          <p className="text-xs font-medium text-slate-500">{result.itemSubtitle}</p>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href={result.officialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-navy-900 transition hover:bg-slate-100"
          >
            Official Portal
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
            aria-expanded={expanded}
          >
            {expanded ? 'Hide Rules' : 'View Rules'}
            {expanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      <p className="mt-3 rounded-lg bg-slate-50 px-3.5 py-2.5 text-sm text-slate-700">
        {result.summaryReason}
      </p>

      {expanded && (
        <div className="mt-4 space-y-2 border-t border-slate-100 pt-3">
          <p className="text-xs font-semibold tracking-wide text-slate-500 uppercase">
            Exact Rule-Based Conditions Checked
          </p>
          <ul className="space-y-2">
            {result.checks.map((check) => (
              <li
                key={check.label}
                className="flex items-start gap-2.5 rounded-lg border border-slate-100 bg-slate-50/60 px-3 py-2 text-xs"
              >
                {check.status === 'pass' && (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                )}
                {check.status === 'fail' && (
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-600" />
                )}
                {check.status === 'unknown' && (
                  <HelpCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                )}
                <div>
                  <span className="font-semibold text-slate-800">{check.label}: </span>
                  <span className="text-slate-600">{check.detail}</span>
                </div>
              </li>
            ))}
          </ul>

          {result.outcome === 'potential' && onEditProfile && (
            <button
              type="button"
              onClick={onEditProfile}
              className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-navy-800 underline underline-offset-2 hover:text-emerald-700"
            >
              Complete missing profile fields to resolve eligibility
            </button>
          )}
        </div>
      )}
    </div>
  );
};
