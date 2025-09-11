import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle, XCircle, RotateCcw } from 'lucide-react';
import { quizQuestions, riskLevels } from '../data/quizData';

const RiskAssessment = ({ language }) => {
  const navigate = useNavigate();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [showResult, setShowResult] = useState(false);
  const [riskScore, setRiskScore] = useState(0);

  const questions = quizQuestions[language];
  const riskData = riskLevels[language];

  const translations = {
    en: {
      title: "Risk Assessment Tool",
      subtitle: "Answer these questions to evaluate your farm's biosecurity",
      question: "Question",
      of: "of",
      yes: "Yes",
      no: "No",
      next: "Next",
      previous: "Previous",
      finish: "Get My Risk Score",
      restart: "Start Over",
      backToDashboard: "Back to Dashboard",
      yourRiskScore: "Your Risk Score",
      riskLevel: "Risk Level",
      message: "Message",
      tips: "Improvement Tips",
      totalScore: "Total Score"
    },
    hi: {
      title: "जोखिम मूल्यांकन उपकरण",
      subtitle: "अपने फार्म की जैव सुरक्षा का मूल्यांकन करने के लिए इन प्रश्नों के उत्तर दें",
      question: "प्रश्न",
      of: "का",
      yes: "हाँ",
      no: "नहीं",
      next: "अगला",
      previous: "पिछला",
      finish: "मेरा जोखिम स्कोर प्राप्त करें",
      restart: "फिर से शुरू करें",
      backToDashboard: "डैशबोर्ड पर वापस जाएं",
      yourRiskScore: "आपका जोखिम स्कोर",
      riskLevel: "जोखिम स्तर",
      message: "संदेश",
      tips: "सुधार सुझाव",
      totalScore: "कुल स्कोर"
    }
  };

  const t = translations[language];

  const handleAnswer = (answer) => {
    const newAnswers = {
      ...answers,
      [currentQuestion]: answer
    };
    setAnswers(newAnswers);
  };

  const calculateRiskScore = () => {
    let totalRisk = 0;
    questions.forEach((question, index) => {
      const answer = answers[index];
      if (answer === true) {
        totalRisk += question.yesRisk;
      } else if (answer === false) {
        totalRisk += question.noRisk;
      }
    });
    return totalRisk;
  };

  const getRiskLevel = (score) => {
    if (score <= 3) return 'low';
    if (score <= 7) return 'medium';
    return 'high';
  };

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      const score = calculateRiskScore();
      setRiskScore(score);
      setShowResult(true);
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setShowResult(false);
    setRiskScore(0);
  };

  const currentAnswer = answers[currentQuestion];
  const canProceed = currentAnswer !== undefined;

  if (showResult) {
    const level = getRiskLevel(riskScore);
    const riskInfo = riskData[level];

    return (
      <div className="min-h-screen px-4 py-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto"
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
              onClick={handleRestart}
              className="flex items-center space-x-2 text-farm-green-600 hover:text-farm-green-700 transition-colors"
            >
              <RotateCcw className="w-5 h-5" />
              <span className="text-sm font-medium">{t.restart}</span>
            </button>
          </div>

          {/* Result Card */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="card text-center mb-6"
          >
            <div className="mb-6">
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                {t.yourRiskScore}
              </h1>
              <div className={`inline-flex items-center px-6 py-3 rounded-full ${riskInfo.bgColor} mb-4`}>
                <span className={`text-2xl font-bold ${riskInfo.color}`}>
                  {riskInfo.title}
                </span>
              </div>
              <p className="text-lg text-gray-600 mb-2">
                {t.totalScore}: {riskScore}/11
              </p>
            </div>

            <div className="text-left space-y-4">
              <div>
                <h3 className="font-semibold text-gray-800 mb-2">{t.message}</h3>
                <p className="text-gray-600">{riskInfo.message}</p>
              </div>

              <div>
                <h3 className="font-semibold text-gray-800 mb-3">{t.tips}</h3>
                <ul className="space-y-2">
                  {riskInfo.tips.map((tip, index) => (
                    <motion.li
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      className="flex items-start space-x-2"
                    >
                      <CheckCircle className="w-5 h-5 text-farm-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-600">{tip}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 py-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl mx-auto"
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

        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <h1 className="text-2xl font-bold text-gray-800">{t.title}</h1>
            <span className="text-sm text-gray-600">
              {t.question} {currentQuestion + 1} {t.of} {questions.length}
            </span>
          </div>
          <p className="text-gray-600 mb-4">{t.subtitle}</p>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <motion.div
              className="bg-farm-green-500 h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Question Card */}
        <motion.div
          key={currentQuestion}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="card mb-8"
        >
          <h2 className="text-xl font-semibold text-gray-800 mb-6">
            {questions[currentQuestion].question}
          </h2>

          <div className="space-y-4">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleAnswer(true)}
              className={`w-full p-4 rounded-xl border-2 transition-all duration-200 ${
                currentAnswer === true
                  ? 'border-farm-green-500 bg-farm-green-50 text-farm-green-700'
                  : 'border-gray-200 hover:border-farm-green-300 text-gray-700'
              }`}
            >
              <div className="flex items-center justify-center space-x-3">
                <CheckCircle className={`w-6 h-6 ${
                  currentAnswer === true ? 'text-farm-green-500' : 'text-gray-400'
                }`} />
                <span className="text-lg font-medium">{t.yes}</span>
              </div>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleAnswer(false)}
              className={`w-full p-4 rounded-xl border-2 transition-all duration-200 ${
                currentAnswer === false
                  ? 'border-red-500 bg-red-50 text-red-700'
                  : 'border-gray-200 hover:border-red-300 text-gray-700'
              }`}
            >
              <div className="flex items-center justify-center space-x-3">
                <XCircle className={`w-6 h-6 ${
                  currentAnswer === false ? 'text-red-500' : 'text-gray-400'
                }`} />
                <span className="text-lg font-medium">{t.no}</span>
              </div>
            </motion.button>
          </div>
        </motion.div>

        {/* Navigation */}
        <div className="flex justify-between">
          <button
            onClick={handlePrevious}
            disabled={currentQuestion === 0}
            className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
              currentQuestion === 0
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {t.previous}
          </button>

          <button
            onClick={handleNext}
            disabled={!canProceed}
            className={`px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
              canProceed
                ? 'btn-primary'
                : 'bg-gray-100 text-gray-400 cursor-not-allowed'
            }`}
          >
            {currentQuestion === questions.length - 1 ? t.finish : t.next}
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export default RiskAssessment;
