'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';
import { useRouter } from 'next/navigation';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

interface ScanHistoryItem {
  id: string;
  scanned_at: string;
  discount_claimed: boolean;
  discount_amount: number;
  discount_code: string;
  review_given: boolean;
  review_rating: number;
  review_text: string;
  businesses: {
    id: string;
    business_name: string;
    business_type: string;
    address: string;
  };
}

export default function ScanHistoryPage() {
  const [user, setUser] = useState<any>(null);
  const [scanHistory, setScanHistory] = useState<ScanHistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    totalScans: 0,
    discountsClaimed: 0,
    reviewsGiven: 0,
    totalSavings: 0
  });
  const router = useRouter();

  useEffect(() => {
    checkUserAndLoadHistory();
  }, []);

  const checkUserAndLoadHistory = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        router.push('/auth/login');
        return;
      }

      setUser(user);
      await loadScanHistory(user.id);
    } catch (error) {
      console.error('Kullanıcı kontrolü hatası:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadScanHistory = async (userId: string) => {
    try {
      // Önce edge function'ı çağıralım
      const response = await fetch('/api/supabase/functions/get-user-scan-history', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${(await supabase.auth.getSession()).data.session?.access_token}`
        },
        body: JSON.stringify({ userId })
      });

      const result = await response.json();
      
      if (result.success && result.history) {
        setScanHistory(result.history);
        setStats(result.stats);
      } else {
        // Fallback: Direkt Supabase sorgusu
        const { data } = await supabase
          .from('qr_scan_history')
          .select(`
            id,
            scanned_at,
            discount_claimed,
            discount_amount,
            discount_code,
            review_given,
            review_rating,
            review_text,
            businesses!inner(
              id,
              business_name,
              business_type,
              address
            )
          `)
          .eq('user_id', userId)
          .order('scanned_at', { ascending: false });

        if (data) {
          setScanHistory(data);
          
          // İstatistikleri hesapla
          const totalScans = data.length;
          const discountsClaimed = data.filter(item => item.discount_claimed).length;
          const reviewsGiven = data.filter(item => item.review_given).length;
          const totalSavings = data.reduce((sum, item) => sum + (item.discount_amount || 0), 0);
          
          setStats({ totalScans, discountsClaimed, reviewsGiven, totalSavings });
        }
      }
    } catch (error) {
      console.error('Tarama geçmişi yükleme hatası:', error);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return new Intl.DateTimeFormat('tr-TR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  const getBusinessTypeIcon = (type: string) => {
    const iconMap: { [key: string]: string } = {
      'restaurant': 'ri-restaurant-line',
      'hotel': 'ri-hotel-line',
      'attraction': 'ri-map-pin-line',
      'service': 'ri-service-line',
      'healthcare': 'ri-heart-line',
      'real-estate': 'ri-building-line'
    };
    return iconMap[type] || 'ri-store-line';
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
            <Link href="/profile" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-arrow-left-line text-xl text-gray-700"></i>
            </Link>
            <h1 className="text-lg font-semibold text-gray-800">QR Tarama Geçmişi</h1>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-16 pb-20">
        {/* Stats Cards */}
        <div className="px-4 mb-6">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <i className="ri-qr-scan-line text-blue-600"></i>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-800">{stats.totalScans}</p>
                  <p className="text-sm text-gray-600">Toplam Tarama</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                  <i className="ri-discount-percent-line text-green-600"></i>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-800">{stats.discountsClaimed}</p>
                  <p className="text-sm text-gray-600">İndirim Aldı</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-orange-100 rounded-full flex items-center justify-center">
                  <i className="ri-star-line text-orange-600"></i>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-800">{stats.reviewsGiven}</p>
                  <p className="text-sm text-gray-600">Yorum Yaptı</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                  <i className="ri-money-dollar-circle-line text-purple-600"></i>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-800">{stats.totalSavings}₺</p>
                  <p className="text-sm text-gray-600">Toplam Tasarruf</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Scan History List */}
        <div className="px-4">
          {scanHistory.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 text-center shadow-sm">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-qr-scan-line text-2xl text-gray-400"></i>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Henüz QR Kod Taramadınız</h3>
              <p className="text-gray-600 mb-6">QR kod tarayarak işletmeleri keşfedin ve indirimlerden yararlanın!</p>
              <Link 
                href="/scan-qr"
                className="inline-flex items-center gap-2 bg-blue-500 text-white px-6 py-3 rounded-xl font-medium"
              >
                <i className="ri-qr-scan-line"></i>
                QR Kod Tara
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {scanHistory.map((item) => (
                <div key={item.id} className="bg-white rounded-2xl p-4 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                      <i className={`${getBusinessTypeIcon(item.businesses.business_type)} text-white`}></i>
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800 mb-1">
                        {item.businesses.business_name}
                      </h3>
                      <p className="text-sm text-gray-600 mb-2">
                        {item.businesses.address}
                      </p>
                      <p className="text-xs text-gray-500 mb-3">
                        {formatDate(item.scanned_at)}
                      </p>
                      
                      {/* Status Badges */}
                      <div className="flex flex-wrap gap-2">
                        {item.discount_claimed && (
                          <div className="flex items-center gap-1 bg-green-50 text-green-700 px-2 py-1 rounded-full text-xs">
                            <i className="ri-discount-percent-line"></i>
                            <span>İndirim Alındı</span>
                            {item.discount_amount && (
                              <span className="font-semibold">({item.discount_amount}₺)</span>
                            )}
                          </div>
                        )}
                        
                        {item.review_given && (
                          <div className="flex items-center gap-1 bg-orange-50 text-orange-700 px-2 py-1 rounded-full text-xs">
                            <i className="ri-star-fill"></i>
                            <span>{item.review_rating}/5</span>
                          </div>
                        )}
                        
                        {item.discount_code && (
                          <div className="flex items-center gap-1 bg-blue-50 text-blue-700 px-2 py-1 rounded-full text-xs">
                            <i className="ri-coupon-line"></i>
                            <span>{item.discount_code}</span>
                          </div>
                        )}
                      </div>
                      
                      {/* Review Text */}
                      {item.review_text && (
                        <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                          <p className="text-sm text-gray-700">"{item.review_text}"</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200">
        <div className="grid grid-cols-5">
          <Link href="/" className="flex flex-col items-center justify-center py-2 px-1">
            <div className="w-6 h-6 flex items-center justify-center mb-1">
              <i className="ri-home-line text-gray-400"></i>
            </div>
            <span className="text-xs text-gray-400">Ana Sayfa</span>
          </Link>
          
          <Link href="/explore" className="flex flex-col items-center justify-center py-2 px-1">
            <div className="w-6 h-6 flex items-center justify-center mb-1">
              <i className="ri-compass-line text-gray-400"></i>
            </div>
            <span className="text-xs text-gray-400">Keşfet</span>
          </Link>
          
          <Link href="/scan-qr" className="flex flex-col items-center justify-center py-2 px-1">
            <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center mb-1">
              <i className="ri-qr-scan-line text-white"></i>
            </div>
            <span className="text-xs text-blue-600 font-medium">QR Tara</span>
          </Link>
          
          <Link href="/favorites" className="flex flex-col items-center justify-center py-2 px-1">
            <div className="w-6 h-6 flex items-center justify-center mb-1">
              <i className="ri-heart-line text-gray-400"></i>
            </div>
            <span className="text-xs text-gray-400">Favoriler</span>
          </Link>
          
          <Link href="/profile" className="flex flex-col items-center justify-center py-2 px-1">
            <div className="w-6 h-6 flex items-center justify-center mb-1">
              <i className="ri-user-line text-gray-400"></i>
            </div>
            <span className="text-xs text-gray-400">Profil</span>
          </Link>
        </div>
      </div>
    </div>
  );
}