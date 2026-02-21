/* ===== 入力データ型 ===== */

export type HousingType = 'owner' | 'renter';
export type ResultViewMode = 'defense' | 'offense' | 'delegate';

/** Step 1-5 で収集する入力データ */
export interface DiagnosisInput {
  // Step1: 住まい
  housingType: HousingType;

  // Step2: 自宅（owner のみ）
  homePrice?: number;          // 購入価格（万円）
  homeCurrentValue?: number;   // 現在価値（万円）
  hlBalance?: number;          // 住宅ローン残高（万円）
  hlRate?: number;             // 住宅ローン金利（%）
  hlRemainingYears?: number;   // 残存年数

  // Step2: 賃貸（renter のみ）
  monthlyRent?: number;        // 月額家賃（万円）

  // Step3: 投資用不動産
  ilBalance?: number;          // 投資用ローン残高（万円）
  ilRate?: number;             // 投資用ローン金利（%）
  ilRemainingYears?: number;   // 残存年数
  investmentPropertyValue?: number; // 投資用不動産価値（万円）

  // Step4: 証券・現金
  securitiesTotal?: number;    // 証券資産（万円）
  cashTotal?: number;          // 現金・預金（万円）

  // Step5: 年収・年齢
  annualIncome?: number;       // 年収（万円）
  age?: number;                // 年齢
}

/* ===== 計算結果型 ===== */

/** 統合B/S */
export interface BSResult {
  totalAssets: number;
  totalLiabilities: number;
  netWorth: number;
  netWorthRatio: number;
  homeValue: number;
  investmentPropValue: number;
  securitiesValue: number;
  cashValue: number;
  hlBalance: number;
  ilBalance: number;
}

/** 含み益 */
export interface UnrealizedGain {
  homeUnrealized: number;
  tier: 'none' | 'over300' | 'over500';
}

/** 金利ストレステスト（1シナリオ） */
export interface StressTestScenario {
  deltaRate: number;
  annualIncrease: number;
  monthlyIncrease: number;
  dailyIncrease: number;
}

/** 機会損失 */
export interface OpportunityCost {
  annualOppCost: number;
  monthlyOppCost: number;
  dailyOppCost: number;
}

/** ネガティブフック */
export interface NegativeHook {
  stressPlus1Pct: StressTestScenario;
  opportunityCost: OpportunityCost;
  totalAnnual: number;
  totalMonthly: number;
  totalDaily: number;
}

/** 賃貸比較試算 */
export interface RenterComparison {
  annualRent: number;
  tenYearRent: number;
  possibleAssetIfBuy: number;
}

/** ポジティブフック */
export interface PositiveHook {
  type: 'taxBenefit' | 'unrealizedGainBonus' | 'renterAssetization' | 'none';
  label: string;
  annualValue: number;
  monthlyValue: number;
}

/** 為替ショック（参考値） */
export interface ForexShock {
  yenAppreciation10Pct: number;
}

/** フラグ */
export interface ResultFlags {
  isRenter: boolean;
  canTriggerCycle: boolean;
  showIncorporation: boolean;
  showTaxBenefit: boolean;
}

/** runEngineA 全結果 */
export interface EngineResult {
  bs: BSResult;
  unrealizedGain: UnrealizedGain;
  stressTests: StressTestScenario[];
  negativeHook: NegativeHook;
  opportunityCost: OpportunityCost;
  positiveHook: PositiveHook;
  renterComparison?: RenterComparison;
  forexShock: ForexShock;
  flags: ResultFlags;
}
