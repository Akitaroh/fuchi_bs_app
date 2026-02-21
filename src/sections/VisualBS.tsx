import type { BSResult } from '../domain/types';
import { fmtMan, fmtPct } from '../utils/format';

interface Props { bs: BSResult }

export function VisualBS({ bs }: Props) {
  const maxBar = Math.max(bs.totalAssets, bs.totalLiabilities, 1);
  const barH = (v: number) => `${Math.max((v / maxBar) * 100, 5)}%`;

  return (
    <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6">
      <h3 className="text-lg font-bold text-gray-800 mb-4">🏠 統合バランスシート</h3>

      <div className="flex gap-4 mb-4" style={{ minHeight: 200 }}>
        {/* 左: 資産 */}
        <div className="flex-1">
          <div className="text-xs font-bold text-gray-500 mb-2 text-center">資産</div>
          <div className="rounded-xl overflow-hidden border border-gray-200 h-full flex flex-col justify-end">
            {bs.homeValue > 0 && <Bar label="自宅" value={bs.homeValue} color="bg-blue-100 text-blue-800" height={barH(bs.homeValue)} />}
            {bs.investmentPropValue > 0 && <Bar label="投資用不動産" value={bs.investmentPropValue} color="bg-violet-100 text-violet-800" height={barH(bs.investmentPropValue)} />}
            {bs.securitiesValue > 0 && <Bar label="証券" value={bs.securitiesValue} color="bg-indigo-100 text-indigo-800" height={barH(bs.securitiesValue)} />}
            {bs.cashValue > 0 && <Bar label="現金" value={bs.cashValue} color="bg-sky-100 text-sky-800" height={barH(bs.cashValue)} />}
            {bs.totalAssets === 0 && <div className="bg-gray-50 px-3 py-4 text-xs text-gray-400 text-center">資産なし</div>}
          </div>
        </div>

        {/* 右: 負債 */}
        <div className="flex-1">
          <div className="text-xs font-bold text-gray-500 mb-2 text-center">負債</div>
          <div className="rounded-xl overflow-hidden border border-gray-200 h-full flex flex-col justify-end">
            {bs.hlBalance > 0 && <Bar label="住宅ローン" value={bs.hlBalance} color="bg-rose-100 text-rose-800" height={barH(bs.hlBalance)} />}
            {bs.ilBalance > 0 && <Bar label="投資用ローン" value={bs.ilBalance} color="bg-orange-100 text-orange-800" height={barH(bs.ilBalance)} />}
            {bs.totalLiabilities === 0 && <div className="bg-gray-50 px-3 py-4 text-xs text-gray-400 text-center">負債なし</div>}
          </div>
        </div>
      </div>

      {/* 純資産（資産−負債）を下に強調 */}
      <div className={`rounded-xl p-4 text-center font-bold ${
        bs.netWorth >= 0 ? 'bg-emerald-50 border-2 border-emerald-300' : 'bg-red-50 border-2 border-red-300'
      }`}>
        <div className="text-xs text-gray-500 mb-1">純資産（= 資産 − 負債）</div>
        <div className={`text-2xl ${bs.netWorth >= 0 ? 'text-emerald-700' : 'text-red-700'}`}>
          {fmtMan(bs.netWorth)}
        </div>
        <div className="text-xs text-gray-500 mt-1">純資産比率: {fmtPct(bs.netWorthRatio)}</div>
      </div>
    </div>
  );
}

function Bar({ label, value, color, height }: { label: string; value: number; color: string; height: string }) {
  return (
    <div className={`px-3 py-2 text-xs ${color}`} style={{ minHeight: 28, height }}>
      <div className="font-semibold truncate">{label}</div>
      <div>{fmtMan(value)}</div>
    </div>
  );
}
