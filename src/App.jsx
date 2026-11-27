import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { BackendStatusProvider } from './context/BackendStatusContext';
import Portfolio from './pages/Portfolio';
import Layout from './components/layout/Layout';
import Dashboard from './pages/Dashboard';
import DiseaseDetection from './pages/DiseaseDetection';
import CropGuidance from './pages/CropGuidance';
import ModelPerformance from './pages/ModelPerformance';
import AboutProject from './pages/AboutProject';

function App() {
  return (
    <BackendStatusProvider>
      <BrowserRouter>
        <Routes>
          {/* Engineering Student Portfolio as Primary Route */}
          <Route path="/" element={<Portfolio />} />

          {/* KrishiVision AI Disease Diagnostic Tool Showcase */}
          <Route path="/farmai" element={<Layout />}>
            <Route index element={<Dashboard />} />
            <Route path="detect" element={<DiseaseDetection />} />
            <Route path="guidance" element={<CropGuidance />} />
            <Route path="performance" element={<ModelPerformance />} />
            <Route path="about" element={<AboutProject />} />
          </Route>

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </BackendStatusProvider>
  );
}

export default App;
