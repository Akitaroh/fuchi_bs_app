import { useNavigate } from 'react-router-dom';
import { StepLayout } from '../ui/StepLayout';
import { CurrencyInput } from '../ui/CurrencyInput';
import type { DiagnosisInput } from '../domain/types';

interface Props { input: DiagnosisInput; setInput: (d: DiagnosisInput) => void; }

export function Step3Investment({ input, setInput }: Props) {
  const navigate = useNavigate();
  const upd = (key: keyof DiagnosisInput, val: number | undefined) => setInput({ ...input, [key]: val });

  return (
    <StepLayout
      step={3} totalSteps={5}
      title="投資用不動産について"
      subtitle="投資用ローンと物件価値（なければスキップ）"
      onBack={() => navigate('/step/2')}
      onNext={() => navigate('/step/4')}
      showSkip onSkip={() => navigate('/step/4')}
    >
      <CurrencyInput label="投資用ローン残高（合計）" value={input.ilBalance} onChange={(v) => upd('ilBalance', v)} placeholder="例: 5000" unit="万円" />
      <CurrencyInput label="投資用ローン金利" value={input.ilRate} onChange={(v) => upd('ilRate', v)} placeholder="例: 1.8" unit="%" isDecimal />
      <CurrencyInput label="投資用ローン残存年数" value={input.ilRemainingYears} onChange={(v) => upd('ilRemainingYears', v)} placeholder="例: 25" unit="年" />
      <CurrencyInput label="投資用不動産の価値（推定）" value={input.investmentPropertyValue} onChange={(v) => upd('investmentPropertyValue', v)} placeholder="例: 6000" unit="万円" />
    </StepLayout>
  );
}
