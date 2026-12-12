import React, { useState } from 'react';
import { BookOpen, Calculator, CheckSquare, Compass, RotateCcw, X } from 'lucide-react';
import type { ChapterId, DifficultyTier, NavTab } from '../types/jarkom';

interface SidebarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  overallMastery: number;
  byChapter: Record<ChapterId, { correct: number; total: number }>;
  byTier: Record<DifficultyTier, { correct: number; total: number }>;
  onResetProgress: () => void;
}

const NAV_ITEMS: {
  id: NavTab;
  label: string;
  meta: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: 'dashboard',
    label: 'Overview',
    meta: 'Syllabus map & scores',
    icon: Compass,
  },
  {
    id: 'quiz',
    label: 'Question Bank',
    meta: '100 items · MCQ & Fill',
    icon: CheckSquare,
  },
  {
    id: 'calc',
    label: 'Calculation Lab',
    meta: 'CIDR, Fragment, CRC',
    icon: Calculator,
  },
  {
    id: 'reference',
    label: 'Reference & Clinic',
    meta: 'Ch 4–6 notes & misses',
    icon: BookOpen,
  },
];

const CHAPTER_ROWS: { id: ChapterId; label: string; barClass: string }[] = [
  { id: 'ch4', label: 'Ch 4 · Data Plane', barClass: 'bg-[#1D4ED8]' },
  { id: 'ch5', label: 'Ch 5 · Control Plane', barClass: 'bg-[#B45309]' },
  { id: 'ch6', label: 'Ch 6 · Link & LANs', barClass: 'bg-[#0F766E]' },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  mobileOpen,
  onCloseMobile,
  overallMastery,
  byChapter,
  byTier,
  onResetProgress,
}) => {
  const [confirmReset, setConfirmReset] = useState(false);

  const content = (
    <div className="flex h-full flex-col border-r border-[#DFDDD4] bg-[#FFFFFF] text-[#111318]">
      {/* Masthead */}
      <div className="flex items-center justify-between border-b border-[#DFDDD4] px-5 py-4">
        <div>
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1D4ED8]">
            Kurose &amp; Ross 9E
          </div>
          <h1 className="mt-0.5 text-base font-bold tracking-tight text-[#111318]">
            Jarkom EAS Lab
          </h1>
          <p className="font-mono text-[11px] text-[#4B5262]">CH 4–6 · EAS SCOPE ONLY</p>
        </div>
        <button
          type="button"
          onClick={onCloseMobile}
          className="flex min-h-[40px] min-w-[40px] items-center justify-center border border-[#DFDDD4] text-[#4B5262] hover:bg-[#F6F5F0] hover:text-[#111318] lg:hidden"
          aria-label="Close navigation menu"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Primary Navigation */}
      <nav aria-label="Primary workbench sections" className="flex-1 divide-y divide-[#EFECE4] overflow-y-auto">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                onSelectTab(item.id);
                onCloseMobile();
              }}
              className={`flex min-h-[52px] w-full items-center gap-3 border-l-2 px-5 py-3 text-left transition-colors ${
                active
                  ? 'border-l-[#1D4ED8] bg-[#F6F5F0] text-[#111318]'
                  : 'border-l-transparent bg-white text-[#4B5262] hover:bg-[#FAF9F6] hover:text-[#111318]'
              }`}
            >
              <Icon className={`h-4 w-4 shrink-0 ${active ? 'text-[#1D4ED8]' : 'text-[#697080]'}`} />
              <div className="min-w-0">
                <div className={`text-sm leading-tight ${active ? 'font-bold' : 'font-medium'}`}>
                  {item.label}
                </div>
                <div className="mt-0.5 font-mono text-[11px] text-[#4B5262]">{item.meta}</div>
              </div>
            </button>
          );
        })}
      </nav>

      {/* Progress Telemetry */}
      <div className="border-t border-[#DFDDD4] px-5 py-4">
        <div className="flex items-baseline justify-between">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#4B5262]">
            Overall Mastery
          </span>
          <span className="font-mono text-lg font-bold text-[#111318] tabular-nums">
            {overallMastery}%
          </span>
        </div>
        <div className="mt-2 h-1.5 w-full bg-[#EFECE4]">
          <div
            className="h-full bg-[#111318] transition-all duration-300"
            style={{ width: `${overallMastery}%` }}
          />
        </div>

        <div className="mt-4 space-y-2.5">
          {CHAPTER_ROWS.map((ch) => {
            const stat = byChapter[ch.id];
            const pct = Math.round((stat.correct / Math.max(1, stat.total)) * 100);
            return (
              <div key={ch.id}>
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-[#111318]">{ch.label}</span>
                  <span className="font-mono text-[#4B5262] tabular-nums">
                    {stat.correct}/{stat.total}
                  </span>
                </div>
                <div className="mt-1 h-1 w-full bg-[#EFECE4]">
                  <div
                    className={`h-full transition-all duration-300 ${ch.barClass}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-4 grid grid-cols-4 border border-[#DFDDD4] divide-x divide-[#DFDDD4] text-center">
          {(['easy', 'medium', 'hard', 'hots'] as const).map((tier) => (
            <div key={tier} className="px-1 py-1.5">
              <div className="font-mono text-[10px] uppercase text-[#4B5262]">
                {tier === 'medium' ? 'Med' : tier}
              </div>
              <div className="font-mono text-xs font-bold text-[#111318] tabular-nums">
                {byTier[tier].correct}/{byTier[tier].total}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3">
          {confirmReset ? (
            <div className="flex gap-1.5">
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                }}
                className="flex-1 border border-[#B91C1C] bg-[#B91C1C] px-2.5 py-2 font-mono text-[11px] font-semibold uppercase text-white hover:bg-[#991B1B]"
              >
                Confirm Reset
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="border border-[#DFDDD4] bg-white px-2.5 py-2 font-mono text-[11px] font-semibold uppercase text-[#4B5262] hover:bg-[#F6F5F0]"
              >
                Cancel
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="flex w-full items-center justify-center gap-1.5 border border-[#DFDDD4] bg-[#FAF9F6] px-3 py-2 font-mono text-[11px] font-semibold uppercase tracking-wide text-[#4B5262] hover:border-[#111318] hover:text-[#111318]"
            >
              <RotateCcw className="h-3 w-3" />
              Reset Progress
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden w-64 shrink-0 lg:block">{content}</aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-[#111318]/45" onClick={onCloseMobile} />
          <aside className="relative z-10 w-64 max-w-[85vw]">{content}</aside>
        </div>
      )}
    </>
  );
};
