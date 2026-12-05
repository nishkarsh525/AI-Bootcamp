export type ChapterId = 'overview' | 'commercials' | 'acquisition' | 'execution';

export interface SlideDefinition {
  id: number;
  numberLabel: string;
  chapter: ChapterId;
  chapterLabel: string;
  title: string;
  subhead: string;
  speakerNotes: string;
}

export interface DeckMetadata {
  companyName: string;
  instructorName: string;
  eventDatesVenue: string;
}

export const DEFAULT_DECK_METADATA: DeckMetadata = {
  companyName: '[Company name]',
  instructorName: '[Instructor name]',
  eventDatesVenue: '[Event dates / Bengaluru venue]',
};

export interface ReconciliationItem {
  id: number;
  title: string;
  summary: string;
}

export const RECONCILIATION_ITEMS: ReconciliationItem[] = [
  {
    id: 1,
    title: 'Unified Scale & Commercial Model',
    summary:
      'Adopted the 500-attendee flagship format (Bootcamp + Hackathon + Networking + After-party, ₹25L revenue / ₹15L cost cap / ₹10L profit) as the core plan, replacing the earlier 100-seat assumption.',
  },
  {
    id: 2,
    title: 'Resolved Discount vs. Commission Tension',
    summary:
      'Because ₹25L requires 500 full-price (₹5,000) tickets, partner incentives are routed through tiered club commissions (₹2.0L budget) and corporate value-adds/team invoicing rather than uncompensated ticket discounts.',
  },
  {
    id: 3,
    title: 'Closed the Corporate Pipeline Gap',
    summary:
      'Supplemented the 100 existing warm leads with a structured 250-company / 500-contact outbound pipeline and 10–12 day outreach sequence so the 250-seat corporate target does not rely solely on existing warm leads.',
  },
  {
    id: 4,
    title: 'Unified Timeline & Slide Numbering',
    summary:
      'Consolidated the 21-day and 4-week campaign timelines into one parallel-track 4-week roadmap and corrected the broken slide numbering sequence (01–15).',
  },
  {
    id: 5,
    title: 'Upgraded Execution & Curriculum',
    summary:
      'Integrated Day 1 / Day 2 learning structure and Before / During / After operational execution with the ₹1L hackathon prize pool, judging, and evening networking after-party.',
  },
];

export const CHAPTERS: { id: ChapterId; label: string; firstSlide: number }[] = [
  { id: 'overview', label: 'Overview', firstSlide: 1 },
  { id: 'commercials', label: 'Commercials', firstSlide: 4 },
  { id: 'acquisition', label: 'Acquisition', firstSlide: 7 },
  { id: 'execution', label: 'Execution', firstSlide: 12 },
];

