/** 入力データ型 */
export interface DiagnosisInput {
  // 必須
  HL_balance: number;        // 住宅ローン残高（円）
  IL_balance_total: number;  // 投資用ローン残高合計（円）
  Sec_total: number;         // 証券資産合計（円）

  // 任意
  Home_price?: number;       // 自宅購入価格（円）
  Home_value?: number;       // 自宅現在価値（円）
  Cash?: number;             // 現金（円）
  HL_rate?: number;          // 住宅ローン金利（%/年）
  IL_rate?: number;          // 投資用ローン金利（%/年）
}

/** 統合B/S計算結果 */
export interface BSResult {
  assets: number;            // 総資産
  liabilities: number;       // 総負債
  net: number;               // 純資産
  netAssetRatio: number;     // 純資産比率
  homeUnrealized?: number;   // 自宅含み益（任意）
}

/** 金利ストレステスト結果 */
export interface StressTestResult {
  deltaRate: number;         // 金利上昇幅（%）
  deltaCostYear: number;     // 年間負担増（円）
}

/** LEVEL判定 */
export type Level = 'L' | 'M' | 'H';

/** 診断結果全体 */
export interface DiagnosisResult {
  bs: BSResult;
  stressTests: StressTestResult[];
  level: Level;
  ratio: number;             // ローン/証券比率
}
