import React from 'react';
import { AlertTriangle, CheckCircle2, Info } from 'lucide-react';
import { VerificationStatus } from '../types';

interface VerificationBadgeProps {
  status: VerificationStatus;
  isDemoRecord?: boolean;
}

export const VerificationBadge: React.FC<VerificationBadgeProps> = ({
  status,
  isDemoRecord = false,
}) => {
  return (
    <div className="inline-flex flex-wrap items-center gap-1.5">
      {status === 'verified_reference' && (
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-800 ring-1 ring-inset ring-emerald-600/20">
          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-700" />
          Verified Official Reference
        </span>
      )}
      {status === 'needs_verification' && (
        <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2.5 py-0.5 text-xs font-medium text-amber-800 ring-1 ring-inset ring-amber-600/25">
          <AlertTriangle className="h-3.5 w-3.5 text-amber-600" />
          Needs Official Verification
        </span>
      )}
      {status === 'demo_record' && (
        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 ring-1 ring-inset ring-slate-300">
          <Info className="h-3.5 w-3.5 text-slate-600" />
          Demo Record
        </span>
      )}
      {isDemoRecord && status !== 'demo_record' && (
        <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700 ring-1 ring-inset ring-slate-300">
          <Info className="h-3.5 w-3.5 text-slate-500" />
          Demo Directory Entry
        </span>
      )}
    </div>
  );
};
