import React, { createContext, useContext, useState, ReactNode } from 'react';

interface LanguageContextType {
  language: string;
  setLanguage: (lang: string) => void;
  t: (key: string) => string;
}

const translations = {
  English: {
    'search_bookings': 'Search bookings...',
    'quick_actions': 'Quick Actions',
    'car_loan': 'Car Loan',
    'car_insurance': 'Car Insurance',
    'tutorial_videos': 'Tutorial Videos',
    'rules_regulations': 'Rules & Regulations',
    'complete_profile': 'Complete your profile to get more bookings',
    'complete': 'Complete',
    'available_bookings': 'Available Bookings',
    'filters': 'Filters',
    'vehicle_type': 'Vehicle Type',
    'pickup_location': 'Pickup Location',
    'drop_location': 'Drop Location',
    'apply_filters': 'Apply Filters'
  },
  Hindi: {
    'search_bookings': 'बुकिंग खोजें...',
    'quick_actions': 'त्वरित कार्य',
    'car_loan': 'कार लोन',
    'car_insurance': 'कार बीमा',
    'tutorial_videos': 'ट्यूटोरियल वीडियो',
    'rules_regulations': 'नियम और विनियम',
    'complete_profile': 'अधिक बुकिंग पाने के लिए अपनी प्रोफ़ाइल पूरी करें',
    'complete': 'पूरा करें',
    'available_bookings': 'उपलब्ध बुकिंग',
    'filters': 'फिल्टर',
    'vehicle_type': 'वाहन प्रकार',
    'pickup_location': 'पिकअप स्थान',
    'drop_location': 'ड्रॉप स्थान',
    'apply_filters': 'फिल्टर लागू करें'
  },
  Gujarati: {
    'search_bookings': 'બુકિંગ શોધો...',
    'quick_actions': 'ઝડપી ક્રિયાઓ',
    'car_loan': 'કાર લોન',
    'car_insurance': 'કાર વીમો',
    'tutorial_videos': 'ટ્યુટોરિયલ વિડિઓઝ',
    'rules_regulations': 'નિયમો અને વિનિયમો',
    'complete_profile': 'વધુ બુકિંગ મેળવવા માટે તમારી પ્રોફાઇલ પૂર્ણ કરો',
    'complete': 'પૂર્ણ કરો',
    'available_bookings': 'ઉપલબ્ધ બુકિંગ',
    'filters': 'ફિલ્ટર',
    'vehicle_type': 'વાહન પ્રકાર',
    'pickup_location': 'પિકઅપ સ્થાન',
    'drop_location': 'ડ્રોપ સ્થાન',
    'apply_filters': 'ફિલ્ટર લાગુ કરો'
  }
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState('English');

  const t = (key: string): string => {
    return translations[language as keyof typeof translations]?.[key as keyof typeof translations.English] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}