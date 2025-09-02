'use client';
import { useState } from 'react';
import Link from 'next/link';

interface Event {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
  date: string;
  time: string;
  location: string;
  price: string;
  capacity: number;
  attendees: number;
  organizer: string;
  tags: string[];
}

export default function EventsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDate, setSelectedDate] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', name: 'Tümü', count: 18 },
    { id: 'music', name: 'Müzik', count: 6 },
    { id: 'culture', name: 'Kültür', count: 4 },
    { id: 'food', name: 'Yemek', count: 3 },
    { id: 'sport', name: 'Spor', count: 2 },
    { id: 'art', name: 'Sanat', count: 3 }
  ];

  const dateFilters = [
    { id: 'all', name: 'Tüm Tarihler' },
    { id: 'today', name: 'Bugün' },
    { id: 'tomorrow', name: 'Yarın' },
    { id: 'weekend', name: 'Hafta Sonu' },
    { id: 'nextweek', name: 'Gelecek Hafta' }
  ];

  const events: Event[] = [
    {
      id: '1',
      title: 'Bodrum Jazz Festival 2024',
      description: 'Uluslararası sanatçıların katılacağı muhteşem jazz festivali. Deniz kenarında unutulmaz bir müzik deneyimi.',
      image: 'https://readdy.ai/api/search-image?query=Jazz%20festival%20stage%20at%20seaside%20Bodrum%2C%20evening%20performance%2C%20musicians%20with%20instruments%2C%20audience%20silhouettes%2C%20Mediterranean%20backdrop%2C%20warm%20stage%20lights&width=400&height=250&seq=event1&orientation=landscape',
      category: 'music',
      date: '2024-07-15',
      time: '20:00',
      location: 'Bodrum Marina',
      price: '₺150',
      capacity: 2000,
      attendees: 1247,
      organizer: 'Bodrum Belediyesi',
      tags: ['Jazz', 'Müzik', 'Festival']
    },
    {
      id: '2',
      title: 'Geleneksel Bodrum Yemek Festivali',
      description: 'Bodrum\'un yerel lezzetlerini keşfedin. Ünlü şeflerden masterclass\'lar ve tadım etkinlikleri.',
      image: 'https://readdy.ai/api/search-image?query=Traditional%20Turkish%20food%20festival%20Bodrum%2C%20outdoor%20cooking%20demonstrations%2C%20local%20chefs%2C%20colorful%20food%20displays%2C%20Mediterranean%20cuisine%2C%20cultural%20event&width=400&height=250&seq=event2&orientation=landscape',
      category: 'food',
      date: '2024-06-20',
      time: '18:00',
      location: 'Bodrum Kalesi Bahçesi',
      price: '₺75',
      capacity: 500,
      attendees: 342,
      organizer: 'Bodrum Aşçılar Derneği',
      tags: ['Yemek', 'Kültür', 'Festival']
    },
    {
      id: '3',
      title: 'Sualtı Fotoğrafçılığı Sergisi',
      description: 'Bodrum\'un deniz altı güzelliklerini gösteren fotoğraf sergisi. Ünlü sualtı fotoğrafçılarının eserleri.',
      image: 'https://readdy.ai/api/search-image?query=Underwater%20photography%20exhibition%2C%20marine%20life%20photos%2C%20gallery%20display%2C%20artistic%20underwater%20scenes%2C%20Mediterranean%20sea%20creatures%2C%20professional%20photography%20exhibition&width=400&height=250&seq=event3&orientation=landscape',
      category: 'art',
      date: '2024-06-25',
      time: '10:00',
      location: 'Bodrum Sanat Galerisi',
      price: 'Ücretsiz',
      capacity: 200,
      attendees: 89,
      organizer: 'Bodrum Sanat Vakfı',
      tags: ['Sanat', 'Fotoğraf', 'Deniz']
    },
    {
      id: '4',
      title: 'Bodrum Yarı Maratonu',
      description: 'Tarihi Bodrum sokaklarında koşu yarışması. Profesyonel ve amatör koşucular için farklı kategoriler.',
      image: 'https://readdy.ai/api/search-image?query=Marathon%20runners%20in%20Bodrum%2C%20historic%20castle%20background%2C%20coastal%20running%20route%2C%20athletic%20competition%2C%20Mediterranean%20landscape%2C%20sports%20event&width=400&height=250&seq=event4&orientation=landscape',
      category: 'sport',
      date: '2024-06-30',
      time: '07:00',
      location: 'Bodrum Merkez',
      price: '₺50',
      capacity: 1000,
      attendees: 678,
      organizer: 'Bodrum Atletizm Kulübü',
      tags: ['Spor', 'Koşu', 'Maraton']
    },
    {
      id: '5',
      title: 'Klasik Müzik Konseri',
      description: 'İstanbul Devlet Opera ve Balesi solistlerinin muhteşem performansı. Bodrum Kalesi\'nde unutulmaz bir gece.',
      image: 'https://readdy.ai/api/search-image?query=Classical%20music%20concert%20at%20Bodrum%20Castle%2C%20orchestra%20performance%2C%20evening%20outdoor%20concert%2C%20historic%20venue%2C%20elegant%20musical%20event&width=400&height=250&seq=event5&orientation=landscape',
      category: 'music',
      date: '2024-07-05',
      time: '21:00',
      location: 'Bodrum Kalesi Avlusu',
      price: '₺200',
      capacity: 300,
      attendees: 156,
      organizer: 'Bodrum Kültür Merkezi',
      tags: ['Klasik Müzik', 'Opera', 'Konser']
    },
    {
      id: '6',
      title: 'Halk Oyunları Gösterisi',
      description: 'Türkiye\'nin farklı bölgelerinden halk oyunları gösterisi. Geleneksel kıyafetler ve müzik eşliğinde.',
      image: 'https://readdy.ai/api/search-image?query=Turkish%20folk%20dance%20performance%2C%20traditional%20costumes%2C%20cultural%20show%2C%20outdoor%20stage%2C%20colorful%20traditional%20clothing%2C%20dance%20performance&width=400&height=250&seq=event6&orientation=landscape',
      category: 'culture',
      date: '2024-07-10',
      time: '19:30',
      location: 'Bodrum Amfitiyatro',
      price: '₺40',
      capacity: 800,
      attendees: 423,
      organizer: 'Bodrum Halk Eğitim Merkezi',
      tags: ['Halk Oyunları', 'Kültür', 'Gösteri']
    }
  ];

  const filteredEvents = events.filter(event => {
    const matchesCategory = selectedCategory === 'all' || event.category === selectedCategory;
    const matchesSearch = event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         event.location.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="fixed top-0 left-0 right-0 bg-white shadow-sm z-40">
        <div className="max-w-md mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <Link href="/" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-arrow-left-line text-xl text-gray-700"></i>
            </Link>
            <h1 className="text-lg font-semibold text-gray-900">Etkinlikler</h1>
            <Link href="/events/create" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-calendar-event-line text-xl text-blue-600"></i>
            </Link>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="pt-16 px-4">
        <div className="max-w-md mx-auto">
          {/* Search */}
          <div className="mb-4">
            <div className="relative">
              <i className="ri-search-line absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
              <input
                type="text"
                placeholder="Etkinlik ara..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 bg-white rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Date Filter */}
          <div className="mb-4">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {dateFilters.map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setSelectedDate(filter.id)}
                  className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium ${
                    selectedDate === filter.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-600 border border-gray-200'
                  }`}
                >
                  {filter.name}
                </button>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div className="mb-6">
            <div className="grid grid-cols-3 gap-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`p-3 rounded-xl text-center ${
                    selectedCategory === category.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-600 border border-gray-200'
                  }`}
                >
                  <div className="text-sm font-medium">{category.name}</div>
                  <div className="text-xs opacity-70">{category.count}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Featured Event */}
          <div className="mb-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-3">Öne Çıkan Etkinlik</h2>
            <Link href={`/events/${filteredEvents[0]?.id}`} className="block">
              <div className="bg-white rounded-2xl overflow-hidden shadow-sm">
                <div className="relative h-48">
                  <img
                    src={filteredEvents[0]?.image}
                    alt={filteredEvents[0]?.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="px-3 py-1 bg-red-500 text-white text-xs font-medium rounded-full">
                      Popüler
                    </span>
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black/50 text-white px-2 py-1 rounded text-xs">
                    {filteredEvents[0]?.attendees}/{filteredEvents[0]?.capacity}
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <i className="ri-calendar-line text-blue-600"></i>
                    <span className="text-sm text-gray-600">
                      {new Date(filteredEvents[0]?.date || '').toLocaleDateString('tr-TR')}
                    </span>
                    <span className="text-sm text-gray-600">•</span>
                    <span className="text-sm text-gray-600">{filteredEvents[0]?.time}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {filteredEvents[0]?.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                    {filteredEvents[0]?.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-gray-500">
                      <i className="ri-map-pin-line text-sm"></i>
                      <span className="text-sm">{filteredEvents[0]?.location}</span>
                    </div>
                    <span className="text-blue-600 font-semibold">{filteredEvents[0]?.price}</span>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          {/* Events List */}
          <div className="space-y-4">
            <h2 className="text-lg font-semibold text-gray-900">Tüm Etkinlikler</h2>
            {filteredEvents.slice(1).map((event) => (
              <Link key={event.id} href={`/events/${event.id}`} className="block">
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <div className="flex gap-3">
                    <div className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={event.image}
                        alt={event.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-full">
                          {categories.find(c => c.id === event.category)?.name}
                        </span>
                        <span className="text-xs text-gray-500">
                          {new Date(event.date).toLocaleDateString('tr-TR')}
                        </span>
                      </div>
                      <h3 className="text-base font-semibold text-gray-900 mb-1 line-clamp-1">
                        {event.title}
                      </h3>
                      <p className="text-gray-600 text-sm mb-2 line-clamp-2">
                        {event.description}
                      </p>
                      <div className="flex items-center justify-between text-xs text-gray-500">
                        <div className="flex items-center gap-1">
                          <i className="ri-map-pin-line"></i>
                          <span>{event.location}</span>
                        </div>
                        <span className="text-blue-600 font-semibold">{event.price}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Load More */}
          <div className="mt-6 text-center">
            <button className="px-6 py-3 bg-white text-gray-600 rounded-xl border border-gray-200 font-medium">
              Daha Fazla Göster
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}