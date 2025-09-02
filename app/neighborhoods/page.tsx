'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useTranslation } from '../../hooks/useTranslation';

export default function NeighborhoodsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const { t } = useTranslation();

  const neighborhoods = [
    {
      id: 1,
      name: 'Bodrum Merkez',
      description: 'Kale ve marina çevresindeki tarihi merkez',
      image: 'Bodrum city center, historic castle area, marina district, white traditional houses, Mediterranean architecture, busy town center, tourist attractions',
      attractions: ['Bodrum Kalesi', 'Marina', 'Çarşı'],
      population: '~15,000',
      type: 'Merkez',
      features: ['Tarihi Alan', 'Marina', 'Alışveriş']
    },
    {
      id: 2,
      name: 'Gümbet',
      description: 'Popüler plaj ve gece hayatı merkezi',
      image: 'Gumbet beach area, popular nightlife district, sandy beach, bars and clubs, summer resort atmosphere, beachfront entertainment',
      attractions: ['Gümbet Plajı', 'Beach Barlar', 'Su Sporları'],
      population: '~8,000',
      type: 'Sahil',
      features: ['Plaj', 'Gece Hayatı', 'Su Sporları']
    },
    {
      id: 3,
      name: 'Bitez',
      description: 'Sakin plaj kasabası ve rüzgar sörfü merkezi',
      image: 'Bitez peaceful beach town, windsurfing center, calm bay, family-friendly atmosphere, traditional restaurants, quiet residential area',
      attractions: ['Bitez Plajı', 'Windsurf Merkezi', 'Balık Restoranları'],
      population: '~5,000',
      type: 'Sahil',
      features: ['Sakin Plaj', 'Windsurf', 'Aile Dostu']
    },
    {
      id: 4,
      name: 'Ortakent',
      description: 'Uzun kumsal ve modern tatil köyü',
      image: 'Ortakent long sandy beach, modern resort village, beachfront hotels, wide coastline, vacation rentals, Mediterranean lifestyle',
      attractions: ['Ortakent Plajı', 'Tatil Köyleri', 'Golf Sahası'],
      population: '~12,000',
      type: 'Sahil',
      features: ['Uzun Plaj', 'Tatil Köyleri', 'Golf']
    },
    {
      id: 5,
      name: 'Yahşi',
      description: 'Huzurlu koy ve butik oteller',
      image: 'Yahsi peaceful bay, boutique hotels, quiet cove, crystal clear water, luxury accommodation, serene atmosphere',
      attractions: ['Yahşi Koyu', 'Butik Oteller', 'Sessiz Plaj'],
      population: '~3,000',
      type: 'Koy',
      features: ['Huzurlu', 'Butik Oteller', 'Doğal']
    },
    {
      id: 6,
      name: 'Türkbükü',
      description: 'Elit tatil beldesi ve lüks yaşam',
      image: 'Turkbuku elite resort town, luxury lifestyle, upscale restaurants, exclusive beach clubs, high-end accommodation, sophisticated atmosphere',
      attractions: ['Lüks Beach Clublar', 'Fine Dining', 'Özel Plajlar'],
      population: '~4,000',
      type: 'Elit',
      features: ['Lüks', 'Elite', 'Beach Club']
    },
    {
      id: 7,
      name: 'Gölköy',
      description: 'Doğal liman ve balıkçı kasabası',
      image: 'Golkoy natural harbor, fishing village, traditional boats, seafood restaurants, authentic atmosphere, working harbor',
      attractions: ['Doğal Liman', 'Balık Restoranları', 'Tekne Turları'],
      population: '~2,500',
      type: 'Liman',
      features: ['Balıkçı Kasabası', 'Doğal Liman', 'Otantik']
    },
    {
      id: 8,
      name: 'Gündoğan',
      description: 'Sakin aile tatil beldesi',
      image: 'Gundogan quiet family resort, peaceful beach town, family-friendly atmosphere, local restaurants, residential area, calm environment',
      attractions: ['Aile Plajı', 'Yerel Restoranlar', 'Sakin Çevre'],
      population: '~6,000',
      type: 'Aile',
      features: ['Aile Dostu', 'Sakin', 'Yerel']
    },
    {
      id: 9,
      name: 'Yalikavak',
      description: 'Lüks marina ve alışveriş merkezi',
      image: 'Yalikavak luxury marina, upscale shopping, premium restaurants, yacht harbor, high-end retail, sophisticated lifestyle',
      attractions: ['Yalikavak Marina', 'Lüks Alışveriş', 'Yacht Limanı'],
      population: '~10,000',
      type: 'Marina',
      features: ['Lüks Marina', 'Alışveriş', 'Yacht']
    },
    {
      id: 10,
      name: 'Küçükbük',
      description: 'Saklı cennet koy',
      image: 'Kucukbuk hidden paradise bay, secluded cove, pristine nature, crystal clear water, peaceful retreat, untouched beauty',
      attractions: ['Saklı Plaj', 'Doğal Güzellik', 'Huzur'],
      population: '~1,500',
      type: 'Saklı Koy',
      features: ['Saklı', 'Doğal', 'Huzurlu']
    },
    {
      id: 11,
      name: 'Gümüşlük',
      description: 'Antik şehir ve gün batımı',
      image: 'Gumusluk ancient city ruins, sunset views, archaeological site, romantic atmosphere, traditional tavernas, historical significance',
      attractions: ['Antik Şehir', 'Gün Batımı', 'Arkeoloji'],
      population: '~3,500',
      type: 'Tarihi',
      features: ['Antik', 'Gün Batımı', 'Tarihi']
    },
    {
      id: 12,
      name: 'Kadıkalesi',
      description: 'Tarihi kale ve panoramik manzara',
      image: 'Kadikalesi historic castle, panoramic views, ancient fortress, hilltop location, defensive walls, historical monument',
      attractions: ['Tarihi Kale', 'Panoramik Manzara', 'Antik Kalıntılar'],
      population: '~2,000',
      type: 'Tarihi',
      features: ['Kale', 'Manzara', 'Tarihi']
    }
  ];

  const filteredNeighborhoods = neighborhoods.filter((neighborhood) =>
    neighborhood.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    neighborhood.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    neighborhood.features.some(feature => 
      feature.toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  const neighborhoodTypes = [
    { type: 'all', name: 'Tümü', count: neighborhoods.length },
    { type: 'Merkez', name: 'Merkez', count: neighborhoods.filter(n => n.type === 'Merkez').length },
    { type: 'Sahil', name: 'Sahil', count: neighborhoods.filter(n => n.type === 'Sahil').length },
    { type: 'Marina', name: 'Marina', count: neighborhoods.filter(n => n.type === 'Marina').length },
    { type: 'Tarihi', name: 'Tarihi', count: neighborhoods.filter(n => n.type === 'Tarihi').length },
    { type: 'Elit', name: 'Elit', count: neighborhoods.filter(n => n.type === 'Elit').length }
  ];

  const [selectedType, setSelectedType] = useState('all');

  const typeFilteredNeighborhoods = selectedType === 'all' 
    ? filteredNeighborhoods 
    : filteredNeighborhoods.filter(n => n.type === selectedType);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-arrow-left-line text-xl text-gray-700"></i>
            </Link>
            <h1 className="text-lg font-semibold text-gray-800">Bodrum Mahalleri</h1>
          </div>
          <div className="flex items-center gap-4">
            <i className="ri-map-line text-xl text-gray-600"></i>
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
              placeholder="Mahalle ara..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white rounded-2xl shadow-sm border-none text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="px-4 mb-6">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {neighborhoodTypes.map((type) => (
              <button
                key={type.type}
                onClick={() => setSelectedType(type.type)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedType === type.type
                    ? 'bg-blue-500 text-white'
                    : 'bg-white text-gray-600 hover:bg-gray-50'
                }`}
              >
                {type.name} ({type.count})
              </button>
            ))}
          </div>
        </div>

        {/* Info Banner */}
        <div className="px-4 mb-6">
          <div className="bg-gradient-to-r from-blue-500 to-teal-500 rounded-2xl p-4 text-white">
            <div className="flex items-start gap-3">
              <i className="ri-information-line text-2xl opacity-80"></i>
              <div>
                <h3 className="font-semibold mb-2">Bodrum Mahalleri Hakkında</h3>
                <p className="text-sm opacity-90">
                  Bodrum'un {neighborhoods.length} farklı mahallesi, her biri kendine özgü atmosferi ile sizleri bekliyor. 
                  Tarihi merkezden lüks marina bölgelerine kadar farklı deneyimler yaşayın.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Neighborhoods Grid */}
        <div className="px-4">
          <div className="space-y-4">
            {typeFilteredNeighborhoods.map((neighborhood) => (
              <Link 
                key={neighborhood.id} 
                href={`/neighborhoods/${neighborhood.id}`}
                className="block bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-md transition-shadow"
              >
                <div className="relative h-48">
                  <img
                    src={`https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28neighborhood.image%29%7D&width=375&height=192&seq=neighborhood-${neighborhood.id}&orientation=landscape`}
                    alt={neighborhood.name}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-white/90 backdrop-blur-sm text-xs font-medium px-2 py-1 rounded-full text-gray-700">
                      {neighborhood.type}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className="bg-black/50 text-white text-xs px-2 py-1 rounded-full">
                      {neighborhood.population}
                    </span>
                  </div>
                  <div className="absolute bottom-3 right-3">
                    <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                      <i className="ri-arrow-right-line text-white text-sm"></i>
                    </div>
                  </div>
                </div>

                <div className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-lg font-bold text-gray-800 mb-1">{neighborhood.name}</h3>
                      <p className="text-gray-600 text-sm">{neighborhood.description}</p>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-4">
                    <div className="flex flex-wrap gap-2">
                      {neighborhood.features.map((feature, index) => (
                        <span
                          key={index}
                          className="bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Popular Attractions */}
                  <div className="mb-4">
                    <h4 className="text-sm font-medium text-gray-700 mb-2">Popüler Yerler:</h4>
                    <div className="flex flex-wrap gap-2">
                      {neighborhood.attractions.map((attraction, index) => (
                        <span
                          key={index}
                          className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full"
                        >
                          {attraction}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center justify-between">
                    <div className="text-blue-600 text-sm font-medium flex items-center gap-1">
                      <i className="ri-information-line"></i>
                      Detayları Gör
                    </div>
                    <div className="flex items-center gap-2">
                      <button 
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                        }}
                        className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
                      >
                        <i className="ri-bookmark-line text-gray-600 text-sm"></i>
                      </button>
                      <button 
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                        }}
                        className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
                      >
                        <i className="ri-share-line text-gray-600 text-sm"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* No Results */}
          {typeFilteredNeighborhoods.length === 0 && (
            <div className="text-center py-12">
              <i className="ri-map-line text-4xl text-gray-300 mb-4"></i>
              <h3 className="text-lg font-medium text-gray-600 mb-2">Mahalle Bulunamadı</h3>
              <p className="text-gray-500 text-sm">Arama kriterlerinizi değiştirmeyi deneyin</p>
            </div>
          )}
        </div>
      </div>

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