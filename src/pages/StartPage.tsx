import { useNavigate } from 'react-router-dom';
import { Button } from '../ui/Button';

export function StartPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50 flex items-center justify-center px-4">
      <div className="max-w-lg w-full text-center">
        {/* Hero */}
        <div className="mb-8">
          <div className="text-6xl mb-4">📊</div>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-3 leading-tight">
            家計統合B/S
            <br />
            <span className="text-blue-600">診断ツール</span>
          </h1>
          <p className="text-gray-500 text-base leading-relaxed">
            住宅ローン・投資用ローン・証券資産を
            <br className="hidden sm:block" />
            まとめて見える化。
            <br />
            金利上昇リスクも3秒でチェック。
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-3 gap-3 mb-10 text-center">
          {[
            { icon: '🏠', label: '統合B/S' },
            { icon: '📈', label: '金利ストレス' },
            { icon: '🎯', label: 'LEVEL判定' },
          ].map((f) => (
            <div
              key={f.label}
              className="bg-white rounded-xl p-4 shadow-sm border border-gray-100"
            >
              <div className="text-2xl mb-1">{f.icon}</div>
              <div className="text-xs font-semibold text-gray-600">{f.label}</div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <Button
          onClick={() => navigate('/input')}
          className="w-full text-lg py-4"
        >
          無料で診断する →
        </Button>

        <p className="text-xs text-gray-400 mt-4">
          ※ 入力データは端末内でのみ処理されます。外部送信されません。
        </p>
      </div>
    </div>
  );
}
