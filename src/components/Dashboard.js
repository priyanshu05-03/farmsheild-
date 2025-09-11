import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  AlertTriangle, 
  CheckSquare, 
  LogOut, 
  BarChart3,
  Calendar,
  Pill,
  FileText,
  TrendingUp
} from 'lucide-react';

const Dashboard = ({ language, onLogout }) => {
  const navigate = useNavigate();

  const translations = {
    en: {
      welcome: "Welcome back!",
      dashboard: "Farm Dashboard",
      riskAssessment: "Risk Assessment Tool",
      riskDescription: "Evaluate your farm's biosecurity level",
      diseaseAlerts: "Disease Alerts",
      diseaseDescription: "Stay updated with disease outbreaks",
      complianceChecklist: "Compliance Checklist",
      complianceDescription: "Track your daily farm tasks",
      medicineEntry: "Medicine Entry",
      medicineDescription: "Record antibiotics and medications",
      medicineReports: "Medicine Reports",
      reportsDescription: "Monitor medication safety and alerts",
      medicineAnalytics: "Medicine Analytics",
      analyticsDescription: "Charts and usage insights",
      logout: "Logout",
      quickStats: "Quick Stats",
      todayTasks: "Today's Tasks",
      completedTasks: "Completed",
      pendingTasks: "Pending",
      riskLevel: "Risk Level",
      low: "Low",
      medium: "Medium",
      high: "High"
    },
    hi: {
      welcome: "वापस स्वागत है!",
      dashboard: "फार्म डैशबोर्ड",
      riskAssessment: "जोखिम मूल्यांकन उपकरण",
      riskDescription: "अपने फार्म के जैव सुरक्षा स्तर का मूल्यांकन करें",
      diseaseAlerts: "रोग अलर्ट",
      diseaseDescription: "रोग प्रकोप के साथ अपडेट रहें",
      complianceChecklist: "अनुपालन चेकलिस्ट",
      complianceDescription: "अपने दैनिक फार्म कार्यों को ट्रैक करें",
      medicineEntry: "दवा प्रविष्टि",
      medicineDescription: "एंटीबायोटिक्स और दवाओं को रिकॉर्ड करें",
      medicineReports: "दवा रिपोर्ट",
      reportsDescription: "दवा सुरक्षा और अलर्ट की निगरानी करें",
      medicineAnalytics: "दवा विश्लेषण",
      analyticsDescription: "चार्ट और उपयोग अंतर्दृष्टि",
      logout: "लॉगआउट",
      quickStats: "त्वरित आंकड़े",
      todayTasks: "आज के कार्य",
      completedTasks: "पूर्ण",
      pendingTasks: "लंबित",
      riskLevel: "जोखिम स्तर",
      low: "कम",
      medium: "मध्यम",
      high: "उच्च"
    }
  };

  const t = translations[language];

  const menuItems = [
    {
      id: 'risk-assessment',
      title: t.riskAssessment,
      description: t.riskDescription,
      icon: BarChart3,
      color: 'bg-red-500',
      route: '/risk-assessment'
    },
    {
      id: 'disease-alerts',
      title: t.diseaseAlerts,
      description: t.diseaseDescription,
      icon: AlertTriangle,
      color: 'bg-orange-500',
      route: '/disease-alerts'
    },
    {
      id: 'compliance-checklist',
      title: t.complianceChecklist,
      description: t.complianceDescription,
      icon: CheckSquare,
      color: 'bg-green-500',
      route: '/compliance-checklist'
    },
    {
      id: 'medicine-entry',
      title: t.medicineEntry,
      description: t.medicineDescription,
      icon: Pill,
      color: 'bg-blue-500',
      route: '/medicine-entry'
    },
    {
      id: 'medicine-reports',
      title: t.medicineReports,
      description: t.reportsDescription,
      icon: FileText,
      color: 'bg-purple-500',
      route: '/medicine-reports'
    },
    {
      id: 'medicine-analytics',
      title: t.medicineAnalytics,
      description: t.analyticsDescription,
      icon: TrendingUp,
      color: 'bg-indigo-500',
      route: '/medicine-analytics'
    }
  ];

  const handleMenuClick = (route) => {
    navigate(route);
  };

  return (
    <div className="min-h-screen px-4 py-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex justify-between items-center mb-8"
      >
        <div>
          <h1 className="text-2xl font-bold text-gray-800">{t.welcome}</h1>
          <p className="text-gray-600">{t.dashboard}</p>
        </div>
        <button
          onClick={onLogout}
          className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          <span className="text-sm font-medium">{t.logout}</span>
        </button>
      </motion.div>

      {/* Quick Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 gap-4 mb-8"
      >
        <div className="card text-center">
          <div className="flex items-center justify-center w-12 h-12 bg-green-100 rounded-full mx-auto mb-3">
            <CheckSquare className="w-6 h-6 text-green-600" />
          </div>
          <h3 className="font-semibold text-gray-800 mb-1">{t.completedTasks}</h3>
          <p className="text-2xl font-bold text-green-600">8</p>
        </div>
        <div className="card text-center">
          <div className="flex items-center justify-center w-12 h-12 bg-orange-100 rounded-full mx-auto mb-3">
            <Calendar className="w-6 h-6 text-orange-600" />
          </div>
          <h3 className="font-semibold text-gray-800 mb-1">{t.pendingTasks}</h3>
          <p className="text-2xl font-bold text-orange-600">4</p>
        </div>
      </motion.div>

      {/* Risk Level Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="card mb-8"
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-semibold text-gray-800 mb-1">{t.riskLevel}</h3>
            <p className="text-sm text-gray-600">Last assessment: 2 days ago</p>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="font-semibold text-green-600">{t.low}</span>
          </div>
        </div>
      </motion.div>

      {/* Main Menu */}
      <div className="space-y-4">
        {menuItems.map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + index * 0.1 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => handleMenuClick(item.route)}
            className="card cursor-pointer hover:shadow-xl transition-all duration-200"
          >
            <div className="flex items-center space-x-4">
              <div className={`w-14 h-14 ${item.color} rounded-xl flex items-center justify-center`}>
                <item.icon className="w-7 h-7 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="text-lg font-semibold text-gray-800 mb-1">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm">
                  {item.description}
                </p>
              </div>
              <div className="text-gray-400">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
