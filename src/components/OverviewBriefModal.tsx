import { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import { ACQUISITION_CRITERIA, BRAND_ENTITIES } from '../data/perduraData';

interface OverviewBriefModalProps {
  open: boolean;
  onClose: () => void;
}

export function OverviewBriefModal({ open, onClose }: OverviewBriefModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="brief-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#192736]/65 backdrop-blur-xs p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-white border border-[#D8D1C5] border-t-4 border-t-[#9E6330] rounded-sm p-6 sm:p-10 max-h-[90vh] overflow-y-auto text-[#192736]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-6 mb-6 border-b border-[#ECE7DC]">
          <div className="flex items-center gap-4">
            <img
              src="/assets/aistudio/perdura_shaded_logo_option3_transparent_806c9d0b.png"
              alt="Perdura Capital copper mark"
              className="h-12 w-auto object-contain shrink-0"
              referrerPolicy="no-referrer"
            />
            <div>
              <p className="text-xs font-semibold tracking-widest uppercase text-[#9E6330] mb-1">
                Institutional Overview Brief
              </p>
              <h2 id="brief-modal-title" className="font-editorial text-3xl font-semibold">
                Perdura Capital · Perdura Group
              </h2>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0 no-print">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#FAF8F4] bg-[#2A3B4C] hover:bg-[#9E6330] transition-colors rounded-sm cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              aria-label="Close institutional brief"
              onClick={onClose}
              className="w-9 h-9 inline-flex items-center justify-center border border-[#D8D1C5] hover:border-[#2A3B4C] rounded-sm cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="space-y-8 text-sm leading-relaxed text-[#4A5568]">
          <div>
            <h3 className="font-editorial text-xl font-semibold text-[#192736] mb-2">
              Mandate &amp; Permanent Capital Philosophy
            </h3>
            <p>
              Perdura Capital (from the Latin <em>perdurare</em>, &ldquo;to endure&rdquo;) acquires
              and stewards essential mid-market operating businesses with a permanent ownership
              mandate. Free from fixed private equity exit timelines, we compound capital over
              decades alongside founders, management teams, and institutional partners.
            </p>
          </div>

          <div>
            <h3 className="font-editorial text-xl font-semibold text-[#192736] mb-3">
              Target Acquisition Profile
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ACQUISITION_CRITERIA.map((item) => (
                <div
                  key={item.index}
                  className="p-3.5 bg-[#F4F1EA] border border-[#D8D1C5] rounded-sm"
                >
                  <div className="text-xs font-semibold text-[#192736]">
                    {item.index}. {item.title}
                  </div>
                  <p className="text-xs text-[#4A5568] mt-1">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="font-editorial text-xl font-semibold text-[#192736] mb-3">
              Integrated Group Architecture
            </h3>
            <div className="divide-y divide-[#ECE7DC] border-t border-b border-[#ECE7DC]">
              {BRAND_ENTITIES.map((entity) => (
                <div
                  key={entity.index}
                  className="py-2.5 flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4"
                >
                  <span className="font-semibold text-[#192736] sm:w-52 shrink-0">
                    {entity.name}
                  </span>
                  <span className="text-xs text-[#4A5568]">{entity.description}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 text-xs text-[#526071] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span>Managing Partner: Craig Swimmer · perduracapital.com</span>
            <span>AI Advisory: app.perduracapital.ai · CFO Services: perduracfo.com</span>
          </div>
        </div>
      </div>
    </div>
  );
}
