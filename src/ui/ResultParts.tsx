import { useState, type ReactNode } from 'react';

/** 折りたたみ根拠チップ */
export function WhyChip({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-2">
      <button
        onClick={() => setOpen(!open)}
        className="inline-flex items-center gap-1 text-xs text-gray-500 hover:text-blue-600 cursor-pointer transition-colors"
      >
        <span className="w-4 h-4 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-[10px] font-bold">i</span>
        {open ? '閉じる' : '根拠を見る'}
      </button>
      {open && (
        <div className="mt-1 px-3 py-2 bg-gray-50 rounded-lg text-xs text-gray-600 leading-relaxed border border-gray-200">
          {children}
        </div>
      )}
    </div>
  );
}

/** 金額の年/月/日 表示 */
export function PeriodBreakdown({
  annual,
  format,
  className = '',
}: {
  annual: number;
  format: (x: number) => string;
  className?: string;
}) {
  return (
    <div className={`flex gap-3 text-xs text-gray-500 ${className}`}>
      <span>年 {format(annual)}</span>
      <span>月 {format(annual / 12)}</span>
      <span>日 {format(annual / 365)}</span>
    </div>
  );
}
