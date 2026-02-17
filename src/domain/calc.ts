import type {
  DiagnosisInput,
  DiagnosisResult,
  BSResult,
  StressTestResult,
  Level,
} from './types';
import { TH_L, TH_H, STRESS_SCENARIOS } from './constants';

/** 統合B/Sを計算 */
export function calcBS(input: DiagnosisInput): BSResult {
  const homeValue = input.Home_value ?? 0;
  const cash = input.Cash ?? 0;

  const assets = homeValue + input.Sec_total + cash;
  const liabilities = input.HL_balance + input.IL_balance_total;
  const net = assets - liabilities;
  const netAssetRatio = assets === 0 ? 0 : net / assets;

  // 自宅含み益（両方入力されている場合のみ）
  let homeUnrealized: number | undefined;
  if (input.Home_price != null && input.Home_value != null) {
    homeUnrealized = input.Home_value - input.Home_price;
  }

  return { assets, liabilities, net, netAssetRatio, homeUnrealized };
}

/** 金利ストレステスト（概算） */
export function calcStressTests(input: DiagnosisInput): StressTestResult[] {
  const totalLoan = input.HL_balance + input.IL_balance_total;
  return STRESS_SCENARIOS.map((deltaRate) => ({
    deltaRate,
    deltaCostYear: totalLoan * (deltaRate / 100),
  }));
}

/** LEVEL判定 */
export function calcLevel(input: DiagnosisInput): { level: Level; ratio: number } {
  if (input.Sec_total === 0) {
    return { level: 'H', ratio: Infinity };
  }
  const ratio = (input.HL_balance + input.IL_balance_total) / input.Sec_total;
  let level: Level;
  if (ratio < TH_L) {
    level = 'L';
  } else if (ratio < TH_H) {
    level = 'M';
  } else {
    level = 'H';
  }
  return { level, ratio };
}

/** 全計算を実行し結果をまとめる */
export function diagnose(input: DiagnosisInput): DiagnosisResult {
  const bs = calcBS(input);
  const stressTests = calcStressTests(input);
  const { level, ratio } = calcLevel(input);
  return { bs, stressTests, level, ratio };
}
