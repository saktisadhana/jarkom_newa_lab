import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, XCircle } from 'lucide-react';
import { ALL_QUESTIONS } from '../data/allQuestions';
import { JARKOM_LESSONS } from '../data/jarkomLessons';
import type { AnswerRecord, ChapterId } from '../types/jarkom';

interface MateriViewProps {
  answers: Record<string, AnswerRecord>;
  onJumpToChapter: (chapter: ChapterId) => void;
  onJumpToWrongPractice: () => void;
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;

export const MateriView: React.FC<MateriViewProps> = ({
  answers,
  onJumpToChapter,
  onJumpToWrongPractice,
}) => {
  const [selectedTab, setSelectedTab] = useState<string>(JARKOM_LESSONS[0].id);

  const wrongQuestions = useMemo(
    () =>
      ALL_QUESTIONS.filter((q) => {
        const rec = answers[q.id];
        return rec !== undefined && !rec.correct;
      }),
    [answers],
  );

  const isClinic = selectedTab === 'clinic';
  const activeLesson = JARKOM_LESSONS.find((l) => l.id === selectedTab) ?? JARKOM_LESSONS[0];

  return (
    <div className="space-y-6">
      {/* Header & Section Tabs */}
      <div className="border border-[#DFDDD4] bg-[#FFFFFF]">
        <div className="p-6">
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1D4ED8]">
            Kurose &amp; Ross 9E · EAS Reference
          </div>
          <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#111318]">
            Core Formulas, Architecture Notes &amp; Wrong Answer Clinic
          </h2>
          <p className="mt-1.5 text-sm text-[#4B5262]">
            Concise exam reference for Chapters 4–6 alongside every question missed during practice or timed exams.
          </p>
        </div>

        <div className="flex flex-wrap border-t border-[#DFDDD4] divide-y divide-[#DFDDD4] sm:divide-x sm:divide-y-0">
          {JARKOM_LESSONS.map((sec) => {
            const active = selectedTab === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                onClick={() => setSelectedTab(sec.id)}
                className={`min-h-[44px] flex-1 px-4 py-2.5 text-left font-mono text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[#111318] text-white'
                    : 'bg-white text-[#4B5262] hover:bg-[#FAF9F6] hover:text-[#111318]'
                }`}
              >
                {sec.title}
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => setSelectedTab('clinic')}
            className={`min-h-[44px] px-5 py-2.5 font-mono text-xs font-bold transition-colors ${
              isClinic
                ? 'bg-[#B91C1C] text-white'
                : 'bg-[#FEF2F2] text-[#B91C1C] hover:bg-[#FEE2E2]'
            }`}
          >
            Wrong Clinic ({wrongQuestions.length})
          </button>
        </div>
      </div>

      {isClinic ? (
        <div className="space-y-4">
          {wrongQuestions.length === 0 ? (
            <div className="border border-[#DFDDD4] bg-[#FFFFFF] p-10 text-center">
              <CheckCircle2 className="mx-auto h-8 w-8 text-[#0F766E]" />
              <h3 className="mt-3 text-base font-bold text-[#111318]">
                Zero Wrong Answers Recorded
              </h3>
              <p className="mx-auto mt-1 max-w-md text-xs text-[#4B5262]">
                Any MCQ or calculation item answered incorrectly will automatically queue here for step-by-step review.
              </p>
            </div>
          ) : (
            <>
              <div className="flex flex-wrap items-center justify-between gap-3 border border-[#FECACA] bg-[#FEF2F2] px-5 py-4">
                <div>
                  <h3 className="text-sm font-bold text-[#7F1D1D]">
                    {wrongQuestions.length} Missed Items Pending Review
                  </h3>
                  <p className="text-xs text-[#991B1B]">
                    Inspect the worked steps below and drill them again directly in Practice Mode.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onJumpToWrongPractice}
                  className="inline-flex min-h-[40px] items-center gap-1.5 bg-[#B91C1C] px-4 py-2 font-mono text-xs font-semibold text-white hover:bg-[#991B1B]"
                >
                  Practice Wrong Queue
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              {wrongQuestions.map((q) => {
                const rec = answers[q.id];
                return (
                  <div key={q.id} className="border border-[#DFDDD4] bg-[#FFFFFF] p-5">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase text-[#4B5262]">
                      <span className="font-bold text-[#111318]">{q.id}</span>
                      <span>·</span>
                      <span>{q.chapter}</span>
                      <span>·</span>
                      <span>{q.difficulty}</span>
                      <span>·</span>
                      <span>{q.format === 'fill' ? 'Calculation Fill-In' : 'MCQ'}</span>
                      <span>·</span>
                      <span>{q.slideRef}</span>
                    </div>

                    <h4 className="mt-2.5 text-sm font-bold leading-snug text-[#111318] sm:text-base">
                      {q.question}
                    </h4>

                    {q.contextBlock && (
                      <pre className="mt-3 overflow-x-auto bg-[#14171F] p-3.5 font-mono text-xs leading-relaxed text-[#F3F4F6]">
                        <code>{q.contextBlock}</code>
                      </pre>
                    )}

                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div className="border border-[#FECACA] bg-[#FEF2F2] p-3 text-xs">
                        <div className="flex items-center gap-1.5 font-mono font-bold uppercase text-[#B91C1C]">
                          <XCircle className="h-3.5 w-3.5" />
                          Your Answer
                        </div>
                        <p className="mt-1.5 font-mono text-[#7F1D1D]">
                          {q.format === 'mcq' && typeof rec?.selectedIndex === 'number'
                            ? `${LETTERS[rec.selectedIndex]}. ${q.options?.[rec.selectedIndex]}`
                            : rec?.userInput ?? '—'}
                        </p>
                      </div>

                      <div className="border border-[#A7F3D0] bg-[#ECFDF5] p-3 text-xs">
                        <div className="flex items-center gap-1.5 font-mono font-bold uppercase text-[#0F766E]">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          Expected Key
                        </div>
                        <p className="mt-1.5 font-mono text-[#064E3B]">
                          {q.format === 'mcq'
                            ? `${LETTERS[q.correctIndex!]}. ${q.options?.[q.correctIndex!]}`
                            : `${q.answerSpec?.expected}${q.answerSpec?.unit ? ' ' + q.answerSpec.unit : ''}`}
                        </p>
                      </div>
                    </div>

                    {q.workedSteps && (
                      <ol className="mt-3 space-y-1 border-l-2 border-l-[#1D4ED8] bg-[#FAF9F6] p-3 font-mono text-xs text-[#111318]">
                        {q.workedSteps.map((st, sIdx) => (
                          <li key={sIdx}>
                            {sIdx + 1}. {st}
                          </li>
                        ))}
                      </ol>
                    )}

                    <p className="mt-3 text-xs leading-relaxed text-[#4B5262]">{q.explanation}</p>
                  </div>
                );
              })}
            </>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-col justify-between gap-3 border border-[#DFDDD4] bg-[#FFFFFF] p-5 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-bold text-[#111318]">{activeLesson.title}</h3>
              <p className="mt-0.5 text-sm text-[#4B5262]">{activeLesson.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => onJumpToChapter(activeLesson.chapter)}
              className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 bg-[#111318] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
            >
              Drill {activeLesson.chapter.toUpperCase()} Items
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {activeLesson.cards.map((card) => (
            <article key={card.id} className="border border-[#DFDDD4] bg-[#FFFFFF] p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#EFECE4] pb-3">
                <h4 className="text-base font-bold text-[#111318]">{card.title}</h4>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1D4ED8]">
                  {card.tag}
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#4B5262]">{card.summary}</p>

              {card.formula && (
                <pre className="mt-3.5 overflow-x-auto bg-[#14171F] p-4 font-mono text-xs leading-relaxed text-[#F3F4F6]">
                  <code>{card.formula}</code>
                </pre>
              )}

              {card.table && (
                <div className="mt-3.5 overflow-x-auto border border-[#DFDDD4]">
                  <table className="w-full text-left text-xs">
                    <thead className="border-b border-[#DFDDD4] bg-[#FAF9F6] font-mono text-[11px] uppercase text-[#4B5262]">
                      <tr>
                        {card.table.headers.map((h) => (
                          <th key={h} className="px-3.5 py-2.5 font-semibold">
                            {h}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EFECE4]">
                      {card.table.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td
                              key={cIdx}
                              className={`px-3.5 py-2.5 ${
                                cIdx === 0
                                  ? 'whitespace-nowrap font-mono font-semibold text-[#111318]'
                                  : 'text-[#4B5262]'
                              }`}
                            >
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              <ul className="mt-3.5 space-y-2">
                {card.pitfalls.map((p) => (
                  <li
                    key={p}
                    className="border-l-2 border-l-[#B45309] bg-[#FAF9F6] px-3.5 py-2 text-xs leading-relaxed text-[#111318]"
                  >
                    <strong className="font-mono uppercase text-[#B45309]">Exam Trap: </strong>
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
