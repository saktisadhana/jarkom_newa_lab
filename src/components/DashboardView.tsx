import React from 'react';
import { ArrowRight, Calculator, Play } from 'lucide-react';
import type { ChapterId, DifficultyTier, ExamRecord, NavTab } from '../types/jarkom';

interface DashboardViewProps {
  metrics: {
    totalQuestions: number;
    totalCorrect: number;
    totalAttempted: number;
    overallMastery: number;
    byChapter: Record<ChapterId, { correct: number; attempted: number; total: number }>;
    byTier: Record<DifficultyTier, { correct: number; attempted: number; total: number }>;
    mcqCorrect: number;
    mcqTotal: number;
    fillCorrect: number;
    fillTotal: number;
  };
  examHistory: ExamRecord[];
  onStartExam: () => void;
  onJumpToTier: (tier: DifficultyTier) => void;
  onJumpToFill: () => void;
  onJumpToChapter: (chapter: ChapterId) => void;
  onNavigate: (tab: NavTab) => void;
}

const CHAPTER_SPEC: {
  id: ChapterId;
  code: string;
  title: string;
  sub: string;
  topics: string[];
  accentRule: string;
}[] = [
  {
    id: 'ch4',
    code: 'CHAPTER 4',
    title: 'Network Layer: Data Plane',
    sub: 'Forwarding, Switch Fabrics, IPv4 Header & Fragmentation, CIDR/VLSM, NAT, IPv6, OpenFlow',
    topics: [
      'TCAM Longest Prefix Matching & contiguous VLSM block assignment',
      'Memory / bus / crossbar fabrics, input HOL blocking & RFC 3439 sizing',
      'TTL-driven header checksum updates, Teardrop overlaps & NAT translation',
    ],
    accentRule: 'border-t-2 border-t-[#1D4ED8]',
  },
  {
    id: 'ch5',
    code: 'CHAPTER 5',
    title: 'Network Layer: Control Plane',
    sub: 'Dijkstra (LS), Bellman-Ford (DV), RIP vs Hierarchical OSPF, BGP Policy, SDN, ICMP & NETCONF',
    topics: [
      'Dijkstra relaxation trace, route oscillation & Bellman-Ford count-to-infinity',
      'Hierarchical OSPF (ABRs + Backbone Area 0) & Poisoned Reverse 3-node limits',
      'BGP decision cascade (Local Pref -> AS-PATH -> Hot-Potato) & OpenFlow pipeline',
    ],
    accentRule: 'border-t-2 border-t-[#B45309]',
  },
  {
    id: 'ch6',
    code: 'CHAPTER 6',
    title: 'Link Layer & Local Area Networks',
    sub: 'NIC Hardware, 1D/2D Parity, CRC Mod-2 XOR, ALOHA, CSMA/CD, ARP, Switches, VLANs & MPLS',
    topics: [
      'Modulo-2 XOR CRC remainder & verification, 2D single-bit error correction',
      'Slotted/Pure ALOHA efficiency, CSMA/CD exponential backoff & minimum frame size',
      'ARP cache triggers, switch self-learning/filtering/aging, 802.1Q VLANs & MPLS',
    ],
    accentRule: 'border-t-2 border-t-[#0F766E]',
  },
];

const TIER_SPEC: {
  id: DifficultyTier;
  label: string;
  composition: string;
  scope: string;
}[] = [
  {
    id: 'easy',
    label: 'Easy',
    composition: '20 MCQ · 5 Fill',
    scope: 'Core architecture, header fields, protocol roles & base formulas',
  },
  {
    id: 'medium',
    label: 'Medium',
    composition: '18 MCQ · 7 Fill',
    scope: 'Subnet masks, offset units, CRC XOR division, ALOHA & WFQ shares',
  },
  {
    id: 'hard',
    label: 'Hard',
    composition: '16 MCQ · 9 Fill',
    scope: 'VLSM blocks, secondary fragmentation, Dijkstra trace & CSMA/CD bounds',
  },
  {
    id: 'hots',
    label: 'HOTS',
    composition: '16 MCQ · 9 Fill',
    scope: 'Cascaded fragmentation, DV loops, BGP policy conflicts & end-to-end traces',
  },
];

