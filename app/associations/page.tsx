'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useTranslation } from '../../hooks/useTranslation';

export default function AssociationsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { t } = useTranslation();

  const categories = [
    { id: 'all', name: 'Tümü' },
    { id: 'cultural', name: 'Kültürel' },
    { id: 'sports', name: 'Spor' },
    { id: 'social', name: 'Sosyal' },
    { id: 'professional', name: 'Meslek' },
    { id: 'charity', name: 'Yardım' },
    { id: 'education', name: 'Eğitim' }
  ];

  const associations = [
    {
      id: 1,
      name: 'Bodrum Kültür ve Sanat Derneği',
      category: 'cultural',
      description: 'Bodrum\'un kültürel mirasını koruyan ve sanatsal etkinlikler düzenleyen dernek',
      address: 'Çarşı Mahallesi, Kale Caddesi No: 15, Bodrum',
      phone: '+90 252 316 7890',
      email: 'info@bodrumkultur.org',
      website: 'www.bodrumkultur.org',
      image: 'Cultural association building, art exhibitions, community events, cultural activities, traditional Turkish architecture',
      established: '1985',
      memberCount: '150+',
      activities: ['Sanat Sergisi', 'Kültür Etkinlikleri', 'Tarihi Koruma']
    },
    {
      id: 2,
      name: 'Bodrum Yelken Kulübü',
      category: 'sports',
      description: 'Yelken sporunu geliştiren ve denizcilik eğitimi veren kulüp',
      address: 'Milta Marina, Bodrum',
      phone: '+90 252 316 1234',
      email: 'info@bodrumyelken.org',
      website: 'www.bodrumyelken.org',
      image: 'Sailing club marina, yachts and sailboats, nautical sports, Mediterranean sailing, boat training facility',
      established: '1975',
      memberCount: '300+',
      activities: ['Yelken Eğitimi', 'Yarışlar', 'Denizcilik Kursu']
    },
    {
      id: 3,
      name: 'Bodrum Çevre Koruma Derneği',
      category: 'social',
      description: 'Bodrum\'un doğal güzelliklerini korumak için çalışan çevreci dernek',
      address: 'Gümbet Mahallesi, Atatürk Caddesi No: 45, Bodrum',
      phone: '+90 252 316 5678',
      email: 'info@bodrumcevre.org',
      website: 'www.bodrumcevre.org',
      image: 'Environmental protection activities, nature conservation, clean beach initiatives, green community projects',
      established: '1992',
      memberCount: '200+',
      activities: ['Temizlik Kampanyası', 'Ağaçlandırma', 'Çevre Eğitimi']
    },
    {
      id: 4,
      name: 'Bodrum İşadamları Derneği',
      category: 'professional',
      description: 'Bodrum\'da iş dünyasını destekleyen ve geliştiren meslek derneği',
      address: 'Marina Mahallesi, İş Merkezi, Kat: 3, Bodrum',
      phone: '+90 252 316 9012',
      email: 'info@bodrumisadamlari.org',
      website: 'www.bodrumisadamlari.org',
      image: 'Business association office, professional meetings, networking events, commercial development activities',
      established: '1988',
      memberCount: '120+',
      activities: ['İş Forumu', 'Networking', 'Girişimcilik']
    },
    {
      id: 5,
      name: 'Bodrum Yardımlaşma Derneği',
      category: 'charity',
      description: 'İhtiyaç sahiplerine yardım eden ve sosyal dayanışma sağlayan dernek',
      address: 'Konacık Mahallesi, Yardım Sokak No: 8, Bodrum',
      phone: '+90 252 316 3456',
      email: 'info@bodrumyardim.org',
      website: 'www.bodrumyardim.org',
      image: 'Charity organization, community support, volunteer activities, social assistance programs, helping community',
      established: '1995',
      memberCount: '250+',
      activities: ['Gıda Yardımı', 'Eğitim Desteği', 'Sağlık Yardımı']
    },
    {
      id: 6,
      name: 'Bodrum Eğitim Gönüllüleri Derneği',
      category: 'education',
      description: 'Eğitim alanında gönüllü çalışmalar yapan ve öğrencilere destek veren dernek',
      address: 'Turgutreis Mahallesi, Okul Caddesi No: 22, Bodrum',
      phone: '+90 252 316 7788',
      email: 'info@bodrumeğitim.org',
      website: 'www.bodrumeğitim.org',
      image: 'Education volunteers, student support programs, learning activities, educational community projects',
      established: '2000',
      memberCount: '180+',
      activities: ['Özel Ders', 'Burs Programı', 'Eğitim Materyali']
    }
  ];

  const filteredAssociations = associations.filter((association) => {
    const matchesSearch = association.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         association.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || association.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-cyan-50 to-blue-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-arrow-left-line text-xl text-gray-700"></i>
            </Link>
            <h1 className="text-lg font-semibold text-gray-800">Dernekler</h1>
          </div>
          <div className="flex items-center gap-4">
            <i className="ri-notification-line text-xl text-gray-600"></i>
            <i className="ri-bookmark-line text-xl text-gray-600"></i>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-16 pb-20">
        {/* Search and Filter */}
        <div className="px-4 py-4 space-y-4">
          {/* Search Bar */}
          <div className="relative">
            <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
              <i className="ri-search-line text-gray-400"></i>
            </div>
            <input
              type="text"
              placeholder="Dernek ara..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-white rounded-2xl shadow-sm border-none text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
          </div>

          {/* Category Filter */}
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-cyan-600 text-white'
                    : 'bg-white text-gray-600 hover:bg-cyan-50'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="px-4 mb-6">
          <div className="bg-gradient-to-r from-cyan-500 to-blue-500 rounded-2xl p-4 text-white">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold">Kayıtlı Dernekler</h3>
                <p className="text-sm opacity-90">Bodrum\'da aktif faaliyet gösteren</p>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold">{associations.length}</div>
                <div className="text-sm opacity-90">Dernek</div>
              </div>
            </div>
          </div>
        </div>

        {/* Associations List */}
        <div className="px-4">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-800">
              {selectedCategory === 'all' ? 'Tüm Dernekler' : categories.find(c => c.id === selectedCategory)?.name + ' Dernekleri'}
            </h2>
            <span className="text-sm text-gray-500">{filteredAssociations.length} sonuç</span>
          </div>

          <div className="space-y-4">
            {filteredAssociations.map((association) => (
              <div key={association.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
                <div className="relative h-48">
                  <img
                    src={`https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28association.image%29%7D&width=375&height=192&seq=association-${association.id}&orientation=landscape`}
                    alt={association.name}
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute top-3 right-3">
                    <span className="bg-white/90 backdrop-blur-sm text-xs font-medium px-2 py-1 rounded-full text-gray-700">
                      {categories.find(c => c.id === association.category)?.name}
                    </span>
                  </div>
                  <div className="absolute top-3 left-3 bg-cyan-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                    {association.established}
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="text-lg font-bold text-gray-800 mb-2">{association.name}</h3>
                  <p className="text-gray-600 text-sm mb-3">{association.description}</p>

                  {/* Activities */}
                  <div className="mb-3">
                    <div className="flex flex-wrap gap-2">
                      {association.activities.map((activity, index) => (
                        <span
                          key={index}
                          className="bg-cyan-100 text-cyan-700 text-xs px-2 py-1 rounded-full"
                        >
                          {activity}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Info */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <i className="ri-map-pin-line text-gray-400"></i>
                      <span>{association.address}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <i className="ri-group-line text-gray-400"></i>
                      <span>{association.memberCount} üye</span>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-3">
                    <a
                      href={`tel:${association.phone}`}
                      className="flex-1 bg-cyan-600 text-white text-center py-3 rounded-xl font-medium"
                    >
                      <i className="ri-phone-line mr-2"></i>
                      Ara
                    </a>
                    <button className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                      <i className="ri-bookmark-line text-gray-600"></i>
                    </button>
                    <button className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center">
                      <i className="ri-share-line text-gray-600"></i>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Join Info */}
        <div className="px-4 mt-8">
          <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl p-4 text-white">
            <div className="flex items-start gap-3">
              <i className="ri-information-line text-2xl opacity-80"></i>
              <div>
                <h3 className="font-semibold mb-2">Dernek Üyeliği</h3>
                <p className="text-sm opacity-90">
                  Bodrum\'daki derneklere üye olmak için doğrudan dernek ile iletişime geçebilirsiniz. 
                  Çoğu dernek düzenli toplantılar yapar ve gönüllü etkinlikler düzenler.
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