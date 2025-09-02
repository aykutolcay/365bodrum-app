
'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function RealEstatePage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedType, setSelectedType] = useState('sale');
  const [realEstateAgents, setRealEstateAgents] = useState<any[]>([]);
  const [featuredProperties, setFeaturedProperties] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRealEstateData();
  }, []);

  const loadRealEstateData = async () => {
    try {
      // Load real estate businesses
      const { data: businesses, error: businessError } = await supabase
        .from('businesses')
        .select('*')
        .eq('business_type', 'real-estate')
        .eq('is_verified', true)
        .eq('license_verified', true)
        .eq('is_active', true);

      if (businessError) throw businessError;

      // Load active real estate listings
      const { data: listings, error: listingsError } = await supabase
        .from('real_estate_listings')
        .select(`
          *,
          businesses(business_name, phone)
        `)
        .eq('is_approved', true)
        .eq('is_active', true)
        .order('created_at', { ascending: false })
        .limit(20);

      if (listingsError) throw listingsError;

      // Transform businesses to agents format
      const agents = businesses?.map(business => ({
        id: business.id,
        name: business.business_name,
        specialization: business.description || 'Emlak Danışmanlığı',
        experience: '5+ yıl',
        rating: 4.5,
        phone: business.phone,
        whatsapp: business.phone,
        address: business.address,
        image: 'Professional real estate office, luxury property consultation, modern real estate agency, property investment services',
        services: ['Satış', 'Kiralama', 'Değerleme', 'Danışmanlık'],
        listings: listings?.filter(l => l.business_id === business.id).length || 0
      })) || [];

      // Transform listings to properties format
      const properties = listings?.map(listing => ({
        id: listing.id,
        title: listing.title,
        type: listing.property_type,
        price: listing.listing_type === 'sale' 
          ? `₺${listing.price.toLocaleString()}` 
          : `₺${listing.price.toLocaleString()}/ay`,
        location: listing.location,
        bedrooms: listing.bedrooms,
        bathrooms: listing.bathrooms,
        area: listing.area_sqm,
        saleType: listing.listing_type,
        image: `Luxury ${listing.property_type} in ${listing.location}, modern architecture, high-end property, real estate photography`,
        agentPhone: listing.businesses?.phone,
        description: listing.description
      })) || [];

      setRealEstateAgents(agents);
      setFeaturedProperties(properties);
    } catch (error) {
      console.error('Error loading real estate data:', error);
    } finally {
      setLoading(false);
    }
  };

  const categories = [
    { id: 'all', name: 'Tümü', icon: 'ri-home-4-line' },
    { id: 'villa', name: 'Villa', icon: 'ri-home-8-line' },
    { id: 'apartment', name: 'Apartman', icon: 'ri-building-line' },
    { id: 'land', name: 'Arsa', icon: 'ri-landscape-line' },
    { id: 'commercial', name: 'Ticari', icon: 'ri-store-line' }
  ];

  const handleCall = (phone) => {
    window.location.href = `tel:${phone}`;
  };

  const handleWhatsApp = (phone, name) => {
    const message = `Merhaba ${name}, emlak danışmanlığı hizmeti almak istiyorum.`;
    const whatsappUrl = `https://wa.me/${phone.replace(/\s+/g, '').replace('+', '')}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const filteredAgents = realEstateAgents;
  const filteredProperties = featuredProperties.filter(property => 
    (selectedCategory === 'all' || property.type === selectedCategory) &&
    property.saleType === selectedType
  );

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
            <h1 className="text-lg font-semibold text-gray-800">Emlak</h1>
          </div>
          <div className="flex items-center gap-4">
            <i className="ri-search-line text-xl text-gray-600"></i>
            <i className="ri-bookmark-line text-xl text-gray-600"></i>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-16 pb-20">
        {/* Sale/Rent Toggle */}
        <div className="px-4 py-4">
          <div className="flex bg-gray-100 rounded-xl p-1">
            <button
              onClick={() => setSelectedType('sale')}
              className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                selectedType === 'sale'
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-gray-600'
              }`}
            >
              Satılık
            </button>
            <button
              onClick={() => setSelectedType('rent')}
              className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
                selectedType === 'rent'
                  ? 'bg-white text-indigo-600 shadow-sm'
                  : 'text-gray-600'
              }`}
            >
              Kiralık
            </button>
          </div>
        </div>

        {/* Category Filter */}
        <div className="px-4 pb-4">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-indigo-500 text-white'
                    : 'bg-white text-gray-600 border border-gray-200'
                }`}
              >
                <i className={category.icon}></i>
                <span className="text-sm font-medium">{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Featured Properties */}
        <div className="px-4 mb-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Öne Çıkan İlanlar</h2>
          <div className="space-y-4">
            {filteredProperties.length === 0 ? (
              <div className="text-center py-8">
                <i className="ri-home-4-line text-4xl text-gray-300 mb-4"></i>
                <p className="text-gray-500">Bu kategoride ilan bulunmuyor</p>
              </div>
            ) : (
              filteredProperties.map(property => (
                <div key={property.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
                  <div className="relative h-48">
                    <img
                      src={`https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28property.image%29%7D&width=375&height=200&seq=property-${property.id}&orientation=landscape`}
                      alt={property.title}
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute top-3 right-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        property.saleType === 'sale' 
                          ? 'bg-green-100 text-green-700' 
                          : 'bg-blue-100 text-blue-700'
                      }`}>
                        {property.saleType === 'sale' ? 'Satılık' : 'Kiralık'}
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg">
                      <span className="text-sm font-bold text-gray-800">{property.price}</span>
                    </div>
                  </div>

                  <div className="p-4">
                    <h3 className="text-lg font-bold text-gray-800 mb-1">{property.title}</h3>
                    <div className="flex items-center gap-1 mb-3">
                      <i className="ri-map-pin-line text-gray-400 text-sm"></i>
                      <span className="text-sm text-gray-600">{property.location}</span>
                    </div>

                    <div className="flex items-center gap-4 mb-3 text-sm text-gray-600">
                      {property.bedrooms > 0 && (
                        <div className="flex items-center gap-1">
                          <i className="ri-hotel-bed-line"></i>
                          <span>{property.bedrooms} oda</span>
                        </div>
                      )}
                      {property.bathrooms > 0 && (
                        <div className="flex items-center gap-1">
                          <i className="ri-drop-line"></i>
                          <span>{property.bathrooms} banyo</span>
                        </div>
                      )}
                      <div className="flex items-center gap-1">
                        <i className="ri-expand-diagonal-line"></i>
                        <span>{property.area} m²</span>
                      </div>
                    </div>

                    {property.description && (
                      <p className="text-sm text-gray-600 mb-3">{property.description}</p>
                    )}

                    {property.agentPhone && (
                      <>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <button 
                              onClick={() => handleWhatsApp(property.agentPhone, 'Emlak Danışmanı')}
                              className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center"
                            >
                              <i className="ri-whatsapp-line text-green-600 text-sm"></i>
                            </button>
                            <button className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                              <i className="ri-message-line text-gray-600 text-sm"></i>
                            </button>
                            <button className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                              <i className="ri-share-line text-gray-600 text-sm"></i>
                            </button>
                          </div>
                          <button 
                            onClick={() => handleCall(property.agentPhone)}
                            className="flex items-center gap-2 px-4 py-2 bg-indigo-500 text-white text-sm font-medium rounded-lg"
                          >
                            <i className="ri-phone-line text-sm"></i>
                            İletişim
                          </button>
                        </div>
                        
                        {/* Phone Number Display */}
                        <div className="flex items-center gap-1 pt-3 border-t border-gray-100 mt-3">
                          <i className="ri-phone-line text-gray-400 text-sm"></i>
                          <span className="text-sm text-gray-600">{property.agentPhone}</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Real Estate Agents */}
        <div className="px-4">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Emlak Danışmanları</h2>
          <div className="space-y-4">
            {realEstateAgents.length === 0 ? (
              <div className="text-center py-8">
                <i className="ri-building-line text-4xl text-gray-300 mb-4"></i>
                <p className="text-gray-500">Henüz kayıtlı emlak danışmanı bulunmuyor</p>
              </div>
            ) : (
              realEstateAgents.map(agent => (
                <div key={agent.id} className="bg-white rounded-2xl shadow-sm p-4">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                      <img
                        src={`https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28agent.image%29%7D&width=64&height=64&seq=agent-${agent.id}&orientation=squarish`}
                        alt={agent.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-800 mb-1">{agent.name}</h3>
                      <p className="text-sm text-gray-600 mb-2">{agent.specialization}</p>
                      <div className="flex items-center gap-4 mb-3 text-xs text-gray-500">
                        <span>⭐ {agent.rating}</span>
                        <span>📍 {agent.experience}</span>
                        <span>🏠 {agent.listings} ilan</span>
                      </div>
                      
                      <div className="flex flex-wrap gap-1 mb-3">
                        {agent.services.slice(0, 3).map((service, index) => (
                          <span key={index} className="px-2 py-1 bg-gray-100 text-xs text-gray-600 rounded-full">
                            {service}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center gap-2">
                      {agent.whatsapp && (
                        <button 
                          onClick={() => handleWhatsApp(agent.whatsapp, agent.name)}
                          className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center"
                        >
                          <i className="ri-whatsapp-line text-green-600 text-sm"></i>
                        </button>
                      )}
                      <button className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                        <i className="ri-message-line text-gray-600 text-sm"></i>
                      </button>
                    </div>
                    <button 
                      onClick={() => handleCall(agent.phone)}
                      className="flex items-center gap-2 px-4 py-2 bg-indigo-500 text-white text-sm font-medium rounded-lg"
                    >
                      <i className="ri-phone-line text-sm"></i>
                      Ara
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Business Registration Info */}
        <div className="px-4 mt-8">
          <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
            <div className="flex items-center gap-3">
              <i className="ri-information-line text-blue-600"></i>
              <div>
                <h3 className="font-medium text-blue-800">Emlak İşletmesi Kaydı</h3>
                <p className="text-sm text-blue-700 mt-1">
                  Emlak danışmanı mısınız? İşletmenizi kaydedin ve ücretsiz 2 ilan hakkından yararlanın.
                </p>
                <Link href="/business-portal/register" className="inline-block mt-2 text-sm font-medium text-blue-600">
                  Hemen Kayıt Ol →
                </Link>
              </div>
            </div>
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
