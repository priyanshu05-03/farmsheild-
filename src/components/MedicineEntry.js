import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Save, AlertTriangle, CheckCircle, Calculator } from 'lucide-react';
import { medicineTypes, animalTypes, checkDosageSafety } from '../data/medicineData';

const MedicineEntry = ({ language }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    medicineId: '',
    animalType: '',
    dosage: '',
    weight: '',
    date: new Date().toISOString().split('T')[0],
    time: new Date().toTimeString().slice(0, 5),
    notes: ''
  });
  const [dosageCheck, setDosageCheck] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const translations = {
    en: {
      title: "Medicine Entry",
      subtitle: "Record antibiotics and medications given to your animals",
      backToDashboard: "Back to Dashboard",
      medicine: "Medicine",
      selectMedicine: "Select Medicine",
      animalType: "Animal Type",
      selectAnimal: "Select Animal Type",
      dosage: "Dosage (mg)",
      weight: "Animal Weight (kg)",
      date: "Date",
      time: "Time",
      notes: "Notes",
      optional: "Optional",
      checkDosage: "Check Dosage Safety",
      saveRecord: "Save Record",
      dosageCheck: "Dosage Safety Check",
      safe: "Safe Dosage",
      unsafe: "Unsafe Dosage",
      safeRange: "Safe Range",
      currentDosage: "Current Dosage",
      recommendation: "Recommendation",
      success: "Record saved successfully!",
      error: "Please fill in all required fields"
    },
    hi: {
      title: "दवा प्रविष्टि",
      subtitle: "अपने जानवरों को दी गई एंटीबायोटिक्स और दवाओं को रिकॉर्ड करें",
      backToDashboard: "डैशबोर्ड पर वापस जाएं",
      medicine: "दवा",
      selectMedicine: "दवा चुनें",
      animalType: "जानवर का प्रकार",
      selectAnimal: "जानवर का प्रकार चुनें",
      dosage: "खुराक (mg)",
      weight: "जानवर का वजन (kg)",
      date: "तारीख",
      time: "समय",
      notes: "नोट्स",
      optional: "वैकल्पिक",
      checkDosage: "खुराक सुरक्षा जांचें",
      saveRecord: "रिकॉर्ड सेव करें",
      dosageCheck: "खुराक सुरक्षा जांच",
      safe: "सुरक्षित खुराक",
      unsafe: "असुरक्षित खुराक",
      success: "रिकॉर्ड सफलतापूर्वक सेव हो गया!",
      error: "कृपया सभी आवश्यक फील्ड भरें"
    }
  };

  const t = translations[language];
  const medicines = medicineTypes[language];
  const animals = animalTypes[language];

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear dosage check when form changes
    if (dosageCheck) {
      setDosageCheck(null);
    }
  };

  const handleCheckDosage = () => {
    if (!formData.medicineId || !formData.dosage || !formData.weight) {
      alert(t.error);
      return;
    }

    const dosage = parseFloat(formData.dosage);
    const weight = parseFloat(formData.weight);
    
    if (isNaN(dosage) || isNaN(weight)) {
      alert(t.error);
      return;
    }

    const check = checkDosageSafety(
      parseInt(formData.medicineId), 
      dosage, 
      weight, 
      language
    );
    
    setDosageCheck(check);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.medicineId || !formData.animalType || !formData.dosage || !formData.weight) {
      alert(t.error);
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      console.log('Medicine record saved:', formData);
      alert(t.success);
      setIsSubmitting(false);
      // Reset form
      setFormData({
        medicineId: '',
        animalType: '',
        dosage: '',
        weight: '',
        date: new Date().toISOString().split('T')[0],
        time: new Date().toTimeString().slice(0, 5),
        notes: ''
      });
      setDosageCheck(null);
    }, 1000);
  };

  const selectedMedicine = medicines.find(med => med.id === parseInt(formData.medicineId));
  const selectedAnimal = animals.find(animal => animal.id === parseInt(formData.animalType));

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

        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">{t.title}</h1>
          <p className="text-gray-600">{t.subtitle}</p>
        </div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="card"
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Medicine Selection */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {t.medicine} *
              </label>
              <select
                name="medicineId"
                value={formData.medicineId}
                onChange={handleChange}
                className="input-field"
                required
              >
                <option value="">{t.selectMedicine}</option>
                {medicines.map(medicine => (
                  <option key={medicine.id} value={medicine.id}>
                    {medicine.name} ({medicine.category})
                  </option>
                ))}
              </select>
            </div>

            {/* Animal Type Selection */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {t.animalType} *
              </label>
              <select
                name="animalType"
                value={formData.animalType}
                onChange={handleChange}
                className="input-field"
                required
              >
                <option value="">{t.selectAnimal}</option>
                {animals.map(animal => (
                  <option key={animal.id} value={animal.id}>
                    {animal.name} (Avg: {animal.avgWeight}kg)
                  </option>
                ))}
              </select>
            </div>

            {/* Dosage and Weight */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  {t.dosage} *
                </label>
                <input
                  type="number"
                  name="dosage"
                  value={formData.dosage}
                  onChange={handleChange}
                  placeholder="Enter dosage in mg"
                  className="input-field"
                  step="0.1"
                  min="0"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  {t.weight} *
                </label>
                <input
                  type="number"
                  name="weight"
                  value={formData.weight}
                  onChange={handleChange}
                  placeholder="Enter weight in kg"
                  className="input-field"
                  step="0.1"
                  min="0"
                  required
                />
              </div>
            </div>

            {/* Date and Time */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  {t.date} *
                </label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="input-field"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  {t.time} *
                </label>
                <input
                  type="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  className="input-field"
                  required
                />
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {t.notes} <span className="text-gray-500">({t.optional})</span>
              </label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Add any additional notes..."
                className="input-field h-20 resize-none"
                rows="3"
              />
            </div>

            {/* Dosage Check Button */}
            {formData.medicineId && formData.dosage && formData.weight && (
              <motion.button
                type="button"
                onClick={handleCheckDosage}
                className="w-full flex items-center justify-center space-x-2 bg-blue-500 hover:bg-blue-600 text-white font-semibold py-3 px-6 rounded-xl shadow-lg transition-all duration-200 transform hover:scale-105 active:scale-95"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Calculator className="w-5 h-5" />
                <span>{t.checkDosage}</span>
              </motion.button>
            )}

            {/* Dosage Check Results */}
            {dosageCheck && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`p-4 rounded-xl border-2 ${
                  dosageCheck.isSafe 
                    ? 'bg-green-50 border-green-200' 
                    : 'bg-red-50 border-red-200'
                }`}
              >
                <div className="flex items-center space-x-2 mb-3">
                  {dosageCheck.isSafe ? (
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  ) : (
                    <AlertTriangle className="w-6 h-6 text-red-600" />
                  )}
                  <h3 className={`font-semibold ${
                    dosageCheck.isSafe ? 'text-green-800' : 'text-red-800'
                  }`}>
                    {dosageCheck.isSafe ? t.safe : t.unsafe}
                  </h3>
                </div>
                
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">{t.safeRange}:</span>
                    <span className="font-medium">
                      {dosageCheck.safeRange.min.toFixed(1)} - {dosageCheck.safeRange.max.toFixed(1)} mg
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">{t.currentDosage}:</span>
                    <span className="font-medium">{formData.dosage} mg</span>
                  </div>
                  {selectedMedicine && (
                    <div className="flex justify-between">
                      <span className="text-gray-600">Medicine:</span>
                      <span className="font-medium">{selectedMedicine.name}</span>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* Submit Button */}
            <motion.button
              type="submit"
              disabled={isSubmitting}
              className={`w-full btn-primary text-lg py-4 ${
                isSubmitting ? 'opacity-50 cursor-not-allowed' : ''
              }`}
              whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
              whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center space-x-2">
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Saving...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center space-x-2">
                  <Save className="w-5 h-5" />
                  <span>{t.saveRecord}</span>
                </div>
              )}
            </motion.button>
          </form>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default MedicineEntry;
