import React, { useState, useEffect } from 'react';
import RoleSelection from './components/RoleSelection';
import LoginModal from './components/LoginModal';
import DataCollection from './components/DataCollection';
import Dashboard from './components/Dashboard';
import Alerts from './components/Alerts';
import Education from './components/Education';
import Header from './components/Header';

const App = () => {
  const [currentSection, setCurrentSection] = useState('role');
  const [currentUser, setCurrentUser] = useState(null);
  const [currentRole, setCurrentRole] = useState(null);
  const [language, setLanguage] = useState('en');
  const [showModal, setShowModal] = useState(false);
  const [isLogin, setIsLogin] = useState(true);

  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    const savedLang = localStorage.getItem('language') || 'en';
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
      setCurrentSection('data-collection'); // Default to data for community
    }
    setLanguage(savedLang);
  }, []);

  const translations = {
    en: {
      title: 'JALSURAKSHA',
      reportData: 'Report Data',
      dashboard: 'Dashboard',
      alerts: 'Alerts',
      education: 'Educational Modules',
      logout: 'Logout',
      selectRole: 'Select Your Role',
      community: 'Community/ASHA Worker',
      official: 'Health Official',
      login: 'Login',
      register: 'Register',
      username: 'Username',
      password: 'Password',
      reportHealth: 'Report Health Data',
      location: 'Location/Village',
      symptoms: 'Symptoms Reported',
      numCases: 'Number of Cases',
      waterQuality: 'Water Quality Report',
      ph: 'pH',
      turbidity: 'Turbidity (NTU)',
      bacteria: 'Bacteria Presence',
      submit: 'Submit Report',
      lowRisk: 'Low Risk',
      mediumRisk: 'Medium Risk',
      highRisk: 'High Risk',
      predLow: 'No immediate threat.',
      predMedium: 'Monitor water sources.',
      predHigh: 'Outbreak likely! Act now.',
      hygiene: 'Wash hands with soap before eating. Boil water for drinking.',
      prevention: 'Store water in clean containers. Report symptoms early.',
      waterTips: 'Use filters and test water regularly.',
      hotspots: 'Hotspots',
      recentReports: 'Recent Reports',
      resources: 'Resource Allocation',
      trends: 'Trends',
      allocate: 'Simulate Allocation',
      realTimeAlerts: 'Real-Time Alerts',
      hygieneTips: 'Hygiene Tips',
      diseasePrev: 'Disease Prevention',
      safeWater: 'Safe Water Practices'
    },
    hi: {
      title: 'स्मार्ट हेल्थ NER',
      reportData: 'डेटा रिपोर्ट करें',
      dashboard: 'डैशबोर्ड',
      alerts: 'अलर्ट',
      education: 'शैक्षिक मॉड्यूल',
      logout: 'लॉगआउट',
      selectRole: 'अपनी भूमिका चुनें',
      community: 'समुदाय/ASHA कार्यकर्ता',
      official: 'स्वास्थ्य अधिकारी',
      login: 'लॉगिन',
      register: 'रजिस्टर',
      username: 'उपयोगकर्ता नाम',
      password: 'पासवर्ड',
      reportHealth: 'स्वास्थ्य डेटा रिपोर्ट करें',
      location: 'स्थान/गांव',
      symptoms: 'रिपोर्ट किए गए लक्षण',
      numCases: 'केसों की संख्या',
      waterQuality: 'जल गुणवत्ता रिपोर्ट',
      ph: 'pH',
      turbidity: 'टर्बिडिटी (NTU)',
      bacteria: 'बैक्टीरिया उपस्थिति',
      submit: 'रिपोर्ट सबमिट करें',
      lowRisk: 'कम जोखिम',
      mediumRisk: 'मध्यम जोखिम',
      highRisk: 'उच्च जोखिम',
      predLow: 'कोई तत्काल खतरा नहीं।',
      predMedium: 'जल स्रोतों की निगरानी करें।',
      predHigh: 'महामारी संभावित! अभी कार्य करें।',
      hygiene: 'खाने से पहले साबुन से हाथ धोएं। पीने के पानी को उबालें।',
      prevention: 'पानी को साफ कंटेनरों में स्टोर करें। लक्षणों की जल्दी रिपोर्ट करें।',
      waterTips: 'फ़िल्टर का उपयोग करें और पानी की नियमित जांच करें।',
      hotspots: 'हॉटस्पॉट',
      recentReports: 'हाल की रिपोर्ट',
      resources: 'संसाधन आवंटन',
      trends: 'ट्रेंड्स',
      allocate: 'आवंटन सिमुलेट करें',
      realTimeAlerts: 'रियल-टाइम अलर्ट',
      hygieneTips: 'स्वच्छता टिप्स',
      diseasePrev: 'रोग निवारण',
      safeWater: 'सुरक्षित जल प्रथाएं'
    },
    as: {
      title: 'স্মাৰ্ট স্বাস্থ্য NER',
      reportData: 'তথ্য প্ৰতিবেদন কৰক',
      dashboard: 'ডেচববৰ্ড',
      alerts: 'সতৰ্কবাণী',
      education: 'শিক্ষণীয় মডিউল',
      logout: 'লগ আউট',
      selectRole: 'আপোনাৰ ভূমিকা বাছক',
      community: 'সমাজ/ASHA কাৰ্যকৰ্তা',
      official: 'স্বাস্থ্য বিষয়াৰ্থী',
      login: 'লগ ইন',
      register: 'ৰেজিষ্টাৰ',
      username: 'ব্যৱহাৰকাৰীৰ নাম',
      password: 'পাৰ্চা',
      reportHealth: 'স্বাস্থ্য তথ্য প্ৰতিবেদন কৰক',
      location: 'অৱস্থান/গাঁও',
      symptoms: 'প্ৰতিবেদন কৰা লক্ষণ',
      numCases: 'কেছৰ সংখ্যা',
      waterQuality: 'জলৰ গুণগত মান প্ৰতিবেদন',
      ph: 'pH',
      turbidity: 'টাৰবিডিটি (NTU)',
      bacteria: 'বেক্টেৰিয়া উপস্থিতি',
      submit: 'প্ৰতিবেদন জমা দিয়ক',
      lowRisk: 'কম ঝুঁকি',
      mediumRisk: 'মধ্যম ঝুঁকি',
      highRisk: 'উচ্চ ঝুঁকি',
      predLow: 'কোনো তৎক্ষণাত্মক হুৱা নাই।',
      predMedium: 'জল উৎসসমূহৰ নিৰীক্ষণ কৰক।',
      predHigh: 'মহামাৰী সম্ভাৱ্য! এতিয়াই কাম কৰক।',
      hygiene: 'খোৱাৰ আগতে চাবুনত হাত ধুকুৱা। পানী উকাই পান কৰক।',
      prevention: 'পানী সাৰু কৰা পাত্ৰত ৰাখক। লক্ষণৰ প্ৰতিবেদন শীঘ্ৰ কৰক।',
      waterTips: 'ফিল্টাৰ ব্যৱহাৰ কৰক আৰু পানীৰ নিয়মীয়া পৰীক্ষা কৰক।',
      hotspots: 'হটস্পট',
      recentReports: 'হালেৰে প্ৰতিবেদন',
      resources: 'সম্পদ বিতৰণ',
      trends: 'ট্ৰেণ্ডস',
      allocate: 'বিতৰণ সিমুলেট কৰক',
      realTimeAlerts: 'সঁখ্যালীয়ক সতৰ্কবাণী',
      hygieneTips: 'স্বাস্থ্যবিধি টিপছ',
      diseasePrev: 'ৰোগ নিৰোধ',
      safeWater: 'নিৰাপদ জল অনুশীলন'
    }
  };

  const t = translations[language];

  const handleSetRole = (role) => {
    setCurrentRole(role);
    setShowModal(true);
  };

  const handleLogin = (username, password) => {
    // Simulate auth
    const user = { username, role: currentRole };
    setCurrentUser(user);
    localStorage.setItem('currentUser', JSON.stringify(user));
    setShowModal(false);
    setCurrentSection(currentRole === 'community' ? 'data-collection' : 'dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setCurrentRole(null);
    localStorage.removeItem('currentUser');
    setCurrentSection('role');
  };

  const handleLanguageChange = (e) => {
    setLanguage(e.target.value);
    localStorage.setItem('language', e.target.value);
  };

  const showSection = (section) => {
    setCurrentSection(section);
  };

  if (!currentUser && currentSection !== 'role') {
    setCurrentSection('role');
  }

  return (
    <>
      <Header 
        t={t} 
        onLogout={handleLogout} 
        onShowSection={showSection} 
        language={language} 
        onLanguageChange={handleLanguageChange}
        currentUser={currentUser}
      />
      <main>
        {currentSection === 'role' && <RoleSelection t={t} onSetRole={handleSetRole} />}
        {showModal && (
          <LoginModal 
            t={t} 
            isLogin={isLogin} 
            onClose={() => setShowModal(false)} 
            onSwitch={() => setIsLogin(!isLogin)} 
            onLogin={handleLogin} 
          />
        )}
        {currentSection === 'data-collection' && <DataCollection t={t} />}
        {currentSection === 'dashboard' && <Dashboard t={t} />}
        {currentSection === 'alerts' && <Alerts t={t} />}
        {currentSection === 'education' && <Education t={t} />}
      </main>
    </>
  );
};

export default App;