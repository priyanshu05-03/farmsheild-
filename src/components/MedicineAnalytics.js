import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, BarChart3, TrendingUp, TrendingDown, Calendar, Activity, AlertCircle } from 'lucide-react';
import { sampleMedicineRecords, getMedicineById, getAnimalById } from '../data/medicineData';

const MedicineAnalytics = ({ language }) => {
  const navigate = useNavigate();
  const [records, setRecords] = useState([]);
  const [timeRange, setTimeRange] = useState('week'); // week, month, quarter

  const translations = {
    en: {
      title: "Medicine Analytics",
      subtitle: "Charts, history, and insights on safe vs unsafe usage",
      backToDashboard: "Back to Dashboard",
      timeRange: "Time Range",
      thisWeek: "This Week",
      thisMonth: "This Month",
      thisQuarter: "This Quarter",
      overview: "Overview",
      totalUsage: "Total Usage",
      safeUsage: "Safe Usage",
      unsafeUsage: "Unsafe Usage",
      safetyRate: "Safety Rate",
      medicineBreakdown: "Medicine Breakdown",
      animalBreakdown: "Animal Type Breakdown",
      dailyUsage: "Daily Usage Pattern",
      safetyTrends: "Safety Trends",
      topMedicines: "Most Used Medicines",
      riskAnalysis: "Risk Analysis",
      highRisk: "High Risk",
      mediumRisk: "Medium Risk",
      lowRisk: "Low Risk",
      noData: "No data available",
      noDataDescription: "Start recording medicine usage to see analytics here.",
      records: "Records",
      dosage: "Dosage",
      weight: "Weight",
      date: "Date",
      medicine: "Medicine",
      animal: "Animal",
      status: "Status",
      safe: "Safe",
      unsafe: "Unsafe"
    },
    hi: {
      title: "दवा विश्लेषण",
      subtitle: "सुरक्षित बनाम असुरक्षित उपयोग पर चार्ट, इतिहास और अंतर्दृष्टि",
      backToDashboard: "डैशबोर्ड पर वापस जाएं",
      timeRange: "समय सीमा",
      thisWeek: "इस सप्ताह",
      thisMonth: "इस महीने",
      thisQuarter: "इस तिमाही",
      overview: "अवलोकन",
      totalUsage: "कुल उपयोग",
      safeUsage: "सुरक्षित उपयोग",
      unsafeUsage: "असुरक्षित उपयोग",
      safetyRate: "सुरक्षा दर",
      medicineBreakdown: "दवा विभाजन",
      animalBreakdown: "जानवर प्रकार विभाजन",
      dailyUsage: "दैनिक उपयोग पैटर्न",
      safetyTrends: "सुरक्षा रुझान",
      topMedicines: "सबसे अधिक उपयोग की जाने वाली दवाएं",
      riskAnalysis: "जोखिम विश्लेषण",
      highRisk: "उच्च जोखिम",
      mediumRisk: "मध्यम जोखिम",
      lowRisk: "कम जोखिम",
      noData: "कोई डेटा उपलब्ध नहीं",
      noDataDescription: "विश्लेषण देखने के लिए दवा उपयोग रिकॉर्ड करना शुरू करें।",
      records: "रिकॉर्ड",
      dosage: "खुराक",
      weight: "वजन",
      date: "तारीख",
      medicine: "दवा",
      animal: "जानवर",
      status: "स्थिति",
      safe: "सुरक्षित",
      unsafe: "असुरक्षित"
    }
  };

  const t = translations[language];

  useEffect(() => {
    setRecords(sampleMedicineRecords);
  }, []);

  const getFilteredRecords = () => {
    const now = new Date();
    const today = now.toISOString().split('T')[0];
    
    let startDate;
    switch (timeRange) {
      case 'week':
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
        break;
      case 'month':
        startDate = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
        break;
      case 'quarter':
        startDate = new Date(now.getTime() - 90 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
        break;
      default:
        startDate = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
    }
    
    return records.filter(record => record.date >= startDate);
  };

  const getOverviewStats = () => {
    const filtered = getFilteredRecords();
    const total = filtered.length;
    const safe = filtered.filter(r => r.isSafe).length;
    const unsafe = total - safe;
    const safetyRate = total > 0 ? Math.round((safe / total) * 100) : 0;

    return { total, safe, unsafe, safetyRate };
  };

  const getMedicineBreakdown = () => {
    const filtered = getFilteredRecords();
    const breakdown = {};
    
    filtered.forEach(record => {
      const medicine = getMedicineById(record.medicineId, language);
      const medicineName = medicine?.name || 'Unknown';
      
      if (!breakdown[medicineName]) {
        breakdown[medicineName] = { total: 0, safe: 0, unsafe: 0 };
      }
      
      breakdown[medicineName].total++;
      if (record.isSafe) {
        breakdown[medicineName].safe++;
      } else {
        breakdown[medicineName].unsafe++;
      }
    });
    
    return Object.entries(breakdown)
      .map(([name, stats]) => ({
        name,
        ...stats,
        safetyRate: Math.round((stats.safe / stats.total) * 100)
      }))
      .sort((a, b) => b.total - a.total);
  };

  const getAnimalBreakdown = () => {
    const filtered = getFilteredRecords();
    const breakdown = {};
    
    filtered.forEach(record => {
      const animal = getAnimalById(record.animalType, language);
      const animalName = animal?.name || 'Unknown';
      
      if (!breakdown[animalName]) {
        breakdown[animalName] = { total: 0, safe: 0, unsafe: 0 };
      }
      
      breakdown[animalName].total++;
      if (record.isSafe) {
        breakdown[animalName].safe++;
      } else {
        breakdown[animalName].unsafe++;
      }
    });
    
    return Object.entries(breakdown)
      .map(([name, stats]) => ({
        name,
        ...stats,
        safetyRate: Math.round((stats.safe / stats.total) * 100)
      }))
      .sort((a, b) => b.total - a.total);
  };

  const getDailyUsage = () => {
    const filtered = getFilteredRecords();
    const daily = {};
    
    filtered.forEach(record => {
      if (!daily[record.date]) {
        daily[record.date] = { total: 0, safe: 0, unsafe: 0 };
      }
      daily[record.date].total++;
      if (record.isSafe) {
        daily[record.date].safe++;
      } else {
        daily[record.date].unsafe++;
      }
    });
    
    return Object.entries(daily)
      .sort(([a], [b]) => a.localeCompare(b))
      .slice(-7); // Last 7 days
  };

  const getRiskAnalysis = () => {
    const filtered = getFilteredRecords();
    const riskCounts = { high: 0, medium: 0, low: 0 };
    
    filtered.forEach(record => {
      if (!record.isSafe) {
        const medicine = getMedicineById(record.medicineId, language);
        if (medicine) {
          const [min, max] = medicine.safeDosage.split('-').map(d => parseFloat(d.replace('mg/kg', '')));
          const safeMax = max * record.weight;
          const ratio = record.dosage / safeMax;
          
          if (ratio > 1.5) riskCounts.high++;
          else if (ratio > 1.0) riskCounts.medium++;
          else riskCounts.low++;
        }
      }
    });
    
    return riskCounts;
  };

  const overview = getOverviewStats();
  const medicineBreakdown = getMedicineBreakdown();
  const animalBreakdown = getAnimalBreakdown();
  const dailyUsage = getDailyUsage();
  const riskAnalysis = getRiskAnalysis();

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(language === 'hi' ? 'hi-IN' : 'en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen px-4 py-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-7xl mx-auto"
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

        {/* Time Range Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex gap-2 mb-8"
        >
          {[
            { key: 'week', label: t.thisWeek },
            { key: 'month', label: t.thisMonth },
            { key: 'quarter', label: t.thisQuarter }
          ].map((option) => (
            <button
              key={option.key}
              onClick={() => setTimeRange(option.key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                timeRange === option.key
                  ? 'bg-farm-green-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {option.label}
            </button>
          ))}
        </motion.div>

        {/* Overview Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8"
        >
          <div className="card text-center">
            <div className="text-3xl font-bold text-gray-800 mb-1">{overview.total}</div>
            <div className="text-sm text-gray-600">{t.totalUsage}</div>
          </div>
          <div className="card text-center">
            <div className="text-3xl font-bold text-green-600 mb-1">{overview.safe}</div>
            <div className="text-sm text-gray-600">{t.safeUsage}</div>
          </div>
          <div className="card text-center">
            <div className="text-3xl font-bold text-red-600 mb-1">{overview.unsafe}</div>
            <div className="text-sm text-gray-600">{t.unsafeUsage}</div>
          </div>
          <div className="card text-center">
            <div className="text-3xl font-bold text-blue-600 mb-1">{overview.safetyRate}%</div>
            <div className="text-sm text-gray-600">{t.safetyRate}</div>
          </div>
        </motion.div>

        {overview.total === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="card text-center py-12"
          >
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <BarChart3 className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">{t.noData}</h3>
            <p className="text-gray-600">{t.noDataDescription}</p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Medicine Breakdown */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="card"
            >
              <h3 className="text-lg font-semibold text-gray-800 mb-4">{t.medicineBreakdown}</h3>
              <div className="space-y-3">
                {medicineBreakdown.slice(0, 5).map((medicine, index) => (
                  <div key={medicine.name} className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="font-medium text-gray-800">{medicine.name}</div>
                      <div className="text-sm text-gray-600">
                        {medicine.total} {t.records} • {medicine.safetyRate}% {t.safetyRate}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-16 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-green-500 h-2 rounded-full"
                          style={{ width: `${medicine.safetyRate}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-gray-600">
                        {medicine.safetyRate}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Animal Breakdown */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="card"
            >
              <h3 className="text-lg font-semibold text-gray-800 mb-4">{t.animalBreakdown}</h3>
              <div className="space-y-3">
                {animalBreakdown.map((animal, index) => (
                  <div key={animal.name} className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="font-medium text-gray-800">{animal.name}</div>
                      <div className="text-sm text-gray-600">
                        {animal.total} {t.records} • {animal.safetyRate}% {t.safetyRate}
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-16 bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-500 h-2 rounded-full"
                          style={{ width: `${animal.safetyRate}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-gray-600">
                        {animal.safetyRate}%
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Daily Usage Chart */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="card lg:col-span-2"
            >
              <h3 className="text-lg font-semibold text-gray-800 mb-4">{t.dailyUsage}</h3>
              <div className="h-64 flex items-end space-x-2">
                {dailyUsage.map(([date, data], index) => (
                  <div key={date} className="flex-1 flex flex-col items-center">
                    <div className="w-full flex flex-col items-center space-y-1 mb-2">
                      <div 
                        className="w-full bg-green-500 rounded-t"
                        style={{ height: `${(data.safe / Math.max(...dailyUsage.map(([,d]) => d.total))) * 200}px` }}
                      />
                      <div 
                        className="w-full bg-red-500 rounded-b"
                        style={{ height: `${(data.unsafe / Math.max(...dailyUsage.map(([,d]) => d.total))) * 200}px` }}
                      />
                    </div>
                    <div className="text-xs text-gray-600 text-center">
                      {formatDate(date)}
                    </div>
                    <div className="text-xs text-gray-500 text-center">
                      {data.total}
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-center space-x-6 mt-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-green-500 rounded"></div>
                  <span className="text-sm text-gray-600">{t.safe}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded"></div>
                  <span className="text-sm text-gray-600">{t.unsafe}</span>
                </div>
              </div>
            </motion.div>

            {/* Risk Analysis */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="card lg:col-span-2"
            >
              <h3 className="text-lg font-semibold text-gray-800 mb-4">{t.riskAnalysis}</h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 bg-red-50 rounded-lg">
                  <div className="text-2xl font-bold text-red-600 mb-1">{riskAnalysis.high}</div>
                  <div className="text-sm text-gray-600">{t.highRisk}</div>
                </div>
                <div className="text-center p-4 bg-orange-50 rounded-lg">
                  <div className="text-2xl font-bold text-orange-600 mb-1">{riskAnalysis.medium}</div>
                  <div className="text-sm text-gray-600">{t.mediumRisk}</div>
                </div>
                <div className="text-center p-4 bg-yellow-50 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-600 mb-1">{riskAnalysis.low}</div>
                  <div className="text-sm text-gray-600">{t.lowRisk}</div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default MedicineAnalytics;
