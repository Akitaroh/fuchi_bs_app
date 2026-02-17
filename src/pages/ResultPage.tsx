import { useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { diagnose } from '../domain/calc';
import { LEVEL_DESCRIPTIONS } from '../domain/constants';
import { formatYen, formatPercent } from '../utils/format';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { StepIndicator } from '../ui/StepIndicator';
import type { DiagnosisInput } from '../domain/types';

interface Props {
  input: DiagnosisInput;
}

const STEP_LABELS = ['必須入力', '任意入力', '結果', 'レポート'];

const LEVEL_COLORS = {
  L: { bg: 'bg-emerald-50', border: 'border-emerald-400', text: 'text-emerald-700', badge: 'bg-emerald-500' },
  M: { bg: 'bg-amber-50', border: 'border-amber-400', text: 'text-amber-700', badge: 'bg-amber-500' },
  H: { bg: 'bg-red-50', border: 'border-red-400', text: 'text-red-700', badge: 'bg-red-500' },
};

export function ResultPage({ input }: Props) {
  const navigate = useNavigate();
  const result = useMemo(() => diagnose(input), [input]);
  const lc = LEVEL_COLORS[result.level];

  const hasHome = input.Home_value != null && input.Home_value > 0;
  const hasCash = input.Cash != null && input.Cash > 0;

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <StepIndicator currentStep={3} totalSteps={4} labels={STEP_LABELS} />

        <h2 className="text-2xl font-extrabold text-gray-900 text-center mb-8">
          📊 診断結果
        </h2>

        <div className="grid gap-6">
          {/* ===== LEVEL ===== */}
          <Card title="LEVEL判定" icon="🎯">
            <div className={`rounded-xl p-6 ${lc.bg} border-2 ${lc.border} text-center`}>
              <div className={`inline-block px-6 py-2 rounded-full text-white font-black text-3xl ${lc.badge} mb-3`}>
                LEVEL {result.level}
              </div>
              <p className={`text-sm font-medium ${lc.text}`}>
                {LEVEL_DESCRIPTIONS[result.level]}
              </p>
              {isFinite(result.ratio) && (
                <p className="text-xs text-gray-500 mt-2">
                  ローン/証券比率: {result.ratio.toFixed(2)} 倍
                </p>
              )}
            </div>
          </Card>

          {/* ===== 統合B/S ===== */}
          <Card title="統合バランスシート" icon="🏠">
            {/* B/S バーチャート */}
            <div className="flex gap-4 mb-6">
              {/* 資産列 */}
              <div className="flex-1">
                <div className="text-xs font-bold text-gray-500 mb-2 text-center">資産</div>
                <div className="rounded-xl overflow-hidden border border-gray-200">
                  {hasHome && input.Home_value! > 0 && (
                    <div
                      className="bg-blue-100 px-3 py-2 text-xs text-blue-800"
                      style={{
                        minHeight: result.bs.assets > 0
                          ? `${Math.max((input.Home_value! / result.bs.assets) * 160, 28)}px`
                          : '28px',
                      }}
                    >
                      <div className="font-semibold">自宅</div>
                      <div>{formatYen(input.Home_value!)}</div>
                    </div>
                  )}
                  {input.Sec_total > 0 && (
                    <div
                      className="bg-indigo-100 px-3 py-2 text-xs text-indigo-800"
                      style={{
                        minHeight: result.bs.assets > 0
                          ? `${Math.max((input.Sec_total / result.bs.assets) * 160, 28)}px`
                          : '28px',
                      }}
                    >
                      <div className="font-semibold">証券</div>
                      <div>{formatYen(input.Sec_total)}</div>
                    </div>
                  )}
                  {hasCash && input.Cash! > 0 && (
                    <div
                      className="bg-sky-100 px-3 py-2 text-xs text-sky-800"
                      style={{
                        minHeight: result.bs.assets > 0
                          ? `${Math.max((input.Cash! / result.bs.assets) * 160, 28)}px`
                          : '28px',
                      }}
                    >
                      <div className="font-semibold">現金</div>
                      <div>{formatYen(input.Cash!)}</div>
                    </div>
                  )}
                  {result.bs.assets === 0 && (
                    <div className="bg-gray-50 px-3 py-4 text-xs text-gray-400 text-center">
                      資産なし
                    </div>
                  )}
                </div>
              </div>

              {/* 負債・純資産列 */}
              <div className="flex-1">
                <div className="text-xs font-bold text-gray-500 mb-2 text-center">負債・純資産</div>
                <div className="rounded-xl overflow-hidden border border-gray-200">
                  {input.HL_balance > 0 && (
                    <div
                      className="bg-rose-100 px-3 py-2 text-xs text-rose-800"
                      style={{
                        minHeight: result.bs.assets > 0
                          ? `${Math.max((input.HL_balance / result.bs.assets) * 160, 28)}px`
                          : '28px',
                      }}
                    >
                      <div className="font-semibold">住宅ローン</div>
                      <div>{formatYen(input.HL_balance)}</div>
                    </div>
                  )}
                  {input.IL_balance_total > 0 && (
                    <div
                      className="bg-orange-100 px-3 py-2 text-xs text-orange-800"
                      style={{
                        minHeight: result.bs.assets > 0
                          ? `${Math.max((input.IL_balance_total / result.bs.assets) * 160, 28)}px`
                          : '28px',
                      }}
                    >
                      <div className="font-semibold">投資用ローン</div>
                      <div>{formatYen(input.IL_balance_total)}</div>
                    </div>
                  )}
                  {result.bs.net !== 0 && (
                    <div
                      className={`px-3 py-2 text-xs ${
                        result.bs.net >= 0
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-red-100 text-red-800'
                      }`}
                      style={{
                        minHeight: result.bs.assets > 0
                          ? `${Math.max((Math.abs(result.bs.net) / result.bs.assets) * 160, 28)}px`
                          : '28px',
                      }}
                    >
                      <div className="font-semibold">純資産</div>
                      <div>{formatYen(result.bs.net)}</div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* 数値サマリ */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-gray-50 rounded-lg p-3 text-center">
                <div className="text-xs text-gray-500">総資産</div>
                <div className="text-lg font-bold text-gray-800">{formatYen(result.bs.assets)}</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-3 text-center">
                <div className="text-xs text-gray-500">総負債</div>
                <div className="text-lg font-bold text-rose-600">{formatYen(result.bs.liabilities)}</div>
              </div>
              <div className="bg-gray-50 rounded-lg p-3 text-center">
                <div className="text-xs text-gray-500">純資産</div>
                <div className={`text-lg font-bold ${result.bs.net >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                  {formatYen(result.bs.net)}
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-3 text-center">
                <div className="text-xs text-gray-500">純資産比率</div>
                <div className={`text-lg font-bold ${result.bs.netAssetRatio >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                  {formatPercent(result.bs.netAssetRatio)}
                </div>
              </div>
            </div>

            {/* 含み益 */}
            {result.bs.homeUnrealized != null && (
              <div className={`mt-4 p-3 rounded-lg text-sm ${
                result.bs.homeUnrealized > 0
                  ? 'bg-emerald-50 text-emerald-700'
                  : result.bs.homeUnrealized < 0
                  ? 'bg-red-50 text-red-700'
                  : 'bg-gray-50 text-gray-600'
              }`}>
                🏠 自宅含み益: {formatYen(result.bs.homeUnrealized)}
                <span className="ml-2">
                  {result.bs.homeUnrealized > 0
                    ? '— 含み益が出ています'
                    : result.bs.homeUnrealized < 0
                    ? '— 含み損の可能性があります'
                    : '— 概ねトントンです'}
                </span>
              </div>
            )}
          </Card>

          {/* ===== 金利ストレステスト ===== */}
          <Card title="金利ストレステスト" icon="📈">
            <p className="text-xs text-gray-500 mb-4">
              金利が上昇した場合の年間負担増（概算）
            </p>
            <div className="space-y-3">
              {result.stressTests.map((st) => (
                <div
                  key={st.deltaRate}
                  className="flex items-center justify-between bg-gray-50 rounded-lg px-4 py-3"
                >
                  <span className="text-sm font-semibold text-gray-700">
                    金利 +{st.deltaRate.toFixed(1)}%
                  </span>
                  <span className="text-base font-bold text-rose-600">
                    +{formatYen(st.deltaCostYear)}/年
                  </span>
                </div>
              ))}
            </div>
            <p className="text-xs text-gray-400 mt-3">
              ※ 簡易概算（ローン残高 × 金利上昇幅）で算出。元利均等返済の精緻試算はMVP後の対応予定です。
            </p>
          </Card>
        </div>

        {/* Actions */}
        <div className="flex gap-3 mt-8 max-w-md mx-auto">
          <Button variant="secondary" onClick={() => navigate('/input')} className="flex-1">
            ← 入力に戻る
          </Button>
          <Button onClick={() => navigate('/report')} className="flex-1">
            レポート →
          </Button>
        </div>
      </div>
    </div>
  );
}
