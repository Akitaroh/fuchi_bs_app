import { useNavigate } from 'react-router-dom';
import { StepLayout } from '../ui/StepLayout';
import { CurrencyInput } from '../ui/CurrencyInput';
import type { DiagnosisInput } from '../domain/types';

interface Props { input: DiagnosisInput; setInput: (d: DiagnosisInput) => void; }

export function Step5Income({ input, setInput }: Props) {
  const navigate = useNavigate();
  const upd = (key: keyof DiagnosisInput, val: number | undefined) => setInput({ ...input, [key]: val });

  return (
    <StepLayout
      step={5} totalSteps={5}
      title="年収・年齢を教えてください"
      subtitle="節税・法人化シミュレーションに活用します"
      onBack={() => navigate('/step/4')}
      onNext={() => navigate('/result', { state: input })}
      nextLabel="診断結果を見る →"
    >
      <CurrencyInput label="年収（税込み）" value={input.annualIncome} onChange={(v) => upd('annualIncome', v)} placeholder="例: 800" unit="万円" />
      <CurrencyInput label="年齢" value={input.age} onChange={(v) => upd('age', v)} placeholder="例: 35" unit="歳" />
    </StepLayout>
  );
}
