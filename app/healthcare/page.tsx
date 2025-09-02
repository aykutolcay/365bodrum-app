
'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function HealthcarePage() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'Tümü', icon: 'ri-hospital-line' },
    { id: 'hospital', name: 'Hastane', icon: 'ri-building-2-line' },
    { id: 'clinic', name: 'Klinik', icon: 'ri-first-aid-kit-line' },
    { id: 'pharmacy', name: 'Eczane', icon: 'ri-medicine-bottle-line' },
    { id: 'dentist', name: 'Diş Hekimi', icon: 'ri-tooth-line' },
    { id: 'lab', name: 'Laboratuvar', icon: 'ri-test-tube-line' }
  ];

  const healthcareFacilities = [
    {
      id: 1,
      name: 'Bodrum Devlet Hastanesi',
      category: 'hospital',
      type: 'Devlet Hastanesi',
      specialization: 'Genel Sağlık Hizmetleri',
      rating: 4.3,
      phone: '+90 252 313 14 20',
      whatsapp: '+90 252 313 14 20',
      address: 'Gümbet Mahallesi, Hastane Caddesi No:15',
      services: ['Acil Servis', 'Poliklinik', 'Ameliyathane', 'Radyoloji', 'Laboratuvar'],
      workingHours: '24 Saat',
      emergency: true,
      image: 'Modern public hospital building, healthcare facility, medical center, emergency services, Turkish state hospital architecture'
    },
    {
      id: 2,
      name: 'Acıbadem Bodrum Hastanesi',
      category: 'hospital',
      type: 'Özel Hastane',
      specialization: 'Kapsamlı Sağlık Hizmetleri',
      rating: 4.8,
      phone: '+90 252 311 35 00',
      whatsapp: '+90 252 311 35 00',
      address: 'Konacık Mahallesi, Atatürk Bulvarı No:189',
      services: ['Kalp Cerrahisi', 'Onkoloji', 'Kadın Doğum', 'Estetik Cerrahi', 'Check-up'],
      workingHours: '24 Saat',
      emergency: true,
      image: 'Premium private hospital, luxury healthcare facility, modern medical center, high-quality medical services'
    },
    {
      id: 3,
      name: 'Medical Park Bodrum',
      category: 'hospital',
      type: 'Özel Hastane',
      specialization: 'İleri Teknoloji Sağlık',
      rating: 4.7,
      phone: '+90 252 311 15 00',
      whatsapp: null,
      address: 'Yalıkavak Mahallesi, Marina Caddesi No:25',
      services: ['Beyin Cerrahisi', 'Ortopedi', 'Göz Hastalıkları', 'Üroloji', 'Fizik Tedavi'],
      workingHours: '24 Saat',
      emergency: true,
      image: 'High-tech medical facility, advanced healthcare technology, specialized medical treatments, modern hospital interior'
    },
    {
      id: 4,
      name: 'Bodrum Merkez Sağlık Ocağı',
      category: 'clinic',
      type: 'Sağlık Ocağı',
      specialization: 'Aile Hekimliği Hizmetleri',
      rating: 4.2,
      phone: '+90 252 316 23 45',
      whatsapp: '+90 252 316 23 45',
      address: 'Kale Mah. Sağlık Sok. No:8',
      services: ['Aile Hekimliği', 'Aşı Hizmetleri', 'Bebek Takibi', 'Kronik Hastalık Takibi'],
      workingHours: '08:00 - 17:00',
      emergency: false,
      image: 'Health center building, primary healthcare facility, medical clinic, family medicine center, community health services'
    },
    {
      id: 5,
      name: 'Gümbet Sağlık Ocağı',
      category: 'clinic',
      type: 'Sağlık Ocağı',
      specialization: 'Temel Sağlık Hizmetleri',
      rating: 4.1,
      phone: '+90 252 316 85 92',
      whatsapp: '+90 252 316 85 92',
      address: 'Gümbet Mah. Çevre Yolu No:24',
      services: ['Aile Hekimliği', 'Hemşirelik Hizmetleri', 'İlk Yardım', 'Sağlık Eğitimi'],
      workingHours: '08:00 - 17:00',
      emergency: false,
      image: 'Local health clinic, primary care facility, neighborhood health center, medical services building'
    },
    {
      id: 6,
      name: 'Turgutreis Sağlık Ocağı',
      category: 'clinic',
      type: 'Sağlık Ocağı',
      specialization: 'Aile Hekimliği ve Koruyucu Sağlık',
      rating: 4.3,
      phone: '+90 252 382 10 55',
      whatsapp: '+90 252 382 10 55',
      address: 'Turgutreis Mah. Barbaros Cad. No:67',
      services: ['Aile Hekimliği', 'Kadın Sağlığı', 'Çocuk Sağlığı', 'Yaşlı Bakımı'],
      workingHours: '08:00 - 17:00',
      emergency: false,
      image: 'Community health center, family medicine clinic, healthcare facility, medical services center'
    },
    {
      id: 7,
      name: 'Yalıkavak Sağlık Ocağı',
      category: 'clinic',
      type: 'Sağlık Ocağı',
      specialization: 'Birinci Basamak Sağlık Hizmetleri',
      rating: 4.0,
      phone: '+90 252 385 40 20',
      whatsapp: '+90 252 385 40 20',
      address: 'Yalıkavak Mah. Sahil Cad. No:89',
      services: ['Aile Hekimliği', 'Ebe Hizmetleri', 'Laboratuvar', 'Fizik Tedavi'],
      workingHours: '08:00 - 17:00',
      emergency: false,
      image: 'Coastal health clinic, seaside medical center, primary healthcare facility, family medicine services'
    },
    {
      id: 8,
      name: 'Ortakent Sağlık Ocağı',
      category: 'clinic',
      type: 'Sağlık Ocağı',
      specialization: 'Temel Sağlık ve Koruyucu Hizmetler',
      rating: 4.1,
      phone: '+90 252 348 20 15',
      whatsapp: null,
      address: 'Ortakent Mah. Cumhuriyet Cad. No:45',
      services: ['Aile Hekimliği', 'Diyabet Takibi', 'Tansiyon Kontrolü', 'EKG'],
      workingHours: '08:00 - 17:00',
      emergency: false,
      image: 'Rural health center, primary care clinic, medical facility, community health services building'
    },
    {
      id: 9,
      name: 'Bodrum Ağız ve Diş Sağlığı',
      category: 'dentist',
      type: 'Diş Kliniği',
      specialization: 'Diş Tedavileri ve Estetik',
      rating: 4.6,
      phone: '+90 252 316 45 67',
      whatsapp: '+90 252 316 45 67',
      address: 'Çarşı Mahallesi, Neyzen Tevfik Cad. No:42',
      services: ['Diş Dolgusu', 'İmplant', 'Ortodonti', 'Diş Beyazlatma', 'Protez'],
      workingHours: '09:00 - 19:00',
      emergency: false,
      image: 'Modern dental clinic, dental care services, oral health treatment, dentist office with modern equipment'
    },
    {
      id: 10,
      name: 'Bodrum Merkez Eczanesi',
      category: 'pharmacy',
      type: 'Eczane',
      specialization: 'İlaç ve Sağlık Ürünleri',
      rating: 4.4,
      phone: '+90 252 316 23 45',
      whatsapp: null,
      address: 'Kale Mahallesi, Cumhuriyet Cad. No:18',
      services: ['Reçeteli İlaç', 'Reçetesiz İlaç', 'Vitamin', 'Medikal Ürün', 'Kan Basıncı Ölçümü'],
      workingHours: '08:00 - 22:00',
      emergency: false,
      image: 'Traditional Turkish pharmacy, medication dispensing, healthcare products, pharmaceutical services'
    },
    {
      id: 11,
      name: 'Özel Bodrum Tıp Merkezi',
      category: 'clinic',
      type: 'Poliklinik',
      specialization: 'Aile Hekimliği ve Uzman Doktor',
      rating: 4.5,
      phone: '+90 252 377 34 56',
      whatsapp: '+90 252 377 34 56',
      address: 'Turgutreis Mahallesi, Atatürk Cad. No:78',
      services: ['Dahiliye', 'Çocuk Hastalıkları', 'Kadın Hastalıkları', 'Diyetisyen', 'Psikolog'],
      workingHours: '08:30 - 18:30',
      emergency: false,
      image: 'Private medical clinic, family medicine, specialist doctors, outpatient services, healthcare consultation'
    },
    {
      id: 12,
      name: 'Bodrum Laboratuvar Merkezi',
      category: 'lab',
      type: 'Tıbbi Laboratuvar',
      specialization: 'Tahlil ve Teşhis Hizmetleri',
      rating: 4.3,
      phone: '+90 252 313 67 89',
      whatsapp: null,
      address: 'Gümbet Mahallesi, Adnan Menderes Cad. No:34',
      services: ['Kan Tahlili', 'İdrar Tahlili', 'Hormon Testi', 'Vitamin Testi', 'Check-up Paketleri'],
      workingHours: '07:00 - 17:00',
      emergency: false,
      image: 'Medical laboratory, blood tests, diagnostic services, healthcare testing facility, clinical analysis'
    },
    {
      id: 13,
      name: 'Gece Nöbetçi Eczane',
      category: 'pharmacy',
      type: 'Nöbetçi Eczane',
      specialization: '24 Saat Eczane Hizmeti',
      rating: 4.2,
      phone: '+90 252 316 78 90',
      whatsapp: '+90 252 316 78 90',
      address: 'Konacık Mahallesi, Şehit Fethi Bey Cad. No:12',
      services: ['24 Saat Hizmet', 'Acil İlaç', 'Bebek Ürünleri', 'Tıbbi Malzeme', 'İlk Yardım'],
      workingHours: '24 Saat (Nöbetli)',
      emergency: true,
      image: '24-hour pharmacy, night duty pharmacy, emergency medication, late night pharmaceutical services'
    }
  ];

  const emergencyNumbers = [
    { number: '112', service: 'Ambulans', icon: 'ri-truck-line' },
    { number: '118', service: 'Hastane Bilgi', icon: 'ri-information-line' },
    { number: '184', service: 'Alo Eczane', icon: 'ri-medicine-bottle-line' }
  ];

  const handleCall = (phone) => {
    window.location.href = `tel:${phone}`;
  };

  const handleWhatsApp = (phone, name) => {
    const message = `Merhaba ${name}, randevu almak istiyorum.`;
    const whatsappUrl = `https://wa.me/${phone.replace(/\s+/g, '').replace('+', '')}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleDirections = (address) => {
    const encodedAddress = encodeURIComponent(address + ', Bodrum, Muğla');
    const url = `https://www.google.com/maps/search/${encodedAddress}`;
    window.open(url, '_blank');
  };

  const filteredFacilities = selectedCategory === 'all' 
    ? healthcareFacilities 
    : healthcareFacilities.filter(facility => facility.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-arrow-left-line text-xl text-gray-700"></i>
            </Link>
            <h1 className="text-lg font-semibold text-gray-800">Sağlık</h1>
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
        {/* Emergency Numbers */}
        <div className="px-4 py-4">
          <div className="bg-gradient-to-r from-red-500 to-pink-500 rounded-2xl p-4 text-white">
            <h3 className="font-bold mb-3 flex items-center gap-2">
              <i className="ri-alarm-warning-line text-xl"></i>
              Acil Sağlık Hatları
            </h3>
            <div className="grid grid-cols-3 gap-2">
              {emergencyNumbers.map((emergency, index) => (
                <button 
                  key={index}
                  onClick={() => handleCall(emergency.number)}
                  className="bg-white/20 backdrop-blur-sm rounded-xl p-3 text-center"
                >
                  <i className={`${emergency.icon} text-lg mb-1`}></i>
                  <div className="font-bold text-sm">{emergency.number}</div>
                  <div className="text-xs opacity-90">{emergency.service}</div>
                </button>
              ))}
            </div>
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
                    ? 'bg-pink-500 text-white'
                    : 'bg-white text-gray-600 border border-gray-200'
                }`}
              >
                <i className={category.icon}></i>
                <span className="text-sm font-medium">{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Healthcare Facilities List */}
        <div className="px-4 space-y-4">
          {filteredFacilities.map(facility => (
            <div key={facility.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="relative h-32">
                <img
                  src={`https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28facility.image%29%7D&width=375&height=130&seq=healthcare-${facility.id}&orientation=landscape`}
                  alt={facility.name}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute top-3 right-3 flex gap-2">
                  {facility.emergency && (
                    <span className="bg-red-500 text-white text-xs font-medium px-2 py-1 rounded-full">
                      Acil
                    </span>
                  )}
                  <div className="flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-full">
                    <i className="ri-star-fill text-yellow-400 text-xs"></i>
                    <span className="text-xs font-medium text-gray-700">{facility.rating}</span>
                  </div>
                </div>
                <div className="absolute top-3 left-3">
                  <span className="bg-pink-500 text-white text-xs font-medium px-2 py-1 rounded-full">
                    {facility.type}
                  </span>
                </div>
              </div>

              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">{facility.name}</h3>
                    <p className="text-sm text-gray-600 mt-1">{facility.specialization}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-gray-500">{facility.workingHours}</div>
                  </div>
                </div>

                <div className="flex items-start gap-2 mb-3">
                  <i className="ri-map-pin-line text-gray-400 text-sm mt-0.5"></i>
                  <span className="text-sm text-gray-600 flex-1">{facility.address}</span>
                </div>

                {/* Services */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {facility.services.slice(0, 4).map((service, index) => (
                      <span
                        key={index}
                        className="bg-pink-100 text-pink-700 text-xs px-2 py-1 rounded-full"
                      >
                        {service}
                      </span>
                    ))}
                    {facility.services.length > 4 && (
                      <span className="text-xs text-gray-500 px-2 py-1">
                        +{facility.services.length - 4} daha
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {facility.whatsapp && (
                      <button 
                        onClick={() => handleWhatsApp(facility.whatsapp, facility.name)}
                        className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center"
                      >
                        <i className="ri-whatsapp-line text-green-600 text-sm"></i>
                      </button>
                    )}
                    <button 
                      onClick={() => handleDirections(facility.address)}
                      className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center"
                    >
                      <i className="ri-navigation-line text-blue-600 text-sm"></i>
                    </button>
                    <button className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                      <i className="ri-share-line text-gray-600 text-sm"></i>
                    </button>
                  </div>
                  <button 
                    onClick={() => handleCall(facility.phone)}
                    className="flex items-center gap-2 px-4 py-2 bg-pink-500 text-white text-sm font-medium rounded-full"
                  >
                    <i className="ri-phone-line text-sm"></i>
                    {facility.emergency ? 'Acil Ara' : 'Ara'}
                  </button>
                </div>
                
                {/* Phone Number Display */}
                <div className="flex items-center gap-1 pt-3 border-t border-gray-100 mt-3">
                  <i className="ri-phone-line text-gray-400 text-sm"></i>
                  <span className="text-sm text-gray-600">{facility.phone}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Health Tips */}
        <div className="px-4 mt-6">
          <div className="bg-gradient-to-r from-green-500 to-blue-500 rounded-2xl p-4 text-white">
            <div className="flex items-start gap-3">
              <i className="ri-heart-pulse-line text-2xl opacity-80"></i>
              <div>
                <h3 className="font-semibold mb-2">Sağlık İpucu</h3>
                <p className="text-sm opacity-90">
                  Yaz aylarında bol bol su için, güneş koruyucu kullanın ve düzenli egzersiz yapmayı unutmayın. 
                  Acil durumlarda 112'yi arayabilirsiniz.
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
