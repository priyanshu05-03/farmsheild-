# FarmShield - Farm Biosecurity App

A mobile-first React application designed to help poultry and pig farmers improve farm biosecurity through risk assessment, disease alerts, and compliance tracking.

## Features

### 🔐 Login/Welcome Page
- Simple farmer-friendly design
- Multi-language support (English/Hindi)
- Easy form validation

### 📊 Dashboard
- Quick stats overview
- Three main navigation buttons
- Risk level indicator
- Clean, intuitive interface

### 📋 Risk Assessment Tool
- Interactive 5-question quiz
- Yes/No questions about farm practices
- Risk score calculation (Low/Medium/High)
- Farmer-friendly improvement tips
- Progress tracking

### 🚨 Disease Alerts
- Real-time disease outbreak information
- Location and date tracking
- Severity levels (High/Medium/Low)
- Detailed safety advice
- Expandable alert cards

### ✅ Compliance Checklist
- Interactive task tracking
- Categorized tasks (Daily/Weekly/Monthly)
- Priority levels (High/Medium/Low)
- Progress visualization
- Reset functionality

### 🌐 Multilingual Support
- English and Hindi language toggle
- Complete UI translation
- Cultural adaptation for Indian farmers

## Tech Stack

- **React 18** - Frontend framework
- **React Router** - Navigation
- **Tailwind CSS** - Styling and responsive design
- **Framer Motion** - Smooth animations and transitions
- **Lucide React** - Beautiful icons
- **Mobile-first design** - Optimized for mobile devices

## Installation & Setup

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm start
   ```

3. **Open your browser:**
   Navigate to `http://localhost:3000`

## Project Structure

```
src/
├── components/
│   ├── Login.js                 # Welcome/Login page
│   ├── Dashboard.js             # Main dashboard
│   ├── RiskAssessment.js       # Risk assessment quiz
│   ├── DiseaseAlerts.js        # Disease alerts page
│   ├── ComplianceChecklist.js  # Task checklist
│   └── LanguageToggle.js       # Language switcher
├── data/
│   ├── quizData.js             # Quiz questions and risk levels
│   ├── alertsData.js           # Disease alert information
│   └── checklistData.js        # Compliance checklist items
├── App.js                      # Main app component with routing
├── index.js                    # React entry point
└── index.css                   # Global styles and Tailwind imports
```

## Key Features

### 🎨 Design
- **Green theme** - Trust and safety colors
- **Mobile-first** - Optimized for mobile devices
- **Smooth animations** - Enhanced user experience
- **Intuitive navigation** - Easy-to-use interface

### 📱 Mobile Optimization
- Responsive design for all screen sizes
- Touch-friendly buttons and interactions
- Optimized for mobile data usage
- Fast loading and smooth performance

### 🌍 Localization
- Complete English/Hindi translation
- Cultural adaptation for Indian farmers
- Easy language switching
- Localized date and number formats

## Usage

1. **Login:** Enter farmer name, farm name, and phone number
2. **Dashboard:** View quick stats and navigate to main features
3. **Risk Assessment:** Complete the 5-question quiz to get your risk score
4. **Disease Alerts:** Stay informed about disease outbreaks in your region
5. **Compliance Checklist:** Track daily, weekly, and monthly farm tasks

## Data Structure

The app uses static JSON data for demonstration purposes. In a production environment, this would be replaced with API calls to a backend service.

### Quiz Questions
- 5 biosecurity-related questions
- Risk scoring system
- Multilingual support

### Disease Alerts
- Sample alerts with location and date
- Severity levels and safety advice
- Expandable detailed information

### Compliance Checklist
- Categorized tasks by frequency
- Priority levels for each task
- Interactive completion tracking

## Future Enhancements

- Backend integration for real-time data
- Push notifications for disease alerts
- Offline functionality
- Data export capabilities
- User authentication and profiles
- Farm management features

## Contributing

This is a prototype application. For production use, consider:
- Adding proper error handling
- Implementing data persistence
- Adding unit tests
- Optimizing performance
- Adding accessibility features

## License

This project is created for demonstration purposes.
