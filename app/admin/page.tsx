'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function AdminPage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAdmin();
  }, []);

  const checkAdmin = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user || user.email !== 'welcometobodruminfo@gmail.com') {
        window.location.href = '/auth/login';
        return;
      }
      setUser(user);
    } catch (error) {
      console.error('Error:', error);
      window.location.href = '/auth/login';
    } finally {
      setLoading(false);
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

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-arrow-left-line text-xl text-gray-700"></i>
            </Link>
            <h1 className="text-lg font-semibold text-gray-800">Admin Panel</h1>
          </div>
          <div className="flex items-center gap-2">
            <i className="ri-shield-check-line text-xl text-green-600"></i>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-16 pb-8 px-4">
        <div className="max-w-md mx-auto">
          {/* Welcome */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <i className="ri-admin-line text-2xl text-blue-600"></i>
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Admin Panel</h2>
            <p className="text-gray-600">Sistem yönetimi ve onay işlemleri</p>
          </div>

          {/* Admin Menu */}
          <div className="space-y-4">
            {/* Haber Yönetimi */}
            <Link href="/admin/news" className="block">
              <div className="bg-white rounded-2xl p-4 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center">
                    <i className="ri-news-line text-xl text-indigo-600"></i>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-800">Haber Yönetimi</h3>
                    <p className="text-sm text-gray-600">Günlük haber ve duyuru ekleme</p>
                  </div>
                  <i className="ri-arrow-right-s-line text-gray-400"></i>
                </div>
              </div>
            </Link>

            {/* İşletme Onayları */}
            <Link href="/admin/businesses" className="block">
              <div className="bg-white rounded-2xl p-4 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
                    <i className="ri-building-line text-xl text-blue-600"></i>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-800">İşletme Onayları</h3>
                    <p className="text-sm text-gray-600">Yeni işletme kayıtlarını onayla</p>
                  </div>
                  <i className="ri-arrow-right-s-line text-gray-400"></i>
                </div>
              </div>
            </Link>

            {/* Emlak Onayları */}
            <Link href="/admin/real-estate" className="block">
              <div className="bg-white rounded-2xl p-4 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center">
                    <i className="ri-home-4-line text-xl text-orange-600"></i>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-800">Emlak Onayları</h3>
                    <p className="text-sm text-gray-600">Emlak ilanları ve yetki belgeleri</p>
                  </div>
                  <i className="ri-arrow-right-s-line text-gray-400"></i>
                </div>
              </div>
            </Link>

            {/* Mahalle Yönetimi */}
            <Link href="/admin/neighborhoods" className="block">
              <div className="bg-white rounded-2xl p-4 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-teal-100 rounded-xl flex items-center justify-center">
                    <i className="ri-map-line text-xl text-teal-600"></i>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-800">Mahalle Yönetimi</h3>
                    <p className="text-sm text-gray-600">Bodrum mahalle önerileri ve onayları</p>
                  </div>
                  <i className="ri-arrow-right-s-line text-gray-400"></i>
                </div>
              </div>
            </Link>

            {/* Sistem İstatistikleri */}
            <div className="bg-white rounded-2xl p-4 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
                  <i className="ri-bar-chart-line text-xl text-green-600"></i>
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-800">Sistem İstatistikleri</h3>
                  <p className="text-sm text-gray-600">Kullanıcı ve işletme analizleri</p>
                </div>
                <i className="ri-arrow-right-s-line text-gray-400"></i>
              </div>
            </div>

            {/* Bildirimler */}
            <div className="bg-white rounded-2xl p-4 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center">
                  <i className="ri-notification-line text-xl text-purple-600"></i>
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-800">Sistem Bildirimleri</h3>
                  <p className="text-sm text-gray-600">Toplu bildirim gönder</p>
                </div>
                <i className="ri-arrow-right-s-line text-gray-400"></i>
              </div>
            </div>

            {/* Kullanıcı Yönetimi */}
            <div className="bg-white rounded-2xl p-4 shadow-sm">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center">
                  <i className="ri-user-settings-line text-xl text-red-600"></i>
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-800">Kullanıcı Yönetimi</h3>
                  <p className="text-sm text-gray-600">Kullanıcı hesapları ve yetkiler</p>
                </div>
                <i className="ri-arrow-right-s-line text-gray-400"></i>
              </div>
            </div>
          </div>

          {/* Admin Info */}
          <div className="mt-8 p-4 bg-blue-50 rounded-2xl">
            <div className="flex items-start gap-3">
              <i className="ri-information-line text-blue-600 mt-0.5"></i>
              <div>
                <h4 className="text-sm font-medium text-blue-800 mb-1">Admin Yetkileri</h4>
                <p className="text-xs text-blue-700">
                  Bu panel sadece sistem yöneticileri tarafından kullanılabilir. 
                  Tüm işlemler kayıt altına alınır ve güvenlik protokolleri uygulanır.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}