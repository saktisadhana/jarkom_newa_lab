import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Calculator,
  CheckCircle2,
  Clock,
  Lock,
  RotateCcw,
  Unlock,
  XCircle,
} from 'lucide-react';
import { ALL_QUESTIONS } from '../data/allQuestions';
import { gradeFillAnswer } from '../engine/calcEngine';
import { CalcToolbox } from './CalcToolbox';
import type {
  AnswerRecord,
  ChapterId,
  DifficultyTier,
  ExamRecord,
  JarkomQuestion,
  QuestionFormat,
} from '../types/jarkom';

interface QuizViewProps {
  initialTierFilter: DifficultyTier | 'all';
  initialChapterFilter: ChapterId | 'all';
  initialFormatFilter: QuestionFormat | 'all';
  initialWrongOnly?: boolean;
  autoStartExam: boolean;
  onConsumedAutoExam: () => void;
  savedAnswers: Record<string, AnswerRecord>;
  onRecordAnswer: (questionId: string, record: AnswerRecord) => void;
  onSaveExamRecord: (entry: ExamRecord) => void;
}

const LETTERS = ['A', 'B', 'C', 'D'] as const;

function shuffleSample<T>(arr: T[], count: number): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy.slice(0, count);
}

function shuffleQuestionOptions(q: JarkomQuestion): JarkomQuestion {
  if (q.format !== 'mcq' || !q.options || typeof q.correctIndex !== 'number') return q;
  const tagged = q.options.map((text, idx) => ({
    text,
    isCorrect: idx === q.correctIndex,
  }));
  for (let i = tagged.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [tagged[i], tagged[j]] = [tagged[j], tagged[i]];
  }
  const nextCorrect = tagged.findIndex((t) => t.isCorrect) as 0 | 1 | 2 | 3;
  return {
    ...q,
    options: [tagged[0].text, tagged[1].text, tagged[2].text, tagged[3].text],
    correctIndex: nextCorrect,
  };
}

