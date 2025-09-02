
'use client';

import Link from 'next/link';
import { useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { useRouter } from 'next/navigation';
import { useTranslation } from '../../hooks/useTranslation';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function AttractionsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedAttraction, setSelectedAttraction] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const router = useRouter();
  const { t } = useTranslation();

  const attractions = [
    {
      id: 1,
      name: 'Bodrum Kalesi',
      category: 'historical',
      description: '15. yüzyıldan kalma tarihi kale ve sualtı arkeoloji müzesi',
      rating: 4.8,
      location: 'Merkez',
      image: 'Ancient Bodrum Castle Saint Peter, medieval stone fortress, turquoise sea background, historical architecture, sunny Mediterranean day, travel destination photography, high detail quality, beautiful coastal view',
      price: '₺50'
    },
    {
      id: 2,
      name: 'Antik Tiyatro',
      category: 'historical',
      description: 'M.Ö. 4. yüzyıldan kalma antik Yunan tiyatrosu',
      rating: 4.6,
      location: 'Merkez',
      image: 'Ancient Greek theater ruins in Bodrum, stone amphitheater seats, historical archaeological site, Mediterranean landscape, sunny day, travel photography, cultural heritage site',
      price: '₺30'
    },
    {
      id: 3,
      name: 'Bodrum Marina',
      category: 'modern',
      description: 'Lüks yatlar, restoranlar ve alışveriş merkezi',
      rating: 4.7,
      location: 'Marina',
      image: 'Beautiful Bodrum Marina with luxury yachts, crystal clear turquoise water, Mediterranean coastal view, elegant harbor, sunset lighting, premium travel destination, high quality photography',
      price: 'Ücretsiz'
    },
    {
      id: 4,
      name: 'Mausoleion',
      category: 'historical',
      description: 'Antik dünyanın 7 harikasından biri olan mezar anıtının kalıntıları',
      rating: 4.4,
      location: 'Merkez',
      image: 'Ancient Mausoleum ruins in Bodrum, historical archaeological remains, ancient wonder of the world, stone columns and foundations, educational site, historical significance',
      price: '₺25'
    },
    {
      id: 5,
      name: 'Gümbet Plajı',
      category: 'beach',
      description: 'Popüler plaj ve su sporları merkezi',
      rating: 4.5,
      location: 'Gümbet',
      image: 'Beautiful Gumbet Beach Bodrum, golden sand, turquoise Mediterranean sea, beach umbrellas, water sports activities, sunny summer day, coastal paradise, vacation destination',
      price: 'Ücretsiz'
    },
    {
      id: 6,
      name: 'Bitez Plajı',
      category: 'beach',
      description: 'Sakin ve temiz plaj, aile dostu ortam',
      rating: 4.6,
      location: 'Bitez',
      image: 'Peaceful Bitez Beach Bodrum, calm turquoise waters, family-friendly beach, Mediterranean coast, relaxing atmosphere, beach chairs, natural beauty, serene coastal view',
      price: 'Ücretsiz'
    }
  ];

  const categories = [
    { id: 'all', name: t('all'), icon: 'ri-list-check' },
    { id: 'historical', name: t('historical'), icon: 'ri-ancient-gate-line' },
    { id: 'beach', name: t('beach'), icon: 'ri-sun-line' },
    { id: 'modern', name: t('modern'), icon: 'ri-building-line' }
  ];

  const filteredAttractions =
    selectedCategory === 'all'
      ? attractions
      : attractions.filter(
          (attraction) => attraction.category === selectedCategory
        );

  const fallbackImage = '/fallback-attraction.jpg';

  const checkUserForContact = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (!user) {
      router.push('/auth/login?message=İşletmeyle iletişim kurmak için kayıt olmanız gerekiyor&returnUrl=' + encodeURIComponent(window.location.pathname));
      return false;
    }
    return true;
  };

  const handleCall = async (phone) => {
    const canContact = await checkUserForContact();
    if (canContact) {
      window.location.href = `tel:${phone}`;
    }
  };

  const handleWhatsApp = async (name) => {
    const canContact = await checkUserForContact();
    if (canContact) {
      const message = `Merhaba, ${name} hakkında bilgi almak istiyorum.`;
      const whatsappUrl = `https://wa.me/905323161228?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank');
    }
  };

  const handleAttractionClick = (attraction) => {
    setSelectedAttraction(attraction);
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
            <h1 className="text-lg font-semibold text-gray-800">{t('attractions')}</h1>
          </div>
          <div className="flex items-center gap-4">
            <i className="ri-search-line text-xl text-gray-600"></i>
            <i className="ri-heart-line text-xl text-gray-600"></i>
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
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-gray-600 border border-gray-200'
                }`}
              >
                <i className={category.icon}></i>
                <span className="text-sm font-medium">{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Attractions List */}
        <div className="px-4 space-y-4">
          {filteredAttractions.map((attraction) => (
            <div
              key={attraction.id}
              className="bg-white rounded-2xl shadow-sm overflow-hidden cursor-pointer"
              onClick={() => handleAttractionClick(attraction)}
            >
              <div className="relative h-48">
                <img
                  src={`https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28attraction.image%29%7D&width=375&height=200&seq=attraction-${attraction.id}&orientation=landscape`}
                  alt={attraction.name}
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    e.currentTarget.onerror = null;
                    e.currentTarget.src = fallbackImage;
                  }}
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
                <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg">
                  <span className="text-sm font-semibold text-gray-800">
                    {attraction.price}
                  </span>
                </div>
              </div>

              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold text-gray-800">
                    {attraction.name}
                  </h3>
                  <div className="flex items-center gap-1">
                    <i className="ri-star-fill text-yellow-400 text-sm"></i>
                    <span className="text-sm font-medium text-gray-700">
                      {attraction.rating}
                    </span>
                  </div>
                </div>

                <p className="text-gray-600 text-sm mb-3">
                  {attraction.description}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1">
                    <i className="ri-map-pin-line text-gray-400 text-sm"></i>
                    <span className="text-sm text-gray-600">
                      {attraction.location}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleWhatsApp(attraction.name);
                      }}
                      className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center"
                    >
                      <i className="ri-whatsapp-line text-green-600 text-sm"></i>
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCall('+90 532 316 12 28');
                      }}
                      className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center"
                    >
                      <i className="ri-phone-line text-blue-600 text-sm"></i>
                    </button>
                    <button 
                      className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
                      onClick={(e) => {
                        e.stopPropagation();
                        // Handle directions
                      }}
                    >
                      <i className="ri-navigation-line text-gray-600 text-sm"></i>
                    </button>
                    <button 
                      className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
                      onClick={(e) => {
                        e.stopPropagation();
                        // Handle share
                      }}
                    >
                      <i className="ri-share-line text-gray-600 text-sm"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Attraction Details Modal */}
      {showDetails && selectedAttraction && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
          <div className="bg-white w-full rounded-t-3xl max-h-[90vh] overflow-y-auto">
            {/* Header Image */}
            <div className="relative h-64">
              <img 
                src={`https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28selectedAttraction.image%29%7D&width=375&height=260&seq=modal-attraction-${selectedAttraction.id}&orientation=landscape`}
                alt={selectedAttraction.name}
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
            </div>

            {/* Content */}
            <div className="p-6">
              {/* Attraction Info */}
              <div className="mb-6">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">{selectedAttraction.name}</h2>
                    <div className="flex items-center gap-1 mt-1">
                      <i className="ri-map-pin-line text-gray-500"></i>
                      <span className="text-gray-600">{selectedAttraction.location}, Bodrum</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 mb-1">
                      <i className="ri-star-fill text-yellow-400"></i>
                      <span className="font-medium text-gray-800">{selectedAttraction.rating}</span>
                    </div>
                    <span className="text-lg font-bold text-blue-600">{selectedAttraction.price}</span>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-4">{selectedAttraction.description}</p>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <button 
                  onClick={() => handleCall('+90 532 316 12 28')}
                  className="flex items-center justify-center gap-2 bg-blue-500 text-white py-3 rounded-2xl font-medium"
                >
                  <i className="ri-phone-line"></i>
                  {t('call')}
                </button>
                <button 
                  onClick={() => handleWhatsApp(selectedAttraction.name)}
                  className="flex items-center justify-center gap-2 bg-green-500 text-white py-3 rounded-2xl font-medium"
                >
                  <i className="ri-whatsapp-line"></i>
                  {t('whatsapp')}
                </button>
              </div>

              {/* Additional Actions */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                <button className="flex flex-col items-center gap-2 p-3 bg-blue-50 rounded-xl">
                  <i className="ri-navigation-line text-blue-600 text-xl"></i>
                  <span className="text-sm text-blue-600 font-medium">Yol Tarifi</span>
                </button>
                <button className="flex flex-col items-center gap-2 p-3 bg-purple-50 rounded-xl">
                  <i className="ri-heart-line text-purple-600 text-xl"></i>
                  <span className="text-sm text-purple-600 font-medium">Kaydet</span>
                </button>
                <button className="flex flex-col items-center gap-2 p-3 bg-gray-50 rounded-xl">
                  <i className="ri-share-line text-gray-600 text-xl"></i>
                  <span className="text-sm text-gray-600 font-medium">{t('share')}</span>
                </button>
              </div>

              {/* Contact Info */}
              <div className="border-t border-gray-100 pt-4">
                <h3 className="font-semibold text-gray-800 mb-3">Bilgi & İletişim</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <i className="ri-phone-line text-gray-500"></i>
                    <span className="text-gray-700">+90 532 316 12 28</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <i className="ri-map-pin-line text-gray-500"></i>
                    <span className="text-gray-700">{selectedAttraction.location}, Bodrum</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <i className="ri-ticket-line text-gray-500"></i>
                    <span className="text-gray-700">Giriş: {selectedAttraction.price}</span>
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
          <Link
            href="/explore"
            className="flex flex-col items-center py-2 text-blue-600"
          >
            <i className="ri-compass-fill text-xl"></i>
            <span className="text-xs mt-1">{t('explore')}</span>
          </Link>
          <Link href="/map" className="flex flex-col items-center py-2 text-gray-500">
            <i className="ri-map-line text-xl"></i>
            <span className="text-xs mt-1">{t('map')}</span>
          </Link>
          <Link
            href="/favorites"
            className="flex flex-col items-center py-2 text-gray-500"
          >
            <i className="ri-heart-line text-xl"></i>
            <span className="text-xs mt-1">{t('favorites')}</span>
          </Link>
          <Link
            href="/profile"
            className="flex flex-col items-center py-2 text-gray-500"
          >
            <i className="ri-user-line text-xl"></i>
            <span className="text-xs mt-1">{t('profile')}</span>
          </Link>
        </div>
      </nav>
    </div>
  );
}
