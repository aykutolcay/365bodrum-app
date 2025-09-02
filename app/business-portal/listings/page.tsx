
'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function BusinessListingsPage() {
  const [user, setUser] = useState<any>(null);
  const [business, setBusiness] = useState<any>(null);
  const [listings, setListings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [activeCount, setActiveCount] = useState(0);
  const [canAddMore, setCanAddMore] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    property_type: 'apartment',
    listing_type: 'sale',
    price: '',
    location: '',
    bedrooms: 0,
    bathrooms: 0,
    area_sqm: '',
    features: [] as string[]
  });

  useEffect(() => {
    checkUser();
  }, []);

  const checkUser = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        window.location.href = '/auth/login';
        return;
      }
      setUser(user);
      await loadBusinessData(user.id);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadBusinessData = async (userId: string) => {
    try {
      // Get business
      const { data: businessData, error: businessError } = await supabase
        .from('businesses')
        .select('*')
        .eq('owner_id', userId)
        .eq('business_type', 'real-estate')
        .single();

      if (businessError || !businessData) {
        alert('Emlak işletmeniz bulunamadı');
        return;
      }

      setBusiness(businessData);
      await loadListings(businessData.id);
    } catch (error) {
      console.error('Error loading business:', error);
    }
  };

  const loadListings = async (businessId: number) => {
    try {
      const response = await fetch('/api/functions/manage-real-estate-listings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${(await supabase.auth.getSession()).data.session?.access_token}`
        },
        body: JSON.stringify({
          action: 'get_business_listings',
          businessId: businessId
        })
      });

      const result = await response.json();
      if (result.success) {
        setListings(result.listings);
        setActiveCount(result.activeCount);
        setCanAddMore(result.canAddMore);
      }
    } catch (error) {
      console.error('Error loading listings:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!business) return;

    try {
      const response = await fetch('/api/functions/manage-real-estate-listings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${(await supabase.auth.getSession()).data.session?.access_token}`
        },
        body: JSON.stringify({
          action: 'create_listing',
          businessId: business.id,
          listingData: {
            ...formData,
            price: parseFloat(formData.price),
            area_sqm: parseInt(formData.area_sqm)
          }
        })
      });

      const result = await response.json();
      if (result.success) {
        alert(result.message);
        setShowCreateModal(false);
        await loadListings(business.id);
        // Reset form
        setFormData({
          title: '',
          description: '',
          property_type: 'apartment',
          listing_type: 'sale',
          price: '',
          location: '',
          bedrooms: 0,
          bathrooms: 0,
          area_sqm: '',
          features: []
        });
      } else {
        if (result.contactRequired) {
          alert(result.error + ' İletişim: welcometobodruminfo@gmail.com');
        } else {
          alert(result.error);
        }
      }
    } catch (error) {
      console.error('Error creating listing:', error);
      alert('İlan oluşturulurken hata oluştu');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const getStatusBadge = (listing: any) => {
    if (listing.is_approved && listing.is_active) {
      return <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full">Yayında</span>;
    } else if (!listing.is_approved) {
      return <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full">Onay Bekliyor</span>;
    } else {
      return <span className="px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full">Reddedildi</span>;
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
            <Link href="/business-portal" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-arrow-left-line text-xl text-gray-700"></i>
            </Link>
            <h1 className="text-lg font-semibold text-gray-800">Emlak İlanlarım</h1>
          </div>
          {canAddMore && business?.license_verified && (
            <button
              onClick={() => setShowCreateModal(true)}
              className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center"
            >
              <i className="ri-add-line text-xl"></i>
            </button>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-16 pb-8 px-4">
        {/* Stats */}
        <div className="bg-white rounded-2xl p-4 mb-6 shadow-sm">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-blue-600">{activeCount}</div>
              <div className="text-xs text-gray-600">Aktif İlan</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-green-600">2</div>
              <div className="text-xs text-gray-600">Ücretsiz Limit</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-orange-600">{listings.length}</div>
              <div className="text-xs text-gray-600">Toplam İlan</div>
            </div>
          </div>
        </div>

        {/* License Status */}
        {business && !business.license_verified && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-2xl p-4 mb-6">
            <div className="flex items-center gap-3">
              <i className="ri-alert-line text-yellow-600"></i>
              <div>
                <h3 className="font-medium text-yellow-800">Yetki Belgesi Onayı Bekleniyor</h3>
                <p className="text-sm text-yellow-700">
                  Emlak yetki belgeniz henüz onaylanmamış. Onaylandıktan sonra ilan ekleyebilirsiniz.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Listings */}
        <div className="space-y-4">
          {listings.length === 0 ? (
            <div className="text-center py-8">
              <i className="ri-home-4-line text-4xl text-gray-300 mb-4"></i>
              <p className="text-gray-500">Henüz ilan eklemediniz</p>
              {canAddMore && business?.license_verified && (
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="mt-4 px-6 py-2 bg-blue-500 text-white rounded-xl"
                >
                  İlk İlanınızı Ekleyin
                </button>
              )}
            </div>
          ) : (
            listings.map(listing => (
              <div key={listing.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <div className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="font-bold text-gray-800">{listing.title}</h3>
                      <p className="text-sm text-gray-600">{listing.location}</p>
                    </div>
                    {getStatusBadge(listing)}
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

                  {listing.bedrooms > 0 && (
                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                      <span>{listing.bedrooms} oda</span>
                      <span>{listing.bathrooms} banyo</span>
                    </div>
                  )}

                  {listing.admin_notes && (
                    <div className="bg-gray-50 p-3 rounded-xl">
                      <p className="text-sm text-gray-700">
                        <strong>Admin Notu:</strong> {listing.admin_notes}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Contact Info for More Listings */}
        {!canAddMore && business?.license_verified && (
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 mt-6">
            <div className="flex items-center gap-3">
              <i className="ri-information-line text-blue-600"></i>
              <div>
                <h3 className="font-medium text-blue-800">Daha Fazla İlan Eklemek İçin</h3>
                <p className="text-sm text-blue-700">
                  Ücretsiz ilan limitiniz dolmuş. Daha fazla ilan için iletişime geçin:
                </p>
                <p className="text-sm font-medium text-blue-800 mt-1">
                  welcometobodruminfo@gmail.com
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Create Listing Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            <div className="p-4 border-b">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold">Yeni İlan Ekle</h2>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="w-8 h-8 flex items-center justify-center text-gray-500"
                >
                  <i className="ri-close-line text-xl"></i>
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">İlan Başlığı *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Emlak Tipi *</label>
                  <select
                    name="property_type"
                    value={formData.property_type}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="apartment">Apartman</option>
                    <option value="villa">Villa</option>
                    <option value="land">Arsa</option>
                    <option value="commercial">Ticari</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">İlan Tipi *</label>
                  <select
                    name="listing_type"
                    value={formData.listing_type}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="sale">Satılık</option>
                    <option value="rent">Kiralık</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Fiyat (₺) *</label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Konum *</label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Örn: Yalıkavak"
                  required
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Oda Sayısı</label>
                  <input
                    type="number"
                    name="bedrooms"
                    value={formData.bedrooms}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    min="0"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Banyo</label>
                  <input
                    type="number"
                    name="bathrooms"
                    value={formData.bathrooms}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    min="0"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Alan (m²) *</label>
                  <input
                    type="number"
                    name="area_sqm"
                    value={formData.area_sqm}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Açıklama</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 h-20 resize-none"
                  maxLength={500}
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-500 text-white font-semibold py-3 rounded-xl"
              >
                İlan Oluştur
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
