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

export function InputOptPage({ input, setInput }: Props) {
  const navigate = useNavigate();

  const update = (key: keyof DiagnosisInput, val: number | undefined) => {
    setInput({ ...input, [key]: val });
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-md mx-auto">
        <StepIndicator currentStep={2} totalSteps={4} labels={STEP_LABELS} />

        <div className="bg-white rounded-2xl shadow-md p-6 border border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 mb-1">追加情報（任意）</h2>
          <p className="text-sm text-gray-500 mb-6">
            入力するとより詳しい診断結果が得られます。スキップも可能です。
          </p>

          <CurrencyInput
            label="自宅購入価格"
            value={input.Home_price}
            onChange={(v) => update('Home_price', v)}
            placeholder="例: 50,000,000"
          />
          <CurrencyInput
            label="自宅の現在価値（推定）"
            value={input.Home_value}
            onChange={(v) => update('Home_value', v)}
            placeholder="例: 55,000,000"
          />
          <CurrencyInput
            label="現金・預金"
            value={input.Cash}
            onChange={(v) => update('Cash', v)}
            placeholder="例: 5,000,000"
          />
          <CurrencyInput
            label="住宅ローン金利"
            value={input.HL_rate}
            onChange={(v) => update('HL_rate', v)}
            placeholder="例: 0.5"
            unit="%"
            isDecimal
          />
          <CurrencyInput
            label="投資用ローン金利"
            value={input.IL_rate}
            onChange={(v) => update('IL_rate', v)}
            placeholder="例: 1.8"
            unit="%"
            isDecimal
          />

          <div className="flex gap-3 mt-8">
            <Button variant="secondary" onClick={() => navigate('/input')} className="flex-1">
              ← 戻る
            </Button>
            <Button onClick={() => navigate('/result')} className="flex-1">
              結果を見る →
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
