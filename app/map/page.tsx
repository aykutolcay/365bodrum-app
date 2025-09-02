
'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useTranslation } from '../../hooks/useTranslation';

export default function MapPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [showLocationDetails, setShowLocationDetails] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState(null);
  const { t } = useTranslation();

  const locations = [
    {
      id: 1,
      name: 'Bodrum Kalesi',
      category: 'attractions',
      type: 'Tarihi Yer',
      rating: 4.8,
      image: 'Ancient Bodrum Castle Saint Peter, medieval stone fortress, turquoise sea background, historical architecture, sunny Mediterranean day, travel destination photography, high detail quality, beautiful coastal view'
    },
    {
      id: 2,
      name: 'Musto Bistro',
      category: 'restaurants',
      type: 'Restoran',
      rating: 4.7,
      image: 'Elegant Mediterranean restaurant with sea view, fine dining atmosphere, Turkish cuisine, fresh seafood, outdoor terrace, sunset lighting, luxury dining experience, Bodrum marina background'
    },
    {
      id: 3,
      name: 'The Marmara Bodrum',
      category: 'hotels',
      type: 'Otel',
      rating: 4.8,
      image: 'Luxury 5-star hotel Bodrum, stunning sea view, elegant architecture, infinity pool, private beach, upscale accommodation, Mediterranean luxury resort, white modern design'
    }
  ];

  const categories = [
    { id: 'all', name: t('all'), icon: 'ri-map-pin-line', color: 'bg-blue-500' },
    { id: 'attractions', name: t('attractions'), icon: 'ri-building-line', color: 'bg-green-500' },
    { id: 'restaurants', name: t('restaurants'), icon: 'ri-restaurant-line', color: 'bg-orange-500' },
    { id: 'hotels', name: t('hotels'), icon: 'ri-hotel-line', color: 'bg-purple-500' },
    { id: 'activities', name: t('activities'), icon: 'ri-sailboat-line', color: 'bg-red-500' }
  ];

  const handleLocationClick = (location) => {
    setSelectedLocation(location);
    setShowLocationDetails(true);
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
            <h1 className="text-lg font-semibold text-gray-800">{t('map')}</h1>
          </div>
          <div className="flex items-center gap-4">
            <button className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
              <i className="ri-navigation-line text-blue-600 text-sm"></i>
            </button>
            <button className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
              <i className="ri-search-line text-gray-600 text-sm"></i>
            </button>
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
                    ? category.color + ' text-white'
                    : 'bg-white text-gray-600 border border-gray-200'
                }`}
              >
                <i className={category.icon}></i>
                <span className="text-sm font-medium">{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Map Container */}
        <div className="px-4 mb-4">
          <div className="relative h-96 bg-gray-200 rounded-2xl overflow-hidden">
            {/* Google Maps Embed */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d50234.89394859785!2d27.384348374418936!3d37.03442781534459!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14be50f0c2c1c5a5%3A0x1e3d4d5f4c5e6a8b!2sBodrum%2C%20Mu%C4%9Fla!5e0!3m2!1str!2str!4v1641827384985!5m2!1str!2str"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
            
            {/* Map Markers */}
            <div className="absolute top-4 left-4">
              <div 
                className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center shadow-lg cursor-pointer"
                onClick={() => handleLocationClick(locations[0])}
              >
                <i className="ri-building-line text-white text-sm"></i>
              </div>
            </div>
            
            <div className="absolute top-16 right-8">
              <div 
                className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center shadow-lg cursor-pointer"
                onClick={() => handleLocationClick(locations[1])}
              >
                <i className="ri-restaurant-line text-white text-sm"></i>
              </div>
            </div>
            
            <div className="absolute bottom-8 left-8">
              <div 
                className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center shadow-lg cursor-pointer"
                onClick={() => handleLocationClick(locations[2])}
              >
                <i className="ri-hotel-line text-white text-sm"></i>
              </div>
            </div>

            {/* Map Controls */}
            <div className="absolute bottom-4 right-4 flex flex-col gap-2">
              <button className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center">
                <i className="ri-add-line text-gray-700"></i>
              </button>
              <button className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center">
                <i className="ri-subtract-line text-gray-700"></i>
              </button>
              <button className="w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center">
                <i className="ri-focus-2-line text-gray-700"></i>
              </button>
            </div>
          </div>
        </div>

        {/* Popular Locations */}
        <div className="px-4">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Popüler Lokasyonlar</h2>
          <div className="space-y-3">
            {locations.map((location) => (
              <div 
                key={location.id} 
                className="bg-white rounded-2xl shadow-sm overflow-hidden cursor-pointer"
                onClick={() => handleLocationClick(location)}
              >
                <div className="flex">
                  <div className="w-20 h-20 flex-shrink-0">
                    <img 
                      src={`https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28location.image%29%7D&width=80&height=80&seq=map-location-${location.id}&orientation=squarish`}
                      alt={location.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div className="flex-1 p-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold text-gray-800 text-sm">{location.name}</h3>
                        <p className="text-xs text-gray-500 mt-1">{location.type}</p>
                      </div>
                      <div className="flex items-center gap-1">
                        <i className="ri-star-fill text-yellow-400 text-xs"></i>
                        <span className="text-xs text-gray-600">{location.rating}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-2">
                        <button className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center">
                          <i className="ri-navigation-line text-gray-600 text-xs"></i>
                        </button>
                        <button className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center">
                          <i className="ri-phone-line text-gray-600 text-xs"></i>
                        </button>
                      </div>
                      <span className="text-xs text-blue-600 font-medium">Detaylar</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Location Details Modal */}
      {showLocationDetails && selectedLocation && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
          <div className="bg-white w-full rounded-t-3xl p-6 max-h-[70vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-800">{selectedLocation.name}</h2>
              <button 
                onClick={() => setShowLocationDetails(false)}
                className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
              >
                <i className="ri-close-line text-gray-600"></i>
              </button>
            </div>
            
            <div className="h-32 rounded-xl overflow-hidden mb-4">
              <img 
                src={`https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28selectedLocation.image%29%7D&width=375&height=130&seq=modal-${selectedLocation.id}&orientation=landscape`}
                alt={selectedLocation.name}
                className="w-full h-full object-cover object-top"
              />
            </div>
            
            <div className="flex items-center gap-4 mb-4">
              <div className="flex items-center gap-1">
                <i className="ri-star-fill text-yellow-400"></i>
                <span className="font-medium">{selectedLocation.rating}</span>
              </div>
              <span className="text-gray-600">{selectedLocation.type}</span>
            </div>
            
            <div className="grid grid-cols-3 gap-3">
              <button className="flex flex-col items-center gap-2 p-3 bg-blue-50 rounded-xl">
                <i className="ri-navigation-line text-blue-600 text-xl"></i>
                <span className="text-sm text-blue-600 font-medium">Yol Tarifi</span>
              </button>
              <button className="flex flex-col items-center gap-2 p-3 bg-green-50 rounded-xl">
                <i className="ri-phone-line text-green-600 text-xl"></i>
                <span className="text-sm text-green-600 font-medium">{t('call')}</span>
              </button>
              <button className="flex flex-col items-center gap-2 p-3 bg-orange-50 rounded-xl">
                <i className="ri-share-line text-orange-600 text-xl"></i>
                <span className="text-sm text-orange-600 font-medium">{t('share')}</span>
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
            <span className="text-xs mt-1">{t('home')}</span>
          </Link>
          <Link href="/explore" className="flex flex-col items-center py-2 text-gray-500">
            <i className="ri-compass-line text-xl"></i>
            <span className="text-xs mt-1">{t('explore')}</span>
          </Link>
          <Link href="/map" className="flex flex-col items-center py-2 text-blue-600">
            <i className="ri-map-fill text-xl"></i>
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
