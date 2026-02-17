import { useState, useCallback } from 'react';

interface CurrencyInputProps {
  label: string;
  value: number | undefined;
  onChange: (val: number | undefined) => void;
  required?: boolean;
  placeholder?: string;
  unit?: string;
  error?: string;
  isDecimal?: boolean;
}

export function CurrencyInput({
  label,
  value,
  onChange,
  required = false,
  placeholder = '0',
  unit = '円',
  error,
  isDecimal = false,
}: CurrencyInputProps) {
  const [displayValue, setDisplayValue] = useState<string>(
    value != null ? value.toLocaleString('ja-JP') : ''
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const raw = e.target.value.replace(/[,，\s]/g, '');
      if (raw === '') {
        setDisplayValue('');
        onChange(undefined);
        return;
      }
      // 数字と小数点のみ許可
      if (!/^\d*\.?\d*$/.test(raw)) return;
      const num = Number(raw);
      if (isNaN(num) || num < 0) return;
      // 入力中は生テキストをそのまま表示（"0." や "1.5" を壊さない）
      setDisplayValue(raw);
      // 末尾が "." でなければ値を確定
      if (!raw.endsWith('.')) {
        onChange(num);
      }
    },
    [onChange]
  );

  const handleFocus = useCallback(() => {
    // フォーカス時はカンマを外して編集しやすく
    if (value != null) {
      setDisplayValue(String(value));
    }
  }, [value]);

  const handleBlur = useCallback(() => {
    if (value != null) {
      setDisplayValue(value.toLocaleString('ja-JP'));
    }
  }, [value]);

  return (
    <div className="mb-4">
      <label className="block text-sm font-semibold text-gray-700 mb-1">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <div className="relative">
        <input
          type="text"
          inputMode={isDecimal ? 'decimal' : 'numeric'}
          className={`w-full px-4 py-3 border rounded-lg text-right text-lg pr-10 focus:outline-none focus:ring-2 transition-colors ${
            error
              ? 'border-red-400 focus:ring-red-300'
              : 'border-gray-300 focus:ring-blue-300 focus:border-blue-400'
          }`}
          value={displayValue}
          onChange={handleChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          placeholder={placeholder}
        />
        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 text-sm">
          {unit}
        </span>
      </div>
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}
