
'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function GovernmentPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'Tümü', icon: 'ri-government-line' },
    { id: 'municipality', name: 'Belediye', icon: 'ri-building-line' },
    { id: 'education', name: 'Eğitim', icon: 'ri-school-line' },
    { id: 'security', name: 'Güvenlik', icon: 'ri-shield-line' },
    { id: 'finance', name: 'Mali', icon: 'ri-bank-line' }
  ];

  const institutions = [
    {
      id: 1,
      name: 'Bodrum Belediyesi',
      category: 'municipality',
      address: 'Çarşı Mah. Belediye Cad. No:1',
      phone: '+90 252 316 12 71',
      whatsapp: '+90 252 316 12 71',
      workingHours: '08:30 - 17:30',
      services: ['İmar İzinleri', 'Ruhsat İşlemleri', 'Su Faturası', 'Çevre Sağlığı'],
      image: 'Modern municipal building, government office, civic center, administrative building, official services, public institution architecture',
      coordinates: { lat: 37.0344, lng: 27.4305 }
    },
    {
      id: 8,
      name: 'Bodrum Kaymakamlığı',
      category: 'municipality',
      address: 'Kale Mah. Cumhuriyet Cad. No:25',
      phone: '+90 252 316 10 08',
      whatsapp: null,
      workingHours: '08:30 - 17:30',
      services: ['Pasaport İşlemleri', 'Nüfus İşlemleri', 'İkamet İzni', 'Resmi Evraklar'],
      image: 'District governorate building, official government office, administrative center, civic building, bureaucratic institution',
      coordinates: { lat: 37.0365, lng: 27.4298 }
    },
    {
      id: 9,
      name: 'Bodrum Emniyet Müdürlüğü',
      category: 'security',
      address: 'Yeniköy Mah. Atatürk Bulvarı No:78',
      phone: '+90 252 316 20 40',
      whatsapp: null,
      workingHours: '24 Saat',
      services: ['Güvenlik', 'Trafik', 'Suç Önleme', 'Acil Durum'],
      image: 'Police station building, security office, law enforcement facility, public safety institution, police headquarters',
      coordinates: { lat: 37.0387, lng: 27.4276 }
    },
    {
      id: 10,
      name: 'Bodrum Vergi Dairesi',
      category: 'finance',
      address: 'Merkez Mah. Neyzen Tevfik Cad. No:42',
      phone: '+90 252 316 15 55',
      whatsapp: '+90 252 316 15 55',
      workingHours: '08:30 - 17:30',
      services: ['Vergi Beyanı', 'SGK İşlemleri', 'Borç Sorgulama', 'Vergi Danışmanlığı'],
      image: 'Tax office building, financial institution, revenue office, government financial services, administrative building',
      coordinates: { lat: 37.0356, lng: 27.4312 }
    },
    {
      id: 11,
      name: 'Bodrum Halk Eğitim Merkezi',
      category: 'education',
      address: 'Türkkuyusu Mah. Eğitim Sok. No:8',
      phone: '+90 252 316 22 90',
      whatsapp: null,
      workingHours: '08:30 - 17:30',
      services: ['Kurslar', 'Sertifika Programları', 'Meslek Edindirme', 'Yaşam Boyu Öğrenme'],
      image: 'Public education center, adult learning facility, vocational training institute, community education building',
      coordinates: { lat: 37.0423, lng: 27.4234 }
    },
    {
      id: 12,
      name: 'Bodrum Asliye Hukuk Mahkemesi',
      category: 'municipality',
      address: 'Cumhuriyet Mah. Adalet Cad. No:12',
      phone: '+90 252 316 18 75',
      whatsapp: null,
      workingHours: '08:30 - 17:30',
      services: ['Hukuk Davaları', 'İcra İşlemleri', 'Noter İşlemleri', 'Hukuki Danışmanlık'],
      image: 'Courthouse building, judicial institution, legal services, court of justice, government legal facility',
      coordinates: { lat: 37.0341, lng: 27.4289 }
    },
    {
      id: 13,
      name: 'Bodrum İtfaiye Teşkilatı',
      category: 'security',
      address: 'Konacık Mah. İtfaiye Cad. No:5',
      phone: '+90 252 316 24 60',
      whatsapp: '+90 252 316 24 60',
      workingHours: '24 Saat',
      services: ['Yangın Söndürme', 'Arama Kurtarma', 'Ambulans', 'Acil Müdahale'],
      image: 'Fire station building, emergency services, fire department, rescue services, public safety facility',
      coordinates: { lat: 37.0456, lng: 27.4198 }
    }
  ];

  const handleCall = (phone) => {
    window.location.href = `tel:${phone}`;
  };

  const handleDirections = (coordinates) => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${coordinates.lat},${coordinates.lng}`;
    window.open(url, '_blank');
  };

  const handleWhatsApp = (phone, name) => {
    const message = `Merhaba ${name}, hizmetleriniz hakkında bilgi almak istiyorum.`;
    const whatsappUrl = `https://wa.me/${phone.replace(/\s+/g, '').replace('+', '')}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const filteredInstitutions = selectedCategory === 'all' 
    ? institutions 
    : institutions.filter(inst => inst.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-arrow-left-line text-xl text-gray-700"></i>
            </Link>
            <h1 className="text-lg font-semibold text-gray-800">Kamu Kurumları</h1>
          </div>
          <div className="flex items-center gap-4">
            <i className="ri-search-line text-xl text-gray-600"></i>
            <Link href="/map">
              <i className="ri-map-pin-line text-xl text-gray-600"></i>
            </Link>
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
                    ? 'bg-red-500 text-white'
                    : 'bg-white text-gray-600 border border-gray-200'
                }`}
              >
                <i className={category.icon}></i>
                <span className="text-sm font-medium">{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Emergency Numbers */}
        <div className="px-4 mb-6">
          <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl p-4 text-white">
            <h3 className="font-bold mb-3 flex items-center gap-2">
              <i className="ri-alarm-warning-line text-xl"></i>
              Acil Durum Numaraları
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <button 
                onClick={() => handleCall('112')}
                className="bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center"
              >
                <div className="font-bold text-lg">112</div>
                <div className="text-sm opacity-90">Acil Çağrı</div>
              </button>
              <button 
                onClick={() => handleCall('110')}
                className="bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center"
              >
                <div className="font-bold text-lg">110</div>
                <div className="text-sm opacity-90">İtfaiye</div>
              </button>
              <button 
                onClick={() => handleCall('155')}
                className="bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center"
              >
                <div className="font-bold text-lg">155</div>
                <div className="text-sm opacity-90">Polis</div>
              </button>
              <button 
                onClick={() => handleCall('156')}
                className="bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center"
              >
                <div className="font-bold text-lg">156</div>
                <div className="text-sm opacity-90">Jandarma</div>
              </button>
            </div>
          </div>
        </div>

        {/* Institutions List */}
        <div className="px-4 space-y-4">
          {filteredInstitutions.map(institution => (
            <div key={institution.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="relative h-32">
                <img
                  src={`https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28institution.image%29%7D&width=375&height=130&seq=government-${institution.id}&orientation=landscape`}
                  alt={institution.name}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute top-3 right-3">
                  <span className="bg-white/90 backdrop-blur-sm text-xs font-medium px-2 py-1 rounded-full text-gray-700">
                    {categories.find(c => c.id === institution.category)?.name}
                  </span>
                </div>
              </div>

              <div className="p-4">
                <h3 className="text-lg font-bold text-gray-800 mb-2">{institution.name}</h3>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-start gap-2">
                    <i className="ri-map-pin-line text-gray-400 text-sm mt-0.5"></i>
                    <span className="text-sm text-gray-600 flex-1">{institution.address}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <i className="ri-time-line text-gray-400 text-sm"></i>
                    <span className="text-sm text-gray-600">{institution.workingHours}</span>
                  </div>
                </div>

                {/* Services */}
                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-800 mb-2">Hizmetler:</h4>
                  <div className="flex flex-wrap gap-2">
                    {institution.services.slice(0, 3).map((service, index) => (
                      <span
                        key={index}
                        className="bg-red-100 text-red-700 text-xs px-2 py-1 rounded-full"
                      >
                        {service}
                      </span>
                    ))}
                    {institution.services.length > 3 && (
                      <span className="text-xs text-gray-500 px-2 py-1">
                        +{institution.services.length - 3} daha
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {institution.whatsapp && (
                      <button 
                        onClick={() => handleWhatsApp(institution.whatsapp, institution.name)}
                        className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center"
                      >
                        <i className="ri-whatsapp-line text-green-600 text-sm"></i>
                      </button>
                    )}
                    <button 
                      onClick={() => handleDirections(institution.coordinates)}
                      className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center"
                    >
                      <i className="ri-navigation-line text-blue-600 text-sm"></i>
                    </button>
                    <button className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                      <i className="ri-share-line text-gray-600 text-sm"></i>
                    </button>
                  </div>
                  <button 
                    onClick={() => handleCall(institution.phone)}
                    className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white text-sm font-medium rounded-full"
                  >
                    <i className="ri-phone-line text-sm"></i>
                    Ara
                  </button>
                </div>
                
                {/* Phone Number Display */}
                <div className="flex items-center gap-1 pt-3 border-t border-gray-100 mt-3">
                  <i className="ri-phone-line text-gray-400 text-sm"></i>
                  <span className="text-sm text-gray-600">{institution.phone}</span>
                </div>
              </div>
            </div>
          ))}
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
