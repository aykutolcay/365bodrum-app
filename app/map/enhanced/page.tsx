'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function EnhancedMapPage() {
  const [user, setUser] = useState<any>(null);
  const [businesses, setBusinesses] = useState<any[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedBusiness, setSelectedBusiness] = useState<any>(null);
  const [userLocation, setUserLocation] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkUser();
    loadBusinesses();
    getUserLocation();
  }, []);

  const checkUser = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
    } catch (error) {
      console.error('Kullanıcı kontrol hatası:', error);
    }
  };

  const loadBusinesses = async () => {
    try {
      // Mock data - gerçek implementasyonda Supabase'den gelecek
      const mockBusinesses = [
        {
          id: '1',
          business_name: 'Bodrum Kalesi',
          business_type: 'Tarih',
          address: 'Çarşı, Kale Cd., 48400 Bodrum/Muğla',
          rating: 4.8,
          review_count: 2456,
          latitude: 37.0330,
          longitude: 27.4310,
          distance: '0.5 km',
          is_open: true,
          opening_hours: '09:00 - 18:00'
        },
        {
          id: '2',
          business_name: 'Marina Restaurant',
          business_type: 'Restoran',
          address: 'Neyzen Tevfik Cd. No:5, 48400 Bodrum/Muğla',
          rating: 4.6,
          review_count: 1234,
          latitude: 37.0320,
          longitude: 27.4290,
          distance: '0.3 km',
          is_open: true,
          opening_hours: '12:00 - 24:00'
        },
        {
          id: '3',
          business_name: 'Gümbet Plajı',
          business_type: 'Plaj',
          address: 'Gümbet, 48400 Bodrum/Muğla',
          rating: 4.4,
          review_count: 1876,
          latitude: 37.0280,
          longitude: 27.4150,
          distance: '2.1 km',
          is_open: true,
          opening_hours: '24 Saat'
        },
        {
          id: '4',
          business_name: 'Musto Bistro',
          business_type: 'Kafe',
          address: 'Çarşı, Dr. Alim Bey Cd., 48400 Bodrum/Muğla',
          rating: 4.7,
          review_count: 987,
          latitude: 37.0340,
          longitude: 27.4300,
          distance: '0.2 km',
          is_open: false,
          opening_hours: '08:00 - 23:00'
        }
      ];
      setBusinesses(mockBusinesses);
    } catch (error) {
      console.error('İşletmeler yüklenemedi:', error);
    } finally {
      setLoading(false);
    }
  };

  const getUserLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude
          });
        },
        (error) => {
          console.error('Konum alınamadı:', error);
          // Bodrum merkez koordinatları varsayılan olarak
          setUserLocation({
            latitude: 37.0340,
            longitude: 27.4305
          });
        }
      );
    }
  };

  const categories = [
    { id: 'all', name: 'Tümü', icon: 'ri-apps-line', count: businesses.length },
    { id: 'Restoran', name: 'Restoran', icon: 'ri-restaurant-line', count: businesses.filter(b => b.business_type === 'Restoran').length },
    { id: 'Kafe', name: 'Kafe', icon: 'ri-cup-line', count: businesses.filter(b => b.business_type === 'Kafe').length },
    { id: 'Plaj', name: 'Plaj', icon: 'ri-sun-line', count: businesses.filter(b => b.business_type === 'Plaj').length },
    { id: 'Tarih', name: 'Tarih', icon: 'ri-ancient-gate-line', count: businesses.filter(b => b.business_type === 'Tarih').length }
  ];

  const filteredBusinesses = selectedCategory === 'all' 
    ? businesses 
    : businesses.filter(b => b.business_type === selectedCategory);

  const getBusinessIcon = (type: string) => {
    switch (type) {
      case 'Restoran': return 'ri-restaurant-fill';
      case 'Kafe': return 'ri-cup-fill';
      case 'Plaj': return 'ri-sun-fill';
      case 'Tarih': return 'ri-ancient-gate-fill';
      default: return 'ri-map-pin-fill';
    }
  };

  const getBusinessColor = (type: string) => {
    switch (type) {
      case 'Restoran': return 'bg-red-500';
      case 'Kafe': return 'bg-amber-500';
      case 'Plaj': return 'bg-blue-500';
      case 'Tarih': return 'bg-purple-500';
      default: return 'bg-gray-500';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Harita yükleniyor...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/map" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-arrow-left-line text-xl text-gray-700"></i>
            </Link>
            <h1 className="text-lg font-semibold text-gray-800">Gelişmiş Harita</h1>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="w-8 h-8 flex items-center justify-center"
            >
              <i className="ri-filter-line text-xl text-gray-600"></i>
            </button>
            <button className="w-8 h-8 flex items-center justify-center">
              <i className="ri-search-line text-xl text-gray-600"></i>
            </button>
          </div>
        </div>
      </nav>

      {/* Category Filters */}
      <div className="pt-16">
        <div className="px-4 py-3">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap ${
                  selectedCategory === category.id
                    ? 'bg-blue-500 text-white'
                    : 'bg-white text-gray-600 border border-gray-200'
                }`}
              >
                <i className={category.icon}></i>
                <span className="text-sm font-medium">{category.name}</span>
                <span className="text-xs bg-black/10 px-2 py-0.5 rounded-full">
                  {category.count}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Map Container */}
      <div className="relative">
        <div className="h-96 bg-gray-200 relative overflow-hidden">
          {/* Google Map Embed */}
          <iframe
            src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d50406.69264583289!2d27.391829!3d37.034072!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14b93c1b1b1b1b1b%3A0x1b1b1b1b1b1b1b1b!2sBodrum%2C%20Mu%C4%9Fla!5e0!3m2!1str!2str!4v1234567890123`}
            className="w-full h-full border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>

          {/* Business Markers Overlay */}
          <div className="absolute inset-0 pointer-events-none">
            {filteredBusinesses.map((business, index) => (
              <div
                key={business.id}
                className="absolute pointer-events-auto"
                style={{
                  left: `${20 + (index % 3) * 30}%`,
                  top: `${30 + (index % 2) * 40}%`
                }}
              >
                <button
                  onClick={() => setSelectedBusiness(business)}
                  className={`w-8 h-8 rounded-full shadow-lg flex items-center justify-center text-white ${getBusinessColor(business.business_type)}`}
                >
                  <i className={getBusinessIcon(business.business_type)} style={{ fontSize: '14px' }}></i>
                </button>
              </div>
            ))}
          </div>

          {/* User Location */}
          {userLocation && (
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none">
              <div className="w-4 h-4 bg-blue-600 rounded-full border-2 border-white shadow-lg">
                <div className="w-8 h-8 bg-blue-600/20 rounded-full absolute -top-2 -left-2 animate-pulse"></div>
              </div>
            </div>
          )}

          {/* Map Controls */}
          <div className="absolute top-4 right-4 flex flex-col gap-2">
            <button className="w-10 h-10 bg-white rounded-lg shadow-lg flex items-center justify-center">
              <i className="ri-navigation-line text-gray-600"></i>
            </button>
            <button className="w-10 h-10 bg-white rounded-lg shadow-lg flex items-center justify-center">
              <i className="ri-zoom-in-line text-gray-600"></i>
            </button>
            <button className="w-10 h-10 bg-white rounded-lg shadow-lg flex items-center justify-center">
              <i className="ri-zoom-out-line text-gray-600"></i>
            </button>
          </div>
        </div>

        {/* Selected Business Card */}
        {selectedBusiness && (
          <div className="absolute bottom-4 left-4 right-4">
            <div className="bg-white rounded-2xl shadow-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-gray-800">{selectedBusiness.business_name}</h3>
                <button
                  onClick={() => setSelectedBusiness(null)}
                  className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center"
                >
                  <i className="ri-close-line text-gray-600 text-sm"></i>
                </button>
              </div>
              
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-6 h-6 rounded-full flex items-center justify-center ${getBusinessColor(selectedBusiness.business_type)}`}>
                  <i className={`${getBusinessIcon(selectedBusiness.business_type)} text-white text-sm`}></i>
                </div>
                <span className="text-sm text-gray-600">{selectedBusiness.business_type}</span>
                <span className="text-sm text-gray-400">•</span>
                <span className="text-sm text-gray-600">{selectedBusiness.distance}</span>
                <div className={`w-2 h-2 rounded-full ${selectedBusiness.is_open ? 'bg-green-500' : 'bg-red-500'}`}></div>
                <span className={`text-sm ${selectedBusiness.is_open ? 'text-green-600' : 'text-red-600'}`}>
                  {selectedBusiness.is_open ? 'Açık' : 'Kapalı'}
                </span>
              </div>
              
              <div className="flex items-center gap-2 mb-3">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <i
                      key={i}
                      className={`ri-star-fill text-xs ${
                        i < Math.floor(selectedBusiness.rating) ? 'text-yellow-400' : 'text-gray-300'
                      }`}
                    ></i>
                  ))}
                </div>
                <span className="text-sm font-medium text-gray-800">{selectedBusiness.rating}</span>
                <span className="text-sm text-gray-600">({selectedBusiness.review_count})</span>
              </div>
              
              <p className="text-sm text-gray-600 mb-3">{selectedBusiness.address}</p>
              
              <div className="flex gap-2">
                <button className="flex-1 bg-blue-500 text-white py-2 rounded-xl font-medium text-sm">
                  Yol Tarifi
                </button>
                <button className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-xl font-medium text-sm">
                  Detayları Gör
                </button>
                <button className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                  <i className="ri-heart-line text-gray-600"></i>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Business List */}
      <div className="px-4 py-4 space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-800">
            Yakındaki Mekanlar ({filteredBusinesses.length})
          </h2>
          <button className="text-sm text-blue-600 font-medium">
            Listele
          </button>
        </div>
        
        <div className="space-y-3">
          {filteredBusinesses.slice(0, 3).map((business) => (
            <div key={business.id} className="bg-white rounded-2xl shadow-sm p-4">
              <div className="flex items-start gap-3">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${getBusinessColor(business.business_type)}`}>
                  <i className={`${getBusinessIcon(business.business_type)} text-white`}></i>
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-semibold text-gray-800">{business.business_name}</h3>
                    <span className="text-sm text-gray-600">{business.distance}</span>
                  </div>
                  
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm text-gray-600">{business.business_type}</span>
                    <div className={`w-2 h-2 rounded-full ${business.is_open ? 'bg-green-500' : 'bg-red-500'}`}></div>
                    <span className={`text-sm ${business.is_open ? 'text-green-600' : 'text-red-600'}`}>
                      {business.is_open ? 'Açık' : 'Kapalı'}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, i) => (
                        <i
                          key={i}
                          className={`ri-star-fill text-xs ${
                            i < Math.floor(business.rating) ? 'text-yellow-400' : 'text-gray-300'
                          }`}
                        ></i>
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">{business.rating} ({business.review_count})</span>
                  </div>
                </div>
                
                <button className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                  <i className="ri-arrow-right-s-line text-gray-600"></i>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Filters Modal */}
      {showFilters && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
          <div className="bg-white w-full rounded-t-3xl p-6 max-h-[70vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-800">Filtreler</h2>
              <button
                onClick={() => setShowFilters(false)}
                className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
              >
                <i className="ri-close-line text-gray-600"></i>
              </button>
            </div>

            <div className="space-y-6">
              <div>
                <h3 className="font-semibold text-gray-800 mb-3">Mesafe</h3>
                <div className="flex gap-2">
                  {['500m', '1km', '2km', '5km'].map((distance) => (
                    <button
                      key={distance}
                      className="px-4 py-2 border border-gray-200 rounded-full text-sm"
                    >
                      {distance}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-gray-800 mb-3">Açık Saatler</h3>
                <div className="space-y-2">
                  <label className="flex items-center gap-3">
                    <div className="w-5 h-5 border-2 border-blue-500 rounded"></div>
                    <span className="text-gray-700">Şu anda açık</span>
                  </label>
                  <label className="flex items-center gap-3">
                    <div className="w-5 h-5 border-2 border-gray-300 rounded"></div>
                    <span className="text-gray-700">24 saat açık</span>
                  </label>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-gray-800 mb-3">Değerlendirme</h3>
                <div className="space-y-2">
                  {[4, 3, 2, 1].map((rating) => (
                    <label key={rating} className="flex items-center gap-3">
                      <div className="w-5 h-5 border-2 border-gray-300 rounded"></div>
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <i
                            key={i}
                            className={`ri-star-fill text-xs ${
                              i < rating ? 'text-yellow-400' : 'text-gray-300'
                            }`}
                          ></i>
                        ))}
                        <span className="text-gray-700 ml-1">{rating}+ yıldız</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex gap-3 mt-8">
              <button className="flex-1 py-3 border border-gray-200 rounded-xl font-medium text-gray-700">
                Temizle
              </button>
              <button className="flex-1 py-3 bg-blue-500 text-white rounded-xl font-medium">
                Uygula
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
            <span className="text-xs mt-1">Ana Sayfa</span>
          </Link>
          <Link href="/explore" className="flex flex-col items-center py-2 text-gray-500">
            <i className="ri-compass-line text-xl"></i>
            <span className="text-xs mt-1">Keşfet</span>
          </Link>
          <Link href="/map" className="flex flex-col items-center py-2 text-blue-600">
            <i className="ri-map-fill text-xl"></i>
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