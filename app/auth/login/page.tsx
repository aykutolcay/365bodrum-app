
'use client';

import Link from 'next/link';
import { useState, useEffect, Suspense } from 'react';
import { createClient } from '@supabase/supabase-js';
import { useRouter, useSearchParams } from 'next/navigation';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

function LoginContent() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error' | 'info'>('info');
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    // URL'den gelen mesajı göster
    const urlMessage = searchParams.get('message');
    if (urlMessage) {
      setMessage(decodeURIComponent(urlMessage));
      setMessageType('info');
    }

    // Admin için otomatik bilgileri doldur
    const isAdmin = searchParams.get('admin');
    if (isAdmin === 'true') {
      setEmail('welcometobodruminfo@gmail.com');
      setPassword('123456');
    }
  }, [searchParams]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      setMessage('Giriş başarılı!');
      setMessageType('success');
      
      // Return URL varsa oraya yönlendir, yoksa ana sayfaya
      const returnUrl = searchParams.get('returnUrl');
      setTimeout(() => {
        router.push(returnUrl ? decodeURIComponent(returnUrl) : '/');
      }, 1000);

    } catch (error: any) {
      setMessage(error.message || 'Giriş yapılırken bir hata oluştu');
      setMessageType('error');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`
        }
      });
      
      if (error) throw error;
    } catch (error: any) {
      setMessage(error.message || 'Google ile giriş yapılırken bir hata oluştu');
      setMessageType('error');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-arrow-left-line text-xl text-gray-700"></i>
            </Link>
            <h1 className="text-lg font-semibold text-gray-800">Giriş Yap</h1>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-20 pb-8 px-4">
        <div className="max-w-md mx-auto">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="font-['Pacifico'] text-3xl text-blue-600 mb-2">Welcome to Bodrum</div>
            <p className="text-gray-600">Hesabınıza giriş yapın</p>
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

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                E-posta
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 bg-white border border-gray-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="ornek@email.com"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Şifre
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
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

            {/* Admin Login Helper */}
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <i className="ri-shield-check-line text-blue-600"></i>
                <span className="text-sm font-medium text-blue-800">Admin Giriş</span>
              </div>
              <div className="text-xs text-blue-700 space-y-1">
                <div>E-posta: welcometobodruminfo@gmail.com</div>
                <div>Şifre: 123456</div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEmail('welcometobodruminfo@gmail.com');
                  setPassword('123456');
                }}
                className="mt-2 px-3 py-1 bg-blue-500 text-white text-xs rounded-lg"
              >
                Otomatik Doldur
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white font-semibold py-3 rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <div className="flex items-center justify-center gap-2">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  <span>Giriş yapılıyor...</span>
                </div>
              ) : (
                'Giriş Yap'
              )}
            </button>
          </form>

          {/* Divider */}
          <div className="flex items-center gap-4 mb-6">
            <div className="flex-1 h-px bg-gray-200"></div>
            <span className="text-sm text-gray-500">veya</span>
            <div className="flex-1 h-px bg-gray-200"></div>
          </div>

          {/* Google Login */}
          <button
            onClick={handleGoogleLogin}
            className="w-full bg-white border border-gray-200 text-gray-700 font-medium py-3 rounded-2xl flex items-center justify-center gap-3 hover:bg-gray-50 mb-6"
          >
            <i className="ri-google-fill text-xl text-red-500"></i>
            <span>Google ile Giriş Yap</span>
          </button>

          {/* Links */}
          <div className="text-center space-y-4">
            <Link 
              href="/auth/forgot-password" 
              className="block text-sm text-blue-600 hover:underline"
            >
              Şifrenizi mi unuttunuz?
            </Link>
            
            <div className="text-sm text-gray-600">
              Henüz hesabınız yok mu?{' '}
              <Link 
                href={`/auth/register${searchParams.get('returnUrl') ? `?returnUrl=${searchParams.get('returnUrl')}` : ''}`}
                className="text-blue-600 font-medium hover:underline"
              >
                Kayıt Olun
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

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Yükleniyor...</p>
        </div>
      </div>
    }>
      <LoginContent />
    </Suspense>
  );
}