import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, AlertTriangle, MapPin, Calendar, ChevronDown, ChevronUp } from 'lucide-react';
import { diseaseAlerts } from '../data/alertsData';

const DiseaseAlerts = ({ language }) => {
  const navigate = useNavigate();
  const [expandedAlert, setExpandedAlert] = useState(null);

  const alerts = diseaseAlerts[language];

  const translations = {
    en: {
      title: "Disease Alerts",
      subtitle: "Stay informed about disease outbreaks in your region",
      backToDashboard: "Back to Dashboard",
      location: "Location",
      date: "Date",
      severity: "Severity",
      description: "Description",
      advice: "Safety Advice",
      high: "High",
      medium: "Medium",
      low: "Low",
      readMore: "Read More",
      readLess: "Read Less",
      noAlerts: "No active alerts",
      noAlertsDescription: "Great! No disease alerts in your area currently."
    },
    hi: {
      title: "रोग अलर्ट",
      subtitle: "अपने क्षेत्र में रोग प्रकोप के बारे में सूचित रहें",
      backToDashboard: "डैशबोर्ड पर वापस जाएं",
      location: "स्थान",
      date: "तारीख",
      severity: "गंभीरता",
      description: "विवरण",
      advice: "सुरक्षा सलाह",
      high: "उच्च",
      medium: "मध्यम",
      low: "कम",
      readMore: "और पढ़ें",
      readLess: "कम पढ़ें",
      noAlerts: "कोई सक्रिय अलर्ट नहीं",
      noAlertsDescription: "बहुत बढ़िया! आपके क्षेत्र में वर्तमान में कोई रोग अलर्ट नहीं है।"
    }
  };

  const t = translations[language];

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-200';
      case 'medium':
        return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'low':
        return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getSeverityText = (severity) => {
    switch (severity) {
      case 'high':
        return t.high;
      case 'medium':
        return t.medium;
      case 'low':
        return t.low;
      default:
        return severity;
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const toggleExpanded = (alertId) => {
    setExpandedAlert(expandedAlert === alertId ? null : alertId);
  };

  return (
    <div className="min-h-screen px-4 py-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <button
            onClick={() => navigate('/dashboard')}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm font-medium">{t.backToDashboard}</span>
          </button>
        </div>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">{t.title}</h1>
          <p className="text-gray-600">{t.subtitle}</p>
        </div>

        {/* Alerts List */}
        {alerts.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="card text-center py-12"
          >
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="w-8 h-8 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">{t.noAlerts}</h3>
            <p className="text-gray-600">{t.noAlertsDescription}</p>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {alerts.map((alert, index) => (
              <motion.div
                key={alert.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="card hover:shadow-lg transition-all duration-200"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <AlertTriangle className="w-5 h-5 text-red-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-800 mb-1">
                        {alert.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600">
                        <div className="flex items-center space-x-1">
                          <MapPin className="w-4 h-4" />
                          <span>{alert.location}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>{formatDate(alert.date)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getSeverityColor(alert.severity)}`}>
                    {getSeverityText(alert.severity)}
                  </span>
                </div>

                <p className="text-gray-600 mb-4">{alert.description}</p>

                <button
                  onClick={() => toggleExpanded(alert.id)}
                  className="flex items-center space-x-2 text-farm-green-600 hover:text-farm-green-700 transition-colors"
                >
                  <span className="text-sm font-medium">
                    {expandedAlert === alert.id ? t.readLess : t.readMore}
                  </span>
                  {expandedAlert === alert.id ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>

                {expandedAlert === alert.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-4 pt-4 border-t border-gray-100"
                  >
                    <h4 className="font-semibold text-gray-800 mb-3">{t.advice}</h4>
                    <ul className="space-y-2">
                      {alert.advice.map((item, adviceIndex) => (
                        <motion.li
                          key={adviceIndex}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: adviceIndex * 0.1 }}
                          className="flex items-start space-x-2"
                        >
                          <div className="w-2 h-2 bg-farm-green-500 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-gray-600 text-sm">{item}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default DiseaseAlerts;
