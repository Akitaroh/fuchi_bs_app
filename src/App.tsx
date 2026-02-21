import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import type { DiagnosisInput } from './domain/types';
import { LandingPage } from './pages/LandingPage';
import { Step1Housing } from './pages/Step1Housing';
import { Step2Home } from './pages/Step2Home';
import { Step3Investment } from './pages/Step3Investment';
import { Step4Securities } from './pages/Step4Securities';
import { Step5Income } from './pages/Step5Income';
import ResultPage from './pages/ResultPage';

const INITIAL_INPUT: DiagnosisInput = { housingType: 'owner' };

function AppRoutes() {
  const [input, setInput] = useState<DiagnosisInput>(INITIAL_INPUT);

  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/step/1" element={<Step1Housing input={input} setInput={setInput} />} />
      <Route path="/step/2" element={<Step2Home input={input} setInput={setInput} />} />
      <Route path="/step/3" element={<Step3Investment input={input} setInput={setInput} />} />
      <Route path="/step/4" element={<Step4Securities input={input} setInput={setInput} />} />
      <Route path="/step/5" element={<Step5Income input={input} setInput={setInput} />} />
      <Route path="/result" element={<ResultPage />} />
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
