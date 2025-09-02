
'use client';

import { useState, useEffect } from 'react';

interface DigitalMenuPageProps {
  businessId: string;
}

export default function DigitalMenuPage({ businessId }: DigitalMenuPageProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [business, setBusiness] = useState(null);
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Mock data - gerçek uygulamada API'den gelecek
  const mockBusinesses = {
    'deniz-restaurant-bodrum': {
      id: 'deniz-restaurant-bodrum',
      name: 'Deniz Restaurant',
      type: 'restaurant',
      description: 'Bodrum\'un en lezzetli deniz ürünleri',
      phone: '+90 252 316 1228',
      address: 'Marina, Bodrum',
      logo: 'Mediterranean restaurant logo with sea theme, elegant design, blue and white colors, professional branding',
      categories: [
        { id: 'meze', name: 'Mezeler', icon: 'ri-bowl-line' },
        { id: 'ana-yemek', name: 'Ana Yemekler', icon: 'ri-restaurant-line' },
        { id: 'tatli', name: 'Tatlılar', icon: 'ri-cake-3-line' },
        { id: 'icecek', name: 'İçecekler', icon: 'ri-cup-line' }
      ],
      items: [
        {
          id: 1,
          category: 'meze',
          name: 'Deniz Börülcesi',
          description: 'Zeytinyağlı taze börülce, limon ve maydanoz ile',
          price: 25,
          image: 'Turkish sea beans meze, olive oil, lemon, parsley, traditional appetizer, Mediterranean cuisine, restaurant presentation',
          isPopular: true
        },
        {
          id: 2,
          category: 'meze',
          name: 'Ahtapot Salatası',
          description: 'Haşlanmış ahtapot, soğan, maydanoz, zeytinyağı',
          price: 45,
          image: 'Octopus salad, boiled octopus, onions, parsley, olive oil, Mediterranean seafood, fresh salad, restaurant quality'
        },
        {
          id: 3,
          category: 'ana-yemek',
          name: 'Izgara Levrek',
          description: 'Taze levrek, mevsim sebzeleri, pilav ile servis',
          price: 85,
          image: 'Grilled sea bass with seasonal vegetables and rice, Mediterranean cuisine, fish dish, elegant plating, restaurant quality',
          isPopular: true
        },
        {
          id: 4,
          category: 'ana-yemek',
          name: 'Karides Güveç',
          description: 'Büyük karides, domates, biber, peynir ile fırında',
          price: 75,
          image: 'Shrimp casserole with tomatoes, peppers, cheese, baked dish, Turkish cuisine, seafood specialty, clay pot cooking'
        },
        {
          id: 5,
          category: 'tatli',
          name: 'Künefe',
          description: 'Tel kadayıf, taze peynir, Antep fıstığı ile',
          price: 35,
          image: 'Traditional Turkish kunefe dessert with cheese, pistachios, sweet syrup, Middle Eastern dessert, restaurant presentation'
        },
        {
          id: 6,
          category: 'icecek',
          name: 'Taze Portakal Suyu',
          description: 'Günlük sıkılmış portakal suyu',
          price: 15,
          image: 'Fresh orange juice, daily squeezed, healthy drink, vitamin C, natural beverage, restaurant quality juice'
        }
      ]
    },
    'marmara-hotel-bodrum': {
      id: 'marmara-hotel-bodrum',
      name: 'The Marmara Bodrum',
      type: 'hotel',
      description: 'Lüks konaklama deneyimi',
      phone: '+90 252 313 8130',
      address: 'Merkez, Bodrum',
      logo: 'Luxury hotel logo, elegant design, sophisticated branding, five star hotel, premium hospitality',
      categories: [
        { id: 'deluxe', name: 'Deluxe Odalar', icon: 'ri-hotel-bed-line' },
        { id: 'suite', name: 'Suite Odalar', icon: 'ri-vip-crown-line' },
        { id: 'villa', name: 'Villalar', icon: 'ri-home-4-line' }
      ],
      items: [
        {
          id: 1,
          type: 'deluxe',
          name: 'Deluxe Deniz Manzaralı',
          description: 'Geniş balkon, minibar, klima, deniz manzarası',
          price: 1200,
          originalPrice: 1500,
          capacity: 2,
          amenities: ['Deniz Manzarası', 'Balkon', 'Minibar', 'Wi-Fi', 'Klima'],
          image: 'Luxury hotel deluxe room with sea view, modern interior, balcony, comfortable bed, elegant design, Mediterranean style'
        },
        {
          id: 2,
          type: 'suite',
          name: 'Executive Suite',
          description: 'Ayrı oturma alanı, jakuzi, premium olanaklar',
          price: 2200,
          originalPrice: 2800,
          capacity: 4,
          amenities: ['Jakuzi', 'Oturma Alanı', 'Mini Mutfak', 'Terras', 'Butler Servis'],
          image: 'Executive hotel suite with separate living area, jacuzzi, luxury amenities, premium accommodation, spacious interior'
        },
        {
          id: 3,
          type: 'villa',
          name: 'Private Villa',
          description: 'Özel havuz, bahçe, tam donanımlı mutfak',
          price: 4500,
          originalPrice: 5200,
          capacity: 6,
          amenities: ['Özel Havuz', 'Bahçe', 'Tam Mutfak', 'Barbeku', 'Otopark'],
          image: 'Private luxury villa with pool, garden, fully equipped kitchen, exclusive accommodation, premium facilities'
        }
      ]
    },
    'spa-wellness-center': {
      id: 'spa-wellness-center',
      name: 'Wellness Spa Center',
      type: 'spa',
      description: 'Dinlendirici spa deneyimi',
      phone: '+90 252 363 7051',
      address: 'Bitez, Bodrum',
      logo: 'Spa wellness center logo, zen design, relaxation theme, natural colors, wellness branding',
      categories: [
        { id: 'masaj', name: 'Masajlar', icon: 'ri-hand-heart-line' },
        { id: 'bakim', name: 'Yüz Bakımı', icon: 'ri-magic-line' },
        { id: 'paket', name: 'Paket Programlar', icon: 'ri-gift-line' }
      ],
      items: [
        {
          id: 1,
          category: 'masaj',
          name: 'Aromaterapi Masajı',
          description: '90 dakika tam vücut masajı, özel yağlar ile',
          price: 500,
          duration: 90,
          image: 'Aromatherapy massage with essential oils, spa treatment room, relaxation, wellness therapy, professional spa service'
        },
        {
          id: 2,
          category: 'bakim',
          name: 'Derin Temizlik Facial',
          description: '60 dakika yoğun yüz bakımı, anti-aging',
          price: 350,
          duration: 60,
          image: 'Deep cleansing facial treatment, anti-aging skincare, spa environment, professional facial therapy, relaxing treatment'
        },
        {
          id: 3,
          category: 'paket',
          name: 'Spa Day Paketi',
          description: 'Masaj + Facial + Türk hamamı, 4 saat deneyim',
          price: 850,
          originalPrice: 1200,
          duration: 240,
          image: 'Spa day package experience, Turkish bath, massage, facial, comprehensive wellness treatment, luxury spa facility'
        }
      ]
    }
  };

  useEffect(() => {
    // Mock API call
    setTimeout(() => {
      const businessData = mockBusinesses[businessId];
      if (businessData) {
        setBusiness(businessData);
        setMenuItems(businessData.items);
      }
      setLoading(false);
    }, 1000);
  }, [businessId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Menü yükleniyor...</p>
        </div>
      </div>
    );
  }

  if (!business) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <i className="ri-error-warning-line text-6xl text-red-500 mb-4"></i>
          <h2 className="text-xl font-bold text-gray-800 mb-2">İşletme Bulunamadı</h2>
          <p className="text-gray-600">Bu QR kod geçersiz veya işletme mevcut değil.</p>
        </div>
      </div>
    );
  }

  const filteredItems = selectedCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory || item.type === selectedCategory);

  const handleCall = () => {
    if (typeof window !== 'undefined') {
      window.location.href = `tel:${business.phone}`;
    }
  };

  const handleWhatsApp = () => {
    let message = '';
    if (business.type === 'restaurant') {
      message = `Merhaba ${business.name}, rezervasyon yapmak istiyorum.`;
    } else if (business.type === 'hotel') {
      message = `Merhaba ${business.name}, oda rezervasyonu yapmak istiyorum.`;
    } else {
      message = `Merhaba ${business.name}, randevu almak istiyorum.`;
    }
    
    const whatsappUrl = `https://wa.me/${business.phone.replace(/\s+/g, '').replace('+', '')}?text=${encodeURIComponent(message)}`;
    if (typeof window !== 'undefined') {
      window.open(whatsappUrl, '_blank');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="px-4 py-6 text-center">
          <div className="w-16 h-16 mx-auto mb-3 bg-blue-100 rounded-full flex items-center justify-center overflow-hidden">
            <img 
              src={`https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28business.logo%29%7D&width=64&height=64&seq=logo-${business.id}&orientation=squarish`}
              alt={business.name}
              className="w-full h-full object-cover"
            />
          </div>
          <h1 className="text-xl font-bold text-gray-800 font-['Pacifico']">{business.name}</h1>
          <p className="text-gray-600 text-sm mt-1">{business.description}</p>
          <div className="flex items-center justify-center gap-1 mt-2">
            <i className="ri-map-pin-line text-gray-400 text-sm"></i>
            <span className="text-sm text-gray-600">{business.address}</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="px-4 pb-4 flex gap-3">
          <button 
            onClick={handleCall}
            className="flex-1 flex items-center justify-center gap-2 bg-blue-600 text-white py-3 rounded-xl font-medium"
          >
            <i className="ri-phone-line"></i>
            Ara
          </button>
          <button 
            onClick={handleWhatsApp}
            className="flex-1 flex items-center justify-center gap-2 bg-green-600 text-white py-3 rounded-xl font-medium"
          >
            <i className="ri-whatsapp-line"></i>
            WhatsApp
          </button>
        </div>
      </div>

      {/* Category Filter */}
      <div className="px-4 py-4">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
              selectedCategory === 'all'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-600 border border-gray-200'
            }`}
          >
            <i className="ri-apps-line"></i>
            <span className="text-sm font-medium">Tümü</span>
          </button>
          {business.categories.map((category) => (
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

      {/* Items List */}
      <div className="px-4 pb-6 space-y-4">
        {filteredItems.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="flex">
              <div className="w-24 h-24 flex-shrink-0">
                <img 
                  src={`https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28item.image%29%7D&width=96&height=96&seq=item-${item.id}&orientation=squarish`}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="flex-1 p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-gray-800">{item.name}</h3>
                      {item.isPopular && (
                        <span className="bg-orange-100 text-orange-600 text-xs px-2 py-1 rounded-full font-medium">
                          Popüler
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mt-1">{item.description}</p>
                    
                    {/* Additional Info */}
                    <div className="flex items-center gap-3 mt-2 text-xs text-gray-500">
                      {item.duration && (
                        <div className="flex items-center gap-1">
                          <i className="ri-time-line"></i>
                          <span>{item.duration} dakika</span>
                        </div>
                      )}
                      {item.capacity && (
                        <div className="flex items-center gap-1">
                          <i className="ri-user-line"></i>
                          <span>{item.capacity} kişi</span>
                        </div>
                      )}
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="flex items-center gap-2">
                      {item.originalPrice && (
                        <span className="text-sm text-gray-400 line-through">₺{item.originalPrice}</span>
                      )}
                      <span className="font-bold text-green-600">₺{item.price}</span>
                    </div>
                    {business.type === 'hotel' && (
                      <span className="text-xs text-gray-500">/gece</span>
                    )}
                  </div>
                </div>
                
                {/* Amenities for Hotel/Spa */}
                {item.amenities && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {item.amenities.slice(0, 4).map((amenity, index) => (
                      <span key={index} className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">
                        {amenity}
                      </span>
                    ))}
                    {item.amenities.length > 4 && (
                      <span className="text-xs text-gray-500">+{item.amenities.length - 4}</span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredItems.length === 0 && (
        <div className="text-center py-12">
          <i className="ri-file-list-line text-4xl text-gray-400 mb-4"></i>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Bu kategoride ürün bulunamadı</h3>
          <p className="text-gray-500">Lütfen başka bir kategori seçin</p>
        </div>
      )}

      {/* Footer */}
      <div className="bg-white border-t border-gray-100 px-4 py-4 mt-8">
        <div className="text-center">
          <p className="text-sm text-gray-500 mb-2">
            {business.type === 'restaurant' ? 'Rezervasyon için' : 
             business.type === 'hotel' ? 'Rezervasyon için' : 'Randevu için'}
          </p>
          <div className="flex items-center justify-center gap-3">
            <a href={`tel:${business.phone}`} className="text-blue-600 font-medium">
              {business.phone}
            </a>
            <span className="text-gray-300">|</span>
            <button 
              onClick={handleWhatsApp}
              className="text-green-600 font-medium flex items-center gap-1"
            >
              <i className="ri-whatsapp-line"></i>
              WhatsApp
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
