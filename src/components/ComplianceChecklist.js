import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Circle, RotateCcw, Target } from 'lucide-react';
import { complianceChecklist } from '../data/checklistData';

const ComplianceChecklist = ({ language }) => {
  const navigate = useNavigate();
  const [checklistData, setChecklistData] = useState(complianceChecklist[language]);

  const translations = {
    en: {
      title: "Compliance Checklist",
      subtitle: "Track your daily farm tasks and maintain biosecurity standards",
      backToDashboard: "Back to Dashboard",
      resetAll: "Reset All",
      completed: "Completed",
      total: "Total",
      progress: "Progress",
      high: "High Priority",
      medium: "Medium Priority",
      low: "Low Priority",
      category: "Category",
      tasks: "Tasks",
      noTasks: "No tasks available",
      greatJob: "Great job!",
      keepItUp: "Keep up the excellent work!",
      almostThere: "Almost there!",
      fewMore: "Just a few more tasks to complete.",
      getStarted: "Let's get started!",
      completeTasks: "Complete your tasks to maintain farm biosecurity."
    },
    hi: {
      title: "अनुपालन चेकलिस्ट",
      subtitle: "अपने दैनिक फार्म कार्यों को ट्रैक करें और जैव सुरक्षा मानकों को बनाए रखें",
      backToDashboard: "डैशबोर्ड पर वापस जाएं",
      resetAll: "सभी रीसेट करें",
      completed: "पूर्ण",
      total: "कुल",
      progress: "प्रगति",
      high: "उच्च प्राथमिकता",
      medium: "मध्यम प्राथमिकता",
      low: "कम प्राथमिकता",
      category: "श्रेणी",
      tasks: "कार्य",
      noTasks: "कोई कार्य उपलब्ध नहीं",
      greatJob: "बहुत बढ़िया!",
      keepItUp: "उत्कृष्ट काम जारी रखें!",
      almostThere: "लगभग हो गया!",
      fewMore: "बस कुछ और कार्य पूरे करने हैं।",
      getStarted: "चलिए शुरू करते हैं!",
      completeTasks: "फार्म जैव सुरक्षा बनाए रखने के लिए अपने कार्य पूरे करें।"
    }
  };

  const t = translations[language];

  const toggleTask = (categoryId, taskId) => {
    setChecklistData(prevData => 
      prevData.map(category => 
        category.id === categoryId 
          ? {
              ...category,
              items: category.items.map(item => 
                item.id === taskId 
                  ? { ...item, completed: !item.completed }
                  : item
              )
            }
          : category
      )
    );
  };

  const resetAllTasks = () => {
    setChecklistData(complianceChecklist[language]);
  };

  const getTotalTasks = () => {
    return checklistData.reduce((total, category) => total + category.items.length, 0);
  };

  const getCompletedTasks = () => {
    return checklistData.reduce((total, category) => 
      total + category.items.filter(item => item.completed).length, 0
    );
  };

  const getProgressPercentage = () => {
    const total = getTotalTasks();
    const completed = getCompletedTasks();
    return total > 0 ? Math.round((completed / total) * 100) : 0;
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'text-red-600 bg-red-100';
      case 'medium':
        return 'text-orange-600 bg-orange-100';
      case 'low':
        return 'text-green-600 bg-green-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getPriorityText = (priority) => {
    switch (priority) {
      case 'high':
        return t.high;
      case 'medium':
        return t.medium;
      case 'low':
        return t.low;
      default:
        return priority;
    }
  };

  const getMotivationalMessage = () => {
    const percentage = getProgressPercentage();
    if (percentage === 100) {
      return { message: t.greatJob, submessage: t.keepItUp, color: 'text-green-600' };
    } else if (percentage >= 70) {
      return { message: t.almostThere, submessage: t.fewMore, color: 'text-orange-600' };
    } else {
      return { message: t.getStarted, submessage: t.completeTasks, color: 'text-blue-600' };
    }
  };

  const totalTasks = getTotalTasks();
  const completedTasks = getCompletedTasks();
  const progressPercentage = getProgressPercentage();
  const motivation = getMotivationalMessage();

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
          <button
            onClick={resetAllTasks}
            className="flex items-center space-x-2 text-gray-600 hover:text-gray-800 transition-colors"
          >
            <RotateCcw className="w-5 h-5" />
            <span className="text-sm font-medium">{t.resetAll}</span>
          </button>
        </div>

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">{t.title}</h1>
          <p className="text-gray-600">{t.subtitle}</p>
        </div>

        {/* Progress Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card mb-8"
        >
          <div className="text-center mb-6">
            <h2 className={`text-2xl font-bold ${motivation.color} mb-2`}>
              {motivation.message}
            </h2>
            <p className="text-gray-600">{motivation.submessage}</p>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-farm-green-600">{completedTasks}</div>
              <div className="text-sm text-gray-600">{t.completed}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-800">{totalTasks}</div>
              <div className="text-sm text-gray-600">{t.total}</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">{progressPercentage}%</div>
              <div className="text-sm text-gray-600">{t.progress}</div>
            </div>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-3">
            <motion.div
              className="bg-gradient-to-r from-farm-green-500 to-farm-green-600 h-3 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercentage}%` }}
              transition={{ duration: 0.5 }}
            />
          </div>
        </motion.div>

        {/* Checklist Categories */}
        {checklistData.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="card text-center py-12"
          >
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Target className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-800 mb-2">{t.noTasks}</h3>
          </motion.div>
        ) : (
          <div className="space-y-6">
            {checklistData.map((category, categoryIndex) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + categoryIndex * 0.1 }}
                className="card"
              >
                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                  {category.category}
                </h3>
                
                <div className="space-y-3">
                  {category.items.map((item, itemIndex) => (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + itemIndex * 0.05 }}
                      className={`flex items-center space-x-3 p-3 rounded-xl transition-all duration-200 ${
                        item.completed 
                          ? 'bg-green-50 border border-green-200' 
                          : 'bg-gray-50 border border-gray-200 hover:bg-gray-100'
                      }`}
                    >
                      <button
                        onClick={() => toggleTask(category.id, item.id)}
                        className="flex-shrink-0"
                      >
                        {item.completed ? (
                          <CheckCircle className="w-6 h-6 text-green-600" />
                        ) : (
                          <Circle className="w-6 h-6 text-gray-400" />
                        )}
                      </button>
                      
                      <div className="flex-1">
                        <p className={`font-medium ${
                          item.completed ? 'text-green-800 line-through' : 'text-gray-800'
                        }`}>
                          {item.text}
                        </p>
                      </div>
                      
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getPriorityColor(item.priority)}`}>
                        {getPriorityText(item.priority)}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default ComplianceChecklist;
