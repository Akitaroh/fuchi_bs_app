/** LEVEL判定の閾値 */
export const TH_L = 2;
export const TH_H = 5;

/** 金利ストレステストのシナリオ（%） */
export const STRESS_SCENARIOS = [0.5, 1.0, 1.5] as const;

/** LEVEL別の説明文 */
export const LEVEL_DESCRIPTIONS: Record<string, string> = {
  L: '証券資産に対してローンは比較的軽めです。',
  M: 'ローンと証券のバランスは中間。金利上昇影響を要確認です。',
  H: 'ローン比率が高め。金利上昇時の影響が大きい可能性があります。',
};
