import React from 'react';
import { Globe } from 'lucide-react';

const LanguageToggle = ({ language, setLanguage }) => {
  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'hi' : 'en');
  };

  return (
    <div className="fixed top-4 right-4 z-50">
      <button
        onClick={toggleLanguage}
        className="flex items-center space-x-2 bg-white rounded-full px-4 py-2 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
      >
        <Globe className="w-5 h-5 text-farm-green-600" />
        <span className="text-sm font-semibold text-gray-700">
          {language === 'en' ? 'हिंदी' : 'English'}
        </span>
      </button>
    </div>
  );
};

export default LanguageToggle;
