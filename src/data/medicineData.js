export const medicineTypes = {
  en: [
    { id: 1, name: "Amoxicillin", category: "Antibiotic", safeDosage: "10-20mg/kg", maxDaily: 1000 },
    { id: 2, name: "Penicillin", category: "Antibiotic", safeDosage: "5-10mg/kg", maxDaily: 500 },
    { id: 3, name: "Tetracycline", category: "Antibiotic", safeDosage: "10-25mg/kg", maxDaily: 2000 },
    { id: 4, name: "Ciprofloxacin", category: "Antibiotic", safeDosage: "5-15mg/kg", maxDaily: 1500 },
    { id: 5, name: "Doxycycline", category: "Antibiotic", safeDosage: "5-10mg/kg", maxDaily: 200 },
    { id: 6, name: "Sulfamethoxazole", category: "Antibiotic", safeDosage: "25-50mg/kg", maxDaily: 3000 },
    { id: 7, name: "Metronidazole", category: "Antibiotic", safeDosage: "10-25mg/kg", maxDaily: 2000 },
    { id: 8, name: "Gentamicin", category: "Antibiotic", safeDosage: "2-5mg/kg", maxDaily: 240 }
  ],
  hi: [
    { id: 1, name: "एमोक्सिसिलिन", category: "एंटीबायोटिक", safeDosage: "10-20mg/kg", maxDaily: 1000 },
    { id: 2, name: "पेनिसिलिन", category: "एंटीबायोटिक", safeDosage: "5-10mg/kg", maxDaily: 500 },
    { id: 3, name: "टेट्रासाइक्लिन", category: "एंटीबायोटिक", safeDosage: "10-25mg/kg", maxDaily: 2000 },
    { id: 4, name: "सिप्रोफ्लोक्सासिन", category: "एंटीबायोटिक", safeDosage: "5-15mg/kg", maxDaily: 1500 },
    { id: 5, name: "डॉक्सीसाइक्लिन", category: "एंटीबायोटिक", safeDosage: "5-10mg/kg", maxDaily: 200 },
    { id: 6, name: "सल्फामेथोक्साजोल", category: "एंटीबायोटिक", safeDosage: "25-50mg/kg", maxDaily: 3000 },
    { id: 7, name: "मेट्रोनिडाजोल", category: "एंटीबायोटिक", safeDosage: "10-25mg/kg", maxDaily: 2000 },
    { id: 8, name: "जेंटामाइसिन", category: "एंटीबायोटिक", safeDosage: "2-5mg/kg", maxDaily: 240 }
  ]
};

export const animalTypes = {
  en: [
    { id: 1, name: "Chicken", avgWeight: 2.5 },
    { id: 2, name: "Duck", avgWeight: 3.0 },
    { id: 3, name: "Turkey", avgWeight: 8.0 },
    { id: 4, name: "Pig", avgWeight: 80.0 },
    { id: 5, name: "Goat", avgWeight: 25.0 },
    { id: 6, name: "Sheep", avgWeight: 30.0 }
  ],
  hi: [
    { id: 1, name: "मुर्गी", avgWeight: 2.5 },
    { id: 2, name: "बतख", avgWeight: 3.0 },
    { id: 3, name: "टर्की", avgWeight: 8.0 },
    { id: 4, name: "सूअर", avgWeight: 80.0 },
    { id: 5, name: "बकरी", avgWeight: 25.0 },
    { id: 6, name: "भेड़", avgWeight: 30.0 }
  ]
};

// Sample medicine records for analytics
export const sampleMedicineRecords = [
  {
    id: 1,
    medicineId: 1,
    animalType: 1,
    dosage: 15,
    weight: 2.5,
    date: "2024-01-15",
    time: "09:00",
    isSafe: true,
    notes: "Regular treatment"
  },
  {
    id: 2,
    medicineId: 2,
    animalType: 4,
    dosage: 8,
    weight: 75,
    date: "2024-01-15",
    time: "14:30",
    isSafe: true,
    notes: "Post-surgery care"
  },
  {
    id: 3,
    medicineId: 1,
    animalType: 1,
    dosage: 25,
    weight: 2.0,
    date: "2024-01-14",
    time: "11:15",
    isSafe: false,
    notes: "High dosage - monitor closely"
  },
  {
    id: 4,
    medicineId: 3,
    animalType: 2,
    dosage: 20,
    weight: 3.2,
    date: "2024-01-14",
    time: "16:45",
    isSafe: true,
    notes: "Infection treatment"
  },
  {
    id: 5,
    medicineId: 4,
    animalType: 4,
    dosage: 12,
    weight: 85,
    date: "2024-01-13",
    time: "08:30",
    isSafe: true,
    notes: "Respiratory infection"
  },
  {
    id: 6,
    medicineId: 2,
    animalType: 1,
    dosage: 12,
    weight: 2.8,
    date: "2024-01-13",
    time: "13:20",
    isSafe: false,
    notes: "Exceeded safe dosage"
  }
];

export const getMedicineById = (id, language) => {
  return medicineTypes[language].find(med => med.id === id);
};

export const getAnimalById = (id, language) => {
  return animalTypes[language].find(animal => animal.id === id);
};

export const calculateSafeDosage = (medicineId, animalWeight, language) => {
  const medicine = getMedicineById(medicineId, language);
  if (!medicine) return { min: 0, max: 0 };
  
  const [min, max] = medicine.safeDosage.split('-').map(d => parseFloat(d.replace('mg/kg', '')));
  return {
    min: min * animalWeight,
    max: max * animalWeight
  };
};

export const checkDosageSafety = (medicineId, dosage, animalWeight, language) => {
  const medicine = getMedicineById(medicineId, language);
  const safeRange = calculateSafeDosage(medicineId, animalWeight, language);
  
  return {
    isSafe: dosage >= safeRange.min && dosage <= safeRange.max,
    safeRange,
    medicine
  };
};
