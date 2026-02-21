import type { DiagnosisInput } from '../domain/types';

interface Props { input: DiagnosisInput }

export function IncorporationHint({ input }: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6">
      <h3 className="text-lg font-bold text-gray-800 mb-3">🏢 法人化ヒント</h3>
      <div className="bg-violet-50 border border-violet-200 rounded-xl p-4">
        <p className="text-sm text-violet-800 mb-2">
          年収{input.annualIncome}万円以上 × 投資用不動産ローンをお持ちの場合、
          <span className="font-bold">法人化による節税メリット</span>が大きくなる可能性があります。
        </p>
        <p className="text-xs text-violet-600">
          ※ 具体的な試算には個別相談が必要です。
        </p>
      </div>
    </div>
  );
}
