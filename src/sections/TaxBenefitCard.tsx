import type { DiagnosisInput } from '../domain/types';
import { fmtMan } from '../utils/format';
import { TAX_BENEFIT_TABLE } from '../domain/constants';
import { WhyChip } from '../ui/ResultParts';

interface Props { input: DiagnosisInput }

export function TaxBenefitCard({ input }: Props) {
  const income = input.annualIncome ?? 0;
  const benefit = TAX_BENEFIT_TABLE.find((r) => income >= r.minIncome)?.benefit ?? 0;
  if (benefit === 0) return null;

  return (
    <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6">
      <h3 className="text-lg font-bold text-gray-800 mb-3">🧾 節税メリット概算</h3>
      <div className="bg-green-50 border border-green-200 rounded-xl p-4 text-center">
        <div className="text-xs text-green-600 mb-1">不動産活用による年間節税額（概算）</div>
        <div className="text-2xl font-black text-green-800">{fmtMan(benefit)}</div>
        <div className="text-xs text-gray-500 mt-1">年収{fmtMan(income)}・投資用ローンありの場合</div>
      </div>
      <WhyChip>
        節税額は年収帯からの概算です。実際の所得控除・個人の条件により変動します。
      </WhyChip>
    </div>
  );
}
