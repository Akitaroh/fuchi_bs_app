import type {
  DiagnosisInput,
  EngineResult,
  BSResult,
  UnrealizedGain,
  StressTestScenario,
  OpportunityCost,
  NegativeHook,
  PositiveHook,
  RenterComparison,
  ForexShock,
  ResultFlags,
} from './types';
import {
  STRESS_SCENARIOS,
  UNREALIZED_TIER_300,
  UNREALIZED_TIER_500,
  EQUITY_EXPECTED_RETURN,
  TAX_BENEFIT_TABLE,
  INCORPORATION_INCOME_THRESHOLD,
  FOREX_APPRECIATION_RATE,
  RENTER_COMPARE_YEARS,
  RENTER_BUY_PRICE_MULTIPLIER,
  LOAN_STAGE_THRESHOLDS,
} from './constants';

/* ============================
   ヘルパー
   ============================ */

const v = (x?: number) => x ?? 0;
const toMonthly = (annual: number) => annual / 12;
const toDaily = (annual: number) => annual / 365;

/** 元利均等: 金利変動時の年間返済差額（概算） */
function annualPaymentDiff(
  balance: number,
  currentRate: number,
  remainingYears: number,
  deltaRate: number,
): number {
  if (balance <= 0 || remainingYears <= 0) return 0;
  const n = remainingYears * 12;
  const calcAnnual = (rate: number) => {
    const mr = rate / 100 / 12;
    if (mr === 0) return balance / remainingYears;
    const monthly = balance * (mr * Math.pow(1 + mr, n)) / (Math.pow(1 + mr, n) - 1);
    return monthly * 12;
  };
  const base = calcAnnual(currentRate);
  const stressed = calcAnnual(currentRate + deltaRate);
  return stressed - base;
}

/* ============================
   B/S
   ============================ */

function calcBS(d: DiagnosisInput): BSResult {
  const homeValue = v(d.homeCurrentValue);
  const investmentPropValue = v(d.investmentPropertyValue);
  const securitiesValue = v(d.securitiesTotal);
  const cashValue = v(d.cashTotal);
  const hlBalance = v(d.hlBalance);
  const ilBalance = v(d.ilBalance);

  const totalAssets = homeValue + investmentPropValue + securitiesValue + cashValue;
  const totalLiabilities = hlBalance + ilBalance;
  const netWorth = totalAssets - totalLiabilities;
  const netWorthRatio = totalAssets === 0 ? 0 : netWorth / totalAssets;

  return {
    totalAssets, totalLiabilities, netWorth, netWorthRatio,
    homeValue, investmentPropValue, securitiesValue, cashValue,
    hlBalance, ilBalance,
  };
}

/* ============================
   含み益
   ============================ */

function calcUnrealizedGain(d: DiagnosisInput): UnrealizedGain {
  const homeUnrealized = (d.homeCurrentValue ?? 0) - (d.homePrice ?? 0);
  let tier: UnrealizedGain['tier'] = 'none';
  if (homeUnrealized >= UNREALIZED_TIER_500) tier = 'over500';
  else if (homeUnrealized >= UNREALIZED_TIER_300) tier = 'over300';
  return { homeUnrealized, tier };
}

/* ============================
   金利ストレステスト
   ============================ */

function calcStressTests(d: DiagnosisInput): StressTestScenario[] {
  return STRESS_SCENARIOS.map((deltaRate) => {
    let annualIncrease = 0;
    // 住宅ローン
    if (v(d.hlBalance) > 0) {
      annualIncrease += annualPaymentDiff(
        v(d.hlBalance), v(d.hlRate), v(d.hlRemainingYears) || 30, deltaRate,
      );
    }
    // 投資用ローン
    if (v(d.ilBalance) > 0) {
      annualIncrease += annualPaymentDiff(
        v(d.ilBalance), v(d.ilRate), v(d.ilRemainingYears) || 25, deltaRate,
      );
    }
    return {
      deltaRate,
      annualIncrease,
      monthlyIncrease: toMonthly(annualIncrease),
      dailyIncrease: toDaily(annualIncrease),
    };
  });
}

/* ============================
   機会損失
   ============================ */

function calcOpportunityCost(d: DiagnosisInput): OpportunityCost {
  const sec = v(d.securitiesTotal);
  const annualOppCost = sec * (EQUITY_EXPECTED_RETURN / 100);
  return {
    annualOppCost,
    monthlyOppCost: toMonthly(annualOppCost),
    dailyOppCost: toDaily(annualOppCost),
  };
}

/* ============================
   ネガティブフック
   ============================ */

