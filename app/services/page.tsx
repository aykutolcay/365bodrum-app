'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'Tümü', icon: 'ri-tools-line' },
    { id: 'electrical', name: 'Elektrikçi', icon: 'ri-flashlight-line' },
    { id: 'plumbing', name: 'Tesisatçı', icon: 'ri-drop-line' },
    { id: 'hvac', name: 'Klimacı', icon: 'ri-temp-cold-line' },
    { id: 'repair', name: 'Tamirci', icon: 'ri-hammer-line' },
    { id: 'cleaning', name: 'Temizlik', icon: 'ri-brush-line' },
    { id: 'gardening', name: 'Bahçıvan', icon: 'ri-plant-line' },
    { id: 'painting', name: 'Boyacı', icon: 'ri-brush-2-line' },
    { id: 'carpenter', name: 'Marangoz', icon: 'ri-scissors-cut-line' }
  ];

  const serviceProviders = [
    {
      id: 1,
      name: 'Ahmet Elektrik',
      category: 'electrical',
      specialization: 'Ev ve İş Yeri Elektrik İşleri',
      experience: '12 yıl',
      rating: 4.9,
      phone: '+90 252 316 78 45',
      whatsapp: '+90 252 316 78 45',
      location: 'Bodrum Merkez',
      services: ['Elektrik Tesisatı', 'Pano Montajı', 'LED Aydınlatma', 'Arıza Giderme'],
      price: '₺200-400/saat',
      availability: '7/24 Acil Servis',
      image: 'Professional electrician working, electrical installation, home electrical services, safety equipment, technical expertise'
    },
    {
      id: 2,
      name: 'Bodrum Su Tesisatı',
      category: 'plumbing',
      specialization: 'Su ve Doğalgaz Tesisatı',
      experience: '15 yıl',
      rating: 4.8,
      phone: '+90 252 313 56 78',
      whatsapp: '+90 252 313 56 78',
      location: 'Gümbet - Bitez',
      services: ['Su Tesisatı', 'Doğalgaz', 'Sıhhi Tesisat', 'Su Kaçağı'],
      price: '₺150-350/saat',
      availability: 'Pazartesi-Cumartesi',
      image: 'Plumber fixing pipes, water installation, plumbing services, professional repair work, bathroom renovation'
    },
    {
      id: 3,
      name: 'Ege Klima Servisi',
      category: 'hvac',
      specialization: 'Klima Montaj ve Servis',
      experience: '10 yıl',
      rating: 4.7,
      phone: '+90 252 377 23 45',
      whatsapp: null,
      location: 'Yalıkavak - Gündoğan',
      services: ['Klima Montajı', 'Bakım-Onarım', 'Gaz Dolumu', 'Filtre Değişimi'],
      price: '₺100-250/saat',
      availability: 'Haftaiçi 09:00-18:00',
      image: 'Air conditioning technician, HVAC installation, climate control services, professional maintenance work'
    },
    {
      id: 4,
      name: 'Usta Mehmet Tamir',
      category: 'repair',
      specialization: 'Genel Tamirat ve Montaj',
      experience: '20 yıl',
      rating: 4.6,
      phone: '+90 252 316 89 12',
      whatsapp: '+90 252 316 89 12',
      location: 'Ortakent - Yahşi',
      services: ['Mobilya Montajı', 'Kapı-Pencere', 'Duvar Boyası', 'Genel Tamirat'],
      price: '₺120-280/saat',
      availability: 'Pazartesi-Cumartesi',
      image: 'Handyman repair services, furniture assembly, home maintenance, general repair work, tools and equipment'
    },
    {
      id: 5,
      name: 'Temizlik Dünyası',
      category: 'cleaning',
      specialization: 'Ev ve Ofis Temizliği',
      experience: '8 yıl',
      rating: 4.8,
      phone: '+90 252 394 67 89',
      whatsapp: null,
      location: 'Bodrum Geneli',
      services: ['Ev Temizliği', 'Ofis Temizliği', 'Cam Silme', 'Halı Yıkama'],
      price: '₺80-150/saat',
      availability: '7 Gün Hizmet',
      image: 'Professional cleaning service, house cleaning, office maintenance, cleaning supplies, hygiene services'
    },
    {
      id: 6,
      name: 'Yeşil Bahçıvan',
      category: 'gardening',
      specialization: 'Bahçe Düzenleme ve Bakım',
      experience: '14 yıl',
      rating: 4.5,
      phone: '+90 252 348 34 56',
      whatsapp: '+90 252 348 34 56',
      location: 'Türkbükü - Gölköy',
      services: ['Peyzaj Düzenleme', 'Budama', 'Çim Ekimi', 'Sulama Sistemi'],
      price: '₺100-200/saat',
      availability: 'Mevsimlik Hizmet',
      image: 'Professional gardener, landscape design, garden maintenance, plant care, outdoor beautification services'
    },
    {
      id: 7,
      name: 'Renkli Boyacı',
      category: 'painting',
      specialization: 'İç ve Dış Cephe Boyası',
      experience: '11 yıl',
      rating: 4.7,
      phone: '+90 252 316 45 67',
      whatsapp: null,
      location: 'Konacık - Kızılağaç',
      services: ['İç Cephe', 'Dış Cephe', 'Dekoratif Boya', 'Duvar Kağıdı'],
      price: '₺25-45/m²',
      availability: 'Proje Bazında',
      image: 'Professional painter working, wall painting, interior decoration, exterior painting services, color consultation'
    },
    {
      id: 8,
      name: 'Ağaç İşleri Atölyesi',
      category: 'carpenter',
      specialization: 'Özel Mobilya ve Marangozluk',
      experience: '18 yıl',
      rating: 4.9,
      phone: '+90 252 377 78 90',
      whatsapp: '+90 252 377 78 90',
      location: 'Gümüşlük - Kadıkalesi',
      services: ['Özel Mobilya', 'Dolap Sistemi', 'Ahşap Dekorasyon', 'Restorasyon'],
      price: '₺150-400/saat',
      availability: 'Sipariş Üzerine',
      image: 'Skilled carpenter working, custom furniture making, woodworking craftsmanship, wooden furniture construction'
    }
  ];

  const handleCall = (phone) => {
    window.location.href = `tel:${phone}`;
  };

  const handleWhatsApp = (phone, name) => {
    const message = `Merhaba ${name}, hizmetiniz hakkında bilgi almak istiyorum.`;
    const whatsappUrl = `https://wa.me/${phone.replace(/\s+/g, '').replace('+', '')}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const filteredProviders = selectedCategory === 'all' 
    ? serviceProviders 
    : serviceProviders.filter(provider => provider.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-arrow-left-line text-xl text-gray-700"></i>
            </Link>
            <h1 className="text-lg font-semibold text-gray-800">Hizmetler</h1>
          </div>
          <div className="flex items-center gap-4">
            <i className="ri-search-line text-xl text-gray-600"></i>
            <i className="ri-bookmark-line text-xl text-gray-600"></i>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="pt-16 pb-20">
        {/* Category Filter */}
        <div className="px-4 py-4">
          <div className="flex gap-2 overflow-x-auto scrollbar-hide">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-yellow-500 text-white'
                    : 'bg-white text-gray-600 border border-gray-200'
                }`}
              >
                <i className={category.icon}></i>
                <span className="text-sm font-medium">{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Emergency Services */}
        <div className="px-4 mb-6">
          <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl p-4 text-white">
            <h3 className="font-bold mb-3 flex items-center gap-2">
              <i className="ri-alarm-warning-line text-xl"></i>
              Acil Servis Hatları
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => handleCall('+90 252 316 78 45')}
                className="bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center"
              >
                <i className="ri-flashlight-line text-xl mb-1"></i>
                <div className="text-sm font-medium">Elektrikçi</div>
                <div className="text-xs opacity-90">7/24 Acil</div>
              </button>
              <button 
                onClick={() => handleCall('+90 252 313 56 78')}
                className="bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center"
              >
                <i className="ri-drop-line text-xl mb-1"></i>
                <div className="text-sm font-medium">Tesisatçı</div>
                <div className="text-xs opacity-90">Su Kaçağı</div>
              </button>
            </div>
          </div>
        </div>

        {/* Service Providers List */}
        <div className="px-4 space-y-4">
          {filteredProviders.map(provider => (
            <div key={provider.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="relative h-32">
                <img
                  src={`https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28provider.image%29%7D&width=375&height=130&seq=service-${provider.id}&orientation=landscape`}
                  alt={provider.name}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute top-3 right-3">
                  <div className="flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
                    <i className="ri-star-fill text-yellow-400 text-xs"></i>
                    <span className="text-xs font-medium text-gray-700">{provider.rating}</span>
                  </div>
                </div>
                <div className="absolute top-3 left-3">
                  <span className="bg-yellow-500 text-white text-xs font-medium px-2 py-1 rounded-full">
                    {categories.find(c => c.id === provider.category)?.name}
                  </span>
                </div>
              </div>

              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">{provider.name}</h3>
                    <p className="text-sm text-gray-600 mt-1">{provider.specialization}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-500">{provider.experience}</div>
                    <div className="text-sm font-bold text-green-600">{provider.price}</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 mb-3 text-sm text-gray-600">
                  <div className="flex items-center gap-1">
                    <i className="ri-map-pin-line text-gray-400"></i>
                    <span>{provider.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <i className="ri-time-line text-gray-400"></i>
                    <span>{provider.availability}</span>
                  </div>
                </div>

                {/* Services */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {provider.services.map((service, index) => (
                    <span
                      key={index}
                      className="bg-yellow-100 text-yellow-700 text-xs px-2 py-1 rounded-full"
                    >
                      {service}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {provider.whatsapp && (
                      <button 
                        onClick={() => handleWhatsApp(provider.whatsapp, provider.name)}
                        className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center"
                      >
                        <i className="ri-whatsapp-line text-green-600 text-sm"></i>
                      </button>
                    )}
                    <button className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                      <i className="ri-share-line text-gray-600 text-sm"></i>
                    </button>
                  </div>
                  <button 
                    onClick={() => handleCall(provider.phone)}
                    className="flex items-center gap-2 px-4 py-2 bg-yellow-500 text-white text-sm font-medium rounded-full"
                  >
                    <i className="ri-phone-line text-sm"></i>
                    Hemen Ara
                  </button>
                </div>
                
                {/* Phone Number Display */}
                <div className="flex items-center gap-1 pt-3 border-t border-gray-100 mt-3">
                  <i className="ri-phone-line text-gray-400 text-sm"></i>
                  <span className="text-sm text-gray-600">{provider.phone}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Add Your Service */}
        <div className="px-4 mt-6">
          <Link href="/business-portal/register" className="block bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl p-4 text-white">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <i className="ri-add-line text-xl"></i>
              </div>
              <div>
                <h3 className="font-semibold">Hizmetinizi Ekleyin</h3>
                <p className="text-sm opacity-90">Müşterilere ulaşın, işinizi büyütün</p>
              </div>
              <div className="ml-auto">
                <i className="ri-arrow-right-line text-xl"></i>
              </div>
            </div>
          </Link>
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