import { useNavigate } from 'react-router-dom';
import { StepLayout } from '../ui/StepLayout';
import { CurrencyInput } from '../ui/CurrencyInput';
import type { DiagnosisInput } from '../domain/types';

interface Props { input: DiagnosisInput; setInput: (d: DiagnosisInput) => void; }

export function Step2Home({ input, setInput }: Props) {
  const navigate = useNavigate();
  const isRenter = input.housingType === 'renter';
  const upd = (key: keyof DiagnosisInput, val: number | undefined) => setInput({ ...input, [key]: val });

  if (isRenter) {
    return (
      <StepLayout
        step={2} totalSteps={5}
        title="現在の家賃を教えてください"
        subtitle="月額家賃（万円）"
        onBack={() => navigate('/step/1')}
        onNext={() => navigate('/step/3')}
        showSkip onSkip={() => navigate('/step/3')}
      >
        <CurrencyInput label="月額家賃" value={input.monthlyRent} onChange={(v) => upd('monthlyRent', v)} placeholder="例: 15" unit="万円" />
      </StepLayout>
    );
  }

  return (
    <StepLayout
      step={2} totalSteps={5}
      title="自宅の情報を教えてください"
      subtitle="住宅ローン・物件価値について"
      onBack={() => navigate('/step/1')}
      onNext={() => navigate('/step/3')}
      showSkip onSkip={() => navigate('/step/3')}
    >
      <CurrencyInput label="自宅購入価格" value={input.homePrice} onChange={(v) => upd('homePrice', v)} placeholder="例: 5000" unit="万円" />
      <CurrencyInput label="自宅の現在価値（推定）" value={input.homeCurrentValue} onChange={(v) => upd('homeCurrentValue', v)} placeholder="例: 5500" unit="万円" />
      <CurrencyInput label="住宅ローン残高" value={input.hlBalance} onChange={(v) => upd('hlBalance', v)} placeholder="例: 3000" unit="万円" />
      <CurrencyInput label="住宅ローン金利" value={input.hlRate} onChange={(v) => upd('hlRate', v)} placeholder="例: 0.5" unit="%" isDecimal />
      <CurrencyInput label="住宅ローン残存年数" value={input.hlRemainingYears} onChange={(v) => upd('hlRemainingYears', v)} placeholder="例: 30" unit="年" />
    </StepLayout>
  );
}
