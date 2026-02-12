
import React, { useState } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import ScrollToTop from './components/ScrollToTop';
import LandingPage from './pages/LandingPage';
import RegisterPage from './pages/RegisterPage';
import ConsultationPage from './pages/ConsultationPage';
import DiagnosisPage from './pages/DiagnosisPage';
import PaymentPage from './pages/PaymentPage';
import CertificateSelectionPage from './pages/CertificateSelectionPage';
import { UserData, ConsultationState, DiagnosisResult, CertificateOption } from './types';

const App: React.FC = () => {
  const [userData, setUserData] = useState<UserData | null>(null);
  const [consultation, setConsultation] = useState<ConsultationState | null>(null);
  const [diagnosis, setDiagnosis] = useState<DiagnosisResult | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<CertificateOption | null>(null);

  return (
    <HashRouter>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/cadastro" element={<RegisterPage onComplete={setUserData} />} />
          <Route path="/consulta" element={<ConsultationPage onComplete={setConsultation} />} />
          <Route 
            path="/diagnostico" 
            element={
              <DiagnosisPage 
                consultation={consultation} 
                userData={userData} 
                onDiagnosisComplete={setDiagnosis} 
              />
            } 
          />
          <Route 
            path="/selecionar-atestado" 
            element={
              <CertificateSelectionPage 
                onSelectCertificate={setSelectedCertificate}
                userData={userData}
                diagnosis={diagnosis}
              />
            } 
          />
          <Route 
            path="/pagamento" 
            element={
              <PaymentPage 
                certificate={selectedCertificate} 
                userData={userData} 
                diagnosis={diagnosis}
              />
            } 
          />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;
