/** 金利ストレステストシナリオ（%） */
export const STRESS_SCENARIOS = [0.5, 1.0, 1.5] as const;

/** 含み益閾値（万円） */
export const UNREALIZED_TIER_300 = 300;
export const UNREALIZED_TIER_500 = 500;

/** 機会損失: 証券想定リターン（年率%） */
export const EQUITY_EXPECTED_RETURN = 5;

/** 節税概算テーブル（年収帯→概算節税額 万円/年） */
export const TAX_BENEFIT_TABLE: { minIncome: number; benefit: number }[] = [
  { minIncome: 2000, benefit: 100 },
  { minIncome: 1500, benefit: 70 },
  { minIncome: 1000, benefit: 50 },
  { minIncome: 800, benefit: 35 },
  { minIncome: 500, benefit: 20 },
];

/** 法人化ヒント表示条件 */
export const INCORPORATION_INCOME_THRESHOLD = 800; // 万円

/** 為替ショック: 円高想定 */
export const FOREX_APPRECIATION_RATE = 0.10; // 10%

/** ローンステージ閾値（残存年数） */
export const LOAN_STAGE_THRESHOLDS = {
  early: 25,   // 25年超 → 初期
  mid: 15,     // 15-25年 → 中期
  // 15年未満 → 後期
};

/** 賃貸 vs 購入: 比較期間（年） */
export const RENTER_COMPARE_YEARS = 10;

/** 賃貸→購入時の想定物件価格倍率 (家賃年額ベース) */
export const RENTER_BUY_PRICE_MULTIPLIER = 20; // PER20倍≒利回り5%
