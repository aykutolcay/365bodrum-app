'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import { useRouter } from 'next/navigation';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function AnalyticsPage() {
  const [user, setUser] = useState<any>(null);
  const [analytics, setAnalytics] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [timeframe, setTimeframe] = useState('week');
  const router = useRouter();

  useEffect(() => {
    checkUserAndLoadAnalytics();
  }, [timeframe]);

  const checkUserAndLoadAnalytics = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        router.push('/auth/login');
        return;
      }

      setUser(user);
      await loadAnalytics(user.id);
    } catch (error) {
      console.error('Analytics yüklenirken hata:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadAnalytics = async (userId: string) => {
    // Mock analytics data
    const mockAnalytics = {
      summary: {
        totalVisits: 156,
        totalScans: 23,
        totalReviews: 8,
        totalFavorites: 12,
        totalSavings: 340
      },
      weeklyData: [
        { day: 'Pzt', visits: 15, scans: 3, reviews: 1 },
        { day: 'Sal', visits: 22, scans: 4, reviews: 2 },
        { day: 'Çar', visits: 18, scans: 2, reviews: 0 },
        { day: 'Per', visits: 25, scans: 5, reviews: 2 },
        { day: 'Cum', visits: 31, scans: 6, reviews: 2 },
        { day: 'Cmt', visits: 28, scans: 2, reviews: 1 },
        { day: 'Paz', visits: 17, scans: 1, reviews: 0 }
      ],
      categoryBreakdown: [
        { category: 'Restoran', count: 45, percentage: 29 },
        { category: 'Kafe', count: 38, percentage: 24 },
        { category: 'Plaj', count: 32, percentage: 21 },
        { category: 'Tarih', count: 25, percentage: 16 },
        { category: 'Diğer', count: 16, percentage: 10 }
      ],
      achievements: [
        { name: 'İlk QR Tarayıcısı', earned: true, date: '2024-01-15' },
        { name: 'Yorum Uzmanı', earned: true, date: '2024-01-20' },
        { name: 'Fotoğraf Tutkunu', earned: false, progress: 60 },
        { name: 'Bodrum Kaşifi', earned: false, progress: 75 }
      ],
      recentActivity: [
        { 
          type: 'scan', 
          business: 'Marina Restaurant', 
          date: '2 gün önce',
          reward: '%15 İndirim'
        },
        { 
          type: 'review', 
          business: 'Bodrum Kalesi', 
          date: '3 gün önce',
          rating: 5
        },
        { 
          type: 'favorite', 
          business: 'Sunset Beach', 
          date: '5 gün önce'
        }
      ]
    };

    setAnalytics(mockAnalytics);
  };

  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'scan': return 'ri-qr-scan-line';
      case 'review': return 'ri-star-fill';
      case 'favorite': return 'ri-heart-fill';
      default: return 'ri-information-line';
    }
  };

  const getActivityColor = (type: string) => {
    switch (type) {
      case 'scan': return 'bg-blue-100 text-blue-600';
      case 'review': return 'bg-yellow-100 text-yellow-600';
      case 'favorite': return 'bg-red-100 text-red-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Analytics yükleniyor...</p>
        </div>
      </div>
    );
  }

  if (!user || !analytics) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/profile" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-arrow-left-line text-xl text-gray-700"></i>
            </Link>
            <h1 className="text-lg font-semibold text-gray-800">Analytics Dashboard</h1>
          </div>
          <button className="w-8 h-8 flex items-center justify-center">
            <i className="ri-download-line text-xl text-gray-600"></i>
          </button>
        </div>
      </nav>

      {/* Timeframe Selector */}
      <div className="pt-16 pb-4">
        <div className="px-4">
          <div className="bg-white rounded-2xl shadow-sm p-1 flex">
            {[
              { id: 'week', label: 'Bu Hafta' },
              { id: 'month', label: 'Bu Ay' },
              { id: 'year', label: 'Bu Yıl' }
            ].map((period) => (
              <button
                key={period.id}
                onClick={() => setTimeframe(period.id)}
                className={`flex-1 py-2 px-4 text-sm font-medium rounded-xl transition-colors ${
                  timeframe === period.id 
                    ? 'bg-blue-500 text-white' 
                    : 'text-gray-600 hover:bg-gray-50'
                }`}
              >
                {period.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="px-4 pb-20 space-y-6">
        {/* Summary Cards */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white rounded-2xl shadow-sm p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                <i className="ri-eye-line text-blue-600"></i>
              </div>
              <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded-full">
                +12%
              </span>
            </div>
            <h3 className="text-2xl font-bold text-gray-800">{analytics.summary.totalVisits}</h3>
            <p className="text-sm text-gray-600">Toplam Ziyaret</p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                <i className="ri-qr-scan-line text-purple-600"></i>
              </div>
              <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded-full">
                +8%
              </span>
            </div>
            <h3 className="text-2xl font-bold text-gray-800">{analytics.summary.totalScans}</h3>
            <p className="text-sm text-gray-600">QR Tarama</p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-yellow-100 rounded-full flex items-center justify-center">
                <i className="ri-star-line text-yellow-600"></i>
              </div>
              <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded-full">
                +25%
              </span>
            </div>
            <h3 className="text-2xl font-bold text-gray-800">{analytics.summary.totalReviews}</h3>
            <p className="text-sm text-gray-600">Değerlendirme</p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                <i className="ri-money-dollar-circle-line text-green-600"></i>
              </div>
              <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded-full">
                +₺45
              </span>
            </div>
            <h3 className="text-2xl font-bold text-gray-800">₺{analytics.summary.totalSavings}</h3>
            <p className="text-sm text-gray-600">Toplam Tasarruf</p>
          </div>
        </div>

        {/* Weekly Activity Chart */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-800">Haftalık Aktivite</h3>
            <button className="text-sm text-blue-600">Detaylar</button>
          </div>

          <div 
            className="h-64 bg-cover bg-center rounded-xl"
            style={{
              backgroundImage: `url(https://readdy.ai/api/search-image?query=Beautiful%20analytics%20dashboard%20chart%20showing%20weekly%20activity%20data%20with%20bars%20and%20lines%2C%20modern%20UI%20design%2C%20clean%20white%20background%2C%20blue%20and%20purple%20colors%2C%20professional%20business%20chart&width=400&height=250&seq=weekly-chart&orientation=landscape)`
            }}
          >
            <div className="h-full bg-white/90 rounded-xl flex items-end justify-around p-4">
              {analytics.weeklyData.map((day: any, index: number) => (
                <div key={day.day} className="flex flex-col items-center">
                  <div 
                    className="w-6 bg-blue-500 rounded-t mb-2"
                    style={{
                      height: `${(day.visits / 35) * 120}px`,
                      minHeight: '8px'
                    }}
                  ></div>
                  <span className="text-xs text-gray-600">{day.day}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Kategori Dağılımı</h3>
          
          <div className="space-y-4">
            {analytics.categoryBreakdown.map((category: any, index: number) => (
              <div key={category.category} className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-blue-500" style={{
                  backgroundColor: `hsl(${index * 60 + 200}, 70%, 55%)`
                }}></div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-800">{category.category}</span>
                    <span className="text-sm text-gray-600">{category.percentage}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="h-2 rounded-full"
                      style={{
                        width: `${category.percentage}%`,
                        backgroundColor: `hsl(${index * 60 + 200}, 70%, 55%)`
                      }}
                    ></div>
                  </div>
                </div>
                <span className="text-sm text-gray-600">{category.count}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements Progress */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Başarı Durumu</h3>
            <Link href="/achievements" className="text-sm text-blue-600">
              Tümünü Gör
            </Link>
          </div>

          <div className="space-y-4">
            {analytics.achievements.map((achievement: any, index: number) => (
              <div key={achievement.name} className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  achievement.earned ? 'bg-yellow-100 text-yellow-600' : 'bg-gray-100 text-gray-400'
                }`}>
                  <i className={achievement.earned ? 'ri-trophy-fill' : 'ri-trophy-line'}></i>
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-sm font-medium ${
                      achievement.earned ? 'text-gray-800' : 'text-gray-600'
                    }`}>
                      {achievement.name}
                    </span>
                    {achievement.earned ? (
                      <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded-full">
                        Tamamlandı
                      </span>
                    ) : (
                      <span className="text-xs text-gray-600">
                        %{achievement.progress}
                      </span>
                    )}
                  </div>
                  
                  {!achievement.earned && (
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div 
                        className="h-2 bg-blue-500 rounded-full"
                        style={{ width: `${achievement.progress}%` }}
                      ></div>
                    </div>
                  )}
                  
                  {achievement.earned && (
                    <p className="text-xs text-gray-500">{achievement.date}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800">Son Aktiviteler</h3>
            <Link href="/scan-history" className="text-sm text-blue-600">
              Tümünü Gör
            </Link>
          </div>

          <div className="space-y-4">
            {analytics.recentActivity.map((activity: any, index: number) => (
              <div key={index} className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${getActivityColor(activity.type)}`}>
                  <i className={getActivityIcon(activity.type)}></i>
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-800">
                      {activity.business}
                    </span>
                    <span className="text-xs text-gray-500">{activity.date}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 mt-1">
                    {activity.type === 'scan' && activity.reward && (
                      <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded-full">
                        {activity.reward}
                      </span>
                    )}
                    {activity.type === 'review' && activity.rating && (
                      <div className="flex items-center">
                        {[...Array(activity.rating)].map((_, i) => (
                          <i key={i} className="ri-star-fill text-yellow-400 text-xs"></i>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Export Options */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">Rapor İndir</h3>
          
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 py-3 border border-gray-200 rounded-xl">
              <i className="ri-file-pdf-line text-red-500"></i>
              <span className="text-sm font-medium text-gray-700">PDF</span>
            </button>
            <button className="flex items-center justify-center gap-2 py-3 border border-gray-200 rounded-xl">
              <i className="ri-file-excel-line text-green-500"></i>
              <span className="text-sm font-medium text-gray-700">Excel</span>
            </button>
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