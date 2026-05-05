import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { SettingsProvider, useSettings } from './context/SettingsContext';
import { PatientProvider } from './context/PatientContext';
import { AuthProvider, useAuth } from './context/AuthContext'; 
import Layout from './components/layout/Layout';
import DashboardCard from './components/ui/DashboardCard';
import MedicalForm from './features/medical-forms/MedicalForm';
import PatientList from './features/medical-forms/PatientList';
import PatientDetail from './features/medical-forms/PatientDetail';
import DashboardPage from './pages/DashboardPage';
import SettingsPage from './pages/SettingsPage';
import ProfilePage from './pages/ProfilePage';
import LoginForm from './components/LoginForm'; 
import RegisterForm from './components/RegisterForm';

function AppContent() {
  const { settings, t } = useSettings();
  const { isLoggedIn, setIsLoggedIn } = useAuth(); 
  const [authTab, setAuthTab] = useState("login"); 

  if (!settings) return null;

  if (!isLoggedIn) {
    return (
      <div className="container">
        <div className="card">
          <div className="header">
            <h1 className="title">{authTab === "login" ? "Welcome back" : "Create Account"}</h1>
          </div>
          <div className="content">
            {authTab === "login" ? (
              <LoginForm 
                onSwitchToRegister={() => setAuthTab("register")} 
                onLoginSuccess={() => setIsLoggedIn(true)} 
              />
            ) : (
              <RegisterForm onSwitchToLogin={() => setAuthTab("login")} />
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={
            <>
              <DashboardCard title={t ? t('medicalRecordForm') : 'Medical Record Form'}>
                <MedicalForm />
              </DashboardCard>
              <DashboardCard title={t ? t('patientList') : 'Patient List'}>
                <PatientList />
              </DashboardCard>
            </>
          } />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/patient/:id" element={<PatientDetail />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

function App() {
  return (
    <SettingsProvider>
      <PatientProvider>
        <AuthProvider> 
          <AppContent />
        </AuthProvider>
      </PatientProvider>
    </SettingsProvider>
  );
}

export default App;