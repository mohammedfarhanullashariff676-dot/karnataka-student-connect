import React from 'react';
import { ShieldAlert } from 'lucide-react';

interface DisclaimerBannerProps {
  title?: string;
  message?: string;
  compact?: boolean;
}

export const DisclaimerBanner: React.FC<DisclaimerBannerProps> = ({
  title = 'Important Accuracy & Non-Guarantee Notice',
  message = 'Karnataka Student Connect uses transparent, rule-based checks for guidance only. Passing an eligibility check here does NOT guarantee admission, seat allotment, or scholarship approval. Always verify current-year dates, income ceilings, cutoffs, and official circulars on KEA, COMEDK, SSP, and NSP portals.',
  compact = false,
}) => {
  return (
    <div
      className={`rounded-xl border border-amber-200 bg-amber-50/80 text-amber-950 ${
        compact ? 'px-4 py-3' : 'p-4 sm:p-5'
      }`}
    >
      <div className="flex items-start gap-3">
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700" />
        <div className="text-sm leading-relaxed">
          <p className="font-semibold text-amber-900">{title}</p>
          <p className="mt-1 text-amber-900/90">{message}</p>
        </div>
      </div>
    </div>
  );
};
