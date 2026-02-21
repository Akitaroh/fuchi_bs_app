/** 万円フォーマット */
export function fmtMan(x: number): string {
  if (!isFinite(x)) return '∞';
  const rounded = Math.round(x * 10) / 10;
  if (Math.abs(rounded) >= 10000) {
    return `${(rounded / 10000).toFixed(1)}億`;
  }
  return `${rounded.toLocaleString('ja-JP')}万円`;
}

/** 円フォーマット（万円入力→円表示） */
export function fmtYen(manYen: number): string {
  const yen = Math.round(manYen * 10000);
  return `${yen.toLocaleString('ja-JP')}円`;
}

/** パーセント表示 */
export function fmtPct(ratio: number, digits = 1): string {
  return `${(ratio * 100).toFixed(digits)}%`;
}

/** 年額→月額 */
export function toMonthly(annual: number): number {
  return annual / 12;
}

/** 年額→日額 */
export function toDaily(annual: number): number {
  return annual / 365;
}

/** 年額・月額・日額をまとめて返す */
export function breakdownPeriods(annual: number) {
  return {
    annual,
    monthly: toMonthly(annual),
    daily: toDaily(annual),
  };
}
