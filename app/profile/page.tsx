
'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import { useRouter } from 'next/navigation';
import NotificationBadge from '../../components/NotificationBadge';
import { useTranslation } from '../../hooks/useTranslation';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function ProfilePage() {
  const [showSettings, setShowSettings] = useState(false);
  const [user, setUser] = useState<any>(null);
  const [profile, setProfile] = useState<any>(null);
  const [stats, setStats] = useState<any>(null);
  const [achievements, setAchievements] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const { t } = useTranslation();

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        router.push('/auth/login');
        return;
      }

      setUser(user);
      await loadUserData(user.id);
    } catch (error) {
      console.error('Kullanıcı kontrol hatası:', error);
      router.push('/auth/login');
    } finally {
      setLoading(false);
    }
  };

  const loadUserData = async (userId: string) => {
    try {
      // Profil bilgilerini getir
      const { data: profileData } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('id', userId)
        .single();

      // İstatistikleri getir
      const { data: statsData } = await supabase
        .from('user_stats')
        .select('*')
        .eq('user_id', userId)
        .single();

      // Başarıları getir
      const { data: achievementsData } = await supabase
        .from('user_achievements')
        .select('*')
        .eq('user_id', userId);

      setProfile(profileData);
      setStats(statsData);
      setAchievements(achievementsData || []);
    } catch (error) {
      console.error('Veri yükleme hatası:', error);
    }
  };

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      router.push('/');
    } catch (error) {
      console.error('Çıkış hatası:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Yükleniyor...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const userStats = [
    { 
      label: 'Ziyaret Edilen', 
      value: stats?.places_visited || '0', 
      icon: 'ri-map-pin-line', 
      color: 'bg-blue-100 text-blue-600' 
    },
    { 
      label: t('favorites'), 
      value: stats?.favorites_count || '0', 
      icon: 'ri-heart-line', 
      color: 'bg-red-100 text-red-600' 
    },
    { 
      label: 'Değerlendirme', 
      value: stats?.reviews_count || '0', 
      icon: 'ri-star-line', 
      color: 'bg-yellow-100 text-yellow-600' 
    },
    { 
      label: 'Fotoğraf', 
      value: stats?.photos_count || '0', 
      icon: 'ri-camera-line', 
      color: 'bg-green-100 text-green-600' 
    }
  ];

  const menuItems = [
    { 
      id: 'reservations', 
      name: 'Rezervasyonlarım', 
      icon: 'ri-calendar-check-line', 
      description: 'Aktif ve geçmiş rezervasyonlar',
      color: 'text-blue-600',
      href: '/reservations'
    },
    { 
      id: 'social', 
      name: 'Sosyal Akış', 
      icon: 'ri-group-line', 
      description: 'Arkadaşlar ve aktiviteler',
      color: 'text-purple-600',
      href: '/social'
    },
    { 
      id: 'chat', 
      name: 'Mesajlar', 
      icon: 'ri-message-line', 
      description: 'İşletme sohbetleri ve destek',
      color: 'text-green-600',
      href: '/chat'
    },
    { 
      id: 'analytics', 
      name: 'Analytics', 
      icon: 'ri-bar-chart-line', 
      description: 'Aktivite analizi ve istatistikler',
      color: 'text-indigo-600',
      href: '/analytics'
    },
    { 
      id: 'reviews', 
      name: 'Değerlendirmelerim', 
      icon: 'ri-star-line', 
      description: 'Yazdığım yorumlar ve puanlar',
      color: 'text-yellow-600',
      href: '/reviews'
    },
    { 
      id: 'notifications', 
      name: 'Bildirimler', 
      icon: 'ri-notification-line', 
      description: 'Sistem bildirimleri ve uyarılar',
      color: 'text-purple-600',
      href: '/notifications'
    },
    { 
      id: 'business', 
      name: t('businessPortal'), 
      icon: 'ri-store-line', 
      description: t('registerBusiness'),
      color: 'text-orange-600',
      href: '/business-portal'
    },
    { 
      id: 'settings', 
      name: 'Ayarlar', 
      icon: 'ri-settings-line', 
      description: 'Hesap ve uygulama ayarları',
      color: 'text-gray-600'
    }
  ];

  const defaultAchievements = [
    { name: 'Bodrum Kaşifi', icon: 'ri-compass-3-line', type: 'explorer', earned: true },
    { name: 'Fotoğraf Tutkunu', icon: 'ri-camera-line', type: 'photographer', earned: false },
    { name: 'Sosyal Kaşif', icon: 'ri-share-line', type: 'social', earned: true },
    { name: 'Yemek Uzmanı', icon: 'ri-restaurant-line', type: 'foodie', earned: false }
  ];

  const getUserInitials = (name: string | null) => {
    if (!name) return 'U';
    return name.split(' ').map(word => word[0]).join('').toUpperCase().slice(0, 2);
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
            <h1 className="text-lg font-semibold text-gray-800">{t('profile')}</h1>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setShowSettings(!showSettings)}
              className="w-8 h-8 flex items-center justify-center"
            >
              <i className="ri-settings-line text-xl text-gray-600"></i>
            </button>
            <Link href="/notifications" className="w-8 h-8 flex items-center justify-center relative">
              <i className="ri-notification-line text-xl text-gray-600"></i>
              <NotificationBadge />
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-16 pb-20">
        {/* Profile Header */}
        <div className="px-4 py-6">
          <div className="bg-white rounded-2xl shadow-sm p-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                <span className="text-2xl font-bold text-white">
                  {getUserInitials(profile?.full_name || user?.user_metadata?.full_name)}
                </span>
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-gray-800">
                  {profile?.full_name || user?.user_metadata?.full_name || 'Kullanıcı'}
                </h2>
                <p className="text-gray-600 text-sm">Bodrum Gezgini</p>
                <div className="flex items-center gap-2 mt-1">
                  <i className="ri-map-pin-line text-gray-400 text-sm"></i>
                  <span className="text-sm text-gray-600">
                    {profile?.location || 'Bodrum, Türkiye'}
                  </span>
                </div>
              </div>
              <Link 
                href="/profile/edit"
                className="px-4 py-2 bg-blue-500 text-white text-sm font-medium rounded-full"
              >
                Düzenle
              </Link>
            </div>
            
            <p className="text-gray-700 text-sm mb-4">
              {profile?.bio || 'Bodrum\'un her köşesini keşfetmeyi seven, yeni lezzetler arayan ve güzel manzaraları fotoğraflayan bir gezgin 📸🌅'}
            </p>
            
            {/* Stats */}
            <div className="grid grid-cols-4 gap-3">
              {userStats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className={`w-10 h-10 mx-auto rounded-full flex items-center justify-center mb-2 ${stat.color}`}>
                    <i className={stat.icon}></i>
                  </div>
                  <p className="text-lg font-bold text-gray-800">{stat.value}</p>
                  <p className="text-xs text-gray-600">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Achievements */}
        <div className="px-4 mb-6">
          <h3 className="text-lg font-bold text-gray-800 mb-3">Başarılarım</h3>
          <div className="bg-white rounded-2xl shadow-sm p-4">
            <div className="grid grid-cols-4 gap-3">
              {defaultAchievements.map((achievement, index) => (
                <div key={index} className="text-center">
                  <div className={`w-12 h-12 mx-auto rounded-full flex items-center justify-center mb-2 ${
                    achievement.earned 
                      ? 'bg-yellow-100 text-yellow-600' 
                      : 'bg-gray-100 text-gray-400'
                  }`}>
                    <i className={achievement.icon}></i>
                  </div>
                  <p className={`text-xs font-medium ${
                    achievement.earned ? 'text-gray-800' : 'text-gray-400'
                  }`}>
                    {achievement.name}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Menu Items */}
        <div className="px-4">
          <div className="space-y-3">
            {menuItems.map((item) => (
              item.href ? (
                <Link 
                  key={item.id}
                  href={item.href}
                  className="w-full bg-white rounded-2xl shadow-sm p-4 flex items-center gap-4 transition-colors hover:bg-gray-50"
                >
                  <div className={`w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center ${item.color}`}>
                    <i className={item.icon}></i>
                  </div>
                  <div className="flex-1 text-left">
                    <h4 className="font-semibold text-gray-800">{item.name}</h4>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                  <i className="ri-arrow-right-s-line text-gray-400"></i>
                </Link>
              ) : (
                <button 
                  key={item.id}
                  onClick={() => setShowSettings(!showSettings)}
                  className="w-full bg-white rounded-2xl shadow-sm p-4 flex items-center gap-4 transition-colors hover:bg-gray-50"
                >
                  <div className={`w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center ${item.color}`}>
                    <i className={item.icon}></i>
                  </div>
                  <div className="flex-1 text-left">
                    <h4 className="font-semibold text-gray-800">{item.name}</h4>
                    <p className="text-sm text-gray-600">{item.description}</p>
                  </div>
                  <i className="ri-arrow-right-s-line text-gray-400"></i>
                </button>
              )
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="px-4 mt-8">
          <h3 className="text-lg font-bold text-gray-800 mb-3">Son Aktiviteler</h3>
          <div className="bg-white rounded-2xl shadow-sm p-4">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                  <i className="ri-heart-fill text-blue-600 text-sm"></i>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">Bodrum Kalesi'ni favorilere ekledi</p>
                  <p className="text-xs text-gray-500">2 gün önce</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <i className="ri-star-fill text-green-600 text-sm"></i>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">Musto Bistro'ya 5 yıldız verdi</p>
                  <p className="text-xs text-gray-500">1 hafta önce</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                  <i className="ri-camera-fill text-orange-600 text-sm"></i>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-800">Gümbet Plajı'ndan fotoğraf paylaştı</p>
                  <p className="text-xs text-gray-500">1 hafta önce</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Logout Button */}
        <div className="px-4 mt-8">
          <button 
            onClick={handleLogout}
            className="w-full bg-red-50 text-red-600 font-medium py-3 rounded-2xl border border-red-200"
          >
            <i className="ri-logout-box-line mr-2"></i>
            Çıkış Yap
          </button>
        </div>
      </div>

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
          <div className="bg-white w-full rounded-t-3xl p-6 max-h-[60vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800">Ayarlar</h2>
              <button 
                onClick={() => setShowSettings(false)}
                className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
              >
                <i className="ri-close-line text-gray-600"></i>
              </button>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-800">Bildirimler</p>
                  <p className="text-sm text-gray-600">Yeni mekan önerileri</p>
                </div>
                <div className="w-12 h-6 bg-blue-500 rounded-full p-1">
                  <div className="w-4 h-4 bg-white rounded-full ml-auto"></div>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-800">Konum</p>
                  <p className="text-sm text-gray-600">Yakındaki mekanları göster</p>
                </div>
                <div className="w-12 h-6 bg-blue-500 rounded-full p-1">
                  <div className="w-4 h-4 bg-white rounded-full ml-auto"></div>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-800">Karanlık Tema</p>
                  <p className="text-sm text-gray-600">Gece modu kullan</p>
                </div>
                <div className="w-12 h-6 bg-gray-300 rounded-full p-1">
                  <div className="w-4 h-4 bg-white rounded-full"></div>
                </div>
              </div>
            </div>
            
            <div className="mt-6 pt-4 border-t border-gray-200">
              <button className="w-full text-center py-3 text-blue-600 font-medium">
                Gizlilik Politikası
              </button>
              <button className="w-full text-center py-3 text-blue-600 font-medium">
                Kullanım Şartları
              </button>
              <button className="w-full text-center py-3 text-gray-500 font-medium">
                Uygulama Hakkında
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 w-full bg-white border-t border-gray-100">
        <div className="grid grid-cols-5 py-2">
          <Link href="/" className="flex flex-col items-center py-2 text-gray-500">
            <i className="ri-home-line text-xl"></i>
            <span className="text-xs mt-1">{t('home')}</span>
          </Link>
          <Link href="/explore" className="flex flex-col items-center py-2 text-gray-500">
            <i className="ri-compass-line text-xl"></i>
            <span className="text-xs mt-1">{t('explore')}</span>
          </Link>
          <Link href="/map" className="flex flex-col items-center py-2 text-gray-500">
            <i className="ri-map-line text-xl"></i>
            <span className="text-xs mt-1">{t('map')}</span>
          </Link>
          <Link href="/favorites" className="flex flex-col items-center py-2 text-gray-500">
            <i className="ri-heart-line text-xl"></i>
            <span className="text-xs mt-1">{t('favorites')}</span>
          </Link>
          <Link href="/profile" className="flex flex-col items-center py-2 text-blue-600">
            <i className="ri-user-fill text-xl"></i>
            <span className="text-xs mt-1">{t('profile')}</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}