export const QuizView: React.FC<QuizViewProps> = ({
  initialTierFilter,
  initialChapterFilter,
  initialFormatFilter,
  initialWrongOnly = false,
  autoStartExam,
  onConsumedAutoExam,
  savedAnswers,
  onRecordAnswer,
  onSaveExamRecord,
}) => {
  const [mode, setMode] = useState<'practice' | 'exam'>('practice');
  const [tierFilter, setTierFilter] = useState<DifficultyTier | 'all'>(initialTierFilter);
  const [chapterFilter, setChapterFilter] = useState<ChapterId | 'all'>(initialChapterFilter);
  const [formatFilter, setFormatFilter] = useState<QuestionFormat | 'all'>(initialFormatFilter);
  const [wrongOnly, setWrongOnly] = useState(initialWrongOnly);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [fillDrafts, setFillDrafts] = useState<Record<string, string>>({});
  const [showCalcDrawer, setShowCalcDrawer] = useState(false);

  // Timed Exam State: 40 balanced items (10 per tier, shuffled MCQ options), 50 min
  const [examQuestions, setExamQuestions] = useState<JarkomQuestion[]>([]);
  const [examAnswers, setExamAnswers] = useState<
    Record<string, { selectedIndex?: number; userInput?: string }>
  >({});
  const [examIdx, setExamIdx] = useState(0);
  const [examSecondsLeft, setExamSecondsLeft] = useState(50 * 60);
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [lockCalcInExam, setLockCalcInExam] = useState(false);

  useEffect(() => {
    setTierFilter(initialTierFilter);
    setChapterFilter(initialChapterFilter);
    setFormatFilter(initialFormatFilter);
    setWrongOnly(initialWrongOnly);
    setCurrentIdx(0);
    setMode('practice');
  }, [initialTierFilter, initialChapterFilter, initialFormatFilter, initialWrongOnly]);

  const startExam = () => {
    const tiers: DifficultyTier[] = ['easy', 'medium', 'hard', 'hots'];
    const picked: JarkomQuestion[] = [];
    for (const t of tiers) {
      const poolMcq = ALL_QUESTIONS.filter((q) => q.difficulty === t && q.format === 'mcq');
      const poolFill = ALL_QUESTIONS.filter((q) => q.difficulty === t && q.format === 'fill');
      picked.push(...shuffleSample(poolMcq, 7), ...shuffleSample(poolFill, 3));
    }
    setExamQuestions(shuffleSample(picked, 40).map(shuffleQuestionOptions));
    setExamAnswers({});
    setExamIdx(0);
    setExamSecondsLeft(50 * 60);
    setExamSubmitted(false);
    setShowCalcDrawer(false);
    setMode('exam');
  };

  useEffect(() => {
    if (autoStartExam) {
      startExam();
      onConsumedAutoExam();
    }
  }, [autoStartExam, onConsumedAutoExam]);

  useEffect(() => {
    if (mode !== 'exam' || examSubmitted) return;
    const timer = setInterval(() => {
      setExamSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [mode, examSubmitted]);

  const filteredQuestions = useMemo(() => {
    return ALL_QUESTIONS.filter((q) => {
      if (tierFilter !== 'all' && q.difficulty !== tierFilter) return false;
      if (chapterFilter !== 'all' && q.chapter !== chapterFilter) return false;
      if (formatFilter !== 'all' && q.format !== formatFilter) return false;
      if (wrongOnly) {
        const rec = savedAnswers[q.id];
        if (!rec || rec.correct) return false;
      }
      return true;
    });
  }, [tierFilter, chapterFilter, formatFilter, wrongOnly, savedAnswers]);

  const safeIdx = Math.min(currentIdx, Math.max(0, filteredQuestions.length - 1));
  const activeQuestion =
    mode === 'practice' ? filteredQuestions[safeIdx] : examQuestions[examIdx];

  useEffect(() => {
    if (activeQuestion?.calcTool === 'none') {
      setShowCalcDrawer(false);
    }
  }, [activeQuestion?.id, activeQuestion?.calcTool]);

  const isAnswerCorrectInExam = (q: JarkomQuestion): boolean => {
    const ans = examAnswers[q.id];
    if (!ans) return false;
    if (q.format === 'mcq') return ans.selectedIndex === q.correctIndex;
    if (q.answerSpec && typeof ans.userInput === 'string') {
      return gradeFillAnswer(ans.userInput, q.answerSpec);
    }
    return false;
  };

  const handleSubmitExam = () => {
    if (examSubmitted) return;

    const byChapter: Record<ChapterId, { correct: number; total: number }> = {
      ch4: { correct: 0, total: 0 },
      ch5: { correct: 0, total: 0 },
      ch6: { correct: 0, total: 0 },
    };
    const byTier: Record<DifficultyTier, { correct: number; total: number }> = {
      easy: { correct: 0, total: 0 },
      medium: { correct: 0, total: 0 },
      hard: { correct: 0, total: 0 },
      hots: { correct: 0, total: 0 },
    };

    let totalCorrect = 0;
    for (const q of examQuestions) {
      byChapter[q.chapter].total++;
      byTier[q.difficulty].total++;
      const ok = isAnswerCorrectInExam(q);
      if (ok) {
        totalCorrect++;
        byChapter[q.chapter].correct++;
        byTier[q.difficulty].correct++;
      }

      const ans = examAnswers[q.id];
      if (ans) {
        if (q.format === 'mcq' && typeof ans.selectedIndex === 'number' && q.options) {
          const orig = ALL_QUESTIONS.find((item) => item.id === q.id);
          const origIdx = orig?.options
            ? orig.options.indexOf(q.options[ans.selectedIndex])
            : ans.selectedIndex;
          onRecordAnswer(q.id, {
            format: 'mcq',
            selectedIndex: origIdx >= 0 ? origIdx : ans.selectedIndex,
            correct: ok,
          });
        } else if (
          q.format === 'fill' &&
          typeof ans.userInput === 'string' &&
          ans.userInput.trim()
        ) {
          onRecordAnswer(q.id, {
            format: 'fill',
            userInput: ans.userInput,
            correct: ok,
          });
        }
      }
    }

    onSaveExamRecord({
      id: String(Date.now()),
      timestamp: new Date().toISOString(),
      totalCorrect,
      totalQuestions: examQuestions.length,
      byChapter,
      byTier,
      scorePercent: Math.round((totalCorrect / Math.max(1, examQuestions.length)) * 100),
      durationSeconds: 50 * 60 - examSecondsLeft,
    });
    setExamSubmitted(true);
  };

  useEffect(() => {
    if (mode === 'exam' && !examSubmitted && examSecondsLeft === 0 && examQuestions.length > 0) {
      handleSubmitExam();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [examSecondsLeft, mode, examSubmitted]);

  // Keyboard shortcuts (guarded strictly against INPUT / TEXTAREA focus)
  useEffect(() => {
    if (!activeQuestion) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = document.activeElement?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;

      if (activeQuestion.format === 'mcq') {
        const key = e.key.toUpperCase();
        const map: Record<string, number> = {
          '1': 0,
          '2': 1,
          '3': 2,
          '4': 3,
          A: 0,
          B: 1,
          C: 2,
          D: 3,
        };
        if (key in map) {
          const idx = map[key];
          if (mode === 'practice') {
            onRecordAnswer(activeQuestion.id, {
              format: 'mcq',
              selectedIndex: idx,
              correct: idx === activeQuestion.correctIndex,
            });
          } else if (!examSubmitted) {
            setExamAnswers((prev) => ({
              ...prev,
              [activeQuestion.id]: { selectedIndex: idx },
            }));
          }
        }
      }

      if (e.key === 'ArrowRight') {
        if (mode === 'practice' && safeIdx < filteredQuestions.length - 1) {
          setCurrentIdx((i) => i + 1);
        } else if (mode === 'exam' && !examSubmitted && examIdx < examQuestions.length - 1) {
          setExamIdx((i) => i + 1);
        }
      } else if (e.key === 'ArrowLeft') {
        if (mode === 'practice' && safeIdx > 0) {
          setCurrentIdx((i) => i - 1);
        } else if (mode === 'exam' && !examSubmitted && examIdx > 0) {
          setExamIdx((i) => i - 1);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    activeQuestion,
    mode,
    examSubmitted,
    safeIdx,
    filteredQuestions.length,
    examIdx,
    examQuestions.length,
    onRecordAnswer,
  ]);

  const handleSubmitFillPractice = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeQuestion || activeQuestion.format !== 'fill' || !activeQuestion.answerSpec) return;
    const val = fillDrafts[activeQuestion.id] ?? savedAnswers[activeQuestion.id]?.userInput ?? '';
    if (!val.trim()) return;
    const ok = gradeFillAnswer(val, activeQuestion.answerSpec);
    onRecordAnswer(activeQuestion.id, {
      format: 'fill',
      userInput: val,
      correct: ok,
    });
  };

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const calcAllowed = mode === 'practice' || !lockCalcInExam;

  return (
    <div className="space-y-5">
      {/* Workbench Bar */}
      <div className="flex flex-col justify-between gap-4 border border-[#DFDDD4] bg-[#FFFFFF] p-5 sm:flex-row sm:items-center">
        <div>
          <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1D4ED8]">
            EAS Question Bank · Chapters 4–6
          </div>
          <h2 className="mt-0.5 text-xl font-bold text-[#111318]">
            100 Calibrated Items (70 MCQ · 30 Calculation Fill-In)
          </h2>
          <p className="mt-0.5 font-mono text-xs text-[#4B5262]">
            Keys: A–D / 1–4 select MCQ · ← / → step items
          </p>
        </div>

        <div className="flex flex-wrap border border-[#DFDDD4] divide-x divide-[#DFDDD4]">
          <button
            type="button"
            onClick={() => setMode('practice')}
            className={`min-h-[40px] px-4 py-2 text-xs font-semibold transition-colors ${
              mode === 'practice'
                ? 'bg-[#111318] text-white'
                : 'bg-white text-[#4B5262] hover:bg-[#FAF9F6] hover:text-[#111318]'
            }`}
          >
            Practice Mode
          </button>
          <button
            type="button"
            onClick={startExam}
            className={`min-h-[40px] px-4 py-2 text-xs font-semibold transition-colors ${
              mode === 'exam'
                ? 'bg-[#1D4ED8] text-white'
                : 'bg-white text-[#1D4ED8] hover:bg-[#EFF6FF]'
            }`}
          >
            Timed Exam (40Q · 50m)
          </button>
        </div>
      </div>

      {/* Practice Filters */}
      {mode === 'practice' && (
        <div className="border border-[#DFDDD4] bg-[#FFFFFF] px-5 py-3.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 font-mono text-[11px] font-semibold uppercase text-[#4B5262]">
                Tier:
              </span>
              {(['all', 'easy', 'medium', 'hard', 'hots'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => {
                    setTierFilter(t);
                    setCurrentIdx(0);
                  }}
                  className={`min-h-[32px] border px-2.5 py-1 font-mono text-xs font-semibold transition-colors ${
                    tierFilter === t
                      ? 'border-[#111318] bg-[#111318] text-white'
                      : 'border-[#DFDDD4] bg-[#FAF9F6] text-[#4B5262] hover:border-[#111318] hover:text-[#111318]'
                  }`}
                >
                  {t === 'all'
                    ? 'All (100)'
                    : `${t === 'hots' ? 'HOTS' : t.charAt(0).toUpperCase() + t.slice(1)} (25)`}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 font-mono text-[11px] font-semibold uppercase text-[#4B5262]">
                Format:
              </span>
              {(['all', 'mcq', 'fill'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => {
                    setFormatFilter(f);
                    setCurrentIdx(0);
                  }}
                  className={`min-h-[32px] border px-2.5 py-1 font-mono text-xs font-semibold transition-colors ${
                    formatFilter === f
                      ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white'
                      : 'border-[#DFDDD4] bg-[#FAF9F6] text-[#4B5262] hover:border-[#111318] hover:text-[#111318]'
                  }`}
                >
                  {f === 'all' ? 'All' : f === 'mcq' ? 'MCQ (70)' : 'Calc Fill (30)'}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#EFECE4] pt-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 font-mono text-[11px] font-semibold uppercase text-[#4B5262]">
                Chapter:
              </span>
              {(['all', 'ch4', 'ch5', 'ch6'] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => {
                    setChapterFilter(c);
                    setCurrentIdx(0);
                  }}
                  className={`min-h-[32px] border px-2.5 py-1 font-mono text-xs font-semibold transition-colors ${
                    chapterFilter === c
                      ? 'border-[#111318] bg-[#111318] text-white'
                      : 'border-[#DFDDD4] bg-[#FAF9F6] text-[#4B5262] hover:border-[#111318] hover:text-[#111318]'
                  }`}
                >
                  {c === 'all' ? 'All Chapters' : c.toUpperCase()}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setWrongOnly((v) => !v);
                setCurrentIdx(0);
              }}
              className={`min-h-[32px] border px-3 py-1 font-mono text-xs font-semibold transition-colors ${
                wrongOnly
                  ? 'border-[#B91C1C] bg-[#B91C1C] text-white'
                  : 'border-[#FECACA] bg-[#FEF2F2] text-[#B91C1C] hover:bg-[#FEE2E2]'
              }`}
            >
              Missed Items Only
            </button>
          </div>
        </div>
      )}

      {/* Exam Timer Bar */}
      {mode === 'exam' && !examSubmitted && (
        <div className="flex flex-wrap items-center justify-between gap-3 border border-[#1D4ED8] bg-[#EFF6FF] px-5 py-3">
          <div className="flex flex-wrap items-center gap-4 text-sm font-semibold text-[#111318]">
            <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
              <Clock className="h-4 w-4 text-[#1D4ED8]" />
              {formatTime(examSecondsLeft)}
            </span>
            <span className="font-mono text-xs text-[#4B5262] tabular-nums">
              Answered {Object.keys(examAnswers).length}/{examQuestions.length} (10 per tier)
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLockCalcInExam((v) => !v)}
              className="inline-flex min-h-[36px] items-center gap-1.5 border border-[#BFDBFE] bg-white px-3 py-1.5 font-mono text-xs font-semibold text-[#111318]"
            >
              {lockCalcInExam ? <Lock className="h-3.5 w-3.5" /> : <Unlock className="h-3.5 w-3.5" />}
              {lockCalcInExam ? 'Calculator Locked' : 'Calculator Allowed'}
            </button>
            <button
              type="button"
              onClick={handleSubmitExam}
              className="min-h-[36px] bg-[#111318] px-4 py-1.5 font-mono text-xs font-semibold text-white hover:bg-[#1D4ED8]"
            >
              Submit Exam
            </button>
          </div>
        </div>
      )}

      {/* Empty Filter State */}
      {mode === 'practice' && filteredQuestions.length === 0 && (
        <div className="border border-[#DFDDD4] bg-[#FFFFFF] p-10 text-center">
          <p className="text-sm font-semibold text-[#111318]">
            No items match your current filter selection.
          </p>
          <button
            type="button"
            onClick={() => {
              setTierFilter('all');
              setChapterFilter('all');
              setFormatFilter('all');
              setWrongOnly(false);
            }}
            className="mt-3 min-h-[40px] bg-[#111318] px-4 py-2 font-mono text-xs font-semibold text-white hover:bg-[#1D4ED8]"
          >
            Reset Filters
          </button>
        </div>
      )}

      {/* Exam Results Summary */}
      {mode === 'exam' && examSubmitted && (
        <div className="border border-[#DFDDD4] bg-[#FFFFFF] p-6">
          {(() => {
            const totalOk = examQuestions.filter(isAnswerCorrectInExam).length;
            const pct = Math.round((totalOk / Math.max(1, examQuestions.length)) * 100);
            return (
              <>
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#EFECE4] pb-5">
                  <div>
                    <div className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#1D4ED8]">
                      Timed Exam Evaluation Complete
                    </div>
                    <h3 className="mt-1 font-mono text-3xl font-bold text-[#111318] tabular-nums">
                      {pct}% ({totalOk}/{examQuestions.length})
                    </h3>
                    <div className="mt-3 flex flex-wrap gap-2 font-mono text-xs tabular-nums">
                      {(['easy', 'medium', 'hard', 'hots'] as const).map((t) => {
                        const qs = examQuestions.filter((q) => q.difficulty === t);
                        const ok = qs.filter(isAnswerCorrectInExam).length;
                        return (
                          <span
                            key={t}
                            className="border border-[#DFDDD4] bg-[#FAF9F6] px-2.5 py-1 text-[#111318]"
                          >
                            {t.toUpperCase()}: {ok}/{qs.length}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={startExam}
                    className="inline-flex min-h-[40px] items-center gap-1.5 bg-[#111318] px-4 py-2 font-mono text-xs font-semibold text-white hover:bg-[#1D4ED8]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    New Randomized Exam
                  </button>
                </div>

                <div className="mt-5 space-y-3">
                  {examQuestions.map((q, idx) => {
                    const ok = isAnswerCorrectInExam(q);
                    const ans = examAnswers[q.id];
                    return (
                      <div
                        key={q.id}
                        className={`border p-4 ${
                          ok
                            ? 'border-[#A7F3D0] bg-[#ECFDF5]/60'
                            : 'border-[#FECACA] bg-[#FEF2F2]/70'
                        }`}
                      >
                        <div className="flex items-center justify-between font-mono text-[11px] uppercase text-[#4B5262]">
                          <span>
                            #{idx + 1} · {q.id} · {q.chapter} · {q.difficulty} ·{' '}
                            {q.format === 'fill' ? 'Calc Fill' : 'MCQ'}
                          </span>
                          <span
                            className={`font-bold ${ok ? 'text-[#0F766E]' : 'text-[#B91C1C]'}`}
                          >
                            {ok ? 'PASS' : 'MISS'}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm font-bold text-[#111318]">{q.question}</p>
                        <p className="mt-1.5 font-mono text-xs text-[#111318]">
                          Your Answer:{' '}
                          {q.format === 'mcq'
                            ? typeof ans?.selectedIndex === 'number'
                              ? `${LETTERS[ans.selectedIndex]}. ${q.options?.[ans.selectedIndex]}`
                              : 'Unanswered'
                            : ans?.userInput || 'Unanswered'}
                        </p>
                        {!ok && (
                          <p className="mt-1 font-mono text-xs font-semibold text-[#0F766E]">
                            Expected Key:{' '}
                            {q.format === 'mcq'
                              ? `${LETTERS[q.correctIndex!]}. ${q.options?.[q.correctIndex!]}`
                              : q.answerSpec?.expected}
                          </p>
                        )}
                        <p className="mt-2 text-xs leading-relaxed text-[#4B5262]">
                          {q.explanation}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </>
            );
          })()}
        </div>
      )}

      {/* Active Question Workspace */}
      {activeQuestion && (mode === 'practice' || !examSubmitted) && (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <div className="border border-[#DFDDD4] bg-[#FFFFFF] p-6">
              {/* Metadata Hairline */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFECE4] pb-3.5 font-mono text-[11px]">
                <div className="flex flex-wrap items-center gap-2 uppercase text-[#4B5262]">
                  <span className="font-bold text-[#111318]">{activeQuestion.id}</span>
                  <span>·</span>
                  <span className="font-semibold text-[#1D4ED8]">{activeQuestion.chapter}</span>
                  <span>·</span>
                  <span className="font-semibold text-[#111318]">{activeQuestion.difficulty}</span>
                  <span>·</span>
                  <span>
                    {activeQuestion.format === 'fill' ? 'Calculation Fill-In' : 'Multiple Choice'}
                  </span>
                  <span>·</span>
                  <span className="text-[#697080]">{activeQuestion.slideRef}</span>
                </div>

                <span className="font-semibold text-[#111318] tabular-nums">
                  {mode === 'practice' ? safeIdx + 1 : examIdx + 1} /{' '}
                  {mode === 'practice' ? filteredQuestions.length : examQuestions.length}
                </span>
              </div>

              {/* Prompt */}
              <h3 className="mt-4 whitespace-pre-line text-base font-bold leading-relaxed text-[#111318] sm:text-[17px]">
                {activeQuestion.question}
              </h3>

              {activeQuestion.contextBlock && (
                <pre className="mt-3.5 overflow-x-auto bg-[#14171F] p-4 font-mono text-xs leading-relaxed text-[#F3F4F6]">
                  <code>{activeQuestion.contextBlock}</code>
                </pre>
              )}

              {/* MCQ Options OR Fill Input */}
              {activeQuestion.format === 'mcq' && activeQuestion.options ? (
                <div className="mt-5 space-y-2">
                  {activeQuestion.options.map((opt, oIdx) => {
                    const selectedIdx =
                      mode === 'practice'
                        ? savedAnswers[activeQuestion.id]?.selectedIndex
                        : examAnswers[activeQuestion.id]?.selectedIndex;
                    const isSelected = selectedIdx === oIdx;
                    const answeredPractice =
                      mode === 'practice' && typeof selectedIdx === 'number';
                    const isCorrectOpt = oIdx === activeQuestion.correctIndex;

                    let rowStyle =
                      'border-[#DFDDD4] bg-[#FFFFFF] text-[#111318] hover:border-[#111318] hover:bg-[#FAF9F6]';
                    let keyBox = 'border-[#DFDDD4] bg-[#F6F5F0] text-[#111318]';

                    if (mode === 'exam' && isSelected) {
                      rowStyle = 'border-[#1D4ED8] bg-[#EFF6FF] text-[#111318]';
                      keyBox = 'border-[#1D4ED8] bg-[#1D4ED8] text-white';
                    } else if (answeredPractice) {
                      if (isCorrectOpt) {
                        rowStyle = 'border-[#0F766E] bg-[#ECFDF5] text-[#064E3B]';
                        keyBox = 'border-[#0F766E] bg-[#0F766E] text-white';
                      } else if (isSelected) {
                        rowStyle = 'border-[#B91C1C] bg-[#FEF2F2] text-[#7F1D1D]';
                        keyBox = 'border-[#B91C1C] bg-[#B91C1C] text-white';
                      }
                    }

                    return (
                      <button
                        key={oIdx}
                        type="button"
                        onClick={() => {
                          if (mode === 'practice') {
                            onRecordAnswer(activeQuestion.id, {
                              format: 'mcq',
                              selectedIndex: oIdx,
                              correct: oIdx === activeQuestion.correctIndex,
                            });
                          } else {
                            setExamAnswers((prev) => ({
                              ...prev,
                              [activeQuestion.id]: { selectedIndex: oIdx },
                            }));
                          }
                        }}
                        className={`flex min-h-[48px] w-full items-start gap-3 border px-3.5 py-3 text-left text-sm transition-colors ${rowStyle}`}
                      >
                        <span
                          className={`flex h-6 w-6 shrink-0 items-center justify-center border font-mono text-xs font-bold ${keyBox}`}
                        >
                          {LETTERS[oIdx]}
                        </span>
                        <span className="flex-1 leading-relaxed">{opt}</span>
                        {answeredPractice && isCorrectOpt && (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
                        )}
                        {answeredPractice && isSelected && !isCorrectOpt && (
                          <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#B91C1C]" />
                        )}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <form onSubmit={handleSubmitFillPractice} className="mt-5 space-y-2.5">
                  <div className="flex flex-col gap-2 sm:flex-row">
                    <div className="relative flex-1">
                      <input
                        type="text"
                        value={
                          mode === 'practice'
                            ? fillDrafts[activeQuestion.id] ??
                              savedAnswers[activeQuestion.id]?.userInput ??
                              ''
                            : examAnswers[activeQuestion.id]?.userInput ?? ''
                        }
                        onChange={(e) => {
                          const v = e.target.value;
                          if (mode === 'practice') {
                            setFillDrafts((prev) => ({ ...prev, [activeQuestion.id]: v }));
                          } else {
                            setExamAnswers((prev) => ({
                              ...prev,
                              [activeQuestion.id]: { userInput: v },
                            }));
                          }
                        }}
                        placeholder={activeQuestion.answerSpec?.placeholder ?? 'Enter answer'}
                        className="min-h-[44px] w-full border border-[#DFDDD4] bg-[#FAF9F6] px-3.5 py-2.5 pr-28 font-mono text-sm text-[#111318] focus:border-[#1D4ED8] focus:bg-white"
                      />
                      {activeQuestion.answerSpec?.unit && (
                        <span className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 border border-[#DFDDD4] bg-white px-2 py-0.5 font-mono text-[11px] font-semibold text-[#4B5262]">
                          {activeQuestion.answerSpec.unit}
                        </span>
                      )}
                    </div>
                    {mode === 'practice' && (
                      <button
                        type="submit"
                        className="min-h-[44px] bg-[#111318] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wide text-white hover:bg-[#1D4ED8]"
                      >
                        Check Answer
                      </button>
                    )}
                  </div>
                </form>
              )}

              {/* Integrated Calculator Toggle */}
              {activeQuestion.calcTool !== 'none' && calcAllowed && (
                <div className="mt-4">
                  <button
                    type="button"
                    onClick={() => setShowCalcDrawer((v) => !v)}
                    className="inline-flex min-h-[38px] items-center gap-1.5 border border-[#DFDDD4] bg-[#FAF9F6] px-3.5 py-2 font-mono text-xs font-semibold text-[#111318] hover:border-[#1D4ED8] hover:text-[#1D4ED8]"
                  >
                    <Calculator className="h-3.5 w-3.5 text-[#1D4ED8]" />
                    {showCalcDrawer ? 'Hide Calculator' : 'Open Integrated Calculator'}
                  </button>
                </div>
              )}

              {/* Post-Answer Evaluation & Worked Derivation */}
              {mode === 'practice' && savedAnswers[activeQuestion.id] && (
                <div
                  className={`mt-5 border-l-2 p-4 ${
                    savedAnswers[activeQuestion.id].correct
                      ? 'border-l-[#0F766E] bg-[#ECFDF5]/60'
                      : 'border-l-[#B91C1C] bg-[#FEF2F2]/60'
                  }`}
                >
                  <div className="flex items-center gap-2 text-sm font-bold text-[#111318]">
                    {savedAnswers[activeQuestion.id].correct ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-[#0F766E]" />
                        Correct
                      </>
                    ) : (
                      <>
                        <AlertCircle className="h-4 w-4 text-[#B91C1C]" />
                        Incorrect — Key:{' '}
                        <span className="font-mono">
                          {activeQuestion.format === 'mcq'
                            ? LETTERS[activeQuestion.correctIndex!]
                            : activeQuestion.answerSpec?.expected}
                        </span>
                      </>
                    )}
                  </div>

                  {activeQuestion.workedSteps && (
                    <ol className="mt-3 space-y-1 border border-[#DFDDD4] bg-white p-3 font-mono text-xs text-[#111318]">
                      {activeQuestion.workedSteps.map((s, idx) => (
                        <li key={idx}>
                          {idx + 1}. {s}
                        </li>
                      ))}
                    </ol>
                  )}

                  <p className="mt-3 text-xs leading-relaxed text-[#111318]">
                    {activeQuestion.explanation}
                  </p>
                  <div className="mt-2.5 border-t border-[#DFDDD4] pt-2 font-mono text-xs font-semibold text-[#4B5262]">
                    Takeaway: {activeQuestion.keyTakeaway}
                  </div>
                </div>
              )}

              {/* Footer Pagination */}
              <div className="mt-6 flex items-center justify-between border-t border-[#EFECE4] pt-4">
                <button
                  type="button"
                  disabled={(mode === 'practice' ? safeIdx : examIdx) === 0}
                  onClick={() =>
                    mode === 'practice'
                      ? setCurrentIdx((i) => Math.max(0, i - 1))
                      : setExamIdx((i) => Math.max(0, i - 1))
                  }
                  className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#DFDDD4] bg-white px-4 py-2 font-mono text-xs font-semibold text-[#111318] disabled:opacity-40 hover:border-[#111318]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Previous
                </button>

                <button
                  type="button"
                  disabled={
                    (mode === 'practice' ? safeIdx : examIdx) >=
                    (mode === 'practice' ? filteredQuestions.length : examQuestions.length) - 1
                  }
                  onClick={() =>
                    mode === 'practice'
                      ? setCurrentIdx((i) => Math.min(filteredQuestions.length - 1, i + 1))
                      : setExamIdx((i) => Math.min(examQuestions.length - 1, i + 1))
                  }
                  className="inline-flex min-h-[40px] items-center gap-1.5 bg-[#111318] px-4 py-2 font-mono text-xs font-semibold text-white disabled:opacity-40 hover:bg-[#1D4ED8]"
                >
                  Next Item
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {showCalcDrawer && calcAllowed && (
              <CalcToolbox defaultTab={activeQuestion.calcTool} compact />
            )}
          </div>

          {/* Item Navigator */}
          <aside className="border border-[#DFDDD4] bg-[#FFFFFF] p-5 lg:col-span-4">
            <div className="border-b border-[#EFECE4] pb-3">
              <h4 className="text-sm font-bold text-[#111318]">Item Navigator</h4>
              <p className="mt-0.5 font-mono text-[11px] text-[#4B5262]">
                {mode === 'practice'
                  ? 'Green = pass · Red = miss · Bottom line = Calc Fill'
                  : 'Blue = answered · Bottom line = Calc Fill'}
              </p>
            </div>
            <div className="mt-3.5 grid max-h-[460px] grid-cols-5 gap-1.5 overflow-y-auto pr-1 sm:grid-cols-7 lg:grid-cols-5">
              {(mode === 'practice' ? filteredQuestions : examQuestions).map((q, idx) => {
                const isCurrent = idx === (mode === 'practice' ? safeIdx : examIdx);
                let cellStyle = 'border-[#DFDDD4] bg-[#FAF9F6] text-[#111318]';

                if (mode === 'practice') {
                  const ans = savedAnswers[q.id];
                  if (ans?.correct) cellStyle = 'border-[#0F766E] bg-[#ECFDF5] text-[#064E3B]';
                  else if (ans && !ans.correct)
                    cellStyle = 'border-[#B91C1C] bg-[#FEF2F2] text-[#7F1D1D]';
                } else {
                  const eAns = examAnswers[q.id];
                  if (
                    eAns &&
                    (typeof eAns.selectedIndex === 'number' ||
                      (typeof eAns.userInput === 'string' && eAns.userInput.trim() !== ''))
                  ) {
                    cellStyle = 'border-[#1D4ED8] bg-[#EFF6FF] text-[#1E3A8A]';
                  }
                }

                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => (mode === 'practice' ? setCurrentIdx(idx) : setExamIdx(idx))}
                    className={`flex h-9 items-center justify-center border font-mono text-xs font-semibold tabular-nums transition-colors ${cellStyle} ${
                      isCurrent ? 'ring-2 ring-[#111318] ring-offset-1' : 'hover:border-[#111318]'
                    } ${q.format === 'fill' ? 'border-b-2 border-b-[#1D4ED8]' : ''}`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};
