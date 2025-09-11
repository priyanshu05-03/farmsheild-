import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import RiskAssessment from './components/RiskAssessment';
import DiseaseAlerts from './components/DiseaseAlerts';
import ComplianceChecklist from './components/ComplianceChecklist';
import MedicineEntry from './components/MedicineEntry';
import MedicineReports from './components/MedicineReports';
import MedicineAnalytics from './components/MedicineAnalytics';
import LanguageToggle from './components/LanguageToggle';

function App() {
  const [language, setLanguage] = useState('en');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = () => {
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  return (
    <Router>
      <div className="min-h-screen">
        <LanguageToggle language={language} setLanguage={setLanguage} />
        
        <AnimatePresence mode="wait">
          <Routes>
            <Route 
              path="/" 
              element={
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {!isLoggedIn ? (
                    <Login onLogin={handleLogin} language={language} />
                  ) : (
                    <Dashboard language={language} onLogout={handleLogout} />
                  )}
                </motion.div>
              } 
            />
            <Route 
              path="/dashboard" 
              element={
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {!isLoggedIn ? (
                    <Login onLogin={handleLogin} language={language} />
                  ) : (
                    <Dashboard language={language} onLogout={handleLogout} />
                  )}
                </motion.div>
              } 
            />
            <Route 
              path="/risk-assessment" 
              element={
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {!isLoggedIn ? (
                    <Login onLogin={handleLogin} language={language} />
                  ) : (
                    <RiskAssessment language={language} />
                  )}
                </motion.div>
              } 
            />
            <Route 
              path="/disease-alerts" 
              element={
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {!isLoggedIn ? (
                    <Login onLogin={handleLogin} language={language} />
                  ) : (
                    <DiseaseAlerts language={language} />
                  )}
                </motion.div>
              } 
            />
            <Route 
              path="/compliance-checklist" 
              element={
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {!isLoggedIn ? (
                    <Login onLogin={handleLogin} language={language} />
                  ) : (
                    <ComplianceChecklist language={language} />
                  )}
                </motion.div>
              } 
            />
            <Route 
              path="/medicine-entry" 
              element={
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {!isLoggedIn ? (
                    <Login onLogin={handleLogin} language={language} />
                  ) : (
                    <MedicineEntry language={language} />
                  )}
                </motion.div>
              } 
            />
            <Route 
              path="/medicine-reports" 
              element={
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {!isLoggedIn ? (
                    <Login onLogin={handleLogin} language={language} />
                  ) : (
                    <MedicineReports language={language} />
                  )}
                </motion.div>
              } 
            />
            <Route 
              path="/medicine-analytics" 
              element={
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {!isLoggedIn ? (
                    <Login onLogin={handleLogin} language={language} />
                  ) : (
                    <MedicineAnalytics language={language} />
                  )}
                </motion.div>
              } 
            />
          </Routes>
        </AnimatePresence>
      </div>
    </Router>
  );
}

export default App;
