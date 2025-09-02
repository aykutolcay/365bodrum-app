
'use client';

import { useState, useEffect } from 'react';
import { getTranslation, getCurrentLanguage } from '../lib/i18n';

export function useTranslation() {
  const [currentLang, setCurrentLang] = useState('tr');

  useEffect(() => {
    setCurrentLang(getCurrentLanguage());
  }, []);

  const t = (key: string): string => {
    return getTranslation(currentLang, key);
  };

  return { t, currentLang };
}
