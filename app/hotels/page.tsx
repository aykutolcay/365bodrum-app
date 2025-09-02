
'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useTranslation } from '../../hooks/useTranslation';

export default function HotelsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const { t } = useTranslation();

  const hotels = [
    {
      id: 1,
      name: 'The Marmara Bodrum',
      category: 'luxury',
      description: 'Lüks deniz manzaralı otel, spa ve özel plaj',
      rating: 4.8,
      location: 'Merkez',
      price: '₺3,500',
      originalPrice: '₺4,200',
      discount: '17% indirim',
      phone: '+90 252 313 8130',
      image: 'Luxury 5-star hotel Bodrum, stunning sea view, elegant architecture, infinity pool, private beach, upscale accommodation, Mediterranean luxury resort, white modern design',
      amenities: ['Spa', 'Özel Plaj', 'Havuz', 'Wi-Fi']
    },
    {
      id: 2,
      name: 'Mandarin Oriental',
      category: 'luxury',
      description: 'Paradise Bay\'de ultra lüks resort',
      rating: 4.9,
      location: 'Paradise Bay',
      price: '₺5,800',
      originalPrice: '₺6,500',
      discount: '11% indirim',
      phone: '+90 252 311 1888',
      image: 'Ultra luxury Mandarin Oriental resort Bodrum, paradise bay location, exclusive accommodation, world-class service, premium facilities, turquoise waters, sophisticated design',
      amenities: ['Butler Servis', 'Spa', 'Golf', 'Marina']
    },
    {
      id: 3,
      name: 'Bitez Garden Life Hotel',
      category: 'boutique',
      description: 'Bitez\'de butik otel, aile dostu ortam',
      rating: 4.5,
      location: 'Bitez',
      price: '₺1,200',
      originalPrice: '₺1,500',
      discount: '20% indirim',
      phone: '+90 252 363 7474',
      image: 'Charming boutique hotel in Bitez, garden setting, family-friendly atmosphere, cozy accommodation, traditional Turkish hospitality, peaceful environment, intimate design',
      amenities: ['Bahçe', 'Restoran', 'Çocuk Havuzu', 'Wi-Fi']
    },
    {
      id: 4,
      name: 'Marina Vista Hotel',
      category: 'mid-range',
      description: 'Marina manzaralı konforlu konaklama',
      rating: 4.3,
      location: 'Marina',
      price: '₺850',
      originalPrice: '₺1,100',
      discount: '23% indirim',
      phone: '+90 252 316 1356',
      image: 'Comfortable marina view hotel, mid-range accommodation, convenient location, harbor views, modern amenities, accessible pricing, central Bodrum location',
      amenities: ['Marina Manzarası', 'AC', 'Restoran', 'Otopark']
    },
    {
      id: 5,
      name: 'Bodrum Beach Resort',
      category: 'all-inclusive',
      description: 'Her şey dahil deniz kenarı tatil köyü',
      rating: 4.4,
      location: 'Gümbet',
      price: '₺2,100',
      originalPrice: '₺2,800',
      discount: '25% indirim',
      phone: '+90 252 319 9050',
      image: 'All-inclusive beach resort Bodrum, beachfront location, family entertainment, multiple pools, dining options, vacation village, recreational activities',
      amenities: ['Her Şey Dahil', 'Animasyon', '3 Havuz', 'Aquapark']
    },
    {
      id: 6,
      name: 'Casa Dell Arte',
      category: 'boutique',
      description: 'Sanat galerisi konseptli butik otel',
      rating: 4.6,
      location: 'Türkbükü',
      price: '₺1,800',
      originalPrice: '₺2,200',
      discount: '18% indirim',
      phone: '+90 252 377 5272',
      image: 'Art gallery boutique hotel Turkbuku, artistic concept, unique design, cultural accommodation, sophisticated atmosphere, creative interiors, exclusive location',
      amenities: ['Sanat Galerisi', 'Spa', 'Gourmet Restoran', 'Özel Plaj']
    }
  ];

  const categories = [
    { id: 'all', name: t('all'), icon: 'ri-building-line' },
    { id: 'luxury', name: 'Lüks', icon: 'ri-vip-crown-line' },
    { id: 'boutique', name: 'Butik', icon: 'ri-home-heart-line' },
    { id: 'mid-range', name: 'Orta Segment', icon: 'ri-hotel-line' },
    { id: 'all-inclusive', name: 'Her Şey Dahil', icon: 'ri-restaurant-2-line' }
  ];

  const handleCall = (phone) => {
    window.location.href = `tel:${phone}`;
  };

  const handleWhatsApp = (phone, name) => {
    const message = `Merhaba ${name}, rezervasyon için bilgi almak istiyorum.`;
    const whatsappUrl = `https://wa.me/${phone.replace(/\s+/g, '').replace(/\+/g, '')}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const filteredHotels = selectedCategory === 'all' 
    ? hotels 
    : hotels.filter(hotel => hotel.category === selectedCategory);

  const handleHotelClick = (hotel) => {
    setSelectedHotel(hotel);
    setShowDetails(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-arrow-left-line text-xl text-gray-700"></i>
            </Link>
            <h1 className="text-lg font-semibold text-gray-800">{t('hotels')}</h1>
          </div>
          <div className="flex items-center gap-4">
            <i className="ri-search-line text-xl text-gray-600"></i>
            <i className="ri-calendar-line text-xl text-gray-600"></i>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-16 pb-20">
        {/* Category Filter */}
        <div className="px-4 py-4">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-green-500 text-white'
                    : 'bg-white text-gray-600 border border-gray-200'
                }`}
              >
                <i className={category.icon}></i>
                <span className="text-sm font-medium">{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Hotels List */}
        <div className="px-4 space-y-4">
          {filteredHotels.map((hotel) => (
            <div 
              key={hotel.id} 
              className="bg-white rounded-2xl shadow-sm overflow-hidden cursor-pointer"
              onClick={() => handleHotelClick(hotel)}
            >
              <div className="relative h-48">
                <img 
                  src={`https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28hotel.image%29%7D&width=375&height=200&seq=hotel-${hotel.id}&orientation=landscape`}
                  alt={hotel.name}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute top-3 right-3">
                  <button 
                    className="w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center"
                    onClick={(e) => {
                      e.stopPropagation();
                      // Handle favorite toggle
                    }}
                  >
                    <i className="ri-heart-line text-gray-600"></i>
                  </button>
                </div>
                {hotel.discount && (
                  <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-lg">
                    <span className="text-xs font-semibold">{hotel.discount}</span>
                  </div>
                )}
              </div>
              
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">{hotel.name}</h3>
                    <div className="flex items-center gap-1 mt-1">
                      <i className="ri-map-pin-line text-gray-400 text-sm"></i>
                      <span className="text-sm text-gray-600">{hotel.location}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 mb-1">
                      <i className="ri-star-fill text-yellow-400 text-sm"></i>
                      <span className="text-sm font-medium text-gray-700">{hotel.rating}</span>
                    </div>
                  </div>
                </div>
                
                <p className="text-gray-600 text-sm mb-3">{hotel.description}</p>
                
                {/* Amenities */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {hotel.amenities.map((amenity, index) => (
                    <span key={index} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full">
                      {amenity}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    {hotel.originalPrice && (
                      <span className="text-sm text-gray-400 line-through">{hotel.originalPrice}</span>
                    )}
                    <span className="text-lg font-bold text-green-600">{hotel.price}</span>
                    <span className="text-sm text-gray-500">/gece</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleWhatsApp(hotel.phone, hotel.name);
                      }}
                      className="flex items-center gap-1 px-3 py-1 bg-green-500 text-white text-sm font-medium rounded-full"
                    >
                      <i className="ri-whatsapp-line text-sm"></i>
                      {t('whatsapp')}
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCall(hotel.phone);
                      }}
                      className="flex items-center gap-1 px-3 py-1 bg-blue-500 text-white text-sm font-medium rounded-full"
                    >
                      <i className="ri-phone-line text-sm"></i>
                      {t('call')}
                    </button>
                  </div>
                </div>
                
                {/* Phone Number Display */}
                <div className="flex items-center gap-1 pt-2 border-t border-gray-100">
                  <i className="ri-phone-line text-gray-400 text-sm"></i>
                  <span className="text-sm text-gray-600">{hotel.phone}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Hotel Details Modal */}
      {showDetails && selectedHotel && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
          <div className="bg-white w-full rounded-t-3xl max-h-[90vh] overflow-y-auto">
            {/* Header Image */}
            <div className="relative h-64">
              <img 
                src={`https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28selectedHotel.image%29%7D&width=375&height=260&seq=modal-hotel-${selectedHotel.id}&orientation=landscape`}
                alt={selectedHotel.name}
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute top-4 right-4">
                <button 
                  onClick={() => setShowDetails(false)}
                  className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center"
                >
                  <i className="ri-close-line text-gray-700"></i>
                </button>
              </div>
              <div className="absolute top-4 left-4">
                <button className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <i className="ri-heart-line text-gray-700"></i>
                </button>
              </div>
              {selectedHotel.discount && (
                <div className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-red-500 text-white px-3 py-1 rounded-lg">
                  <span className="text-sm font-semibold">{selectedHotel.discount}</span>
                </div>
              )}
            </div>

            {/* Content */}
            <div className="p-6">
              {/* Hotel Info */}
              <div className="mb-6">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">{selectedHotel.name}</h2>
                    <div className="flex items-center gap-1 mt-1">
                      <i className="ri-map-pin-line text-gray-500"></i>
                      <span className="text-gray-600">{selectedHotel.location}, Bodrum</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 mb-1">
                      <i className="ri-star-fill text-yellow-400"></i>
                      <span className="font-medium text-gray-800">{selectedHotel.rating}</span>
                    </div>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-4">{selectedHotel.description}</p>
                
                {/* Price Info */}
                <div className="flex items-center gap-2 mb-4">
                  {selectedHotel.originalPrice && (
                    <span className="text-lg text-gray-400 line-through">{selectedHotel.originalPrice}</span>
                  )}
                  <span className="text-2xl font-bold text-green-600">{selectedHotel.price}</span>
                  <span className="text-gray-500">/gece</span>
                </div>

                {/* Amenities */}
                <div className="mb-4">
                  <h3 className="font-semibold text-gray-800 mb-2">Olanaklar</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedHotel.amenities.map((amenity, index) => (
                      <span key={index} className="bg-blue-100 text-blue-700 text-sm px-3 py-1 rounded-full">
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <button 
                  onClick={() => handleCall(selectedHotel.phone)}
                  className="flex items-center justify-center gap-2 bg-blue-500 text-white py-3 rounded-2xl font-medium"
                >
                  <i className="ri-phone-line"></i>
                  {t('call')}
                </button>
                <button 
                  onClick={() => handleWhatsApp(selectedHotel.phone, selectedHotel.name)}
                  className="flex items-center justify-center gap-2 bg-green-500 text-white py-3 rounded-2xl font-medium"
                >
                  <i className="ri-whatsapp-line"></i>
                  {t('whatsapp')}
                </button>
              </div>

              {/* Additional Actions */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                <button className="flex flex-col items-center gap-2 p-3 bg-purple-50 rounded-xl">
                  <i className="ri-bookmark-line text-purple-600 text-xl"></i>
                  <span className="text-sm text-purple-600 font-medium">Kaydet</span>
                </button>
                <button className="flex flex-col items-center gap-2 p-3 bg-gray-50 rounded-xl">
                  <i className="ri-share-line text-gray-600 text-xl"></i>
                  <span className="text-sm text-gray-600 font-medium">{t('share')}</span>
                </button>
                <button className="flex flex-col items-center gap-2 p-3 bg-yellow-50 rounded-xl">
                  <i className="ri-calendar-line text-yellow-600 text-xl"></i>
                  <span className="text-sm text-yellow-600 font-medium">Rezervasyon</span>
                </button>
              </div>

              {/* Contact Info */}
              <div className="border-t border-gray-100 pt-4">
                <h3 className="font-semibold text-gray-800 mb-3">İletişim Bilgileri</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <i className="ri-phone-line text-gray-500"></i>
                    <span className="text-gray-700">{selectedHotel.phone}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <i className="ri-map-pin-line text-gray-500"></i>
                    <span className="text-gray-700">{selectedHotel.location}, Bodrum</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 w-full bg-white border-t border-gray-100">
        <div className="grid grid-cols-5 py-2">
          <Link href="/" className="flex flex-col items-center py-2 text-gray-500">
            <i className="ri-home-line text-xl"></i>
            <span className="text-xs mt-1">{t('home')}</span>
          </Link>
          <Link href="/explore" className="flex flex-col items-center py-2 text-blue-600">
            <i className="ri-compass-fill text-xl"></i>
            <span className="text-xs mt-1">{t('explore')}</span>
          </Link>
          <Link href="/map" className="flex flex-col items-center py-2 text-gray-500">
            <i className="ri-map-line text-xl"></i>
            <span className="text-xs mt-1">{t('map')}</span>
          </Link>
          <Link href="/favorites" className="flex flex-col items-center py-2 text-gray-500">
            <i className="ri-heart-line text-xl"></i>
            <span className="text-xs mt-1">{t('favorites')}</span>
          </Link>
          <Link href="/profile" className="flex flex-col items-center py-2 text-gray-500">
            <i className="ri-user-line text-xl"></i>
            <span className="text-xs mt-1">{t('profile')}</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}
