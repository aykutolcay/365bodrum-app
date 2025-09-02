
'use client';

import Link from 'next/link';
import { useState, useEffect, Suspense } from 'react';
import { createClient } from '@supabase/supabase-js';
import { useRouter, useSearchParams } from 'next/navigation';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

function RegisterContent() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    confirmPassword: '',
    firstName: '',
    lastName: '',
    phone: ''
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error' | 'info'>('info');
  const [acceptTerms, setAcceptTerms] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    // URL'den gelen mesajı göster
    const urlMessage = searchParams.get('message');
    if (urlMessage) {
      setMessage(decodeURIComponent(urlMessage));
      setMessageType('info');
    }
  }, [searchParams]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validateForm = () => {
    if (!formData.firstName.trim()) {
      setMessage('Ad alanı boş bırakılamaz');
      setMessageType('error');
      return false;
    }
    if (!formData.lastName.trim()) {
      setMessage('Soyad alanı boş bırakılamaz');
      setMessageType('error');
      return false;
    }
    if (!formData.email.trim()) {
      setMessage('E-posta alanı boş bırakılamaz');
      setMessageType('error');
      return false;
    }
    if (formData.password.length < 6) {
      setMessage('Şifre en az 6 karakter olmalıdır');
      setMessageType('error');
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      setMessage('Şifreler eşleşmiyor');
      setMessageType('error');
      return false;
    }
    if (!acceptTerms) {
      setMessage('Kullanım şartlarını kabul etmelisiniz');
      setMessageType('error');
      return false;
    }
    return true;
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;
    
    setLoading(true);
    setMessage('');

    try {
      const { data, error } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          data: {
            first_name: formData.firstName,
            last_name: formData.lastName,
            phone: formData.phone || null,
            full_name: `${formData.firstName} ${formData.lastName}`.trim()
          }
        }
      });

      if (error) throw error;

      if (data.user && !data.user.email_confirmed_at) {
        setMessage('Kayıt başarılı! E-posta adresinizi kontrol ederek hesabınızı onaylayın.');
        setMessageType('success');
      } else {
        setMessage('Kayıt başarılı!');
        setMessageType('success');
        
        // Return URL varsa oraya yönlendir, yoksa ana sayfaya
        const returnUrl = searchParams.get('returnUrl');
        setTimeout(() => {
          router.push(returnUrl ? decodeURIComponent(returnUrl) : '/');
        }, 1000);
      }

    } catch (error: any) {
      let errorMessage = 'Kayıt olurken bir hata oluştu';
      
      if (error.message.includes('already registered')) {
        errorMessage = 'Bu e-posta adresi zaten kayıtlı';
      } else if (error.message.includes('Invalid email')) {
        errorMessage = 'Geçersiz e-posta adresi';
      } else if (error.message.includes('Password should be')) {
        errorMessage = 'Şifre çok zayıf';
      }
      
      setMessage(errorMessage);
      setMessageType('error');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleRegister = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`
        }
      });
      
      if (error) throw error;
    } catch (error: any) {
      setMessage(error.message || 'Google ile kayıt olurken bir hata oluştu');
      setMessageType('error');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/auth/login" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-arrow-left-line text-xl text-gray-700"></i>
            </Link>
            <h1 className="text-lg font-semibold text-gray-800">Kayıt Ol</h1>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-20 pb-8 px-4">
        <div className="max-w-md mx-auto">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="font-['Pacifico'] text-3xl text-blue-600 mb-2">Welcome to Bodrum</div>
            <p className="text-gray-600">Yeni hesap oluşturun</p>
          </div>

          {/* Message Display */}
          {message && (
            <div className={`mb-6 p-4 rounded-2xl ${
              messageType === 'success' ? 'bg-green-100 text-green-700 border border-green-200' :
              messageType === 'error' ? 'bg-red-100 text-red-700 border border-red-200' :
              'bg-blue-100 text-blue-700 border border-blue-200'
            }`}>
              <div className="flex items-center gap-2">
                <i className={`${
                  messageType === 'success' ? 'ri-check-line' :
                  messageType === 'error' ? 'ri-error-warning-line' :
                  'ri-information-line'
                }`}></i>
                <span className="text-sm">{message}</span>
              </div>
            </div>
          )}

          {/* Register Form */}
          <form onSubmit={handleRegister} className="space-y-4 mb-6">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Ad *
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Adınız"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Soyad *
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Soyadınız"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                E-posta *
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="ornek@email.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Telefon (İsteğe bağlı)
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleInputChange}
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="+90 5xx xxx xx xx"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Şifre *
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 pr-12"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                >
                  <i className={showPassword ? 'ri-eye-off-line' : 'ri-eye-line'}></i>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Şifre Tekrar *
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 pr-12"
                  placeholder="••••••••"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                >
                  <i className={showConfirmPassword ? 'ri-eye-off-line' : 'ri-eye-line'}></i>
                </button>
              </div>
            </div>

            {/* Terms Acceptance */}
            <div className="flex items-start gap-3">
              <button
                type="button"
                onClick={() => setAcceptTerms(!acceptTerms)}
                className={`w-5 h-5 rounded border-2 flex items-center justify-center mt-0.5 flex-shrink-0 ${
                  acceptTerms 
                    ? 'bg-blue-600 border-blue-600' 
                    : 'border-gray-300'
                }`}
              >
                {acceptTerms && (
                  <i className="ri-check-line text-white text-sm"></i>
                )}
              </button>
              <div className="text-sm text-gray-600">
                <Link href="/terms" className="text-blue-600 hover:underline">
                  Kullanım Şartları
                </Link>
                'nı ve{' '}
                <Link href="/privacy" className="text-blue-600 hover:underline">
                  Gizlilik Politikası
                </Link>
                'nı okudum ve kabul ediyorum.
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white font-semibold py-3 rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Kayıt yapılıyor...</span>
                </div>
              ) : (
                'Kayıt Ol'
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-gray-200"></div>
            <span className="text-sm text-gray-500">veya</span>
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>

          {/* Google Register */}
          <button
            onClick={handleGoogleRegister}
            className="w-full bg-white border border-gray-200 text-gray-700 font-medium py-3 rounded-2xl flex items-center justify-center gap-3 hover:bg-gray-50 mb-6"
          >
            <i className="ri-google-fill text-xl text-red-500"></i>
            <span>Google ile Kayıt Ol</span>
          </button>

          {/* Links */}
          <div className="text-center space-y-4">
            <div className="text-sm text-gray-600">
              Zaten hesabınız var mı?{' '}
              <Link 
                href={`/auth/login${searchParams.get('returnUrl') ? `?returnUrl=${searchParams.get('returnUrl')}` : ''}`}
                className="text-blue-600 font-medium hover:underline"
              >
                Giriş Yapın
              </Link>
            </div>

            <div className="pt-4">
              <Link 
                href="/" 
                className="text-sm text-gray-500 hover:text-gray-700 flex items-center justify-center gap-2"
              >
                <i className="ri-arrow-left-line"></i>
                Ana Sayfaya Dön
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Yükleniyor...</p>
        </div>
      </div>
    }>
      <RegisterContent />
    </Suspense>
  );
}