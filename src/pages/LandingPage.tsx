import { useNavigate } from 'react-router-dom';

export function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-900 flex items-center justify-center px-4">
      <div className="max-w-lg w-full text-center">
        <div className="text-6xl mb-6">📊</div>
        <h1 className="text-3xl font-extrabold text-white mb-2 leading-tight">
          渕ノ上式
        </h1>
        <h2 className="text-xl font-bold text-blue-300 mb-4">
          不動産資産形成 無料診断ツール
        </h2>
        <p className="text-blue-200/80 text-sm leading-relaxed mb-8">
          3分で家計の統合バランスシートを見える化。
          <br />
          金利上昇リスク・機会損失・打ち手まで一目で。
        </p>

        <div className="grid grid-cols-3 gap-3 mb-10">
          {[
            { icon: '🏠', label: '統合B/S' },
            { icon: '⚠️', label: 'リスク可視化' },
            { icon: '💡', label: '打ち手提案' },
          ].map((f) => (
            <div key={f.label} className="bg-white/10 backdrop-blur rounded-xl p-4 border border-white/20">
              <div className="text-2xl mb-1">{f.icon}</div>
              <div className="text-xs font-semibold text-blue-200">{f.label}</div>
            </div>
          ))}
        </div>

        <button
          onClick={() => navigate('/step/1')}
          className="w-full bg-gradient-to-r from-blue-500 to-indigo-500 hover:from-blue-600 hover:to-indigo-600 text-white font-bold text-lg py-4 rounded-xl shadow-lg hover:shadow-xl transition-all cursor-pointer"
        >
          無料で診断する →
        </button>
        <p className="text-xs text-blue-300/50 mt-4">
          ※ 入力データは端末内でのみ処理されます。外部送信されません。
        </p>
      </div>
    </div>
  );
}