export const SLIDES: SlideDefinition[] = [
  {
    id: 1,
    numberLabel: '01',
    chapter: 'overview',
    chapterLabel: 'Overview',
    title: 'The AI Advantage',
    subhead: 'Two-day practical AI bootcamp • Hackathon • Networking • After-party',
    speakerNotes:
      'Anchor the room on the flagship 500-seat commercial goal (₹25L gross sales, ₹10L profit) driven through two parallel acquisition channels: Bengaluru college clubs and corporate team outreach.',
  },
  {
    id: 2,
    numberLabel: '02',
    chapter: 'overview',
    chapterLabel: 'Overview',
    title: 'Event Vision & Audience Positioning',
    subhead:
      'Make AI education practical, accessible, and commercially sustainable—giving two distinct audiences compelling reasons to attend one flagship event.',
    speakerNotes:
      'Highlight why one flagship venue works for both segments: students come for the ₹1L hackathon and career portfolio, professionals come for immediate workflows and peer networking, and both share the after-party.',
  },
  {
    id: 3,
    numberLabel: '03',
    chapter: 'overview',
    chapterLabel: 'Overview',
    title: 'Proposed Learning & Event Experience',
    subhead: 'Curriculum and hackathon brief to be finalised by the instructor.',
    speakerNotes:
      'Day 1 establishes core generative AI fluency and sets the hackathon brief; Day 2 moves into live automation, hackathon build/demos, judging, and evening networking.',
  },
  {
    id: 4,
    numberLabel: '04',
    chapter: 'commercials',
    chapterLabel: 'Commercials',
    title: 'Financial Objectives & Commercial Guardrails',
    subhead:
      'Targets supplied by the event team; GST/tax treatment and pricing structure require founder sign-off.',
    speakerNotes:
      'Emphasise the pricing guardrail: ₹25L assumes 500 full-price ₹5,000 registrations. Any discounting reduces margin unless offset by higher seat volume or absorbed within partner commission caps.',
  },
  {
    id: 5,
    numberLabel: '05',
    chapter: 'commercials',
    chapterLabel: 'Commercials',
    title: 'Illustrative Cost Envelope',
    subhead:
      'Proposed allocations in lakh rupees (₹15.0L total); obtain vendor quotes before committing spend.',
    speakerNotes:
      'Walk through the ₹15.0L cap across four buckets: Venue/AV/Wi-Fi (₹5L), Catering & After-party (₹4L), Prize Pool & Club Commissions (₹3L), and Marketing/Staffing/Contingency (₹3L).',
  },
  {
    id: 6,
    numberLabel: '06',
    chapter: 'commercials',
    chapterLabel: 'Commercials',
    title: 'Acquisition Targets & Channel Mix',
    subhead:
      'Illustrative 50/50 seat and revenue mix across student and corporate channels (not a guaranteed forecast).',
    speakerNotes:
      '50% of seats come from active Bengaluru college clubs totaling 250 paid registrations (₹12.5L), and 50% come from corporate & working professionals (250 seats = ₹12.5L) via warm leads + outbound corporate group bookings.',
  },
  {
    id: 7,
    numberLabel: '07',
    chapter: 'acquisition',
    chapterLabel: 'Acquisition',
    title: 'Student Acquisition & College Partnerships',
    subhead:
      'Reach student groups through authorised club representatives, faculty coordinators, and institutional gatekeepers.',
    speakerNotes:
      'Target named Bengaluru campuses (IIM Bangalore, Cambridge, CMRIT, New Horizon, REVA, PES, RVCE, BMSCE, Ramaiah) through GDG on Campus, IEEE, ACM, E-Cell leads, and CSE/AI department heads.',
  },
  {
    id: 8,
    numberLabel: '08',
    chapter: 'acquisition',
    chapterLabel: 'Acquisition',
    title: 'Club Commission Model & Governance',
    subhead:
      'Proposed marginal commission tiers (₹400 / ₹500 / ₹600); subject to founder approval and individual college policies.',
    speakerNotes:
      'Marginal tiers reward volume: 20 tickets per club earns ₹9,000 ((10 × ₹400) + (10 × ₹500)), keeping 250 student seats well within the ₹2.0L commission budget. All payouts settle post-event after refund reconciliation.',
  },
  {
    id: 9,
    numberLabel: '09',
    chapter: 'acquisition',
    chapterLabel: 'Acquisition',
    title: 'Corporate Acquisition & Outreach Sequence',
    subhead:
      'Sell team upskilling rather than single tickets; expand beyond the 100 existing prospect leads to de-risk the 250-seat corporate target.',
    speakerNotes:
      'To hit 250 corporate/professional seats reliably, pair the 100 warm leads with a 250-company / 500-contact Bengaluru outbound list targeting L&D, HR, founders, and COOs using a disciplined 10–12 day cadence.',
  },
  {
    id: 10,
    numberLabel: '10',
    chapter: 'acquisition',
    chapterLabel: 'Acquisition',
    title: 'Community Distribution & Warm Networks',
    subhead:
      'Leverage existing Bengaluru ecosystems to reach multiple professionals at once.',
    speakerNotes:
      'Multiply reach by activating BHIVE, WeWork, IndiQube, and Awfis coworking spaces alongside GDG, TiE, PMI, and the founder’s alumni and faculty networks.',
  },
  {
    id: 11,
    numberLabel: '11',
    chapter: 'acquisition',
    chapterLabel: 'Acquisition',
    title: 'Marketing Campaign & Conversion Funnel',
    subhead:
      'Lead with concrete outcomes and founder credibility, supported by a frictionless registration journey.',
    speakerNotes:
      'Split content tracks by audience (hackathon teasers/reels for students vs. LinkedIn workflow demos for professionals), converging into a free 30–45 minute live preview webinar and high-converting landing page.',
  },
  {
    id: 12,
    numberLabel: '12',
    chapter: 'execution',
    chapterLabel: 'Execution',
    title: '4-Week Execution Roadmap',
    subhead:
      'Parallel-track campaign schedule; launch gated on Week 1 commercial and venue confirmations.',
    speakerNotes:
      'Week 1 locks foundations and pricing; Week 2 launches clubs and corporate outbound; Week 3 drives live webinar conversions and discovery calls; Week 4 executes final seat closing and AV readiness.',
  },
  {
    id: 13,
    numberLabel: '13',
    chapter: 'execution',
    chapterLabel: 'Execution',
    title: 'Event Execution & Post-Event Retention',
    subhead:
      'Deliver an exceptional two-day participant experience and convert attendees into future revenue.',
    speakerNotes:
      'Cover operational checklists before, during, and after the event—plus capturing opt-in leads for advanced workshops and custom corporate training engagements.',
  },
  {
    id: 14,
    numberLabel: '14',
    chapter: 'execution',
    chapterLabel: 'Execution',
    title: 'KPIs & Daily Success Dashboard',
    subhead:
      'Track acquisition, paid conversions, and committed costs daily with the founder.',
    speakerNotes:
      'Daily founder cadence tracks four dimensions: Sales & Commercial net profit, Student partner velocity, Corporate team pipeline, and Post-event delivery NPS.',
  },
  {
    id: 15,
    numberLabel: '15',
    chapter: 'execution',
    chapterLabel: 'Execution',
    title: 'Founder Decisions & Go / No-Go Gates',
    subhead:
      'Approve before committing vendor spend, signing partner terms, or publishing advertising claims.',
    speakerNotes:
      'Final gate check before execution: confirm GST treatment, lock venue/dates, sign off instructor bio and club agreement templates, and establish Week 2/3 paid-booking thresholds.',
  },
];

export const FOUNDER_GATE_ITEMS = [
  {
    id: 'commercial-terms',
    category: 'Commercial Terms',
    detail:
      'Confirm GST/tax treatment (inclusive vs. exclusive ₹5,000 ticket), discount policy, refund rules, commission caps, and ₹15L budget.',
  },
  {
    id: 'event-experience',
    category: 'Event & Experience',
    detail:
      'Lock event dates, Bengaluru venue capacity, final curriculum, ₹1L prize rules, and after-party/safety arrangements.',
  },
  {
    id: 'credibility-acquisition',
    category: 'Credibility & Acquisition',
    detail:
      'Approve instructor bio/credentials, brand assets, club agreement template, and ownership of corporate/college lead trackers.',
  },
  {
    id: 'go-nogo-threshold',
    category: 'Go / No-Go Threshold',
    detail:
      'Set minimum paid-booking milestone (e.g., at Week 2/3) tied directly to vendor cancellation deadlines.',
  },
];
