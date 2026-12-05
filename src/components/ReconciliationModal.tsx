import { X } from 'lucide-react';
import { RECONCILIATION_ITEMS } from '../data/slides';

interface ReconciliationModalProps {
  open: boolean;
  onClose: () => void;
}

export function ReconciliationModal({ open, onClose }: ReconciliationModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reconciliation-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-xl border border-white/15 bg-[#0b192c] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div>
            <p className="text-xs font-medium tracking-wider text-teal-400">
              Deck Merge Audit · 01–15
            </p>
            <h2
              id="reconciliation-title"
              className="font-display text-lg font-semibold text-white mt-0.5"
            >
              Key Refinements &amp; Reconciliations Made
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close reconciliation notes"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-slate-300 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[70vh] overflow-y-auto divide-y divide-white/10 px-6 py-2">
          {RECONCILIATION_ITEMS.map((item) => (
            <div key={item.id} className="py-4 flex gap-4">
              <span className="font-mono-tabular text-sm font-semibold text-teal-400 shrink-0 pt-0.5">
                0{item.id}.
              </span>
              <div className="space-y-1">
                <h3 className="font-display text-sm font-semibold text-white">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  {item.summary}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-white/10 bg-[#081322] px-6 py-3.5">
          <span className="text-xs text-slate-400">
            Merged Deck 1 operational depth with Deck 2 commercial scale
          </span>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-teal-400 px-4 py-2 text-xs font-semibold text-[#06101c] transition-colors hover:bg-teal-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-300 whitespace-nowrap shrink-0"
          >
            Back to Deck
          </button>
        </div>
      </div>
    </div>
  );
}
