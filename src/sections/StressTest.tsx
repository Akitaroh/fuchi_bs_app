import type { StressTestScenario } from '../domain/types';
import { fmtMan } from '../utils/format';
import { WhyChip, PeriodBreakdown } from '../ui/ResultParts';

interface Props { scenarios: StressTestScenario[] }

export function StressTest({ scenarios }: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6">
      <h3 className="text-lg font-bold text-gray-800 mb-4">📈 金利ストレステスト</h3>
      <p className="text-xs text-gray-500 mb-4">金利が上昇した場合の年間返済増額（概算）</p>
      <div className="space-y-3">
        {scenarios.map((s) => (
          <div key={s.deltaRate} className="bg-gray-50 rounded-lg px-4 py-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-gray-700">金利 +{s.deltaRate.toFixed(1)}%</span>
              <span className="text-base font-bold text-rose-600">+{fmtMan(s.annualIncrease)}/年</span>
            </div>
            <PeriodBreakdown annual={s.annualIncrease} format={fmtMan} className="mt-1" />
          </div>
        ))}
      </div>
      <WhyChip>
        金利+1%の影響は「元利均等返済・残年数ベース」の概算です。実際の返済条件により変動します。
      </WhyChip>
    </div>
  );
}
