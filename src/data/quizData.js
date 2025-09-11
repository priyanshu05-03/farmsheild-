export const quizQuestions = {
  en: [
    {
      id: 1,
      question: "Do you allow visitors without footbath?",
      yesRisk: 2,
      noRisk: 0
    },
    {
      id: 2,
      question: "Do you disinfect water daily?",
      yesRisk: 0,
      noRisk: 2
    },
    {
      id: 3,
      question: "Do you have a designated quarantine area for new animals?",
      yesRisk: 0,
      noRisk: 3
    },
    {
      id: 4,
      question: "Do you change clothes before entering the farm?",
      yesRisk: 0,
      noRisk: 2
    },
    {
      id: 5,
      question: "Do you have proper waste disposal system?",
      yesRisk: 0,
      noRisk: 2
    }
  ],
  hi: [
    {
      id: 1,
      question: "क्या आप बिना फुटबाथ के आगंतुकों को अनुमति देते हैं?",
      yesRisk: 2,
      noRisk: 0
    },
    {
      id: 2,
      question: "क्या आप पानी को दैनिक रूप से कीटाणुरहित करते हैं?",
      yesRisk: 0,
      noRisk: 2
    },
    {
      id: 3,
      question: "क्या आपके पास नए जानवरों के लिए एक निर्दिष्ट संगरोध क्षेत्र है?",
      yesRisk: 0,
      noRisk: 3
    },
    {
      id: 4,
      question: "क्या आप फार्म में प्रवेश करने से पहले कपड़े बदलते हैं?",
      yesRisk: 0,
      noRisk: 2
    },
    {
      id: 5,
      question: "क्या आपके पास उचित अपशिष्ट निपटान प्रणाली है?",
      yesRisk: 0,
      noRisk: 2
    }
  ]
};

export const riskLevels = {
  en: {
    low: {
      score: "0-3",
      title: "Low Risk",
      color: "text-green-600",
      bgColor: "bg-green-100",
      message: "Great job! Your farm has good biosecurity practices. Keep it up!",
      tips: [
        "Continue regular disinfection",
        "Maintain visitor protocols",
        "Keep monitoring your animals"
      ]
    },
    medium: {
      score: "4-7",
      title: "Medium Risk",
      color: "text-yellow-600",
      bgColor: "bg-yellow-100",
      message: "Your farm has some good practices but needs improvement in certain areas.",
      tips: [
        "Improve visitor management",
        "Enhance disinfection routines",
        "Consider quarantine protocols"
      ]
    },
    high: {
      score: "8+",
      title: "High Risk",
      color: "text-red-600",
      bgColor: "bg-red-100",
      message: "Your farm needs immediate attention to biosecurity practices.",
      tips: [
        "Implement strict visitor controls",
        "Establish daily disinfection",
        "Create quarantine areas",
        "Review all biosecurity protocols"
      ]
    }
  },
  hi: {
    low: {
      score: "0-3",
      title: "कम जोखिम",
      color: "text-green-600",
      bgColor: "bg-green-100",
      message: "बहुत बढ़िया! आपके फार्म में अच्छे जैव सुरक्षा अभ्यास हैं। इसे जारी रखें!",
      tips: [
        "नियमित कीटाणुशोधन जारी रखें",
        "आगंतुक प्रोटोकॉल बनाए रखें",
        "अपने जानवरों की निगरानी करते रहें"
      ]
    },
    medium: {
      score: "4-7",
      title: "मध्यम जोखिम",
      color: "text-yellow-600",
      bgColor: "bg-yellow-100",
      message: "आपके फार्म में कुछ अच्छे अभ्यास हैं लेकिन कुछ क्षेत्रों में सुधार की आवश्यकता है।",
      tips: [
        "आगंतुक प्रबंधन में सुधार करें",
        "कीटाणुशोधन दिनचर्या को बेहतर बनाएं",
        "संगरोध प्रोटोकॉल पर विचार करें"
      ]
    },
    high: {
      score: "8+",
      title: "उच्च जोखिम",
      color: "text-red-600",
      bgColor: "bg-red-100",
      message: "आपके फार्म को जैव सुरक्षा अभ्यासों पर तत्काल ध्यान देने की आवश्यकता है।",
      tips: [
        "सख्त आगंतुक नियंत्रण लागू करें",
        "दैनिक कीटाणुशोधन स्थापित करें",
        "संगरोध क्षेत्र बनाएं",
        "सभी जैव सुरक्षा प्रोटोकॉल की समीक्षा करें"
      ]
    }
  }
};
