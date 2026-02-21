import { useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import type { DiagnosisInput, ResultViewMode } from '../domain/types';
import { runEngineA } from '../domain/calc';
import { DualHookBanner } from '../sections/DualHookBanner';
import { VisualBS } from '../sections/VisualBS';
import { RenterBSCompare } from '../sections/RenterBSCompare';
import { StressTest } from '../sections/StressTest';
import { PositiveUpside } from '../sections/PositiveUpside';
import { IncorporationHint } from '../sections/IncorporationHint';
import { LoanStageCard } from '../sections/LoanStageCard';
import { TaxBenefitCard } from '../sections/TaxBenefitCard';
import { AiReport } from '../sections/AiReport';

const VIEW_LABELS: { mode: ResultViewMode; label: string; emoji: string }[] = [
  { mode: 'defense', label: '守りを固める', emoji: '🛡️' },
  { mode: 'offense', label: '攻めの資産形成', emoji: '⚔️' },
  { mode: 'delegate', label: 'プロに任せる', emoji: '🤝' },
];

export default function ResultPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const input = location.state as DiagnosisInput | undefined;

  const [viewMode, setViewMode] = useState<ResultViewMode>('defense');

  const result = useMemo(() => (input ? runEngineA(input) : null), [input]);

  if (!input || !result) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <p className="text-gray-600 mb-4">診断データがありません</p>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg"
          >
            トップに戻る
          </button>
        </div>
      </div>
    );
  }

  /* --- Section Rendering Helpers --- */
  const dualHook = <DualHookBanner key="dual" result={result} input={input} />;
  const stressOrRenter = result.flags.isRenter
    ? (result.renterComparison ? <RenterBSCompare key="renter" rc={result.renterComparison} /> : null)
    : <StressTest key="stress" scenarios={result.stressTests} />;
  const visualBS = <VisualBS key="bs" bs={result.bs} />;
  const loanStage = !result.flags.isRenter
    ? <LoanStageCard key="loan" input={input} />
    : null;
  const taxBenefit = result.flags.showTaxBenefit
    ? <TaxBenefitCard key="tax" input={input} />
    : null;
  const incorporation = result.flags.showIncorporation
    ? <IncorporationHint key="inc" input={input} />
    : null;
  const positive = <PositiveUpside key="pos" hook={result.positiveHook} ug={result.unrealizedGain} />;
  const aiReport = <AiReport key="ai" />;

  /* --- View Mode Section Ordering (PRD 3.1.5) --- */
  const sectionsByMode: Record<ResultViewMode, React.ReactNode[]> = {
    defense: [dualHook, stressOrRenter, visualBS, loanStage, taxBenefit, incorporation, positive, aiReport],
    offense: [dualHook, positive, incorporation, taxBenefit, visualBS, loanStage, stressOrRenter, aiReport],
    delegate: [dualHook, visualBS, stressOrRenter, positive, loanStage, taxBenefit, incorporation, aiReport],
  };

  const sections = sectionsByMode[viewMode].filter(Boolean);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 pb-12">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-md mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-sm font-bold text-gray-800">📊 診断結果</h1>
          <button
            onClick={() => navigate('/')}
            className="text-xs text-indigo-600 font-medium"
          >
            トップへ
          </button>
        </div>
      </header>

      {/* View Mode Segment */}
      <div className="max-w-md mx-auto px-4 mt-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-1 flex gap-1">
          {VIEW_LABELS.map(({ mode, label, emoji }) => (
            <button
              key={mode}
              onClick={() => setViewMode(mode)}
              className={`flex-1 py-2 rounded-lg text-xs font-semibold transition-all ${
                viewMode === mode
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              {emoji} {label}
            </button>
          ))}
        </div>
      </div>

      {/* Sections */}
      <div className="max-w-md mx-auto px-4 mt-6 space-y-5">
        {sections}
      </div>

      {/* Retry */}
      <div className="max-w-md mx-auto px-4 mt-8 text-center">
        <button
          onClick={() => navigate('/step/1')}
          className="text-sm text-indigo-600 underline"
        >
          もう一度診断する
        </button>
      </div>
    </div>
  );
}
