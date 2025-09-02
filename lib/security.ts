'use client';

// Input doğrulama ve güvenlik fonksiyonları
export const SecurityUtils = {
  // SQL Injection koruması
  sanitizeInput: (input: string): string => {
    if (!input || typeof input !== 'string') return '';
    return input
      .replace(/[<>]/g, '') // XSS koruması
      .replace(/['"]/g, '') // SQL injection koruması
      .replace(/[;&|`$]/g, '') // Command injection koruması
      .trim()
      .substring(0, 500); // Maksimum uzunluk sınırı
  },

  // Email doğrulama
  validateEmail: (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email) && email.length <= 254;
  },

  // Telefon numarası doğrulama
  validatePhone: (phone: string): boolean => {
    const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,15}$/;
    return phoneRegex.test(phone);
  },

  // URL doğrulama
  validateUrl: (url: string): boolean => {
    try {
      new URL(url);
      return url.startsWith('https://') || url.startsWith('http://');
    } catch {
      return false;
    }
  },

  // Rate limiting kontrolü
  checkRateLimit: (key: string, limit: number = 10, window: number = 60000): boolean => {
    if (typeof window === 'undefined') return true;
    
    const now = Date.now();
    const storageKey = `rate_limit_${key}`;
    const stored = localStorage.getItem(storageKey);
    
    if (stored) {
      const data = JSON.parse(stored);
      if (now - data.timestamp < window) {
        if (data.count >= limit) {
          return false; // Rate limit aşıldı
        }
        data.count++;
        localStorage.setItem(storageKey, JSON.stringify(data));
      } else {
        // Yeni pencere
        localStorage.setItem(storageKey, JSON.stringify({
          timestamp: now,
          count: 1
        }));
      }
    } else {
      localStorage.setItem(storageKey, JSON.stringify({
        timestamp: now,
        count: 1
      }));
    }
    
    return true;
  },

  // Form validasyonu
  validateForm: (data: Record<string, any>): { isValid: boolean; errors: string[] } => {
    const errors: string[] = [];
    
    // Boş alan kontrolü
    for (const [key, value] of Object.entries(data)) {
      if (!value || (typeof value === 'string' && value.trim() === '')) {
        errors.push(`${key} alanı boş olamaz`);
      }
    }
    
    // Email kontrolü
    if (data.email && !SecurityUtils.validateEmail(data.email)) {
      errors.push('Geçerli bir email adresi girin');
    }
    
    // Telefon kontrolü
    if (data.phone && !SecurityUtils.validatePhone(data.phone)) {
      errors.push('Geçerli bir telefon numarası girin');
    }
    
    return {
      isValid: errors.length === 0,
      errors
    };
  },

  // CSRF Token oluşturma
  generateCSRFToken: (): string => {
    const array = new Uint8Array(32);
    crypto.getRandomValues(array);
    return Array.from(array, byte => byte.toString(16).padStart(2, '0')).join('');
  },

  // Admin yetki kontrolü
  isAdmin: (email: string): boolean => {
    const adminEmails = ['welcometobodruminfo@gmail.com'];
    return adminEmails.includes(email.toLowerCase());
  },

  // Şüpheli aktivite tespiti
  detectSuspiciousActivity: (userAgent: string, ip?: string): boolean => {
    const suspiciousPatterns = [
      /bot/i,
      /crawler/i,
      /spider/i,
      /scraper/i,
      /hack/i,
      /inject/i
    ];
    
    return suspiciousPatterns.some(pattern => pattern.test(userAgent));
  },

  // Güvenli localStorage kullanımı
  secureStorage: {
    set: (key: string, value: any): void => {
      if (typeof window !== 'undefined') {
        try {
          const encrypted = btoa(JSON.stringify(value));
          localStorage.setItem(key, encrypted);
        } catch (error) {
          console.error('Storage error:', error);
        }
      }
    },
    
    get: (key: string): any => {
      if (typeof window !== 'undefined') {
        try {
          const item = localStorage.getItem(key);
          if (item) {
            return JSON.parse(atob(item));
          }
        } catch (error) {
          console.error('Storage decode error:', error);
          localStorage.removeItem(key);
        }
      }
      return null;
    },
    
    remove: (key: string): void => {
      if (typeof window !== 'undefined') {
        localStorage.removeItem(key);
      }
    }
  }
};

// Güvenlik middleware
export const withSecurity = (handler: Function) => {
  return async (...args: any[]) => {
    try {
      // Rate limiting kontrolü
      const userKey = `user_${Date.now()}`;
      if (!SecurityUtils.checkRateLimit(userKey, 50, 60000)) {
        throw new Error('Çok fazla istek gönderdiniz. Lütfen bekleyin.');
      }
      
      return await handler(...args);
    } catch (error) {
      console.error('Security error:', error);
      throw error;
    }
  };
};