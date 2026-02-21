import type { DiagnosisInput } from '../domain/types';
import { getLoanStage } from '../domain/calc';

interface Props { input: DiagnosisInput }

const STAGE_INFO = {
  early: {
    label: '初期（返済開始〜）',
    color: 'bg-blue-50 border-blue-200 text-blue-800',
    icon: '🏁',
    desc: '利息負担が大きい時期。繰上返済のインパクトが最大です。金利タイプの見直しも有効。',
  },
  mid: {
    label: '中期（折り返し地点）',
    color: 'bg-amber-50 border-amber-200 text-amber-800',
    icon: '⏳',
    desc: '元本が徐々に減る段階。借換や追加投資を検討するタイミング。含み益があれば次の一手を考えましょう。',
  },
  late: {
    label: '後期（返済終盤）',
    color: 'bg-emerald-50 border-emerald-200 text-emerald-800',
    icon: '🎯',
    desc: '完済が見えてきました。返済余力を活用して次の資産形成にシフトする好機です。',
  },
};

export function LoanStageCard({ input }: Props) {
  const hlYears = input.hlRemainingYears ?? 0;
  const ilYears = input.ilRemainingYears ?? 0;
  const maxYears = Math.max(hlYears, ilYears);
  if (maxYears <= 0) return null;

  const stage = getLoanStage(maxYears);
  const info = STAGE_INFO[stage];

  return (
    <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6">
      <h3 className="text-lg font-bold text-gray-800 mb-3">📅 ローンステージ</h3>
      <div className={`rounded-xl border p-4 ${info.color}`}>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xl">{info.icon}</span>
          <span className="font-bold">{info.label}</span>
        </div>
        <p className="text-sm">{info.desc}</p>
        <p className="text-xs mt-2 opacity-70">最長残存年数: {maxYears}年</p>
      </div>
    </div>
  );
}
