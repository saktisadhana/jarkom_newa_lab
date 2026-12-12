import { useCallback, useEffect, useMemo, useState } from 'react';
import { ALL_QUESTIONS } from '../data/allQuestions';
import type { AnswerRecord, ChapterId, DifficultyTier, ExamRecord, StudyProgress } from '../types/jarkom';

const STORAGE_KEY = 'jarkom-quiz-lab-v2-en-eas';

const EMPTY_PROGRESS: StudyProgress = {
  answers: {},
  examHistory: [],
};

function loadProgress(): StudyProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return EMPTY_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<StudyProgress>;
    return {
      answers: parsed.answers ?? {},
      examHistory: Array.isArray(parsed.examHistory) ? parsed.examHistory : [],
    };
  } catch {
    return EMPTY_PROGRESS;
  }
}

export function useJarkomProgress() {
  const [progress, setProgress] = useState<StudyProgress>(() => loadProgress());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore quota issues
    }
  }, [progress]);

  const recordAnswer = useCallback((questionId: string, record: AnswerRecord) => {
    setProgress((prev) => ({
      ...prev,
      answers: {
        ...prev.answers,
        [questionId]: record,
      },
    }));
  }, []);

  const addExamRecord = useCallback((entry: ExamRecord) => {
    setProgress((prev) => ({
      ...prev,
      examHistory: [entry, ...prev.examHistory].slice(0, 12),
    }));
  }, []);

  const resetProgress = useCallback(() => {
    setProgress(EMPTY_PROGRESS);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  }, []);

  const metrics = useMemo(() => {
    const byChapter: Record<ChapterId, { correct: number; attempted: number; total: number }> = {
      ch4: { correct: 0, attempted: 0, total: 0 },
      ch5: { correct: 0, attempted: 0, total: 0 },
      ch6: { correct: 0, attempted: 0, total: 0 },
    };

    const byTier: Record<DifficultyTier, { correct: number; attempted: number; total: number }> = {
      easy: { correct: 0, attempted: 0, total: 0 },
      medium: { correct: 0, attempted: 0, total: 0 },
      hard: { correct: 0, attempted: 0, total: 0 },
      hots: { correct: 0, attempted: 0, total: 0 },
    };

    let totalCorrect = 0;
    let totalAttempted = 0;
    let fillCorrect = 0;
    let fillTotal = 0;
    let mcqCorrect = 0;
    let mcqTotal = 0;

    for (const q of ALL_QUESTIONS) {
      byChapter[q.chapter].total++;
      byTier[q.difficulty].total++;
      if (q.format === 'fill') fillTotal++;
      else mcqTotal++;

      const ans = progress.answers[q.id];
      if (ans) {
        totalAttempted++;
        byChapter[q.chapter].attempted++;
        byTier[q.difficulty].attempted++;
        if (ans.correct) {
          totalCorrect++;
          byChapter[q.chapter].correct++;
          byTier[q.difficulty].correct++;
          if (q.format === 'fill') fillCorrect++;
          else mcqCorrect++;
        }
      }
    }

    const overallMastery = Math.round(
      (totalCorrect / Math.max(1, ALL_QUESTIONS.length)) * 100,
    );

    return {
      totalQuestions: ALL_QUESTIONS.length,
      totalCorrect,
      totalAttempted,
      overallMastery,
      byChapter,
      byTier,
      mcqCorrect,
      mcqTotal,
      fillCorrect,
      fillTotal,
    };
  }, [progress]);

  return {
    progress,
    metrics,
    recordAnswer,
    addExamRecord,
    resetProgress,
  };
}
