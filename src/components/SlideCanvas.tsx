import { useState } from 'react';
import { Check, Pencil } from 'lucide-react';
import {
  DeckMetadata,
  FOUNDER_GATE_ITEMS,
  SlideDefinition,
} from '../data/slides';

interface SlideCanvasProps {
  slide: SlideDefinition;
  metadata: DeckMetadata;
  onUpdateMetadata: (next: DeckMetadata) => void;
  approvedGates: Record<string, boolean>;
  onToggleGate: (id: string) => void;
  isFullscreen?: boolean;
  isPrintMode?: boolean;
}

export function SlideCanvas({
  slide,
  metadata,
  onUpdateMetadata,
  approvedGates,
  onToggleGate,
  isFullscreen = false,
  isPrintMode = false,
}: SlideCanvasProps) {
  // Interactive state for Slide 4 sensitivity model
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  // Interactive state for Slide 8 club payout calculator
  const [clubTickets, setClubTickets] = useState<number>(20);
  // Interactive editing state for Slide 1 metadata
  const [editingMeta, setEditingMeta] = useState<boolean>(false);

  const effectiveTicketPrice = Math.round(5000 * (1 - discountPercent / 100));
  const seatsNeededFor25L =
    effectiveTicketPrice > 0 ? Math.ceil(2500000 / effectiveTicketPrice) : 0;
  const revenueAt500SeatsLakhs = ((500 * effectiveTicketPrice) / 100000).toFixed(2);
  const profitAt500SeatsLakhs = (
    (500 * effectiveTicketPrice - 1500000) /
    100000
  ).toFixed(2);

  // Slide 8 marginal calculation (₹400 / ₹500 / ₹600 tiers)
  const tier1Tickets = Math.min(clubTickets, 10);
  const tier2Tickets = Math.max(0, Math.min(clubTickets, 25) - 10);
  const tier3Tickets = Math.max(0, clubTickets - 25);
  const clubPayout =
    tier1Tickets * 400 + tier2Tickets * 500 + tier3Tickets * 600;
  const est250SeatsPayoutLakhs = (
    ((clubPayout / clubTickets) * 250) /
    100000
  ).toFixed(2);

  const approvedCount = FOUNDER_GATE_ITEMS.filter(
    (item) => approvedGates[item.id]
  ).length;

  const renderSlideHeader = () => {
    if (slide.id === 1) return null;
    return (
      <div className="border-b border-white/10 pb-4 mb-5">
        <div className="flex items-center justify-between gap-4 text-xs text-teal-400 font-medium tracking-wide">
          <span>
            {slide.numberLabel}. {slide.chapterLabel}
          </span>
          <span className="font-mono-tabular text-slate-400">
            Slide {slide.numberLabel} of 15
          </span>
        </div>
        <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1.5 text-balance">
          {slide.title}
        </h2>
        <p className="text-sm sm:text-base text-slate-300 mt-1.5 max-w-4xl leading-relaxed">
          {slide.subhead}
        </p>
      </div>
    );
  };

  const renderSlideBody = () => {
    switch (slide.id) {
      case 1:
        return (
          <div className="flex flex-col justify-between h-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start pt-2">
              <div className="lg:col-span-7 space-y-5">
                <p className="text-xs font-medium tracking-wider text-teal-400">
                  Executive Flagship Strategy · Bengaluru
                </p>
                <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08] text-balance">
                  The AI Advantage
                </h1>
                <p className="text-base sm:text-lg text-slate-200 font-medium leading-relaxed max-w-2xl">
                  Two-day practical AI bootcamp · Hackathon · Networking · After-party
                </p>
                <p className="font-display text-lg sm:text-xl italic text-teal-300/95 pt-1">
                  Learn AI. Apply it. Build practical skills for work and careers.
                </p>

                <div className="pt-4 border-t border-white/10">
                  {editingMeta && !isPrintMode ? (
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <label className="block">
                        <span className="text-xs text-slate-400 block mb-1">
                          Company name
                        </span>
                        <input
                          type="text"
                          value={metadata.companyName}
                          onChange={(e) =>
                            onUpdateMetadata({
                              ...metadata,
                              companyName: e.target.value,
                            })
                          }
                          className="w-full rounded-lg border border-white/15 bg-[#060f1c] px-3 py-2 text-xs text-white focus:border-teal-400 focus:outline-none"
                        />
                      </label>
                      <label className="block">
                        <span className="text-xs text-slate-400 block mb-1">
                          Instructor name
                        </span>
                        <input
                          type="text"
                          value={metadata.instructorName}
                          onChange={(e) =>
                            onUpdateMetadata({
                              ...metadata,
                              instructorName: e.target.value,
                            })
                          }
                          className="w-full rounded-lg border border-white/15 bg-[#060f1c] px-3 py-2 text-xs text-white focus:border-teal-400 focus:outline-none"
                        />
                      </label>
                      <label className="block">
                        <span className="text-xs text-slate-400 block mb-1">
                          Event dates / venue
                        </span>
                        <input
                          type="text"
                          value={metadata.eventDatesVenue}
                          onChange={(e) =>
                            onUpdateMetadata({
                              ...metadata,
                              eventDatesVenue: e.target.value,
                            })
                          }
                          className="w-full rounded-lg border border-white/15 bg-[#060f1c] px-3 py-2 text-xs text-white focus:border-teal-400 focus:outline-none"
                        />
                      </label>
                      <div className="sm:col-span-3 flex justify-end">
                        <button
                          type="button"
                          onClick={() => setEditingMeta(false)}
                          className="rounded-lg bg-teal-400 px-3.5 py-1.5 text-xs font-semibold text-[#06101c] hover:bg-teal-300 transition-colors"
                        >
                          Done editing
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm text-slate-300">
                        <span className="font-medium text-white">
                          {metadata.companyName}
                        </span>
                        <span className="text-slate-500" aria-hidden="true">
                          ·
                        </span>
                        <span>{metadata.instructorName}</span>
                        <span className="text-slate-500" aria-hidden="true">
                          ·
                        </span>
                        <span>{metadata.eventDatesVenue}</span>
                      </div>
                      {!isPrintMode && !isFullscreen && (
                        <button
                          type="button"
                          onClick={() => setEditingMeta(true)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-teal-400/50 hover:text-white transition-colors whitespace-nowrap shrink-0"
                        >
                          <Pencil className="h-3 w-3 text-teal-400" />
                          Edit Details
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>

              <div className="lg:col-span-5 border border-white/10 rounded-xl bg-[#081322]/90 divide-y divide-white/10">
                <div className="p-5">
                  <p className="text-xs font-medium text-slate-400">
                    Gross Sales Target
                  </p>
                  <p className="font-display font-mono-tabular text-3xl font-bold text-teal-400 mt-1">
                    ₹25 lakh
                  </p>
                  <p className="text-xs text-slate-300 mt-1 tabular-nums">
                    500 paid seats @ ₹5,000 full-price ticket
                  </p>
                </div>
                <div className="p-5">
                  <p className="text-xs font-medium text-slate-400">
                    Target Net Profit
                  </p>
                  <p className="font-display font-mono-tabular text-3xl font-bold text-white mt-1">
                    ₹10 lakh
                  </p>
                  <p className="text-xs text-slate-300 mt-1 tabular-nums">
                    40% margin before unbudgeted tax effects (₹15L cost cap)
                  </p>
                </div>
                <div className="p-5">
                  <p className="text-xs font-medium text-slate-400">
                    Acquisition Architecture
                  </p>
                  <p className="font-display text-xl font-bold text-white mt-1">
                    Two Parallel Channels
                  </p>
                  <p className="text-xs text-slate-300 mt-1">
                    College club partnerships (250 seats) + corporate outreach (250 seats)
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-xl border border-white/10 bg-[#081322]/80 p-6 space-y-3">
                <div className="flex items-baseline justify-between border-b border-white/10 pb-3">
                  <h3 className="font-display text-lg font-bold text-teal-400">
                    Students
                  </h3>
                  <span className="font-mono-tabular text-xs text-slate-400">
                    250 target seats
                  </span>
                </div>
                <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                  AI hackathon, ₹1L prize pool, hands-on learning, career projects, and after-party.
                </p>
                <p className="text-xs text-slate-400 pt-1">
                  Primary hook: Tangible portfolio projects and competitive team prize access.
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#081322]/80 p-6 space-y-3">
                <div className="flex items-baseline justify-between border-b border-white/10 pb-3">
                  <h3 className="font-display text-lg font-bold text-teal-400">
                    Corporate &amp; Professionals
                  </h3>
                  <span className="font-mono-tabular text-xs text-slate-400">
                    250 target seats
                  </span>
                </div>
                <p className="text-sm sm:text-base text-slate-100 leading-relaxed">
                  Practical AI workflows, peer networking, business productivity, and after-party.
                </p>
                <p className="text-xs text-slate-400 pt-1">
                  Primary hook: Immediate workplace ROI and curated Bengaluru peer network.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2 border-t border-white/10">
              <div className="space-y-1.5">
                <h4 className="font-display text-sm font-semibold text-white">
                  Credibility &amp; Instructor Authority
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Leverage founder’s verified teaching experience and live practical demos; verify all credentials before promotion.
                </p>
              </div>
              <div className="space-y-1.5">
                <h4 className="font-display text-sm font-semibold text-white">
                  Pre-Launch Proof of Value
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Publish final curriculum, hackathon prize rules, and event agenda prior to launch.
                </p>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-xl border border-white/10 bg-[#081322]/80 p-5 space-y-2.5">
                <p className="font-mono-tabular text-xs font-medium text-teal-400">
                  Day 1 · Foundations
                </p>
                <h3 className="font-display text-lg font-bold text-white">
                  Core Fluency &amp; Hackathon Briefing
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Generative AI, prompting, tool selection, responsible use, and hackathon team/problem briefing.
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#081322]/80 p-5 space-y-2.5">
                <p className="font-mono-tabular text-xs font-medium text-teal-400">
                  Day 2 · Application
                </p>
                <h3 className="font-display text-lg font-bold text-white">
                  Automation, Live Build &amp; After-Party
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Workflow automation, real-world use cases, live hackathon build/demos, judging, and evening networking after-party.
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#081322]/60 overflow-hidden">
              <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-white/10">
                <div className="p-5 space-y-2">
                  <h4 className="font-display text-sm font-semibold text-teal-400">
                    Student Outcomes
                  </h4>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    Career readiness, portfolio project ideas, competitive hackathon experience, and practical AI literacy.
                  </p>
                </div>
                <div className="p-5 space-y-2">
                  <h4 className="font-display text-sm font-semibold text-teal-400">
                    Professional Outcomes
                  </h4>
                  <p className="text-sm text-slate-200 leading-relaxed">
                    Immediate productivity gains, research acceleration, repeatable business workflows, and peer connections.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="rounded-xl border border-white/10 bg-[#081322]/80 p-5">
                <p className="text-xs text-slate-400">Gross Ticket Sales</p>
                <p className="font-display font-mono-tabular text-3xl font-bold text-teal-400 mt-1">
                  ₹25 lakh
                </p>
                <p className="text-xs text-slate-300 mt-1 tabular-nums">
                  500 seats × ₹5,000
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#081322]/80 p-5">
                <p className="text-xs text-slate-400">Max Cost Envelope</p>
                <p className="font-display font-mono-tabular text-3xl font-bold text-white mt-1">
                  ₹15 lakh
                </p>
                <p className="text-xs text-slate-300 mt-1">
                  Assuming gross sales = recognised revenue
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#081322]/80 p-5">
                <p className="text-xs text-slate-400">Target Profit Margin</p>
                <p className="font-display font-mono-tabular text-3xl font-bold text-teal-400 mt-1">
                  40% (₹10L)
                </p>
                <p className="text-xs text-slate-300 mt-1">
                  Before any unbudgeted tax effects
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#081322]/70 p-5 space-y-2">
              <h3 className="font-display text-sm font-semibold text-white">
                Pricing Guardrail
              </h3>
              <p className="text-sm text-slate-200 leading-relaxed">
                Baseline assumes 500 full-price paid registrations; any student/group discounts must be offset by higher seat targets or absorbed within partner commission caps.
              </p>
            </div>

            {!isPrintMode && (
              <div className="rounded-xl border border-teal-400/25 bg-[#091a2d] p-5 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h4 className="font-display text-sm font-semibold text-teal-400">
                      Discount &amp; Margin Sensitivity Check
                    </h4>
                    <p className="text-xs text-slate-300 mt-0.5">
                      Simulate average ticket discount to verify required seats to preserve ₹25L gross sales.
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <label
                      htmlFor="discount-slider"
                      className="text-xs font-medium text-slate-300 whitespace-nowrap"
                    >
                      Avg. Discount: <span className="font-mono-tabular text-teal-400">{discountPercent}%</span>
                    </label>
                    <input
                      id="discount-slider"
                      type="range"
                      min={0}
                      max={30}
                      step={5}
                      value={discountPercent}
                      onChange={(e) => setDiscountPercent(Number(e.target.value))}
                      className="w-32 accent-teal-400 cursor-pointer"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 border-t border-white/10 text-xs">
                  <div>
                    <span className="text-slate-400 block">Effective Ticket</span>
                    <span className="font-mono-tabular text-sm font-semibold text-white mt-0.5 block">
                      ₹{effectiveTicketPrice.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Seats for ₹25L Target</span>
                    <span className="font-mono-tabular text-sm font-semibold text-teal-400 mt-0.5 block">
                      {seatsNeededFor25L} seats
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Revenue @ 500 Seats</span>
                    <span className="font-mono-tabular text-sm font-semibold text-white mt-0.5 block">
                      ₹{revenueAt500SeatsLakhs}L
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Net Profit @ 500 Seats</span>
                    <span
                      className={`font-mono-tabular text-sm font-semibold mt-0.5 block ${
                        Number(profitAt500SeatsLakhs) >= 10
                          ? 'text-teal-400'
                          : 'text-amber-300'
                      }`}
                    >
                      ₹{profitAt500SeatsLakhs}L
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        );

      case 5: {
        const allocations = [
          {
            amount: '₹5.0L',
            share: 33.3,
            label: 'Venue & Technical Infrastructure',
            detail: 'Venue, AV, Wi-Fi, seating, and event logistics',
          },
          {
            amount: '₹4.0L',
            share: 26.7,
            label: 'Hospitality & Networking',
            detail: 'Food, catering, and networking after-party',
          },
          {
            amount: '₹3.0L',
            share: 20.0,
            label: 'Incentives & Prize Pool',
            detail: 'Hackathon prize pool (₹1.0L) + college club commissions (₹2.0L)',
          },
          {
            amount: '₹3.0L',
            share: 20.0,
            label: 'Growth, Ops & Contingency',
            detail: 'Marketing (₹0.75L), staffing & support (₹0.75L), payment fees & contingency (₹1.5L)',
          },
        ];

        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span>₹15.0L Cost Allocation Breakdown</span>
                <span className="font-mono-tabular text-teal-400">100% Cap</span>
              </div>
              <div className="flex h-3 w-full overflow-hidden rounded-full bg-white/10">
                <div className="bg-teal-400 h-full" style={{ width: '33.3%' }} title="Venue & Infra: ₹5.0L" />
                <div className="bg-teal-500/80 h-full border-l border-[#060f1c]" style={{ width: '26.7%' }} title="Food & After-party: ₹4.0L" />
                <div className="bg-sky-400/80 h-full border-l border-[#060f1c]" style={{ width: '20%' }} title="Prizes & Commissions: ₹3.0L" />
                <div className="bg-slate-400/70 h-full border-l border-[#060f1c]" style={{ width: '20%' }} title="Marketing, Staffing & Contingency: ₹3.0L" />
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#081322]/80 divide-y divide-white/10">
              {allocations.map((row) => (
                <div
                  key={row.label}
                  className="grid grid-cols-12 items-center gap-4 px-5 py-4"
                >
                  <div className="col-span-3 sm:col-span-2">
                    <span className="font-display font-mono-tabular text-xl sm:text-2xl font-bold text-teal-400">
                      {row.amount}
                    </span>
                    <span className="font-mono-tabular text-xs text-slate-400 block">
                      {row.share.toFixed(1)}%
                    </span>
                  </div>
                  <div className="col-span-9 sm:col-span-10 space-y-0.5">
                    <h3 className="font-display text-sm font-semibold text-white">
                      {row.label}
                    </h3>
                    <p className="text-sm text-slate-300">{row.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      }

      case 6:
        return (
          <div className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span>500 Total Seats · ₹25 Lakh Gross Target</span>
                <span className="font-mono-tabular text-teal-400">50% Student / 50% Corporate</span>
              </div>
              <div className="flex h-4 w-full overflow-hidden rounded-lg bg-white/10">
                <div
                  className="bg-teal-400 flex items-center justify-center px-3 text-[11px] font-semibold text-[#06101c]"
                  style={{ width: '50%' }}
                >
                  250 Students (₹12.5L)
                </div>
                <div
                  className="bg-sky-400/90 flex items-center justify-center px-3 text-[11px] font-semibold text-[#06101c] border-l border-[#060f1c]"
                  style={{ width: '50%' }}
                >
                  250 Corporate (₹12.5L)
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-xl border border-white/10 bg-[#081322]/80 p-6 space-y-3">
                <div className="flex items-baseline justify-between border-b border-white/10 pb-3">
                  <h3 className="font-display text-lg font-bold text-white">
                    250 Students
                  </h3>
                  <span className="font-mono-tabular text-lg font-bold text-teal-400">
                    ₹12.5 lakh
                  </span>
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">
                  13–15 active college clubs/partners averaging ~18–20 paid registrations each
                </p>
                <p className="text-xs text-slate-400 tabular-nums">
                  Est. commission payout: ~₹1.13L at 20 seats/club (within ₹2.0L cap)
                </p>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#081322]/80 p-6 space-y-3">
                <div className="flex items-baseline justify-between border-b border-white/10 pb-3">
                  <h3 className="font-display text-lg font-bold text-white">
                    250 Corporate &amp; Professionals
                  </h3>
                  <span className="font-mono-tabular text-lg font-bold text-teal-400">
                    ₹12.5 lakh
                  </span>
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Existing 100-lead warm pool supplemented by expanded outbound corporate group bookings, coworking partners, and referrals
                </p>
                <p className="text-xs text-slate-400 tabular-nums">
                  Target mix: 50 converted corporate accounts × 5 team seats
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#081322]/60 p-5">
              <h4 className="font-display text-sm font-semibold text-teal-400">
                Execution Principle
              </h4>
              <p className="text-sm text-slate-200 mt-1">
                Run student and corporate pipelines in parallel from Day 1 with daily conversion tracking.
              </p>
            </div>
          </div>
        );

      case 7:
        return (
          <div className="space-y-5">
            <div className="rounded-xl border border-white/10 bg-[#081322]/80 p-5">
              <h3 className="font-display text-sm font-semibold text-teal-400 mb-3">
                Priority Bengaluru Campuses
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 text-sm font-medium text-white">
                {[
                  'IIM Bangalore',
                  'PES',
                  'RVCE',
                  'BMSCE',
                  'Ramaiah',
                  'CMRIT',
                  'New Horizon',
                  'REVA',
                  'Cambridge',
                ].map((campus) => (
                  <div
                    key={campus}
                    className="rounded-lg border border-white/10 bg-[#0b192c] px-3.5 py-2.5 text-center"
                  >
                    {campus}
                  </div>
                ))}
              </div>
              <p className="text-xs text-slate-400 mt-3">
                Plus additional tier-1 Bengaluru technology and management campuses via student chapters.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-xl border border-white/10 bg-[#081322]/80 p-5 space-y-2">
                <h4 className="font-display text-sm font-semibold text-white">
                  Target Gatekeepers
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed">
                  CSE/AI department heads, TPOs, GDG on Campus, IEEE, ACM, and E-Cell leads.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#081322]/80 p-5 space-y-2">
                <h4 className="font-display text-sm font-semibold text-white">
                  Club Pitch
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Hackathon participation, ₹1L prize pool access, and tiered club revenue share.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#081322]/80 p-5 space-y-2">
                <h4 className="font-display text-sm font-semibold text-white">
                  Enablement &amp; Activation
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Provide unique referral codes, posters, demo videos, and registration links; run campus briefings and weekly check-ins.
                </p>
              </div>
            </div>
          </div>
        );

      case 8:
        return (
          <div className="space-y-5">
            <div className="rounded-xl border border-white/10 bg-[#081322]/80 overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-xs text-slate-400">
                    <th className="py-3 px-5 font-medium">Marginal Ticket Tier</th>
                    <th className="py-3 px-5 font-medium">Payout / Ticket</th>
                    <th className="py-3 px-5 font-medium hidden sm:table-cell">Strategic Rationale</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-sm">
                  <tr>
                    <td className="py-3.5 px-5 font-mono-tabular font-semibold text-white">
                      1–10 tickets
                    </td>
                    <td className="py-3.5 px-5 font-mono-tabular font-bold text-teal-400">
                      ₹400
                    </td>
                    <td className="py-3.5 px-5 text-slate-300 hidden sm:table-cell">
                      Baseline activation per eligible paid registration
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-5 font-mono-tabular font-semibold text-white">
                      11–25 tickets
                    </td>
                    <td className="py-3.5 px-5 font-mono-tabular font-bold text-teal-400">
                      ₹500
                    </td>
                    <td className="py-3.5 px-5 text-slate-300 hidden sm:table-cell">
                      Target zone (20 tickets/club = ₹9,000; 250 seats ≈ ₹1.13L within ₹2.0L cap)
                    </td>
                  </tr>
                  <tr>
                    <td className="py-3.5 px-5 font-mono-tabular font-semibold text-white">
                      26+ tickets
                    </td>
                    <td className="py-3.5 px-5 font-mono-tabular font-bold text-teal-400">
                      ₹600
                    </td>
                    <td className="py-3.5 px-5 text-slate-300 hidden sm:table-cell">
                      Accelerator bonus for top-performing campus chapters
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            {!isPrintMode && (
              <div className="rounded-xl border border-teal-400/25 bg-[#091a2d] p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h4 className="font-display text-sm font-semibold text-teal-400">
                      Marginal Commission Simulator
                    </h4>
                    <p className="text-xs text-slate-300">
                      Test tickets sold per club to verify marginal commission against the ₹2.0L cap for 250 student seats.
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <label
                      htmlFor="club-tickets-slider"
                      className="text-xs font-medium text-slate-300 whitespace-nowrap"
                    >
                      Tickets / Club:{' '}
                      <span className="font-mono-tabular text-teal-400">{clubTickets}</span>
                    </label>
                    <input
                      id="club-tickets-slider"
                      type="range"
                      min={1}
                      max={40}
                      value={clubTickets}
                      onChange={(e) => setClubTickets(Number(e.target.value))}
                      className="w-32 accent-teal-400 cursor-pointer"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4 pt-2 border-t border-white/10 text-xs">
                  <div>
                    <span className="text-slate-400 block">Single Club Payout</span>
                    <span className="font-mono-tabular text-sm font-bold text-white mt-0.5 block">
                      ₹{clubPayout.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Effective Avg / Ticket</span>
                    <span className="font-mono-tabular text-sm font-semibold text-teal-400 mt-0.5 block">
                      ₹{Math.round(clubPayout / clubTickets)}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-400 block">Est. Cost @ 250 Seats</span>
                    <span className="font-mono-tabular text-sm font-semibold text-white mt-0.5 block">
                      ₹{est250SeatsPayoutLakhs}L
                    </span>
                  </div>
                </div>
              </div>
            )}

            <div className="rounded-xl border border-white/10 bg-[#081322]/60 p-4">
              <h4 className="font-display text-sm font-semibold text-white">
                Governance &amp; Settlement
              </h4>
              <p className="text-sm text-slate-300 mt-1">
                Written agreement with authorised club/ambassador representatives; payouts settled strictly post-event after refund reconciliation.
              </p>
            </div>
          </div>
        );

      case 9:
        return (
          <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-xl border border-white/10 bg-[#081322]/80 p-5 space-y-2">
                <h3 className="font-display text-sm font-semibold text-teal-400">
                  Ideal Accounts &amp; Personas
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Bengaluru startups and SMEs (SaaS, IT, marketing, HR, consulting); target L&amp;D heads, HR leaders, founders, COOs, and team managers.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#081322]/80 p-5 space-y-2">
                <h3 className="font-display text-sm font-semibold text-teal-400">
                  Outbound Pipeline Expansion
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Build a <span className="font-mono-tabular font-semibold text-white">250-company / 500-contact</span> list alongside qualifying the <span className="font-mono-tabular font-semibold text-white">100 existing warm leads</span>.
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#081322]/80 p-5 space-y-3">
              <h3 className="font-display text-sm font-semibold text-white">
                10–12 Day Outbound Sequence
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
                <div className="rounded-lg border border-white/10 bg-[#0b192c] p-4 space-y-1.5">
                  <span className="font-mono-tabular text-xs font-semibold text-teal-400">
                    Days 1–2
                  </span>
                  <p className="text-sm text-slate-200">
                    Personalised LinkedIn + business email outreach focused on business AI outcomes.
                  </p>
                </div>
                <div className="rounded-lg border border-white/10 bg-[#0b192c] p-4 space-y-1.5">
                  <span className="font-mono-tabular text-xs font-semibold text-teal-400">
                    Days 4–6
                  </span>
                  <p className="text-sm text-slate-200">
                    Share event brochure; request a focused 10-minute discovery call.
                  </p>
                </div>
                <div className="rounded-lg border border-white/10 bg-[#0b192c] p-4 space-y-1.5">
                  <span className="font-mono-tabular text-xs font-semibold text-teal-400">
                    Days 8–12
                  </span>
                  <p className="text-sm text-slate-200">
                    Pitch tailored team outcomes, group invoice options (target: 50 converted leads × 5 seats), and follow up.
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#081322]/60 p-4 flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-semibold text-teal-400">
                Qualification Criteria
              </span>
              <span className="text-sm text-slate-200">
                Confirm team size · training need · budget · approver · timeline
              </span>
            </div>
          </div>
        );

      case 10:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="rounded-xl border border-white/10 bg-[#081322]/80 p-5 space-y-3">
                <h3 className="font-display text-base font-bold text-teal-400">
                  Coworking Spaces
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Partner with community managers at BHIVE, WeWork, IndiQube, and Awfis for member blasts and desk drops.
                </p>
                <div className="pt-2 border-t border-white/10 text-xs text-slate-400">
                  BHIVE · WeWork · IndiQube · Awfis
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#081322]/80 p-5 space-y-3">
                <h3 className="font-display text-base font-bold text-teal-400">
                  Professional Communities
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Tap GDG, TiE, PMI, and local product/startup networks for curated member outreach.
                </p>
                <div className="pt-2 border-t border-white/10 text-xs text-slate-400">
                  GDG · TiE · PMI · Product &amp; Startup Groups
                </div>
              </div>

              <div className="rounded-xl border border-white/10 bg-[#081322]/80 p-5 space-y-3">
                <h3 className="font-display text-base font-bold text-teal-400">
                  Warm Introductions
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Mobilise founder’s alumni, faculty, and past corporate trainee networks for direct referrals.
                </p>
                <div className="pt-2 border-t border-white/10 text-xs text-slate-400">
                  Alumni · Faculty · Past Corporate Cohorts
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#081322]/60 p-5 space-y-1.5">
              <h4 className="font-display text-sm font-semibold text-white">
                Partner Offer &amp; Community Exchange
              </h4>
              <p className="text-sm text-slate-200 leading-relaxed">
                Co-promotion across event collateral, corporate/community member priority access, and founder-approved referral incentives.
              </p>
            </div>
          </div>
        );

      case 11:
        return (
          <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="rounded-xl border border-white/10 bg-[#081322]/80 p-5 space-y-2">
                <p className="text-xs font-medium text-teal-400">
                  Track 1 · Student Content
                </p>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Hackathon challenge teasers, ₹1L prize announcement, student reels, and club referral links via WhatsApp/Instagram.
                </p>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#081322]/80 p-5 space-y-2">
                <p className="text-xs font-medium text-teal-400">
                  Track 2 · Professional Content
                </p>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Founder-led LinkedIn videos, practical AI workflow demos, and networking agenda highlights.
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#081322]/80 p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-medium text-teal-400">
                  Mid-Funnel Engine · Preview Webinar
                </p>
                <p className="text-sm sm:text-base font-medium text-white">
                  Free 30–45 minute live AI demonstration with direct workshop registration CTA.
                </p>
              </div>
              <span className="font-mono-tabular text-xs text-slate-300 border border-white/15 rounded-lg px-3 py-2 whitespace-nowrap shrink-0">
                30–45 min Live Demo
              </span>
            </div>

            <div className="rounded-xl border border-white/10 bg-[#081322]/60 p-5 space-y-2">
              <h4 className="font-display text-sm font-semibold text-white">
                Conversion Hub · Landing Page Architecture
              </h4>
              <p className="text-sm text-slate-200 leading-relaxed">
                Dedicated landing page featuring agenda, verified credentials, dates, venue, transparent pricing, FAQs, instant payment link, and corporate enquiry form.
              </p>
            </div>
          </div>
        );

      case 12: {
        const weeks = [
          {
            week: 'Week 1',
            phase: 'Foundation & Approvals',
            items:
              'Confirm date, venue, final curriculum, prize pool, tax-inclusive/exclusive pricing, partner terms, landing page, and payment flow.',
          },
          {
            week: 'Week 2',
            phase: 'Pipeline & Launch',
            items:
              'Onboard 15+ college clubs (incl. IIM Bangalore); build 250-company outbound list; qualify 100 existing corporate leads; launch founder content and partner outreach.',
          },
          {
            week: 'Week 3',
            phase: 'Conversion & Demos',
            items:
              'Host preview webinar/demos; run corporate discovery calls; track club referral velocity and close group team bookings.',
          },
          {
            week: 'Week 4',
            phase: 'Final Push & Readiness',
            items:
              'Final seat-closing push, attendee confirmations, reminder sequences, hackathon team prep, and vendor/AV readiness.',
          },
        ];

        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {weeks.map((w) => (
              <div
                key={w.week}
                className="rounded-xl border border-white/10 bg-[#081322]/80 p-5 flex flex-col justify-between space-y-3"
              >
                <div className="space-y-2">
                  <span className="font-mono-tabular text-xs font-semibold text-teal-400">
                    {w.week}
                  </span>
                  <h3 className="font-display text-base font-bold text-white">
                    {w.phase}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {w.items}
                  </p>
                </div>
                <div className="pt-3 border-t border-white/10 text-[11px] text-slate-400 font-mono-tabular">
                  Parallel Track
                </div>
              </div>
            ))}
          </div>
        );
      }

      case 13: {
        const phases = [
          {
            phase: 'Before Event',
            detail:
              'Verify venue capacity, high-density Wi-Fi, AV, power/seating, AI tool access, check-in desks, safety arrangements, and support crew.',
          },
          {
            phase: 'During Event',
            detail:
              'Track Day 1/Day 2 attendance, facilitate hands-on exercises, manage hackathon mentoring/judging, collect live feedback, and host the after-party.',
          },
          {
            phase: 'After Event',
            detail:
              'Distribute approved resources, certificates, and prize payouts; capture video/written testimonials with consent; reconcile club commissions.',
          },
          {
            phase: 'Future Pipeline',
            detail:
              'Invite attendees to opt in for advanced workshops and custom corporate training engagements.',
          },
        ];

        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {phases.map((p, idx) => (
              <div
                key={p.phase}
                className="rounded-xl border border-white/10 bg-[#081322]/80 p-5 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-base font-bold text-teal-400">
                    {p.phase}
                  </h3>
                  <span className="font-mono-tabular text-xs text-slate-400">
                    Stage 0{idx + 1}
                  </span>
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {p.detail}
                </p>
              </div>
            ))}
          </div>
        );
      }

      case 14: {
        const kpis = [
          {
            group: 'Sales & Commercial',
            cadence: 'Daily',
            metrics:
              'Paid seats, gross sales, refunds, net recognised revenue, committed vs. forecast costs, and projected event profit.',
          },
          {
            group: 'Partners (Students)',
            cadence: 'Daily',
            metrics:
              'Active college clubs, qualified campus leads, paid seats per club, and accrued commissions.',
          },
          {
            group: 'Corporate',
            cadence: 'Daily',
            metrics:
              'New qualified contacts, discovery meetings booked, group proposals sent, and confirmed team seats.',
          },
          {
            group: 'Delivery (Post-Event)',
            cadence: 'Event & Post-Event',
            metrics:
              'Day 1 / Day 2 attendance rate, exercise/hackathon completion, and NPS/feedback scores.',
          },
        ];

        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {kpis.map((k) => (
              <div
                key={k.group}
                className="rounded-xl border border-white/10 bg-[#081322]/80 p-5 space-y-2.5"
              >
                <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                  <h3 className="font-display text-base font-bold text-white">
                    {k.group}
                  </h3>
                  <span className="text-xs font-medium text-teal-400">
                    {k.cadence}
                  </span>
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {k.metrics}
                </p>
              </div>
            ))}
          </div>
        );
      }

      case 15:
        return (
          <div className="space-y-4">
            {!isPrintMode && (
              <div className="flex items-center justify-between text-xs text-slate-300 px-1">
                <span>
                  Click any gate item to record Founder approval status
                </span>
                <span className="font-mono-tabular font-semibold text-teal-400">
                  {approvedCount} / {FOUNDER_GATE_ITEMS.length} Gates Confirmed
                </span>
              </div>
            )}

            <div className="rounded-xl border border-white/10 bg-[#081322]/80 divide-y divide-white/10">
              {FOUNDER_GATE_ITEMS.map((item) => {
                const isApproved = Boolean(approvedGates[item.id]);
                return (
                  <div
                    key={item.id}
                    className="p-4 sm:p-5 flex items-start justify-between gap-4"
                  >
                    <div className="space-y-1">
                      <h3 className="font-display text-sm sm:text-base font-bold text-white">
                        {item.category}
                      </h3>
                      <p className="text-sm text-slate-300 leading-relaxed">
                        {item.detail}
                      </p>
                    </div>
                    {!isPrintMode ? (
                      <button
                        type="button"
                        onClick={() => onToggleGate(item.id)}
                        aria-pressed={isApproved}
                        className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-400 ${
                          isApproved
                            ? 'bg-teal-400 text-[#06101c]'
                            : 'border border-white/15 bg-[#0b192c] text-slate-300 hover:border-teal-400/50 hover:text-white'
                        }`}
                      >
                        {isApproved && <Check className="h-3.5 w-3.5" />}
                        {isApproved ? 'Approved' : 'Pending Sign-off'}
                      </button>
                    ) : (
                      <span className="font-mono-tabular text-xs font-medium text-teal-400 whitespace-nowrap shrink-0">
                        {isApproved ? 'APPROVED' : 'PENDING'}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section
      aria-label={`Slide ${slide.numberLabel}: ${slide.title}`}
      className={`relative flex flex-col justify-between rounded-2xl border border-white/12 bg-gradient-to-br from-[#0d1f36] via-[#0a182b] to-[#07111e] shadow-2xl overflow-hidden ${
        isPrintMode
          ? 'w-full h-full rounded-none border-0 p-10'
          : isFullscreen
          ? 'w-full max-w-6xl mx-auto min-h-[600px] p-8 sm:p-10'
          : 'w-full min-h-[540px] p-6 sm:p-8 lg:p-10'
      }`}
    >
      {/* Subtle radial glow in top-right corner */}
      <div
        className="pointer-events-none absolute -top-32 -right-32 h-80 w-80 rounded-full bg-teal-400/8 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 flex-1 flex flex-col justify-between">
        <div>
          {renderSlideHeader()}
          {renderSlideBody()}
        </div>

        {/* Exact Unified Slide Footer */}
        <footer className="relative z-10 mt-8 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-tabular tracking-wider text-slate-400 uppercase">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            <span className="font-semibold text-teal-400">THE AI ADVANTAGE</span>
            <span aria-hidden="true">/</span>
            <span>BENGALURU • INTERNAL STRATEGY</span>
            <span aria-hidden="true">/</span>
            <span>01–15</span>
          </div>
          <span className="text-slate-300 font-semibold">
            {slide.numberLabel} / 15
          </span>
        </footer>
      </div>
    </section>
  );
}
