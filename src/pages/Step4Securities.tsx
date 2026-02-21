import { useNavigate } from 'react-router-dom';
import { StepLayout } from '../ui/StepLayout';
import { CurrencyInput } from '../ui/CurrencyInput';
import type { DiagnosisInput } from '../domain/types';

interface Props { input: DiagnosisInput; setInput: (d: DiagnosisInput) => void; }

export function Step4Securities({ input, setInput }: Props) {
  const navigate = useNavigate();
  const upd = (key: keyof DiagnosisInput, val: number | undefined) => setInput({ ...input, [key]: val });

  return (
    <StepLayout
      step={4} totalSteps={5}
      title="証券資産・現金について"
      subtitle="金融資産の状況を教えてください"
      onBack={() => navigate('/step/3')}
      onNext={() => navigate('/step/5')}
      showSkip onSkip={() => navigate('/step/5')}
    >
      <CurrencyInput label="証券資産（合計）" value={input.securitiesTotal} onChange={(v) => upd('securitiesTotal', v)} placeholder="例: 2000" unit="万円" />
      <CurrencyInput label="現金・預金" value={input.cashTotal} onChange={(v) => upd('cashTotal', v)} placeholder="例: 500" unit="万円" />
    </StepLayout>
  );
}