function calcNegativeHook(
  stressTests: StressTestScenario[],
  oppCost: OpportunityCost,
  d: DiagnosisInput,
): NegativeHook {
  const stressPlus1Pct = stressTests.find((s) => s.deltaRate === 1.0) ?? stressTests[1] ?? stressTests[0];
  let totalAnnual = stressPlus1Pct.annualIncrease + oppCost.annualOppCost;

  // 賃貸の場合は家賃年額も加味
  if (d.housingType === 'renter' && d.monthlyRent) {
    totalAnnual += d.monthlyRent * 12;
  }

  return {
    stressPlus1Pct,
    opportunityCost: oppCost,
    totalAnnual,
    totalMonthly: toMonthly(totalAnnual),
    totalDaily: toDaily(totalAnnual),
  };
}

/* ============================
   ポジティブフック
   ============================ */

function calcPositiveHook(d: DiagnosisInput, flags: ResultFlags, ug: UnrealizedGain): PositiveHook {
  // 優先順位: 節税 > 含み益 > 賃貸資産化 > none
  if (flags.showTaxBenefit) {
    const benefit = lookupTaxBenefit(v(d.annualIncome));
    return {
      type: 'taxBenefit',
      label: `不動産活用による節税メリット`,
      annualValue: benefit,
      monthlyValue: toMonthly(benefit),
    };
  }
  if (ug.tier !== 'none') {
    const bonus = ug.tier === 'over500' ? 500 : 300;
    return {
      type: 'unrealizedGainBonus',
      label: `自宅含み益を次の一手に活用`,
      annualValue: bonus,
      monthlyValue: toMonthly(bonus),
    };
  }
  if (flags.isRenter) {
    const annualRent = v(d.monthlyRent) * 12;
    return {
      type: 'renterAssetization',
      label: `家賃を資産化すると資産が残る可能性`,
      annualValue: annualRent,
      monthlyValue: v(d.monthlyRent),
    };
  }
  return { type: 'none', label: '', annualValue: 0, monthlyValue: 0 };
}

function lookupTaxBenefit(income: number): number {
  for (const row of TAX_BENEFIT_TABLE) {
    if (income >= row.minIncome) return row.benefit;
  }
  return 0;
}

/* ============================
   賃貸比較
   ============================ */

function calcRenterComparison(d: DiagnosisInput): RenterComparison | undefined {
  if (d.housingType !== 'renter' || !d.monthlyRent) return undefined;
  const annualRent = d.monthlyRent * 12;
  const tenYearRent = annualRent * RENTER_COMPARE_YEARS;
  const possibleAssetIfBuy = annualRent * RENTER_BUY_PRICE_MULTIPLIER * 0.3; // 30%残存
  return { annualRent, tenYearRent, possibleAssetIfBuy };
}

/* ============================
   為替ショック
   ============================ */

function calcForexShock(d: DiagnosisInput): ForexShock {
  return {
    yenAppreciation10Pct: v(d.securitiesTotal) * FOREX_APPRECIATION_RATE,
  };
}

/* ============================
   フラグ
   ============================ */

function calcFlags(d: DiagnosisInput, ug: UnrealizedGain): ResultFlags {
  const isRenter = d.housingType === 'renter';
  const canTriggerCycle = ug.homeUnrealized >= UNREALIZED_TIER_300;
  const showIncorporation = v(d.ilBalance) > 0 && v(d.annualIncome) >= INCORPORATION_INCOME_THRESHOLD;
  const showTaxBenefit = v(d.annualIncome) >= 500 && v(d.ilBalance) > 0;
  return { isRenter, canTriggerCycle, showIncorporation, showTaxBenefit };
}

/* ============================
   ローンステージ（表示用）
   ============================ */

export function getLoanStage(remainingYears: number): 'early' | 'mid' | 'late' {
  if (remainingYears > LOAN_STAGE_THRESHOLDS.early) return 'early';
  if (remainingYears > LOAN_STAGE_THRESHOLDS.mid) return 'mid';
  return 'late';
}

/* ============================
   メインエンジン
   ============================ */

export function runEngineA(d: DiagnosisInput): EngineResult {
  const bs = calcBS(d);
  const unrealizedGain = calcUnrealizedGain(d);
  const stressTests = calcStressTests(d);
  const opportunityCost = calcOpportunityCost(d);
  const flags = calcFlags(d, unrealizedGain);
  const negativeHook = calcNegativeHook(stressTests, opportunityCost, d);
  const positiveHook = calcPositiveHook(d, flags, unrealizedGain);
  const renterComparison = calcRenterComparison(d);
  const forexShock = calcForexShock(d);

  return {
    bs, unrealizedGain, stressTests, negativeHook,
    opportunityCost, positiveHook, renterComparison,
    forexShock, flags,
  };
}
