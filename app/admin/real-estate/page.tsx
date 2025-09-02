
'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function AdminRealEstatePage() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('listings');
  const [pendingListings, setPendingListings] = useState<any[]>([]);
  const [pendingLicenses, setPendingLicenses] = useState<any[]>([]);
  const [selectedItem, setSelectedItem] = useState<any>(null);

  useEffect(() => {
    checkAdmin();
  }, []);

  const checkAdmin = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user || user.email !== 'welcometobodruminfo@gmail.com') {
        alert('Bu sayfaya erişim yetkiniz yok');
        window.location.href = '/';
        return;
      }
      setUser(user);
      await loadData();
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadData = async () => {
    try {
      // Load pending listings
      const listingsResponse = await fetch('/api/functions/admin-real-estate-approval', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${(await supabase.auth.getSession()).data.session?.access_token}`
        },
        body: JSON.stringify({ action: 'get_pending_listings' })
      });

      const listingsResult = await listingsResponse.json();
      if (listingsResult.success) {
        setPendingListings(listingsResult.listings);
      }

      // Load pending licenses
      const licensesResponse = await fetch('/api/functions/admin-real-estate-approval', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${(await supabase.auth.getSession()).data.session?.access_token}`
        },
        body: JSON.stringify({ action: 'get_pending_licenses' })
      });

      const licensesResult = await licensesResponse.json();
      if (licensesResult.success) {
        setPendingLicenses(licensesResult.businesses);
      }
    } catch (error) {
      console.error('Error loading data:', error);
    }
  };

  const handleListingApproval = async (listingId: number, approved: boolean, adminNotes?: string) => {
    try {
      const response = await fetch('/api/functions/admin-real-estate-approval', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${(await supabase.auth.getSession()).data.session?.access_token}`
        },
        body: JSON.stringify({
          action: 'approve_listing',
          listingId,
          approved,
          adminNotes
        })
      });

      const result = await response.json();
      if (result.success) {
        alert(result.message);
        await loadData();
        setSelectedItem(null);
      } else {
        alert(result.error);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('İşlem sırasında hata oluştu');
    }
  };

  const handleLicenseVerification = async (businessId: number, approved: boolean) => {
    try {
      const response = await fetch('/api/functions/admin-real-estate-approval', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${(await supabase.auth.getSession()).data.session?.access_token}`
        },
        body: JSON.stringify({
          action: 'verify_license',
          businessId,
          approved
        })
      });

      const result = await response.json();
      if (result.success) {
        alert(result.message);
        await loadData();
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
            <h1 className="text-lg font-semibold text-gray-800">Emlak Yönetimi</h1>
          </div>
        </div>
      </nav>

      {/* Tabs */}
      <div className="pt-16 px-4">
        <div className="flex bg-gray-100 rounded-xl p-1 mb-6">
          <button
            onClick={() => setActiveTab('listings')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'listings'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-600'
            }`}
          >
            İlan Onayları ({pendingListings.length})
          </button>
          <button
            onClick={() => setActiveTab('licenses')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
              activeTab === 'licenses'
                ? 'bg-white text-blue-600 shadow-sm'
                : 'text-gray-600'
            }`}
          >
            Yetki Belgeleri ({pendingLicenses.length})
          </button>
        </div>

        {/* Pending Listings */}
        {activeTab === 'listings' && (
          <div className="space-y-4 pb-8">
            {pendingListings.length === 0 ? (
              <div className="text-center py-8">
                <i className="ri-check-line text-4xl text-green-500 mb-4"></i>
                <p className="text-gray-500">Onay bekleyen ilan yok</p>
              </div>
            ) : (
              pendingListings.map(listing => (
                <div key={listing.id} className="bg-white rounded-2xl shadow-sm p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-bold text-gray-800">{listing.title}</h3>
                      <p className="text-sm text-gray-600">{listing.location}</p>
                      <p className="text-xs text-gray-500">
                        İşletme: {listing.businesses?.business_name}
                      </p>
                    </div>
                    <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full">
                      Onay Bekliyor
                    </span>
                  </div>

                  <div className="grid grid-cols-3 gap-4 mb-3 text-sm">
                    <div>
                      <span className="text-gray-500">Fiyat:</span>
                      <div className="font-medium">₺{listing.price.toLocaleString()}</div>
                    </div>
                    <div>
                      <span className="text-gray-500">Alan:</span>
                      <div className="font-medium">{listing.area_sqm} m²</div>
                    </div>
                    <div>
                      <span className="text-gray-500">Tip:</span>
                      <div className="font-medium">
                        {listing.listing_type === 'sale' ? 'Satılık' : 'Kiralık'}
                      </div>
                    </div>
                  </div>

                  {listing.description && (
                    <p className="text-sm text-gray-600 mb-3">{listing.description}</p>
                  )}

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleListingApproval(listing.id, true)}
                      className="flex-1 bg-green-500 text-white text-sm font-medium py-2 rounded-xl"
                    >
                      Onayla
                    </button>
                    <button
                      onClick={() => setSelectedItem(listing)}
                      className="flex-1 bg-red-500 text-white text-sm font-medium py-2 rounded-xl"
                    >
                      Reddet
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Pending Licenses */}
        {activeTab === 'licenses' && (
          <div className="space-y-4 pb-8">
            {pendingLicenses.length === 0 ? (
              <div className="text-center py-8">
                <i className="ri-check-line text-4xl text-green-500 mb-4"></i>
                <p className="text-gray-500">Onay bekleyen yetki belgesi yok</p>
              </div>
            ) : (
              pendingLicenses.map(business => (
                <div key={business.id} className="bg-white rounded-2xl shadow-sm p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-bold text-gray-800">{business.business_name}</h3>
                      <p className="text-sm text-gray-600">{business.address}</p>
                    </div>
                    <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full">
                      Belge Onayı
                    </span>
                  </div>

                  <div className="space-y-2 mb-4 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Yetki Belgesi:</span>
                      <span className="font-medium">{business.real_estate_license}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Telefon:</span>
                      <span className="font-medium">{business.phone}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">E-posta:</span>
                      <span className="font-medium">{business.email}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleLicenseVerification(business.id, true)}
                      className="flex-1 bg-green-500 text-white text-sm font-medium py-2 rounded-xl"
                    >
                      Belgeyi Onayla
                    </button>
                    <button
                      onClick={() => handleLicenseVerification(business.id, false)}
                      className="flex-1 bg-red-500 text-white text-sm font-medium py-2 rounded-xl"
                    >
                      Belgeyi Reddet
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Reject Modal */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full">
            <div className="p-4 border-b">
              <h2 className="text-lg font-bold">İlan Reddetme</h2>
            </div>
            
            <div className="p-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Reddetme Sebebi
              </label>
              <textarea
                className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 h-20 resize-none"
                placeholder="İlanın neden reddedildiğini açıklayın..."
                id="adminNotes"
              ></textarea>
            </div>

            <div className="p-4 border-t flex gap-2">
              <button
                onClick={() => setSelectedItem(null)}
                className="flex-1 py-2 text-gray-600 font-medium"
              >
                İptal
              </button>
              <button
                onClick={() => {
                  const adminNotes = (document.getElementById('adminNotes') as HTMLTextAreaElement).value;
                  handleListingApproval(selectedItem.id, false, adminNotes);
                }}
                className="flex-1 bg-red-500 text-white font-medium py-2 rounded-xl"
              >
                Reddet
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
