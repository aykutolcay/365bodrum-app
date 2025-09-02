
'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function BusinessPortalPage() {
  const [businessData] = useState({
    name: 'Deniz Restaurant',
    type: 'Restoran',
    location: 'Bodrum Marina',
    rating: 4.8,
    totalReviews: 234,
    totalScans: 1247,
    monthlyScans: 287,
    activeQRCodes: 4
  });

  const quickActions = [
    {
      title: 'QR Kod Yönetimi',
      description: 'QR kodlarınızı oluşturun ve yönetin',
      icon: 'ri-qr-code-line',
      href: '/business-portal/qr-code',
      color: 'bg-blue-100 text-blue-600'
    },
    {
      title: 'Menü & Fiyat Listesi',
      description: 'Dijital menünüzü düzenleyin',
      icon: 'ri-restaurant-line',
      href: '/business-portal/menu',
      color: 'bg-green-100 text-green-600'
    },
    {
      title: 'Rezervasyonlar',
      description: 'Gelen rezervasyonları görüntüleyin',
      icon: 'ri-calendar-check-line',
      href: '/business-portal/reservations',
      color: 'bg-purple-100 text-purple-600'
    },
    {
      title: 'Değerlendirmeler',
      description: 'Müşteri yorumlarını yönetin',
      icon: 'ri-star-line',
      href: '/business-portal/reviews',
      color: 'bg-yellow-100 text-yellow-600'
    },
    {
      title: 'İstatistikler',
      description: 'Detaylı analiz raporları',
      icon: 'ri-bar-chart-line',
      href: '/business-portal/analytics',
      color: 'bg-orange-100 text-orange-600'
    },
    {
      title: 'Ayarlar',
      description: 'İşletme bilgilerini güncelleyin',
      icon: 'ri-settings-line',
      href: '/business-portal/settings',
      color: 'bg-gray-100 text-gray-600'
    }
  ];

  const recentActivities = [
    {
      type: 'scan',
      message: 'Yeni QR kod taraması',
      time: '5 dakika önce',
      icon: 'ri-qr-scan-line',
      color: 'text-blue-600'
    },
    {
      type: 'review',
      message: '5 yıldızlı değerlendirme alındı',
      time: '1 saat önce',
      icon: 'ri-star-fill',
      color: 'text-yellow-500'
    },
    {
      type: 'reservation',
      message: 'Yeni rezervasyon talebi',
      time: '3 saat önce',
      icon: 'ri-calendar-check-line',
      color: 'text-green-600'
    }
  ];

  const businesses = [
    { business_type: 'real-estate' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-arrow-left-line text-xl text-gray-700"></i>
            </Link>
            <h1 className="text-lg font-semibold text-gray-800">İşletme Paneli</h1>
          </div>
          <Link href="/business-portal/settings" className="w-8 h-8 flex items-center justify-center">
            <i className="ri-user-settings-line text-xl text-gray-600"></i>
          </Link>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-16 pb-20">
        {/* Business Overview */}
        <div className="px-4 py-6">
          <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center">
                <i className="ri-store-line text-2xl text-blue-600"></i>
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-800">{businessData.name}</h2>
                <p className="text-gray-600">{businessData.type} • {businessData.location}</p>
                <div className="flex items-center gap-1 mt-1">
                  <i className="ri-star-fill text-yellow-400 text-sm"></i>
                  <span className="text-sm font-medium text-gray-700">{businessData.rating}</span>
                  <span className="text-sm text-gray-500">({businessData.totalReviews} değerlendirme)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-white rounded-2xl shadow-sm p-4 text-center">
              <i className="ri-qr-scan-line text-2xl text-blue-600 mb-2"></i>
              <p className="text-2xl font-bold text-gray-800">{businessData.totalScans}</p>
              <p className="text-sm text-gray-600">Toplam Tarama</p>
            </div>
            <div className="bg-white rounded-2xl shadow-sm p-4 text-center">
              <i className="ri-calendar-line text-2xl text-green-600 mb-2"></i>
              <p className="text-2xl font-bold text-gray-800">{businessData.monthlyScans}</p>
              <p className="text-sm text-gray-600">Bu Ay</p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="px-4 mb-6">
            <h2 className="text-lg font-bold text-gray-800 mb-4">Hızlı Erişim</h2>
            <div className="grid grid-cols-2 gap-4">
              <Link href="/business-portal/menu" className="bg-white rounded-2xl p-4 shadow-sm">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-3">
                  <i className="ri-restaurant-line text-xl text-blue-600"></i>
                </div>
                <h3 className="font-semibold text-gray-800 mb-1">Menü & Fiyat Listesi</h3>
                <p className="text-xs text-gray-600">Dijital menünüzü düzenleyin</p>
              </Link>

              <Link href="/business-portal/qr-code" className="bg-white rounded-2xl p-4 shadow-sm">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-3">
                  <i className="ri-qr-code-line text-xl text-green-600"></i>
                </div>
                <h3 className="font-semibold text-gray-800 mb-1">QR Kod</h3>
                <p className="text-xs text-gray-600">QR kodunuzu oluşturun</p>
              </Link>

              <Link href="/business-portal/reservations" className="bg-white rounded-2xl p-4 shadow-sm">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-3">
                  <i className="ri-calendar-line text-xl text-purple-600"></i>
                </div>
                <h3 className="font-semibold text-gray-800 mb-1">Rezervasyonlar</h3>
                <p className="text-xs text-gray-600">Rezervasyonları yönetin</p>
              </Link>

              <Link href="/business-portal/reviews" className="bg-white rounded-2xl p-4 shadow-sm">
                <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center mb-3">
                  <i className="ri-star-line text-xl text-yellow-600"></i>
                </div>
                <h3 className="font-semibold text-gray-800 mb-1">Değerlendirmeler</h3>
                <p className="text-xs text-gray-600">Müşteri yorumlarını görün</p>
              </Link>

              <Link href="/business-portal/analytics" className="bg-white rounded-2xl p-4 shadow-sm">
                <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-3">
                  <i className="ri-bar-chart-line text-xl text-indigo-600"></i>
                </div>
                <h3 className="font-semibold text-gray-800 mb-1">Analitikler</h3>
                <p className="text-xs text-gray-600">İş performansınızı izleyin</p>
              </Link>

              {/* Emlak İlanları - Sadece emlak işletmeleri için */}
              {businesses.some(b => b.business_type === 'real-estate') && (
                <Link href="/business-portal/listings" className="bg-white rounded-2xl p-4 shadow-sm">
                  <div className="w-12 h-12 bg-orange-100 rounded-xl flex items-center justify-center mb-3">
                    <i className="ri-home-4-line text-xl text-orange-600"></i>
                  </div>
                  <h3 className="font-semibold text-gray-800 mb-1">Emlak İlanları</h3>
                  <p className="text-xs text-gray-600">İlanlarınızı yönetin</p>
                </Link>
              )}
            </div>
          </div>

          {/* Recent Activities */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-4">Son Aktiviteler</h3>
            <div className="bg-white rounded-2xl shadow-sm p-4">
              <div className="space-y-3">
                {recentActivities.map((activity, index) => (
                  <div key={index} className="flex items-center gap-3 p-2">
                    <div className={`w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center`}>
                      <i className={`${activity.icon} text-sm ${activity.color}`}></i>
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-800 text-sm font-medium">{activity.message}</p>
                      <p className="text-gray-500 text-xs">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
