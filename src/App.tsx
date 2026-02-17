import { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { StartPage } from './pages/StartPage';
import { InputMinPage } from './pages/InputMinPage';
import { InputOptPage } from './pages/InputOptPage';
import { ResultPage } from './pages/ResultPage';
import { ReportPage } from './pages/ReportPage';
import type { DiagnosisInput } from './domain/types';

const initialInput: DiagnosisInput = {
  HL_balance: 0,
  IL_balance_total: 0,
  Sec_total: 0,
};

export default function App() {
  const [input, setInput] = useState<DiagnosisInput>(initialInput);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<StartPage />} />
        <Route
          path="/input"
          element={<InputMinPage input={input} setInput={setInput} />}
        />
        <Route
          path="/input-optional"
          element={<InputOptPage input={input} setInput={setInput} />}
        />
        <Route path="/result" element={<ResultPage input={input} />} />
        <Route path="/report" element={<ReportPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
