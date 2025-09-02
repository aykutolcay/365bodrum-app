'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import { useRouter } from 'next/navigation';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function NotificationSettingsPage() {
  const [settings, setSettings] = useState({
    push_notifications: true,
    email_notifications: true,
    sms_notifications: false,
    marketing_notifications: true,
    location_notifications: true,
    review_notifications: true,
    favorite_notifications: true,
    business_notifications: true,
    reservation_notifications: true
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [user, setUser] = useState<any>(null);
  const router = useRouter();

  useEffect(() => {
    checkUserAndLoadSettings();
  }, []);

  const checkUserAndLoadSettings = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        router.push('/auth/login');
        return;
      }

      setUser(user);
      await loadSettings(user.id);
    } catch (error) {
      console.error('Ayarlar yüklenirken hata:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadSettings = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from('notification_settings')
        .select('*')
        .eq('user_id', userId)
        .single();

      if (error && error.code !== 'PGRST116') throw error;

      if (data) {
        setSettings(data);
      }
    } catch (error) {
      console.error('Ayarlar yüklenemedi:', error);
    }
  };

  const updateSetting = async (key: string, value: boolean) => {
    setSaving(true);
    try {
      const newSettings = { ...settings, [key]: value };
      setSettings(newSettings);

      const { error } = await supabase
        .from('notification_settings')
        .upsert({
          user_id: user.id,
          ...newSettings,
          updated_at: new Date().toISOString()
        });

      if (error) throw error;
    } catch (error) {
      console.error('Ayar güncellenemedi:', error);
      // Hata durumunda eski değeri geri yükle
      setSettings(prev => ({ ...prev, [key]: !value }));
    } finally {
      setSaving(false);
    }
  };

  const notificationTypes = [
    {
      key: 'push_notifications',
      title: 'Push Bildirimleri',
      description: 'Telefon bildirim alanında göster',
      icon: 'ri-notification-line',
      color: 'text-blue-600'
    },
    {
      key: 'email_notifications',
      title: 'E-posta Bildirimleri',
      description: 'Önemli güncellemeleri e-posta ile al',
      icon: 'ri-mail-line',
      color: 'text-green-600'
    },
    {
      key: 'sms_notifications',
      title: 'SMS Bildirimleri',
      description: 'Acil durumlar için SMS gönder',
      icon: 'ri-message-line',
      color: 'text-purple-600'
    }
  ];

  const contentTypes = [
    {
      key: 'marketing_notifications',
      title: 'Pazarlama Bildirimleri',
      description: 'Özel kampanyalar ve promosyonlar',
      icon: 'ri-gift-line',
      color: 'text-orange-600'
    },
    {
      key: 'location_notifications',
      title: 'Konum Bazlı Bildirimler',
      description: 'Yakındaki mekan önerileri',
      icon: 'ri-map-pin-line',
      color: 'text-red-600'
    },
    {
      key: 'review_notifications',
      title: 'Değerlendirme Bildirimleri',
      description: 'Yorumlarınıza gelen yanıtlar',
      icon: 'ri-star-line',
      color: 'text-yellow-600'
    },
    {
      key: 'favorite_notifications',
      title: 'Favori Bildirimler',
      description: 'Favori mekanlarınızdan haberler',
      icon: 'ri-heart-line',
      color: 'text-pink-600'
    },
    {
      key: 'business_notifications',
      title: 'İşletme Bildirimleri',
      description: 'İşletme güncellemeleri',
      icon: 'ri-store-line',
      color: 'text-indigo-600'
    },
    {
      key: 'reservation_notifications',
      title: 'Rezervasyon Bildirimleri',
      description: 'Rezervasyon onayları ve hatırlatmalar',
      icon: 'ri-calendar-check-line',
      color: 'text-cyan-600'
    }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Ayarlar yükleniyor...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/notifications" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-arrow-left-line text-xl text-gray-700"></i>
            </Link>
            <h1 className="text-lg font-semibold text-gray-800">Bildirim Ayarları</h1>
          </div>
          {saving && (
            <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-16 pb-20">
        {/* Notification Methods */}
        <div className="px-4 py-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Bildirim Yöntemleri</h2>
          <div className="space-y-3">
            {notificationTypes.map((type) => (
              <div key={type.key} className="bg-white rounded-2xl shadow-sm p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center ${type.color}`}>
                      <i className={type.icon}></i>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">{type.title}</h3>
                      <p className="text-sm text-gray-600">{type.description}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => updateSetting(type.key, !settings[type.key as keyof typeof settings])}
                    disabled={saving}
                    className={`w-12 h-6 rounded-full p-1 transition-colors ${
                      settings[type.key as keyof typeof settings] 
                        ? 'bg-blue-500' 
                        : 'bg-gray-300'
                    }`}
                  >
                    <div className={`w-4 h-4 bg-white rounded-full transition-transform ${
                      settings[type.key as keyof typeof settings] 
                        ? 'translate-x-6' 
                        : 'translate-x-0'
                    }`}></div>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Content Types */}
        <div className="px-4">
          <h2 className="text-lg font-bold text-gray-800 mb-4">İçerik Türleri</h2>
          <div className="space-y-3">
            {contentTypes.map((type) => (
              <div key={type.key} className="bg-white rounded-2xl shadow-sm p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center ${type.color}`}>
                      <i className={type.icon}></i>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">{type.title}</h3>
                      <p className="text-sm text-gray-600">{type.description}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => updateSetting(type.key, !settings[type.key as keyof typeof settings])}
                    disabled={saving}
                    className={`w-12 h-6 rounded-full p-1 transition-colors ${
                      settings[type.key as keyof typeof settings] 
                        ? 'bg-blue-500' 
                        : 'bg-gray-300'
                    }`}
                  >
                    <div className={`w-4 h-4 bg-white rounded-full transition-transform ${
                      settings[type.key as keyof typeof settings] 
                        ? 'translate-x-6' 
                        : 'translate-x-0'
                    }`}></div>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="px-4 mt-8">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Hızlı İşlemler</h2>
          <div className="space-y-3">
            <button
              onClick={() => {
                const allTrue = Object.fromEntries(
                  Object.keys(settings).map(key => [key, true])
                );
                Object.keys(allTrue).forEach(key => {
                  updateSetting(key, true);
                });
              }}
              disabled={saving}
              className="w-full bg-blue-500 text-white font-medium py-3 rounded-2xl"
            >
              Tüm Bildirimleri Aç
            </button>
            
            <button
              onClick={() => {
                const allFalse = Object.fromEntries(
                  Object.keys(settings).map(key => [key, false])
                );
                Object.keys(allFalse).forEach(key => {
                  updateSetting(key, false);
                });
              }}
              disabled={saving}
              className="w-full bg-gray-500 text-white font-medium py-3 rounded-2xl"
            >
              Tüm Bildirimleri Kapat
            </button>
          </div>
        </div>

        {/* Info Section */}
        <div className="px-4 mt-8">
          <div className="bg-blue-50 rounded-2xl p-4">
            <div className="flex items-start gap-3">
              <i className="ri-information-line text-blue-600 mt-1"></i>
              <div>
                <h3 className="font-medium text-blue-800 mb-1">Bildirim Ayarları Hakkında</h3>
                <p className="text-sm text-blue-700">
                  Bu ayarlar, size nasıl ve ne tür bildirimler gönderileceğini kontrol eder. 
                  Önemli güvenlik bildirimleri her zaman gönderilir.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 w-full bg-white border-t border-gray-100">
        <div className="grid grid-cols-5 py-2">
          <Link href="/" className="flex flex-col items-center py-2 text-gray-500">
            <i className="ri-home-line text-xl"></i>
            <span className="text-xs mt-1">Ana Sayfa</span>
          </Link>
          <Link href="/explore" className="flex flex-col items-center py-2 text-gray-500">
            <i className="ri-compass-line text-xl"></i>
            <span className="text-xs mt-1">Keşfet</span>
          </Link>
          <Link href="/map" className="flex flex-col items-center py-2 text-gray-500">
            <i className="ri-map-line text-xl"></i>
            <span className="text-xs mt-1">Harita</span>
          </Link>
          <Link href="/favorites" className="flex flex-col items-center py-2 text-gray-500">
            <i className="ri-heart-line text-xl"></i>
            <span className="text-xs mt-1">Favoriler</span>
          </Link>
          <Link href="/profile" className="flex flex-col items-center py-2 text-gray-500">
            <i className="ri-user-line text-xl"></i>
            <span className="text-xs mt-1">Profil</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}