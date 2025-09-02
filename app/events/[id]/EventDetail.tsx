
'use client';
import { useState } from 'react';
import Link from 'next/link';

interface Event {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  image: string;
  gallery: string[];
  category: string;
  date: string;
  time: string;
  endDate: string;
  endTime: string;
  location: string;
  address: string;
  price: string;
  capacity: number;
  attendees: number;
  organizer: string;
  organizerLogo: string;
  tags: string[];
  features: string[];
}

export default function EventDetail({ eventId }: { eventId: string }) {
  const [isInterested, setIsInterested] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);

  const event: Event = {
    id: eventId,
    title: 'Bodrum Jazz Festival 2024',
    description: 'Uluslararası sanatçıların katılacağı muhteşem jazz festivali. Deniz kenarında unutulmaz bir müzik deneyimi.',
    fullDescription: `Bodrum Jazz Festival, her yıl yaz aylarında düzenlenen ve uluslararası jazz sanatçılarını ağırlayan prestijli bir etkinliktir. Bu yıl 15. kez düzenlenecek olan festival, 3 gün boyunca devam edecek.

Festival boyunca dünya çapında tanınmış jazz müzisyenleri sahne alacak. Ana sahne Marina'da kurulacak olup, deniz manzarası eşliğinde unutulmaz performanslar sergilenecek.

Etkinlik programında:
• Gece 20:00 - 21:30: Ana konser
• Gece 22:00 - 23:00: Jam session
• Gece 23:30 - 01:00: After party

Biletler sınırlı sayıda olup, erken rezervasyon önerilir. VIP paketlerde backstage erişimi ve sanatçılarla tanışma imkanı bulunmaktadır.`,
    image: 'https://readdy.ai/api/search-image?query=Jazz%20festival%20stage%20at%20seaside%20Bodrum%2C%20evening%20performance%2C%20musicians%20with%20instruments%2C%20audience%20silhouettes%2C%20Mediterranean%20backdrop%2C%20warm%20stage%20lights&width=400&height=300&seq=eventdetail1&orientation=landscape',
    gallery: [
      'https://readdy.ai/api/search-image?query=Jazz%20musicians%20performing%20on%20outdoor%20stage%2C%20saxophone%20player%2C%20evening%20concert%2C%20warm%20lighting&width=300&height=200&seq=gallery1&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Bodrum%20marina%20at%20night%2C%20jazz%20festival%20atmosphere%2C%20people%20enjoying%20music%2C%20boats%20in%20background&width=300&height=200&seq=gallery2&orientation=landscape',
      'https://readdy.ai/api/search-image?query=Jazz%20audience%20enjoying%20concert%2C%20outdoor%20festival%20setting%2C%20happy%20crowd%2C%20Mediterranean%20evening&width=300&height=200&seq=gallery3&orientation=landscape'
    ],
    category: 'music',
    date: '2024-07-15',
    time: '20:00',
    endDate: '2024-07-17',
    endTime: '01:00',
    location: 'Bodrum Marina',
    address: 'Bodrum Marina, Kumbahçe Mah. Cumhuriyet Cad. No:32 Bodrum/Muğla',
    price: '₺150',
    capacity: 2000,
    attendees: 1247,
    organizer: 'Bodrum Belediyesi',
    organizerLogo: 'https://readdy.ai/api/search-image?query=Municipal%20logo%2C%20official%20emblem%2C%20blue%20and%20white%20colors%2C%20professional%20design&width=100&height=100&seq=organizer1&orientation=squarish',
    tags: ['Jazz', 'Müzik', 'Festival', 'Canlı Müzik'],
    features: ['Açık Hava', 'Deniz Manzarası', 'VIP Seçenekleri', 'Backstage Erişimi', 'Otopark']
  };

  const handleInterested = () => {
    setIsInterested(!isInterested);
  };

  return (
    <div className="min-h-screen bg-white pb-20">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-sm z-40">
        <div className="max-w-md mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <Link href="/events" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-arrow-left-line text-xl text-gray-700"></i>
            </Link>
            <div className="flex items-center gap-2">
              <button 
                onClick={handleInterested}
                className="w-8 h-8 flex items-center justify-center"
              >
                <i className={`ri-heart-${isInterested ? 'fill' : 'line'} text-xl ${isInterested ? 'text-red-500' : 'text-gray-700'}`}></i>
              </button>
              <button className="w-8 h-8 flex items-center justify-center">
                <i className="ri-share-line text-xl text-gray-700"></i>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="pt-16">
        {/* Hero Image */}
        <div className="relative h-64">
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
          <div className="absolute bottom-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
            {event.attendees}/{event.capacity} katılımcı
          </div>
        </div>

        <div className="px-4 -mt-8 relative z-10">
          <div className="max-w-md mx-auto">
            {/* Event Info Card */}
            <div className="bg-white rounded-2xl p-6 shadow-lg mb-6">
              {/* Category & Date */}
              <div className="flex items-center gap-2 mb-3">
                <span className="px-3 py-1 bg-blue-100 text-blue-600 text-xs font-medium rounded-full">
                  Müzik
                </span>
                <span className="px-3 py-1 bg-red-100 text-red-600 text-xs font-medium rounded-full">
                  Popüler
                </span>
              </div>

              {/* Title */}
              <h1 className="text-2xl font-bold text-gray-900 mb-4">
                {event.title}
              </h1>

              {/* Date & Time */}
              <div className="flex items-center gap-4 mb-4 p-4 bg-gray-50 rounded-xl">
                <div className="text-center">
                  <i className="ri-calendar-line text-2xl text-blue-600 mb-1"></i>
                  <div className="text-xs text-gray-500">Tarih</div>
                  <div className="text-sm font-medium">15-17 Temmuz</div>
                </div>
                <div className="text-center">
                  <i className="ri-time-line text-2xl text-blue-600 mb-1"></i>
                  <div className="text-xs text-gray-500">Saat</div>
                  <div className="text-sm font-medium">20:00 - 01:00</div>
                </div>
                <div className="text-center">
                  <i className="ri-map-pin-line text-2xl text-blue-600 mb-1"></i>
                  <div className="text-xs text-gray-500">Konum</div>
                  <div className="text-sm font-medium">Marina</div>
                </div>
              </div>

              {/* Organizer */}
              <div className="flex items-center gap-3 mb-4 p-3 bg-gray-50 rounded-xl">
                <img
                  src={event.organizerLogo}
                  alt={event.organizer}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900">Organizatör</p>
                  <p className="text-xs text-gray-600">{event.organizer}</p>
                </div>
                <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg">
                  Takip Et
                </button>
              </div>

              {/* Price & Ticket */}
              <div className="flex items-center justify-between mb-6 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl">
                <div>
                  <p className="text-sm text-gray-600">Başlangıç fiyatı</p>
                  <p className="text-2xl font-bold text-blue-600">{event.price}</p>
                </div>
                <button className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-xl">
                  Bilet Al
                </button>
              </div>

              {/* Description */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Etkinlik Hakkında</h3>
                <p className="text-gray-700 text-sm leading-relaxed mb-4">
                  {event.description}
                </p>
                <div className="text-gray-700 text-sm leading-relaxed whitespace-pre-line">
                  {event.fullDescription}
                </div>
              </div>

              {/* Features */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Özellikler</h3>
                <div className="flex flex-wrap gap-2">
                  {event.features.map((feature, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-green-100 text-green-700 text-xs rounded-full"
                    >
                      ✓ {feature}
                    </span>
                  ))}
                </div>
              </div>

              {/* Gallery */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Galeri</h3>
                <div className="grid grid-cols-3 gap-2">
                  {event.gallery.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedImage(index)}
                      className="aspect-square rounded-lg overflow-hidden"
                    >
                      <img
                        src={image}
                        alt={`Galeri ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Location */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Konum</h3>
                <div className="p-4 bg-gray-50 rounded-xl">
                  <div className="flex items-start gap-3">
                    <i className="ri-map-pin-line text-blue-600 text-xl mt-1"></i>
                    <div className="flex-1">
                      <p className="font-medium text-gray-900">{event.location}</p>
                      <p className="text-sm text-gray-600 mt-1">{event.address}</p>
                    </div>
                  </div>
                  <button className="w-full mt-3 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium">
                    Haritada Göster
                  </button>
                </div>
              </div>

              {/* Tags */}
              <div className="mb-6">
                <div className="flex flex-wrap gap-2">
                  {event.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <button 
                  onClick={handleInterested}
                  className={`flex-1 py-3 rounded-xl font-medium ${
                    isInterested 
                      ? 'bg-red-100 text-red-600' 
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  <i className={`ri-heart-${isInterested ? 'fill' : 'line'} mr-2`}></i>
                  {isInterested ? 'İlgileniyorum' : 'İlgileniyorum'}
                </button>
                <button className="flex-1 py-3 bg-blue-600 text-white rounded-xl font-medium">
                  Bilet Al
                </button>
              </div>
            </div>

            {/* Related Events */}
            <div className="bg-white rounded-2xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Benzer Etkinlikler</h3>
              <div className="space-y-4">
                <Link href="/events/2" className="block">
                  <div className="flex gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                    <img
                      src="https://readdy.ai/api/search-image?query=Traditional%20Turkish%20food%20festival%2C%20outdoor%20cooking%2C%20cultural%20event&width=60&height=60&seq=similar1&orientation=squarish"
                      alt="Yemek Festivali"
                      className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                    />
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-gray-900 mb-1">
                        Geleneksel Bodrum Yemek Festivali
                      </h4>
                      <p className="text-xs text-gray-500 mb-1">20 Haziran • ₺75</p>
                      <p className="text-xs text-gray-600">Bodrum Kalesi Bahçesi</p>
                    </div>
                  </div>
                </Link>
                <Link href="/events/5" className="block">
                  <div className="flex gap-3 p-3 rounded-xl hover:bg-gray-50 transition-colors">
                    <img
                      src="https://readdy.ai/api/search-image?query=Classical%20music%20concert%2C%20orchestra%20performance%2C%20elegant%20venue&width=60&height=60&seq=similar2&orientation=squarish"
                      alt="Klasik Müzik"
                      className="w-16 h-16 rounded-lg object-cover flex-shrink-0"
                    />
                    <div className="flex-1">
                      <h4 className="text-sm font-medium text-gray-900 mb-1">
                        Klasik Müzik Konseri
                      </h4>
                      <p className="text-xs text-gray-500 mb-1">5 Temmuz • ₺200</p>
                      <p className="text-xs text-gray-600">Bodrum Kalesi Avlusu</p>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
