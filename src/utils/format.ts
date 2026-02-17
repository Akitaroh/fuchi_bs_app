/** 数値を日本円の桁区切り文字列に変換 */
export function formatYen(value: number): string {
  if (!isFinite(value)) return '∞';
  return `¥${Math.round(value).toLocaleString('ja-JP')}`;
}

/** パーセント表示 */
export function formatPercent(value: number, digits = 1): string {
  return `${(value * 100).toFixed(digits)}%`;
}

/** 数値入力文字列をパース（カンマ除去） */
export function parseNumericInput(raw: string): number | undefined {
  const cleaned = raw.replace(/[,，\s]/g, '');
  if (cleaned === '') return undefined;
  const num = Number(cleaned);
  if (isNaN(num) || num < 0) return undefined;
  return num;
}
