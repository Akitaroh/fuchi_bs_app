import type { ReactNode } from 'react';

interface StepLayoutProps {
  step: number;
  totalSteps: number;
  title: string;
  subtitle?: string;
  children: ReactNode;
  onBack?: () => void;
  onNext: () => void;
  nextLabel?: string;
  nextDisabled?: boolean;
  showSkip?: boolean;
  onSkip?: () => void;
}

const STEP_LABELS = ['住まい', '自宅 / 家賃', '投資用', '証券・現金', '年収・年齢'];

export function StepLayout({
  step,
  totalSteps,
  title,
  subtitle,
  children,
  onBack,
  onNext,
  nextLabel = '次へ →',
  nextDisabled = false,
  showSkip = false,
  onSkip,
}: StepLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-md mx-auto">
        {/* Step Indicator */}
        <div className="flex items-center justify-center gap-1.5 mb-6">
          {Array.from({ length: totalSteps }, (_, i) => {
            const s = i + 1;
            const active = s === step;
            const done = s < step;
            return (
              <div key={s} className="flex items-center gap-1.5">
                <div className="flex flex-col items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                    active ? 'bg-blue-600 text-white scale-110' : done ? 'bg-blue-200 text-blue-700' : 'bg-gray-200 text-gray-400'
                  }`}>
                    {done ? '✓' : s}
                  </div>
                  <span className={`text-[10px] mt-0.5 w-12 text-center leading-tight ${active ? 'text-blue-600 font-semibold' : 'text-gray-400'}`}>
                    {STEP_LABELS[i] ?? ''}
                  </span>
                </div>
                {i < totalSteps - 1 && (
                  <div className={`w-4 h-0.5 mb-4 ${done ? 'bg-blue-300' : 'bg-gray-200'}`} />
                )}
              </div>
            );
          })}
        </div>

        {/* Card */}
        <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 mb-1">{title}</h2>
          {subtitle && <p className="text-sm text-gray-500 mb-5">{subtitle}</p>}
          {!subtitle && <div className="mb-5" />}

          {children}

          <div className="flex gap-3 mt-8">
            {onBack && (
              <button onClick={onBack} className="flex-1 px-4 py-3 rounded-xl font-semibold text-blue-600 border-2 border-blue-600 bg-white hover:bg-gray-50 cursor-pointer transition-colors">
                ← 戻る
              </button>
            )}
            <button
              onClick={onNext}
              disabled={nextDisabled}
              className="flex-1 px-4 py-3 rounded-xl font-semibold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors shadow-lg"
            >
              {nextLabel}
            </button>
          </div>

          {showSkip && onSkip && (
            <div className="text-center mt-3">
              <button onClick={onSkip} className="text-sm text-blue-500 hover:text-blue-700 underline cursor-pointer">
                この項目をスキップ
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
