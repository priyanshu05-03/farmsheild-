import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Shield, User, Lock } from 'lucide-react';

const Login = ({ onLogin, language }) => {
  const [formData, setFormData] = useState({
    name: '',
    farmName: '',
    phone: ''
  });

  const translations = {
    en: {
      title: "Welcome to FarmShield",
      subtitle: "Your trusted partner in farm biosecurity",
      name: "Farmer Name",
      farmName: "Farm Name",
      phone: "Phone Number",
      loginButton: "Enter FarmShield",
      placeholder: {
        name: "Enter your name",
        farmName: "Enter farm name",
        phone: "Enter phone number"
      }
    },
    hi: {
      title: "फार्मशील्ड में आपका स्वागत है",
      subtitle: "फार्म जैव सुरक्षा में आपका भरोसेमंद साथी",
      name: "किसान का नाम",
      farmName: "फार्म का नाम",
      phone: "फोन नंबर",
      loginButton: "फार्मशील्ड में प्रवेश करें",
      placeholder: {
        name: "अपना नाम दर्ज करें",
        farmName: "फार्म का नाम दर्ज करें",
        phone: "फोन नंबर दर्ज करें"
      }
    }
  };

  const t = translations[language];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.farmName && formData.phone) {
      onLogin();
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="inline-flex items-center justify-center w-20 h-20 bg-farm-green-100 rounded-full mb-4"
          >
            <Shield className="w-10 h-10 text-farm-green-600" />
          </motion.div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">
            {t.title}
          </h1>
          <p className="text-gray-600">
            {t.subtitle}
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="card"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {t.name}
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder={t.placeholder.name}
                  className="input-field pl-10"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {t.farmName}
              </label>
              <div className="relative">
                <Shield className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  name="farmName"
                  value={formData.farmName}
                  onChange={handleChange}
                  placeholder={t.placeholder.farmName}
                  className="input-field pl-10"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {t.phone}
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder={t.placeholder.phone}
                  className="input-field pl-10"
                  required
                />
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full btn-primary text-lg py-4"
            >
              {t.loginButton}
            </motion.button>
          </form>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default Login;
