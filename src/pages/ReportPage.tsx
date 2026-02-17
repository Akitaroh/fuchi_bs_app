import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/Button';
import { StepIndicator } from '../ui/StepIndicator';

const STEP_LABELS = ['必須入力', '任意入力', '結果', 'レポート'];

export function ReportPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-md mx-auto">
        <StepIndicator currentStep={4} totalSteps={4} labels={STEP_LABELS} />

        <div className="bg-white rounded-2xl shadow-md p-8 border border-gray-100 text-center">
          <div className="text-5xl mb-4">📝</div>
          <h2 className="text-xl font-bold text-gray-800 mb-2">
            詳細レポート
          </h2>
          <p className="text-gray-500 text-sm mb-8">
            診断結果をもとにした詳細レポートの生成は
            <br />
            現在準備中です。
          </p>

          <div className="bg-blue-50 rounded-xl p-6 mb-8 border border-blue-100">
            <div className="text-3xl mb-2">🚀</div>
            <h3 className="font-bold text-blue-800 mb-1">Coming Soon</h3>
            <p className="text-xs text-blue-600">
              PDF生成・メール送付・詳細分析レポートは
              <br />
              今後のアップデートで対応予定です。
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <Button onClick={() => navigate('/result')} variant="secondary" className="w-full">
              ← 結果に戻る
            </Button>
            <Button onClick={() => navigate('/input')} variant="ghost" className="w-full">
              入力をやり直す
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
