import type { RenterComparison } from '../domain/types';
import { fmtMan } from '../utils/format';

interface Props { rc: RenterComparison }

export function RenterBSCompare({ rc }: Props) {
  return (
    <div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6">
      <h3 className="text-lg font-bold text-gray-800 mb-4">🏢 賃貸 vs 自己居住投資</h3>

      <div className="grid grid-cols-2 gap-4 mb-4">
        {/* 賃貸（赤） */}
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 text-center">
          <div className="text-xs font-bold text-red-500 mb-2">賃貸のまま</div>
          <div className="text-sm text-gray-600 mb-1">10年間の家賃</div>
          <div className="text-xl font-black text-red-700">{fmtMan(rc.tenYearRent)}</div>
          <div className="text-xs text-gray-500 mt-2">B/S上の資産 = <span className="font-bold text-red-600">0</span></div>
        </div>

        {/* 購入（緑） */}
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 text-center">
          <div className="text-xs font-bold text-emerald-500 mb-2">自己居住投資に転換</div>
          <div className="text-sm text-gray-600 mb-1">10年後に残る可能性</div>
          <div className="text-xl font-black text-emerald-700">{fmtMan(rc.possibleAssetIfBuy)}</div>
          <div className="text-xs text-gray-500 mt-2">B/S上に<span className="font-bold text-emerald-600">資産が残る</span></div>
        </div>
      </div>

      {/* 短文メッセージ（PRD 3.6） */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-800">
        支払いは同じでも、B/Sに資産が残るかが違います。<br />
        ここが「純資産を増やすゲーム」の入口です。
      </div>
    </div>
  );
}
