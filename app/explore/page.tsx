
'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useTranslation } from '../../hooks/useTranslation';

export default function ExplorePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const { t } = useTranslation();

  const exploreData = [
    {
      id: 1,
      title: 'Bodrum Gece Hayatı',
      category: t('nightlife'),
      description: 'En iyi barlar, kulüpler ve eğlence mekanları',
      image: 'Vibrant Bodrum nightlife scene, colorful lights, bars and clubs, entertainment district, party atmosphere, Mediterranean night scene, social activities, evening entertainment',
      items: ['Halikarnas', 'Catamaran', 'Marina Yacht Club'],
    },
    {
      id: 2,
      title: 'Tarihi Yerler',
      category: t('cultural'),
      description: 'Antik kalıntılar ve tarihi yapılar',
      image: 'Ancient historical sites in Bodrum, archaeological ruins, cultural heritage, stone monuments, Mediterranean history, tourism destination, educational exploration',
      items: ['Bodrum Kalesi', 'Antik Tiyatro', 'Mausoleion'],
    },
    {
      id: 3,
      title: 'Plajlar ve Koylar',
      category: 'Doğa',
      description: 'En güzel plajlar ve saklı koylar',
      image: 'Beautiful secluded beaches and bays around Bodrum, crystal clear turquoise waters, pristine coastline, natural beauty, peaceful coves, Mediterranean paradise',
      items: ['Gümbet Plajı', 'Bitez Koyu', 'Camel Beach'],
    },
    {
      id: 4,
      title: 'Yerel Lezzetler',
      category: 'Yemek',
      description: 'Geleneksel Bodrum mutfağı',
      image: 'Traditional Turkish cuisine from Bodrum region, fresh seafood, Mediterranean flavors, local specialties, authentic dishes, culinary culture, delicious food',
      items: ['Balık Ekmek', 'Çökertme Kebabı', 'Badem Tatlısı'],
    },
    {
      id: 5,
      title: 'Su Sporları',
      category: t('waterSports'),
      description: 'Denizde yapılabilecek tüm aktiviteler',
      image: 'Water sports activities in Bodrum, sailing, windsurfing, diving, boat tours, Mediterranean adventure, summer activities, aquatic sports',
      items: ['Yelken', 'Dalış', 'Jet Ski'],
    },
    {
      id: 6,
      title: 'Alışveriş',
      category: 'Alışveriş',
      description: 'Çarşılar, marina ve butikler',
      image: 'Bodrum shopping areas, marina boutiques, traditional bazaars, local crafts, Turkish souvenirs, retail therapy, commercial districts',
      items: ['Marina AVM', 'Bodrum Çarşısı', 'Oasis AVM'],
    },
  ];

  const quickLinks = [
    { 
      name: t('weather'), 
      icon: 'ri-sun-line', 
      color: 'bg-yellow-100 text-yellow-600',
      action: () => window.open('https://weather.com/weather/today/l/Bodrum+Turkey', '_blank')
    },
    { 
      name: t('transport'), 
      icon: 'ri-bus-line', 
      color: 'bg-blue-100 text-blue-600',
      action: () => alert('Havaalanı otobüsü: 40dk\nDolmuş: Merkez hatları aktif\nTaksi: 7/24 hizmet')
    },
    { 
      name: t('emergency'), 
      icon: 'ri-phone-line', 
      color: 'bg-red-100 text-red-600',
      action: () => alert('Acil Durum:\n112 - Ambulans\n110 - İtfaiye\n155 - Polis\n156 - Jandarma')
    },
    { 
      name: t('currency'), 
      icon: 'ri-money-dollar-circle-line', 
      color: 'bg-green-100 text-green-600',
      action: () => window.open('https://www.xe.com/currencyconverter/', '_blank')
    },
    { 
      name: t('pharmacy'), 
      icon: 'ri-medicine-bottle-line', 
      color: 'bg-purple-100 text-purple-600',
      action: () => alert('Nöbetçi Eczane:\nMerkez Eczanesi - 0252 316 1234\nBodrum Eczanesi - 0252 316 5678')
    },
    { 
      name: t('atm'), 
      icon: 'ri-bank-card-line', 
      color: 'bg-gray-100 text-gray-600',
      action: () => alert('En Yakın ATM\'ler:\n- Ziraat Bankası Marina\n- Garanti BBVA Merkez\n- İş Bankası Çarşı')
    },
  ];

  const filteredData = exploreData.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Helper to build the image URL safely
  const buildImageUrl = (query: string, id: number) => {
    try {
      const encoded = encodeURIComponent(query);
      return `https://readdy.ai/api/search-image?query=$%7Bencoded%7D&width=375&height=160&seq=explore-${id}&orientation=landscape`;
    } catch {
      // Fallback to a placeholder if encoding fails
      return `https://via.placeholder.com/375x160?text=Image+unavailable`;
    }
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
            <h1 className="text-lg font-semibold text-gray-800">{t('explore')}</h1>
          </div>
          <div className="flex items-center gap-4">
            <i className="ri-notification-line text-xl text-gray-600"></i>
            <i className="ri-bookmark-line text-xl text-gray-600"></i>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-16 pb-20">
        {/* Search Bar */}
        <div className="px-4 py-4">
          <div className="relative">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
              <i className="ri-search-line text-gray-400"></i>
            </div>
            <input
              type="text"
              placeholder={t('searchBodrum')}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white rounded-2xl shadow-sm border-none text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Quick Links */}
        <div className="px-4 mb-6">
          <h2 className="text-lg font-bold text-gray-800 mb-3">Hızlı Erişim</h2>
          <div className="grid grid-cols-3 gap-3">
            {quickLinks.map((link, index) => (
              <button
                key={index}
                onClick={link.action}
                className="flex flex-col items-center gap-2 p-3 bg-white rounded-xl shadow-sm hover:shadow-md transition-shadow active:scale-95"
              >
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${link.color}`}>
                  <i className={link.icon}></i>
                </div>
                <span className="text-xs font-medium text-gray-700 text-center">{link.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Explore Cards */}
        <div className="px-4">
          <h2 className="text-lg font-bold text-gray-800 mb-4">{t('discoverBodrum')}</h2>
          <div className="space-y-4">
            {filteredData.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <div className="relative h-40">
                  <img
                    src={buildImageUrl(item.image, item.id)}
                    alt={item.title}
                    className="w-full h-full object-cover object-top"
                    onError={(e) => {
                      // Simple fallback image handling
                      (e.currentTarget as HTMLImageElement).src =
                        'https://via.placeholder.com/375x160?text=No+Image';
                    }}
                  />
                  <div className="absolute top-3 right-3">
                    <span className="bg-white/90 backdrop-blur-sm text-xs font-medium px-2 py-1 rounded-full text-gray-700">
                      {item.category}
                    </span>
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="text-lg font-bold text-gray-800 mb-2">{item.title}</h3>
                  <p className="text-gray-600 text-sm mb-3">{item.description}</p>

                  {/* Popular Items */}
                  <div className="mb-3">
                    <div className="flex flex-wrap gap-2">
                      {item.items.map((subItem, index) => (
                        <span
                          key={index}
                          className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded-full"
                        >
                          {subItem}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <button className="text-blue-600 text-sm font-medium">Daha Fazla Gör</button>
                    <div className="flex items-center gap-2">
                      <button className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                        <i className="ri-bookmark-line text-gray-600 text-sm"></i>
                      </button>
                      <button className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                        <i className="ri-share-line text-gray-600 text-sm"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Local Tips */}
        <div className="px-4 mt-8">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Yerel İpuçları</h2>
          <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl p-4 text-white">
            <div className="flex items-start gap-3">
              <i className="ri-lightbulb-line text-2xl opacity-80"></i>
              <div>
                <h3 className="font-semibold mb-2">Bodrum'da En İyi Zaman</h3>
                <p className="text-sm opacity-90">
                  Gün batımı için Gümüşlük'e gidin, gece hayatı için Marina çevresini tercih edin.
                  Hafta içi restoranlar daha sakin, hafta sonu rezervasyon şart!
                </p>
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
