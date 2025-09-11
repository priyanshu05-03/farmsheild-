import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, AlertTriangle, CheckCircle, Clock, Calendar, TrendingUp, TrendingDown } from 'lucide-react';
import { sampleMedicineRecords, getMedicineById, getAnimalById } from '../data/medicineData';

const MedicineReports = ({ language }) => {
  const navigate = useNavigate();
  const [records, setRecords] = useState([]);
  const [filter, setFilter] = useState('all'); // all, safe, unsafe, today, week

  const translations = {
    en: {
      title: "Medicine Reports & Alerts",
      subtitle: "Monitor medication safety and track usage patterns",
      backToDashboard: "Back to Dashboard",
      allRecords: "All Records",
      safeRecords: "Safe Usage",
      unsafeRecords: "Unsafe Usage",
      todayRecords: "Today",
      weekRecords: "This Week",
      noRecords: "No records found",
      noRecordsDescription: "Start recording medicine usage to see reports here.",
      medicine: "Medicine",
      animal: "Animal",
      dosage: "Dosage",
      weight: "Weight",
      date: "Date",
      time: "Time",
      status: "Status",
      notes: "Notes",
      safe: "Safe",
      unsafe: "Unsafe",
      totalRecords: "Total Records",
      safeRecords: "Safe Records",
      unsafeRecords: "Unsafe Records",
      safetyRate: "Safety Rate",
      recentAlerts: "Recent Alerts",
      noAlerts: "No safety alerts",
      noAlertsDescription: "All recent medication usage appears to be within safe limits.",
      highRisk: "High Risk",
      mediumRisk: "Medium Risk",
      lowRisk: "Low Risk"
    },
    hi: {
      title: "दवा रिपोर्ट और अलर्ट",
      subtitle: "दवा सुरक्षा की निगरानी करें और उपयोग पैटर्न को ट्रैक करें",
      backToDashboard: "डैशबोर्ड पर वापस जाएं",
      allRecords: "सभी रिकॉर्ड",
      safeRecords: "सुरक्षित उपयोग",
      unsafeRecords: "असुरक्षित उपयोग",
      todayRecords: "आज",
      weekRecords: "इस सप्ताह",
      noRecords: "कोई रिकॉर्ड नहीं मिला",
      noRecordsDescription: "रिपोर्ट देखने के लिए दवा उपयोग रिकॉर्ड करना शुरू करें।",
      medicine: "दवा",
      animal: "जानवर",
      dosage: "खुराक",
      weight: "वजन",
      date: "तारीख",
      time: "समय",
      status: "स्थिति",
      notes: "नोट्स",
      safe: "सुरक्षित",
      unsafe: "असुरक्षित",
      totalRecords: "कुल रिकॉर्ड",
      safeRecords: "सुरक्षित रिकॉर्ड",
      unsafeRecords: "असुरक्षित रिकॉर्ड",
      safetyRate: "सुरक्षा दर",
      recentAlerts: "हाल के अलर्ट",
      noAlerts: "कोई सुरक्षा अलर्ट नहीं",
      noAlertsDescription: "हाल के सभी दवा उपयोग सुरक्षित सीमा के भीतर प्रतीत होते हैं।",
      highRisk: "उच्च जोखिम",
      mediumRisk: "मध्यम जोखिम",
      lowRisk: "कम जोखिम"
    }
  };

  const t = translations[language];

  useEffect(() => {
    // Simulate loading records
    setRecords(sampleMedicineRecords);
  }, []);

  const getFilteredRecords = () => {
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];

    switch (filter) {
      case 'safe':
        return records.filter(record => record.isSafe);
      case 'unsafe':
        return records.filter(record => !record.isSafe);
      case 'today':
        return records.filter(record => record.date === today);
      case 'week':
        return records.filter(record => record.date >= weekAgo);
      default:
        return records;
    }
  };

  const getStats = () => {
    const total = records.length;
    const safe = records.filter(r => r.isSafe).length;
    const unsafe = total - safe;
    const safetyRate = total > 0 ? Math.round((safe / total) * 100) : 0;

    return { total, safe, unsafe, safetyRate };
  };

  const getUnsafeRecords = () => {
    return records.filter(record => !record.isSafe).slice(0, 5);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatTime = (timeString) => {
    return timeString;
  };

  const getRiskLevel = (record) => {
    const medicine = getMedicineById(record.medicineId, language);
    const dosage = record.dosage;
    const weight = record.weight;
    
    if (!medicine) return 'low';
    
    const [min, max] = medicine.safeDosage.split('-').map(d => parseFloat(d.replace('mg/kg', '')));
    const safeMin = min * weight;
    const safeMax = max * weight;
    
    if (dosage > safeMax * 1.5) return 'high';
    if (dosage > safeMax) return 'medium';
    return 'low';
  };

  const getRiskColor = (riskLevel) => {
    switch (riskLevel) {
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

  const getRiskText = (riskLevel) => {
    switch (riskLevel) {
      case 'high':
        return t.highRisk;
      case 'medium':
        return t.mediumRisk;
      case 'low':
        return t.lowRisk;
      default:
        return riskLevel;
    }
  };

  const filteredRecords = getFilteredRecords();
  const stats = getStats();
  const unsafeRecords = getUnsafeRecords();

  return (
    <div className="min-h-screen px-4 py-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-6xl mx-auto"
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

        {/* Stats Cards */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          <div className="card text-center">
            <div className="text-2xl font-bold text-gray-800 mb-1">{stats.total}</div>
            <div className="text-sm text-gray-600">{t.totalRecords}</div>
          </div>
          <div className="card text-center">
            <div className="text-2xl font-bold text-green-600 mb-1">{stats.safe}</div>
            <div className="text-sm text-gray-600">{t.safeRecords}</div>
          </div>
          <div className="card text-center">
            <div className="text-2xl font-bold text-red-600 mb-1">{stats.unsafe}</div>
            <div className="text-sm text-gray-600">{t.unsafeRecords}</div>
          </div>
          <div className="card text-center">
            <div className="text-2xl font-bold text-blue-600 mb-1">{stats.safetyRate}%</div>
            <div className="text-sm text-gray-600">{t.safetyRate}</div>
          </div>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap gap-2 mb-6"
        >
          {[
            { key: 'all', label: t.allRecords },
            { key: 'safe', label: t.safeRecords },
            { key: 'unsafe', label: t.unsafeRecords },
            { key: 'today', label: t.todayRecords },
            { key: 'week', label: t.weekRecords }
          ].map((filterOption) => (
            <button
              key={filterOption.key}
              onClick={() => setFilter(filterOption.key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                filter === filterOption.key
                  ? 'bg-farm-green-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {filterOption.label}
            </button>
          ))}
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Records List */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-2"
          >
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">
                {filter === 'all' ? t.allRecords : 
                 filter === 'safe' ? t.safeRecords :
                 filter === 'unsafe' ? t.unsafeRecords :
                 filter === 'today' ? t.todayRecords : t.weekRecords}
              </h3>
              
              {filteredRecords.length === 0 ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Calendar className="w-8 h-8 text-gray-400" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-2">{t.noRecords}</h4>
                  <p className="text-gray-600">{t.noRecordsDescription}</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredRecords.map((record, index) => {
                    const medicine = getMedicineById(record.medicineId, language);
                    const animal = getAnimalById(record.animalType, language);
                    const riskLevel = getRiskLevel(record);
                    
                    return (
                      <motion.div
                        key={record.id}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className={`p-4 rounded-xl border-2 ${
                          record.isSafe 
                            ? 'bg-green-50 border-green-200' 
                            : 'bg-red-50 border-red-200'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-2">
                            {record.isSafe ? (
                              <CheckCircle className="w-5 h-5 text-green-600" />
                            ) : (
                              <AlertTriangle className="w-5 h-5 text-red-600" />
                            )}
                            <span className={`font-semibold ${
                              record.isSafe ? 'text-green-800' : 'text-red-800'
                            }`}>
                              {record.isSafe ? t.safe : t.unsafe}
                            </span>
                          </div>
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getRiskColor(riskLevel)}`}>
                            {getRiskText(riskLevel)}
                          </span>
                        </div>
                        
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
                          <div>
                            <span className="text-gray-600">{t.medicine}:</span>
                            <div className="font-medium">{medicine?.name || 'Unknown'}</div>
                          </div>
                          <div>
                            <span className="text-gray-600">{t.animal}:</span>
                            <div className="font-medium">{animal?.name || 'Unknown'}</div>
                          </div>
                          <div>
                            <span className="text-gray-600">{t.dosage}:</span>
                            <div className="font-medium">{record.dosage}mg</div>
                          </div>
                          <div>
                            <span className="text-gray-600">{t.weight}:</span>
                            <div className="font-medium">{record.weight}kg</div>
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center mt-2 text-sm text-gray-600">
                          <span>{formatDate(record.date)} {formatTime(record.time)}</span>
                          {record.notes && (
                            <span className="italic">"{record.notes}"</span>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>

          {/* Alerts Sidebar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-1"
          >
            <div className="card">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">{t.recentAlerts}</h3>
              
              {unsafeRecords.length === 0 ? (
                <div className="text-center py-6">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                  <h4 className="font-semibold text-gray-800 mb-1">{t.noAlerts}</h4>
                  <p className="text-sm text-gray-600">{t.noAlertsDescription}</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {unsafeRecords.map((record, index) => {
                    const medicine = getMedicineById(record.medicineId, language);
                    const animal = getAnimalById(record.animalType, language);
                    const riskLevel = getRiskLevel(record);
                    
                    return (
                      <motion.div
                        key={record.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="p-3 rounded-lg bg-red-50 border border-red-200"
                      >
                        <div className="flex items-center space-x-2 mb-2">
                          <AlertTriangle className="w-4 h-4 text-red-600" />
                          <span className="text-sm font-semibold text-red-800">
                            {getRiskText(riskLevel)}
                          </span>
                        </div>
                        <div className="text-sm text-gray-700">
                          <div className="font-medium">{medicine?.name || 'Unknown'}</div>
                          <div className="text-gray-600">
                            {animal?.name || 'Unknown'} • {record.dosage}mg
                          </div>
                          <div className="text-xs text-gray-500 mt-1">
                            {formatDate(record.date)} {formatTime(record.time)}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default MedicineReports;