export const DashboardView: React.FC<DashboardViewProps> = ({
  metrics,
  examHistory,
  onStartExam,
  onJumpToTier,
  onJumpToFill,
  onJumpToChapter,
  onNavigate,
}) => {
  return (
    <div className="space-y-8">
      {/* Editorial Workbench Header */}
      <section className="border border-[#DFDDD4] bg-[#FFFFFF]">
        <div className="flex flex-col justify-between gap-6 p-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1D4ED8]">
              EAS Exam Workbench · Chapters 4–6 (Zero ETS Material)
            </div>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[#111318] sm:text-3xl">
              Computer Networks EAS Question Bank &amp; Calculation Lab
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4B5262]">
              Built from Kurose &amp; Ross 9th Edition (Chapters 4–6) and the EAS exam bank: 70
              length-balanced MCQs paired with 30 interactive calculation fill-ins across 4 strict
              difficulty tiers (25 items per tier).
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={onStartExam}
              className="inline-flex min-h-[44px] items-center gap-2 bg-[#111318] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
            >
              <Play className="h-4 w-4" />
              Start 40-Item Exam (50m)
            </button>
            <button
              type="button"
              onClick={onJumpToFill}
              className="inline-flex min-h-[44px] items-center gap-2 border border-[#DFDDD4] bg-white px-4 py-2.5 text-sm font-semibold text-[#111318] transition-colors hover:border-[#111318]"
            >
              <Calculator className="h-4 w-4 text-[#1D4ED8]" />
              Calculation Drill (30)
            </button>
          </div>
        </div>

        {/* Single Horizontal KPI Strip */}
        <div className="grid grid-cols-2 border-t border-[#DFDDD4] divide-x divide-y divide-[#DFDDD4] sm:grid-cols-4 sm:divide-y-0">
          <div className="p-4 sm:px-6">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#4B5262]">
              Total Correct
            </div>
            <div className="mt-1 font-mono text-2xl font-bold text-[#111318] tabular-nums">
              {metrics.totalCorrect}
              <span className="text-sm font-normal text-[#697080]"> / {metrics.totalQuestions}</span>
            </div>
          </div>

          <div className="p-4 sm:px-6">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#4B5262]">
              Attempted
            </div>
            <div className="mt-1 font-mono text-2xl font-bold text-[#111318] tabular-nums">
              {metrics.totalAttempted}
              <span className="text-sm font-normal text-[#697080]"> / {metrics.totalQuestions}</span>
            </div>
          </div>

          <div className="p-4 sm:px-6">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#4B5262]">
              Multiple Choice
            </div>
            <div className="mt-1 font-mono text-2xl font-bold text-[#111318] tabular-nums">
              {metrics.mcqCorrect}
              <span className="text-sm font-normal text-[#697080]"> / {metrics.mcqTotal}</span>
            </div>
          </div>

          <div className="p-4 sm:px-6">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#4B5262]">
              Calc Fill-In
            </div>
            <div className="mt-1 font-mono text-2xl font-bold text-[#1D4ED8] tabular-nums">
              {metrics.fillCorrect}
              <span className="text-sm font-normal text-[#697080]"> / {metrics.fillTotal}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Difficulty Tiers (25 Each) */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-base font-bold tracking-tight text-[#111318]">
            Difficulty Tiers (25 Items Each)
          </h3>
          <span className="font-mono text-xs text-[#4B5262]">
            Progress through calibrated conceptual and mathematical depth
          </span>
        </div>

        <div className="grid grid-cols-1 border border-[#DFDDD4] bg-[#FFFFFF] divide-y divide-[#DFDDD4] sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {TIER_SPEC.map((tier) => {
            const st = metrics.byTier[tier.id];
            const pct = Math.round((st.correct / Math.max(1, st.total)) * 100);
            return (
              <button
                key={tier.id}
                type="button"
                onClick={() => onJumpToTier(tier.id)}
                className="group flex flex-col justify-between p-5 text-left transition-colors hover:bg-[#FAF9F6]"
              >
                <div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-base font-bold text-[#111318] group-hover:text-[#1D4ED8]">
                      {tier.label}
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#1D4ED8] tabular-nums">
                      {pct}%
                    </span>
                  </div>
                  <div className="mt-1 font-mono text-[11px] uppercase tracking-wide text-[#4B5262]">
                    {tier.composition}
                  </div>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#4B5262]">{tier.scope}</p>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#EFECE4] pt-3 font-mono text-xs">
                  <span className="text-[#111318] tabular-nums">
                    {st.correct}/{st.total} solved
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#1D4ED8]">
                    Practice <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* EAS Syllabus Chapters */}
      <section className="space-y-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h3 className="text-base font-bold tracking-tight text-[#111318]">
            EAS Syllabus Coverage (Chapters 4–6)
          </h3>
          <button
            type="button"
            onClick={() => onNavigate('reference')}
            className="font-mono text-xs font-semibold text-[#1D4ED8] hover:underline"
          >
            Open Study Reference &amp; Formulas →
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {CHAPTER_SPEC.map((ch) => {
            const st = metrics.byChapter[ch.id];
            const pct = Math.round((st.correct / Math.max(1, st.total)) * 100);
            return (
              <div
                key={ch.id}
                className={`flex flex-col justify-between border border-[#DFDDD4] bg-[#FFFFFF] p-5 ${ch.accentRule}`}
              >
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="font-semibold uppercase tracking-wider text-[#4B5262]">
                      {ch.code} · {st.total} ITEMS
                    </span>
                    <span className="font-bold text-[#111318] tabular-nums">
                      {st.correct}/{st.total} ({pct}%)
                    </span>
                  </div>
                  <h4 className="mt-2 text-base font-bold text-[#111318]">{ch.title}</h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#4B5262]">{ch.sub}</p>

                  <div className="mt-3 h-1 w-full bg-[#EFECE4]">
                    <div
                      className="h-full bg-[#111318] transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  <ul className="mt-3.5 space-y-1.5 border-t border-[#EFECE4] pt-3">
                    {ch.topics.map((tp) => (
                      <li key={tp} className="text-xs leading-relaxed text-[#111318]">
                        – {tp}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex gap-2 border-t border-[#EFECE4] pt-3.5">
                  <button
                    type="button"
                    onClick={() => onJumpToChapter(ch.id)}
                    className="flex-1 min-h-[40px] bg-[#111318] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                  >
                    Drill {ch.id.toUpperCase()}
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('reference')}
                    className="min-h-[40px] border border-[#DFDDD4] bg-white px-3.5 py-2 text-xs font-semibold text-[#111318] transition-colors hover:border-[#111318]"
                  >
                    Notes
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Exam Simulation History */}
      {examHistory.length > 0 && (
        <section className="border border-[#DFDDD4] bg-[#FFFFFF] p-5">
          <div className="flex items-center justify-between border-b border-[#EFECE4] pb-3">
            <h3 className="text-sm font-bold uppercase tracking-wide text-[#111318]">
              Timed Exam Log
            </h3>
            <span className="font-mono text-xs text-[#4B5262]">
              Recent {examHistory.length} simulations
            </span>
          </div>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#DFDDD4] font-mono text-[11px] uppercase text-[#4B5262]">
                  <th className="py-2 pr-4">Date</th>
                  <th className="py-2 pr-4">Score</th>
                  <th className="py-2 pr-4">Ch 4</th>
                  <th className="py-2 pr-4">Ch 5</th>
                  <th className="py-2 pr-4">Ch 6</th>
                  <th className="py-2">Result</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFECE4] font-mono tabular-nums">
                {examHistory.map((h) => (
                  <tr key={h.id}>
                    <td className="py-2.5 pr-4 font-sans text-[#4B5262]">
                      {new Date(h.timestamp).toLocaleString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </td>
                    <td className="py-2.5 pr-4 font-semibold text-[#111318]">
                      {h.totalCorrect}/{h.totalQuestions}
                    </td>
                    <td className="py-2.5 pr-4 text-[#1D4ED8]">
                      {h.byChapter.ch4.correct}/{h.byChapter.ch4.total}
                    </td>
                    <td className="py-2.5 pr-4 text-[#B45309]">
                      {h.byChapter.ch5.correct}/{h.byChapter.ch5.total}
                    </td>
                    <td className="py-2.5 pr-4 text-[#0F766E]">
                      {h.byChapter.ch6.correct}/{h.byChapter.ch6.total}
                    </td>
                    <td className="py-2.5 font-bold text-[#111318]">{h.scorePercent}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
};
