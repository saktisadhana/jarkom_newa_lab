import { useState } from 'react';
import { Uas } from './components/Uas';
import { Menu } from 'lucide-react';
import { Sidebar } from './components/Sidebar';
import { DashboardView } from './components/DashboardView';
import { QuizView } from './components/QuizView';
import { CalcToolbox } from './components/CalcToolbox';
import { MateriView } from './components/MateriView';
import { useJarkomProgress } from './hooks/useJarkomProgress';
import type { ChapterId, DifficultyTier, NavTab, QuestionFormat } from './types/jarkom';

export function App() {
  const [activeTab, setActiveTab] = useState<NavTab>(() => {
    try {
      const t=sessionStorage.getItem('jarkom-view')
      if(t==='uas'||t==='materiUas')return t
    } catch { /* Penyimpanan privat */ }
    return 'beranda'
  })
  function navigasi(t:NavTab){
    try { sessionStorage.setItem('jarkom-view',t) } catch { /* Tetap bisa belajar */ }
    setActiveTab(t)
    window.scrollTo(0,0)
  };
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [tierFilter, setTierFilter] = useState<DifficultyTier | 'all'>('all');
  const [chapterFilter, setChapterFilter] = useState<ChapterId | 'all'>('all');
  const [formatFilter, setFormatFilter] = useState<QuestionFormat | 'all'>('all');
  const [wrongOnly, setWrongOnly] = useState(false);
  const [autoStartExam, setAutoStartExam] = useState(false);

  const { progress, metrics, recordAnswer, addExamRecord, resetProgress } =
    useJarkomProgress();

  const handleStartExam = () => {
    setAutoStartExam(true);
    setActiveTab('quiz');
  };

  const handleJumpToTier = (tier: DifficultyTier) => {
    setTierFilter(tier);
    setChapterFilter('all');
    setFormatFilter('all');
    setWrongOnly(false);
    setAutoStartExam(false);
    setActiveTab('quiz');
  };

  const handleJumpToFill = () => {
    setTierFilter('all');
    setChapterFilter('all');
    setFormatFilter('fill');
    setWrongOnly(false);
    setAutoStartExam(false);
    setActiveTab('quiz');
  };

  const handleJumpToChapter = (chapter: ChapterId) => {
    setTierFilter('all');
    setChapterFilter(chapter);
    setFormatFilter('all');
    setWrongOnly(false);
    setAutoStartExam(false);
    setActiveTab('quiz');
  };

  const handleJumpToWrong = () => {
    setTierFilter('all');
    setChapterFilter('all');
    setFormatFilter('all');
    setWrongOnly(true);
    setAutoStartExam(false);
    setActiveTab('quiz');
  };

  return (
    <div className="flex min-h-screen bg-[#F6F5F0] text-[#111318]">
      <Sidebar
        activeTab={activeTab}
        onSelectTab={(tab) => {
          if (tab === 'quiz') {
            setTierFilter('all');
            setChapterFilter('all');
            setFormatFilter('all');
            setWrongOnly(false);
          }
          navigasi(tab);
        }}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        overallMastery={metrics.overallMastery}
        byChapter={metrics.byChapter}
        byTier={metrics.byTier}
        onResetProgress={resetProgress}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-[#DFDDD4] bg-[#FFFFFF] px-4 py-2.5 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="inline-flex min-h-[40px] items-center gap-2 border border-[#DFDDD4] px-3 py-1.5 font-mono text-xs font-semibold text-[#111318]"
          >
            <Menu className="h-4 w-4" />
            Menu
          </button>
          <span className="text-sm font-bold tracking-tight text-[#111318]">Jarkom Lab</span>
          <span className="border border-[#DFDDD4] bg-[#FAF9F6] px-2.5 py-1 font-mono text-xs font-bold text-[#1D4ED8] tabular-nums">
            UAS 26/27
          </span>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 p-4 sm:p-6 lg:p-8">
          {(activeTab === 'beranda' || activeTab === 'uas' || activeTab === 'materiUas') && (
            <Uas beranda={activeTab==='beranda'} belajar={activeTab === 'materiUas'} buka={v => {
              navigasi(v ? 'materiUas' : 'uas')
            }} />
          )}
          {activeTab === 'dashboard' && (
            <DashboardView
              metrics={metrics}
              examHistory={progress.examHistory}
              onStartExam={handleStartExam}
              onJumpToTier={handleJumpToTier}
              onJumpToFill={handleJumpToFill}
              onJumpToChapter={handleJumpToChapter}
              onNavigate={setActiveTab}
            />
          )}

          {activeTab === 'quiz' && (
            <QuizView
              initialTierFilter={tierFilter}
              initialChapterFilter={chapterFilter}
              initialFormatFilter={formatFilter}
              initialWrongOnly={wrongOnly}
              autoStartExam={autoStartExam}
              onConsumedAutoExam={() => setAutoStartExam(false)}
              savedAnswers={progress.answers}
              onRecordAnswer={recordAnswer}
              onSaveExamRecord={addExamRecord}
            />
          )}

          {activeTab === 'calc' && (
            <div className="space-y-5">
              <div className="border border-[#DFDDD4] bg-[#FFFFFF] p-6">
                <div className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#1D4ED8]">
                  Quantitative Verification Lab
                </div>
                <h2 className="mt-1 text-2xl font-bold tracking-tight text-[#111318]">
                  Computer Networks Calculation Lab (Chapters 4–6)
                </h2>
                <p className="mt-1.5 text-sm text-[#4B5262]">
                  Interactive solver for CIDR subnetting &amp; Longest Prefix Matching, IPv4
                  fragmentation offsets, modulo-2 XOR CRC steps, ALOHA, CSMA/CD efficiency, and
                  RFC 3439 router buffers.
                </p>
              </div>
              <CalcToolbox defaultTab="cidr" />
            </div>
          )}

          {activeTab === 'reference' && (
            <MateriView
              answers={progress.answers}
              onJumpToChapter={handleJumpToChapter}
              onJumpToWrongPractice={handleJumpToWrong}
            />
          )}
        </main>
      </div>
    </div>
  );
}

export default App;
