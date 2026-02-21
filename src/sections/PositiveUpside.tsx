import type { PositiveHook, UnrealizedGain } from '../domain/types';
import { fmtMan } from '../utils/format';
import { WhyChip, PeriodBreakdown } from '../ui/ResultParts';

interface Props { hook: PositiveHook; ug: UnrealizedGain }

export function PositiveUpside({ hook, ug }: Props) {
  if (hook.type === 'none') return null;

  return (
    <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6">
      <h3 className="text-lg font-bold text-gray-800 mb-4">💡 ポジティブな打ち手</h3>

      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 mb-4">
        <div className="text-sm font-semibold text-emerald-700 mb-1">{hook.label}</div>
        <div className="text-2xl font-black text-emerald-800">{fmtMan(hook.annualValue)}</div>
        <PeriodBreakdown annual={hook.annualValue} format={fmtMan} className="mt-1 text-emerald-500" />
      </div>

      {/* 含み益閾値の意味づけ（PRD 3.7） */}
      {(ug.tier === 'over300' || ug.tier === 'over500') && (
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-xs text-amber-800">
          <p className="mb-1">📌 含み益300万円は、次の打ち手（担保活用・売却）が現実味を帯び始める目安です。</p>
          {ug.tier === 'over500' && (
            <p>📌 500万円超では、次のアセット規模をより大きく見積もる設計です（概算）。</p>
          )}
        </div>
      )}

      <WhyChip>
        {hook.type === 'taxBenefit' && '節税額は年収帯からの概算です（条件により変動します）。'}
        {hook.type === 'unrealizedGainBonus' && '含み益ボーナスは「目安」を超えた場合の参考値です。'}
        {hook.type === 'renterAssetization' && '賃貸から自己居住投資への転換によるメリットの概算です。'}
      </WhyChip>
    </div>
  );
}
