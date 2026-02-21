import { useNavigate } from 'react-router-dom';
import { StepLayout } from '../ui/StepLayout';
import type { DiagnosisInput, HousingType } from '../domain/types';

interface Props { input: DiagnosisInput; setInput: (d: DiagnosisInput) => void; }

export function Step1Housing({ input, setInput }: Props) {
  const navigate = useNavigate();
  const select = (type: HousingType) => {
    setInput({ ...input, housingType: type });
  };

  return (
    <StepLayout
      step={1} totalSteps={5}
      title="現在のお住まいは？"
      subtitle="お住まいの形態を教えてください"
      onNext={() => navigate('/step/2')}
      nextDisabled={!input.housingType}
    >
      <div className="grid grid-cols-2 gap-4">
        {([
          { type: 'owner' as HousingType, icon: '🏠', label: '持ち家', desc: '住宅ローンあり・なし' },
          { type: 'renter' as HousingType, icon: '🏢', label: '賃貸', desc: 'マンション・アパート等' },
        ]).map((opt) => (
          <button
            key={opt.type}
            onClick={() => select(opt.type)}
            className={`p-6 rounded-xl border-2 text-center transition-all cursor-pointer ${
              input.housingType === opt.type
                ? 'border-blue-500 bg-blue-50 shadow-md'
                : 'border-gray-200 bg-white hover:border-gray-300'
            }`}
          >
            <div className="text-3xl mb-2">{opt.icon}</div>
            <div className="font-bold text-gray-800">{opt.label}</div>
            <div className="text-xs text-gray-500 mt-1">{opt.desc}</div>
          </button>
        ))}
      </div>
    </StepLayout>
  );
}
