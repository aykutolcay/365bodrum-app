'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import { SecurityUtils } from '@/lib/security';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export function useSecurity() {
  const [isRateLimited, setIsRateLimited] = useState(false);
  const [securityStatus, setSecurityStatus] = useState<'safe' | 'warning' | 'blocked'>('safe');

  // Rate limiting kontrolü
  const checkRateLimit = async (action: string): Promise<boolean> => {
    try {
      const { data, error } = await supabase.functions.invoke('security-monitor', {
        body: {
          action: 'rate_limit_check',
          data: {
            identifier: `user_${Date.now()}`,
            limit: 50,
            window: 60
          }
        }
      });

      if (error || !data.success) {
        setIsRateLimited(true);
        setSecurityStatus('blocked');
        return false;
      }

      return true;
    } catch (error) {
      console.error('Rate limit check failed:', error);
      return true; // Hata durumunda devam et
    }
  };

  // Input validasyonu
  const validateInput = async (inputData: Record<string, any>): Promise<{ isValid: boolean; errors?: string[] }> => {
    try {
      // Client-side validasyon
      const clientValidation = SecurityUtils.validateForm(inputData);
      if (!clientValidation.isValid) {
        return { isValid: false, errors: clientValidation.errors };
      }

      // Server-side validasyon
      const { data, error } = await supabase.functions.invoke('security-monitor', {
        body: {
          action: 'validate_input',
          data: { inputData }
        }
      });

      if (error || !data.success) {
        return { isValid: false, errors: data.errors || ['Güvenlik validasyonu başarısız'] };
      }

      return { isValid: true };
    } catch (error) {
      console.error('Input validation failed:', error);
      return { isValid: false, errors: ['Validasyon hatası'] };
    }
  };

  // Güvenlik eventi loglama
  const logSecurityEvent = async (eventType: string, details: any): Promise<void> => {
    try {
      await supabase.functions.invoke('security-monitor', {
        body: {
          action: 'log_security_event',
          data: { eventType, details }
        }
      });
    } catch (error) {
      console.error('Security logging failed:', error);
    }
  };

  // Şüpheli aktivite tespiti
  const detectSuspiciousActivity = (): boolean => {
    if (typeof window === 'undefined') return false;
    
    const userAgent = navigator.userAgent;
    return SecurityUtils.detectSuspiciousActivity(userAgent);
  };

  // Güvenlik durumu kontrolü
  useEffect(() => {
    if (detectSuspiciousActivity()) {
      setSecurityStatus('warning');
      logSecurityEvent('suspicious_client_detected', {
        userAgent: navigator.userAgent,
        timestamp: new Date().toISOString()
      });
    }
  }, []);

  // Rate limit sıfırlama
  useEffect(() => {
    if (isRateLimited) {
      const timer = setTimeout(() => {
        setIsRateLimited(false);
        setSecurityStatus('safe');
      }, 60000); // 1 dakika sonra sıfırla

      return () => clearTimeout(timer);
    }
  }, [isRateLimited]);

  return {
    isRateLimited,
    securityStatus,
    checkRateLimit,
    validateInput,
    logSecurityEvent,
    detectSuspiciousActivity,
    sanitizeInput: SecurityUtils.sanitizeInput,
    validateEmail: SecurityUtils.validateEmail,
    validatePhone: SecurityUtils.validatePhone,
    validateUrl: SecurityUtils.validateUrl,
    isAdmin: SecurityUtils.isAdmin,
    secureStorage: SecurityUtils.secureStorage
  };
}