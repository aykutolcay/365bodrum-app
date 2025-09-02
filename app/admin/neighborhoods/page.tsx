'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function AdminNeighborhoodsPage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [neighborhoods, setNeighborhoods] = useState<any[]>([]);
  const [stats, setStats] = useState<any>({});
  const [selectedNeighborhood, setSelectedNeighborhood] = useState<any>(null);
  const [adminNotes, setAdminNotes] = useState('');

  useEffect(() => {
    checkAdmin();
  }, []);

  useEffect(() => {
    if (user) {
      loadNeighborhoods();
      loadStats();
    }
  }, [user]);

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

  const loadNeighborhoods = async () => {
    try {
      const response = await fetch('/api/functions/admin-neighborhood-approval', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${(await supabase.auth.getSession()).data.session?.access_token}`
        },
        body: JSON.stringify({
          action: 'get_pending_neighborhoods'
        })
      });

      const result = await response.json();
      if (result.success) {
        setNeighborhoods(result.neighborhoods);
      }
    } catch (error) {
      console.error('Error loading neighborhoods:', error);
    }
  };

  const loadStats = async () => {
    try {
      const response = await fetch('/api/functions/admin-neighborhood-approval', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${(await supabase.auth.getSession()).data.session?.access_token}`
        },
        body: JSON.stringify({
          action: 'get_neighborhood_stats'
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

  const handleApproval = async (neighborhoodId: number, approved: boolean) => {
    try {
      const response = await fetch('/api/functions/admin-neighborhood-approval', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${(await supabase.auth.getSession()).data.session?.access_token}`
        },
        body: JSON.stringify({
          action: 'approve_neighborhood',
          neighborhoodId: neighborhoodId,
          approved: approved,
          adminNotes: adminNotes
        })
      });

      const result = await response.json();
      if (result.success) {
        alert(result.message);
        setSelectedNeighborhood(null);
        setAdminNotes('');
        await loadNeighborhoods();
        await loadStats();
      } else {
        alert(result.error);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('İşlem sırasında hata oluştu');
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
            <Link href="/admin" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-arrow-left-line text-xl text-gray-700"></i>
            </Link>
            <h1 className="text-lg font-semibold text-gray-800">Mahalle Yönetimi</h1>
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
            <div className="text-2xl font-bold text-teal-600">{stats.total || 0}</div>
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

        {/* Info Card */}
        <div className="bg-teal-50 border border-teal-200 rounded-2xl p-4 mb-6">
          <div className="flex items-center gap-3">
            <i className="ri-information-line text-teal-600"></i>
            <div>
              <h3 className="font-medium text-teal-800">Mahalle Önerileri</h3>
              <p className="text-sm text-teal-700 mt-1">
                Kullanıcılar tarafından önerilen yeni mahalleler ve güncellemeler burada listelenir.
              </p>
            </div>
          </div>
        </div>

        {/* Pending Neighborhoods */}
        <div className="space-y-4">
          {neighborhoods.length === 0 ? (
            <div className="text-center py-8">
              <i className="ri-check-line text-4xl text-gray-300 mb-4"></i>
              <p className="text-gray-500">Bekleyen mahalle önerisi yok</p>
            </div>
          ) : (
            neighborhoods.map(neighborhood => (
              <div key={neighborhood.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <div className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-bold text-gray-800">{neighborhood.name}</h3>
                      <p className="text-sm text-gray-600">{neighborhood.type}</p>
                    </div>
                    <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full">
                      Bekliyor
                    </span>
                  </div>
                  
                  <div className="space-y-2 mb-4 text-sm">
                    <div className="flex items-start gap-2">
                      <i className="ri-information-line text-gray-400 mt-0.5"></i>
                      <span className="text-gray-600">{neighborhood.description}</span>
                    </div>
                    {neighborhood.population && (
                      <div className="flex items-center gap-2">
                        <i className="ri-group-line text-gray-400"></i>
                        <span className="text-gray-600">Nüfus: {neighborhood.population}</span>
                      </div>
                    )}
                    {neighborhood.features && neighborhood.features.length > 0 && (
                      <div className="flex items-start gap-2">
                        <i className="ri-star-line text-gray-400 mt-0.5"></i>
                        <div className="flex flex-wrap gap-1">
                          {neighborhood.features.map((feature, index) => (
                            <span key={index} className="px-2 py-1 bg-gray-100 text-xs text-gray-600 rounded-full">
                              {feature}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                    {neighborhood.attractions && neighborhood.attractions.length > 0 && (
                      <div className="flex items-start gap-2">
                        <i className="ri-camera-line text-gray-400 mt-0.5"></i>
                        <span className="text-gray-600">
                          Önemli yerler: {neighborhood.attractions.join(', ')}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                    <div className="text-xs text-gray-500">
                      Öneri: {new Date(neighborhood.created_at).toLocaleDateString('tr-TR')}
                    </div>
                    <button
                      onClick={() => setSelectedNeighborhood(neighborhood)}
                      className="px-4 py-2 bg-teal-500 text-white text-sm font-medium rounded-lg"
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

      {/* Neighborhood Review Modal */}
      {selectedNeighborhood && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-4 border-b">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">Mahalle İnceleme</h2>
                <button
                  onClick={() => setSelectedNeighborhood(null)}
                  className="w-8 h-8 flex items-center justify-center text-gray-500"
                >
                  <i className="ri-close-line text-xl"></i>
                </button>
              </div>
            </div>

            <div className="p-4 space-y-4">
              <div>
                <h3 className="font-bold text-lg text-gray-800">{selectedNeighborhood.name}</h3>
                <p className="text-gray-600">{selectedNeighborhood.type}</p>
              </div>

              <div className="space-y-3 text-sm">
                <div>
                  <span className="font-medium text-gray-700">Açıklama:</span>
                  <p className="text-gray-600">{selectedNeighborhood.description}</p>
                </div>
                
                {selectedNeighborhood.population && (
                  <div>
                    <span className="font-medium text-gray-700">Nüfus:</span>
                    <p className="text-gray-600">{selectedNeighborhood.population}</p>
                  </div>
                )}

                {selectedNeighborhood.features && selectedNeighborhood.features.length > 0 && (
                  <div>
                    <span className="font-medium text-gray-700">Özellikler:</span>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {selectedNeighborhood.features.map((feature, index) => (
                        <span key={index} className="px-2 py-1 bg-teal-100 text-teal-700 text-xs rounded-full">
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {selectedNeighborhood.attractions && selectedNeighborhood.attractions.length > 0 && (
                  <div>
                    <span className="font-medium text-gray-700">Turistik Yerler:</span>
                    <p className="text-gray-600">{selectedNeighborhood.attractions.join(', ')}</p>
                  </div>
                )}

                {selectedNeighborhood.suggested_by && (
                  <div>
                    <span className="font-medium text-gray-700">Öneren Kullanıcı:</span>
                    <p className="text-gray-600">{selectedNeighborhood.suggested_by}</p>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Admin Notları</label>
                <textarea
                  value={adminNotes}
                  onChange={(e) => setAdminNotes(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 h-20 resize-none text-sm"
                  placeholder="Red durumunda sebep belirtin..."
                ></textarea>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => handleApproval(selectedNeighborhood.id, false)}
                  className="flex-1 bg-red-500 text-white font-semibold py-3 rounded-xl"
                >
                  Reddet
                </button>
                <button
                  onClick={() => handleApproval(selectedNeighborhood.id, true)}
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