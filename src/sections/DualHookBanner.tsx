import type { EngineResult, DiagnosisInput } from '../domain/types';
import { fmtMan } from '../utils/format';
import { WhyChip, PeriodBreakdown } from '../ui/ResultParts';

interface Props { result: EngineResult; input: DiagnosisInput }

export function DualHookBanner({ result, input }: Props) {
  const { negativeHook, positiveHook, forexShock, flags } = result;
  const hasSec = (input.securitiesTotal ?? 0) > 0;

  return (
    <div className="grid md:grid-cols-2 gap-4">
      {/* ネガティブ（赤） */}
      <div className="bg-red-50 border-2 border-red-300 rounded-2xl p-5">
        <div className="text-xs font-bold text-red-500 mb-1">⚠️ 年間リスク額（概算）</div>
        <div className="text-3xl font-black text-red-700">{fmtMan(negativeHook.totalAnnual)}</div>
        <PeriodBreakdown annual={negativeHook.totalAnnual} format={fmtMan} className="mt-1 text-red-400" />

        {/* ピル */}
        <div className="flex flex-wrap gap-2 mt-3">
          <span className="px-2 py-0.5 bg-red-100 text-red-600 text-xs rounded-full">
            金利+1%: {fmtMan(negativeHook.stressPlus1Pct.annualIncrease)}/年
          </span>
          <span className="px-2 py-0.5 bg-red-100 text-red-600 text-xs rounded-full">
            機会損失: {fmtMan(negativeHook.opportunityCost.annualOppCost)}/年
          </span>
          {flags.isRenter && input.monthlyRent && (
            <span className="px-2 py-0.5 bg-red-100 text-red-600 text-xs rounded-full">
              家賃: {fmtMan(input.monthlyRent * 12)}/年
            </span>
          )}
          {hasSec && (
            <span className="px-2 py-0.5 bg-orange-100 text-orange-600 text-xs rounded-full">
              為替変動（参考）: {fmtMan(forexShock.yenAppreciation10Pct)}
            </span>
          )}
        </div>

        <WhyChip>
          金利+1%の影響は「元利均等返済・残年数ベース」の概算です。為替は変動します。ここでは円高10%の参考例として表示しています。
        </WhyChip>
      </div>

      {/* ポジティブ（緑） */}
      <div className="bg-emerald-50 border-2 border-emerald-300 rounded-2xl p-5">
        <div className="text-xs font-bold text-emerald-500 mb-1">💡 打ち手（年間メリット概算）</div>
        {positiveHook.type !== 'none' ? (
          <>
            <div className="text-3xl font-black text-emerald-700">{fmtMan(positiveHook.annualValue)}</div>
            <PeriodBreakdown annual={positiveHook.annualValue} format={fmtMan} className="mt-1 text-emerald-400" />
            <p className="text-sm text-emerald-700 mt-2 font-semibold">{positiveHook.label}</p>
          </>
        ) : (
          <div className="text-sm text-gray-500 mt-2">現在の入力条件では特定の打ち手が見つかりませんでした。詳細は無料相談をご利用ください。</div>
        )}
      </div>
    </div>
  );
}
