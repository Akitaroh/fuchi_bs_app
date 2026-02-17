import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CurrencyInput } from '../ui/CurrencyInput';
import { Button } from '../ui/Button';
import { StepIndicator } from '../ui/StepIndicator';
import type { DiagnosisInput } from '../domain/types';

interface Props {
  input: DiagnosisInput;
  setInput: (input: DiagnosisInput) => void;
}

const STEP_LABELS = ['必須入力', '任意入力', '結果', 'レポート'];

export function InputMinPage({ input, setInput }: Props) {
  const navigate = useNavigate();
  const [errors, setErrors] = useState<Record<string, string>>({});

  const update = (key: keyof DiagnosisInput, val: number | undefined) => {
    setInput({ ...input, [key]: val ?? 0 });
  };

  const validate = (): boolean => {
    const errs: Record<string, string> = {};
    if (input.HL_balance == null || isNaN(input.HL_balance))
      errs.HL_balance = '必須項目を入力してください';
    if (input.IL_balance_total == null || isNaN(input.IL_balance_total))
      errs.IL_balance_total = '必須項目を入力してください';
    if (input.Sec_total == null || isNaN(input.Sec_total))
      errs.Sec_total = '必須項目を入力してください';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (validate()) {
      navigate('/input-optional');
    }
  };

  const handleSkipToResult = () => {
    if (validate()) {
      navigate('/result');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-md mx-auto">
        <StepIndicator currentStep={1} totalSteps={4} labels={STEP_LABELS} />

        <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 mb-1">基本情報の入力</h2>
          <p className="text-sm text-gray-500 mb-6">
            まずはローン残高と証券資産を教えてください。
          </p>

          <CurrencyInput
            label="住宅ローン残高"
            value={input.HL_balance || undefined}
            onChange={(v) => update('HL_balance', v)}
            required
            placeholder="例: 30,000,000"
            error={errors.HL_balance}
          />
          <CurrencyInput
            label="投資用ローン残高（合計）"
            value={input.IL_balance_total || undefined}
            onChange={(v) => update('IL_balance_total', v)}
            required
            placeholder="例: 50,000,000"
            error={errors.IL_balance_total}
          />
          <CurrencyInput
            label="証券資産（合計）"
            value={input.Sec_total || undefined}
            onChange={(v) => update('Sec_total', v)}
            required
            placeholder="例: 20,000,000"
            error={errors.Sec_total}
          />

          <div className="flex gap-3 mt-8">
            <Button variant="secondary" onClick={() => navigate('/')} className="flex-1">
              戻る
            </Button>
            <Button onClick={handleNext} className="flex-1">
              任意入力へ →
            </Button>
          </div>

          <div className="text-center mt-3">
            <button
              onClick={handleSkipToResult}
              className="text-sm text-blue-500 hover:text-blue-700 underline cursor-pointer"
            >
              任意入力をスキップして結果を見る
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
