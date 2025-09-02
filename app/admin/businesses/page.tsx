'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function AdminBusinessesPage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [businesses, setBusinesses] = useState<any[]>([]);
  const [stats, setStats] = useState<any>({});
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedBusiness, setSelectedBusiness] = useState<any>(null);
  const [adminNotes, setAdminNotes] = useState('');

  useEffect(() => {
    checkAdmin();
  }, []);

  useEffect(() => {
    if (user) {
      loadBusinesses();
      loadStats();
    }
  }, [user, selectedCategory]);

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

  const loadBusinesses = async () => {
    try {
      const response = await fetch('/api/functions/admin-business-approval', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${(await supabase.auth.getSession()).data.session?.access_token}`
        },
        body: JSON.stringify({
          action: 'get_pending_businesses',
          category: selectedCategory
        })
      });

      const result = await response.json();
      if (result.success) {
        setBusinesses(result.businesses);
      }
    } catch (error) {
      console.error('Error loading businesses:', error);
    }
  };

  const loadStats = async () => {
    try {
      const response = await fetch('/api/functions/admin-business-approval', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${(await supabase.auth.getSession()).data.session?.access_token}`
        },
        body: JSON.stringify({
          action: 'get_business_stats'
        })
      });

      const result = await response.json();
      if (result.success) {
        setStats(result.stats);
      }
    } catch (error) {
      console.error('Error loading stats:', error);
    }
  };

  const handleApproval = async (businessId: number, approved: boolean) => {
    try {
      const response = await fetch('/api/functions/admin-business-approval', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${(await supabase.auth.getSession()).data.session?.access_token}`
        },
        body: JSON.stringify({
          action: 'approve_business',
          businessId: businessId,
          approved: approved,
          adminNotes: adminNotes
        })
      });

      const result = await response.json();
      if (result.success) {
        alert(result.message);
        setSelectedBusiness(null);
        setAdminNotes('');
        await loadBusinesses();
        await loadStats();
      } else {
        alert(result.error);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('İşlem sırasında hata oluştu');
    }
  };

  const categories = [
    { id: 'all', name: 'Tümü', icon: 'ri-building-line' },
    { id: 'restaurant', name: 'Restoran', icon: 'ri-restaurant-line' },
    { id: 'hotel', name: 'Otel', icon: 'ri-hotel-line' },
    { id: 'attraction', name: 'Turistik', icon: 'ri-camera-line' },
    { id: 'service', name: 'Hizmet', icon: 'ri-service-line' },
    { id: 'healthcare', name: 'Sağlık', icon: 'ri-hospital-line' },
    { id: 'real-estate', name: 'Emlak', icon: 'ri-home-4-line' },
    { id: 'other', name: 'Diğer', icon: 'ri-more-line' }
  ];

  const getBusinessTypeText = (type: string) => {
    const category = categories.find(cat => cat.id === type);
    return category ? category.name : type;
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
            <Link href="/admin" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-arrow-left-line text-xl text-gray-700"></i>
            </Link>
            <h1 className="text-lg font-semibold text-gray-800">İşletme Onayları</h1>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full">
              {stats.pending || 0} bekliyor
            </span>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-16 pb-8 px-4">
        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-white rounded-2xl p-4 text-center shadow-sm">
            <div className="text-2xl font-bold text-blue-600">{stats.total || 0}</div>
            <div className="text-xs text-gray-600">Toplam</div>
          </div>
          <div className="bg-white rounded-2xl p-4 text-center shadow-sm">
            <div className="text-2xl font-bold text-orange-600">{stats.pending || 0}</div>
            <div className="text-xs text-gray-600">Bekliyor</div>
          </div>
          <div className="bg-white rounded-2xl p-4 text-center shadow-sm">
            <div className="text-2xl font-bold text-green-600">{stats.approved || 0}</div>
            <div className="text-xs text-gray-600">Onaylı</div>
          </div>
        </div>

        {/* Category Filter */}
        <div className="mb-6">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-full whitespace-nowrap text-sm transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-blue-500 text-white'
                    : 'bg-white text-gray-600 border border-gray-200'
                }`}
              >
                <i className={category.icon}></i>
                <span>{category.name}</span>
                {stats.byCategory && stats.byCategory[category.id] && (
                  <span className="ml-1 px-1.5 py-0.5 bg-white/20 rounded-full text-xs">
                    {stats.byCategory[category.id].pending}
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Pending Businesses */}
        <div className="space-y-4">
          {businesses.length === 0 ? (
            <div className="text-center py-8">
              <i className="ri-check-line text-4xl text-gray-300 mb-4"></i>
              <p className="text-gray-500">Bu kategoride bekleyen işletme yok</p>
            </div>
          ) : (
            businesses.map(business => (
              <div key={business.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <div className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-bold text-gray-800">{business.business_name}</h3>
                      <p className="text-sm text-gray-600">{getBusinessTypeText(business.business_type)}</p>
                    </div>
                    <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full">
                      Bekliyor
                    </span>
                  </div>
                  
                  <div className="space-y-2 mb-4 text-sm">
                    <div className="flex items-center gap-2">
                      <i className="ri-phone-line text-gray-400"></i>
                      <span className="text-gray-600">{business.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <i className="ri-mail-line text-gray-400"></i>
                      <span className="text-gray-600">{business.email}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <i className="ri-map-pin-line text-gray-400 mt-0.5"></i>
                      <span className="text-gray-600">{business.address}</span>
                    </div>
                    {business.description && (
                      <div className="flex items-start gap-2">
                        <i className="ri-information-line text-gray-400 mt-0.5"></i>
                        <span className="text-gray-600">{business.description}</span>
                      </div>
                    )}
                    {business.real_estate_license && (
                      <div className="flex items-center gap-2">
                        <i className="ri-award-line text-gray-400"></i>
                        <span className="text-gray-600">Yetki Belgesi: {business.real_estate_license}</span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <div className="text-xs text-gray-500">
                      Kayıt: {new Date(business.created_at).toLocaleDateString('tr-TR')}
                    </div>
                    <button
                      onClick={() => setSelectedBusiness(business)}
                      className="px-4 py-2 bg-blue-500 text-white text-sm font-medium rounded-lg"
                    >
                      İncele
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Business Review Modal */}
      {selectedBusiness && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-4 border-b">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">İşletme İnceleme</h2>
                <button
                  onClick={() => setSelectedBusiness(null)}
                  className="w-8 h-8 flex items-center justify-center text-gray-500"
                >
                  <i className="ri-close-line text-xl"></i>
                </button>
              </div>
            </div>

            <div className="p-4 space-y-4">
              <div>
                <h3 className="font-bold text-lg text-gray-800">{selectedBusiness.business_name}</h3>
                <p className="text-gray-600">{getBusinessTypeText(selectedBusiness.business_type)}</p>
              </div>

              <div className="space-y-3 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Telefon:</span>
                  <p className="text-gray-600">{selectedBusiness.phone}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">E-posta:</span>
                  <p className="text-gray-600">{selectedBusiness.email}</p>
                </div>
                <div>
                  <span className="font-medium text-gray-700">Adres:</span>
                  <p className="text-gray-600">{selectedBusiness.address}</p>
                </div>
                {selectedBusiness.description && (
                  <div>
                    <span className="font-medium text-gray-700">Açıklama:</span>
                    <p className="text-gray-600">{selectedBusiness.description}</p>
                  </div>
                )}
                {selectedBusiness.website && (
                  <div>
                    <span className="font-medium text-gray-700">Website:</span>
                    <p className="text-gray-600">{selectedBusiness.website}</p>
                  </div>
                )}
                {selectedBusiness.real_estate_license && (
                  <div>
                    <span className="font-medium text-gray-700">Emlak Yetki Belgesi:</span>
                    <p className="text-gray-600">{selectedBusiness.real_estate_license}</p>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Admin Notları</label>
                <textarea
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 h-20 resize-none text-sm"
                  placeholder="Red durumunda sebep belirtin..."
                ></textarea>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => handleApproval(selectedBusiness.id, false)}
                  className="flex-1 bg-red-500 text-white font-semibold py-3 rounded-xl"
                >
                  Reddet
                </button>
                <button
                  onClick={() => handleApproval(selectedBusiness.id, true)}
                  className="flex-1 bg-green-500 text-white font-semibold py-3 rounded-xl"
                >
                  Onayla
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}