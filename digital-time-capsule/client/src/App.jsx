import { useEffect, useState } from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import CreateCapsulePage from './pages/CreateCapsulePage';
import CapsuleDetailPage from './pages/CapsuleDetailPage';
import SharedCapsulePage from './pages/SharedCapsulePage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';
import ResetPasswordPage from './pages/ResetPasswordPage';
import ScheduledMessagesPage from './pages/ScheduledMessagesPage';

const App = () => {
  const [darkMode, setDarkMode] = useState(localStorage.getItem('dtc_dark') === '1');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('dtc_dark', darkMode ? '1' : '0');
  }, [darkMode]);

  return (
    <Layout darkMode={darkMode} setDarkMode={setDarkMode}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/reset-password/:token" element={<ResetPasswordPage />} />
        <Route path="/shared/:token" element={<SharedCapsulePage />} />

        <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
        <Route path="/capsules/new" element={<ProtectedRoute><CreateCapsulePage /></ProtectedRoute>} />
        <Route path="/capsules/:id" element={<ProtectedRoute><CapsuleDetailPage /></ProtectedRoute>} />
        <Route path="/messages" element={<ProtectedRoute><ScheduledMessagesPage /></ProtectedRoute>} />
      </Routes>
    </Layout>
  );
};

export default App;
