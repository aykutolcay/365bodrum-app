
'use client';

import Link from 'next/link';
import { useState } from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import { useRouter } from 'next/navigation';

export default function RestaurantsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedSubCategory, setSelectedSubCategory] = useState('all');
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [showDetails, setShowDetails] = useState(false);
  const { t } = useTranslation();
  const router = useRouter();

  const restaurants = [
    {
      id: 1,
      name: 'Musto Bistro',
      category: 'fine-dining',
      subCategory: 'mediterranean',
      cuisine: 'Türk & Akdeniz',
      description: 'Deniz manzaralı şık restoran, taze deniz ürünleri',
      rating: 4.8,
      location: 'Marina',
      price: '₺₺₺',
      phone: '+90 252 316 1228',
      image: 'Elegant Mediterranean restaurant with sea view, fine dining atmosphere, Turkish cuisine, fresh seafood, outdoor terrace, sunset lighting, luxury dining experience, Bodrum marina background',
      time: '20-30 dk',
      coordinates: [37.041134, 27.437685]
    },
    {
      id: 2,
      name: 'Limon Gümüşlük',
      category: 'seafood',
      subCategory: 'fresh-fish',
      cuisine: 'Deniz Ürünleri',
      description: 'Gümüşlük\'te deniz kenarında balık restoranı',
      rating: 4.7,
      location: 'Gümüşlük',
      price: '₺₺',
      phone: '+90 252 394 3155',
      image: 'Waterfront fish restaurant in Gumusluk, traditional Turkish seafood, seaside dining, fresh catch of the day, Mediterranean atmosphere, sunset over Aegean sea, authentic coastal dining',
      time: '25-35 dk',
      coordinates: [37.050317, 27.223103]
    },
    {
      id: 3,
      name: 'Kocadon Restaurant',
      category: 'traditional',
      subCategory: 'ottoman',
      cuisine: 'Geleneksel Türk',
      description: 'Tarihi konakta otantik Türk mutfağı',
      rating: 4.6,
      location: 'Merkez',
      price: '₺₺',
      phone: '+90 252 316 3705',
      image: 'Traditional Turkish restaurant in historic mansion, authentic Ottoman cuisine, traditional decor, cultural dining experience, local specialties, warm hospitality, heritage building',
      time: '15-25 dk',
      coordinates: [37.038333, 27.429722]
    },
    {
      id: 4,
      name: 'Sünger Pizza',
      category: 'casual',
      subCategory: 'pizza',
      cuisine: 'İtalyan',
      description: 'Deniz süngerinden yapılmış fırında pizza',
      rating: 4.5,
      location: 'Merkez',
      price: '₺',
      phone: '+90 252 313 5406',
      image: 'Unique pizza restaurant with sea sponge oven, Italian cuisine in Turkey, creative cooking method, casual dining, local innovation, Mediterranean fusion, traditional meets modern',
      time: '10-20 dk',
      coordinates: [37.037778, 27.428611]
    },
    {
      id: 5,
      name: 'Meyhane Kıyı',
      category: 'meyhane',
      subCategory: 'traditional-meyhane',
      cuisine: 'Meze & Rakı',
      description: 'Geleneksel meyhane, canlı müzik eşliğinde',
      rating: 4.4,
      location: 'Gümbet',
      price: '₺₺',
      phone: '+90 252 319 2847',
      image: 'Traditional Turkish meyhane tavern, meze plates, raki drinks, live music, authentic atmosphere, social dining, Turkish nightlife culture, seaside location',
      time: '30-40 dk',
      coordinates: [37.044722, 27.404167]
    },
    {
      id: 6,
      name: 'Breeze Beach Club',
      category: 'beach-club',
      subCategory: 'luxury-beach',
      cuisine: 'Fusion',
      description: 'Plaj kulübü ve restoran, kokteyl barı',
      rating: 4.6,
      location: 'Bitez',
      price: '₺₺₺',
      phone: '+90 252 363 7051',
      image: 'Upscale beach club restaurant, fusion cuisine, cocktail bar, beachfront dining, modern design, luxury atmosphere, Mediterranean beach setting, sunset cocktails',
      time: '25-35 dk',
      coordinates: [37.046667, 27.395556]
    },
    {
      id: 7,
      name: 'Sushi Zen',
      category: 'fine-dining',
      subCategory: 'japanese',
      cuisine: 'Japon',
      description: 'Otantik suşi deneyimi, taze malzemeler',
      rating: 4.7,
      location: 'Marina',
      price: '₺₺₺',
      phone: '+90 252 313 9876',
      image: 'Authentic Japanese sushi restaurant, fine dining, fresh ingredients, modern minimalist design, skilled sushi chef, premium seafood, sake bar, elegant atmosphere',
      time: '25-35 dk',
      coordinates: [37.042134, 27.438685]
    },
    {
      id: 8,
      name: 'Karides Bahçesi',
      category: 'seafood',
      subCategory: 'shellfish',
      cuisine: 'Kabuklu Deniz Ürünleri',
      description: 'Karides ve midye uzmanı, deniz kenarında',
      rating: 4.5,
      location: 'Gümbet',
      price: '₺₺',
      phone: '+90 252 319 5432',
      image: 'Seafood restaurant specializing in shrimp and shellfish, waterfront dining, fresh catch, Mediterranean cuisine, casual seaside atmosphere, sunset dining',
      time: '20-30 dk',
      coordinates: [37.045722, 27.405167]
    },
    {
      id: 9,
      name: 'Köy Evi',
      category: 'traditional',
      subCategory: 'village-style',
      cuisine: 'Köy Yemekleri',
      description: 'Köy usulü ev yemekleri, organik malzemeler',
      rating: 4.3,
      location: 'Türkbükü',
      price: '₺₺',
      phone: '+90 252 377 1234',
      image: 'Traditional village-style Turkish restaurant, home cooking, organic ingredients, rustic decor, authentic local dishes, family atmosphere, countryside setting',
      time: '15-25 dk',
      coordinates: [37.055317, 27.271103]
    },
    {
      id: 10,
      name: 'Burger Palace',
      category: 'casual',
      subCategory: 'burgers',
      cuisine: 'Amerikan',
      description: 'Premium burgerler ve el yapımı patates',
      rating: 4.4,
      location: 'Merkez',
      price: '₺',
      phone: '+90 252 316 7890',
      image: 'Modern burger restaurant, premium beef patties, handmade fries, casual dining, American cuisine, urban atmosphere, craft burgers, milkshakes',
      time: '10-15 dk',
      coordinates: [37.039778, 27.430611]
    }
  ];

  const categories = [
    { 
      id: 'all', 
      name: t('all'), 
      icon: 'ri-restaurant-line',
      subCategories: []
    },
    { 
      id: 'seafood', 
      name: 'Deniz Ürünleri', 
      icon: 'ri-fish-line',
      subCategories: [
        { id: 'fresh-fish', name: 'Taze Balık', icon: 'ri-fish-line' },
        { id: 'shellfish', name: 'Kabuklu', icon: 'ri-shrimp-line' }
      ]
    },
    { 
      id: 'traditional', 
      name: 'Geleneksel', 
      icon: 'ri-goblet-line',
      subCategories: [
        { id: 'ottoman', name: 'Osmanlı', icon: 'ri-ancient-gate-line' },
        { id: 'village-style', name: 'Köy Usulü', icon: 'ri-home-heart-line' }
      ]
    },
    { 
      id: 'fine-dining', 
      name: 'Fine Dining', 
      icon: 'ri-wine-glass-line',
      subCategories: [
        { id: 'mediterranean', name: 'Akdeniz', icon: 'ri-sun-line' },
        { id: 'japanese', name: 'Japon', icon: 'ri-leaf-line' }
      ]
    },
    { 
      id: 'casual', 
      name: 'Casual', 
      icon: 'ri-cake-3-line',
      subCategories: [
        { id: 'pizza', name: 'Pizza', icon: 'ri-cake-2-line' },
        { id: 'burgers', name: 'Burger', icon: 'ri-hamburger-line' }
      ]
    },
    { 
      id: 'meyhane', 
      name: 'Meyhane', 
      icon: 'ri-music-line',
      subCategories: [
        { id: 'traditional-meyhane', name: 'Geleneksel', icon: 'ri-goblet-line' }
      ]
    },
    { 
      id: 'beach-club', 
      name: 'Beach Club', 
      icon: 'ri-sun-line',
      subCategories: [
        { id: 'luxury-beach', name: 'Lüks Plaj', icon: 'ri-vip-crown-line' }
      ]
    }
  ];

  const getCurrentSubCategories = () => {
    if (selectedCategory === 'all') return [];
    const category = categories.find(cat => cat.id === selectedCategory);
    return category ? category.subCategories : [];
  };

  const handleCall = (phone) => {
    window.location.href = `tel:${phone}`;
  };

  const handleWhatsApp = (phone, name) => {
    const message = `Merhaba ${name}, rezervasyon yapmak istiyorum.`;
    const whatsappUrl = `https://wa.me/${phone.replace(/\s+/g, '').replace('+', '')}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleDirections = (coordinates) => {
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${coordinates[0]},${coordinates[1]}`, '_blank');
  };

  const getFilteredRestaurants = () => {
    let filtered = restaurants;
    
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(restaurant => restaurant.category === selectedCategory);
    }
    
    if (selectedSubCategory !== 'all') {
      filtered = filtered.filter(restaurant => restaurant.subCategory === selectedSubCategory);
    }
    
    return filtered;
  };

  const handleCategoryChange = (categoryId) => {
    setSelectedCategory(categoryId);
    setSelectedSubCategory('all');
  };

  const handleRestaurantClick = (restaurant) => {
    setSelectedRestaurant(restaurant);
    setShowDetails(true);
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
            <h1 className="text-lg font-semibold text-gray-800">{t('restaurants')}</h1>
          </div>
          <div className="flex items-center gap-4">
            <i className="ri-search-line text-xl text-gray-600"></i>
            <i className="ri-filter-line text-xl text-gray-600"></i>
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
                onClick={() => handleCategoryChange(category.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full whitespace-nowrap transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-orange-500 text-white'
                    : 'bg-white text-gray-600 border border-gray-200'
                }`}
              >
                <i className={category.icon}></i>
                <span className="text-sm font-medium">{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Sub Category Filter */}
        {getCurrentSubCategories().length > 0 && (
          <div className="px-4 pb-4">
            <div className="flex gap-2 overflow-x-auto scrollbar-hide">
              <button
                onClick={() => setSelectedSubCategory('all')}
                className={`px-3 py-1 rounded-full whitespace-nowrap text-sm transition-colors ${
                  selectedSubCategory === 'all'
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {t('all')}
              </button>
              {getCurrentSubCategories().map((subCategory) => (
                <button
                  key={subCategory.id}
                  onClick={() => setSelectedSubCategory(subCategory.id)}
                  className={`flex items-center gap-1 px-3 py-1 rounded-full whitespace-nowrap text-sm transition-colors ${
                    selectedSubCategory === subCategory.id
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  <i className={subCategory.icon}></i>
                  <span>{subCategory.name}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Results Count */}
        <div className="px-4 pb-2">
          <p className="text-sm text-gray-600">
            {getFilteredRestaurants().length} restoran bulundu
          </p>
        </div>

        {/* Restaurants List */}
        <div className="px-4 space-y-4">
          {getFilteredRestaurants().map((restaurant) => (
            <div 
              key={restaurant.id} 
              className="bg-white rounded-2xl shadow-sm overflow-hidden cursor-pointer"
              onClick={() => handleRestaurantClick(restaurant)}
            >
              <div className="relative h-48">
                <img 
                  src={`https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28restaurant.image%29%7D&width=375&height=200&seq=restaurant-${restaurant.id}&orientation=landscape`}
                  alt={restaurant.name}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute top-3 right-3">
                  <button 
                    className="w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center"
                    onClick={(e) => {
                      e.stopPropagation();
                      // Handle favorite toggle
                    }}
                  >
                    <i className="ri-heart-line text-gray-600"></i>
                  </button>
                </div>
                <div className="absolute bottom-3 left-3 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg">
                  <span className="text-sm font-semibold text-gray-800">{restaurant.time}</span>
                </div>
              </div>
              
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">{restaurant.name}</h3>
                    <p className="text-sm text-orange-600 font-medium">{restaurant.cuisine}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1">
                      <i className="ri-star-fill text-yellow-400 text-sm"></i>
                      <span className="text-sm font-medium text-gray-700">{restaurant.rating}</span>
                    </div>
                    <span className="text-sm font-bold text-gray-800">{restaurant.price}</span>
                  </div>
                </div>
                
                <p className="text-gray-600 text-sm mb-3">{restaurant.description}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button 
                      className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
                      onClick={(e) => {
                        e.stopPropagation();
                        // Handle info
                      }}
                    >
                      <i className="ri-question-line text-gray-600 text-sm"></i>
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDirections(restaurant.coordinates);
                      }}
                      className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
                    >
                      <i className="ri-navigation-line text-gray-600 text-sm"></i>
                    </button>
                  </div>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleWhatsApp(restaurant.phone, restaurant.name);
                      }}
                      className="flex items-center gap-1 px-3 py-1 bg-green-500 text-white text-sm font-medium rounded-full"
                    >
                      <i className="ri-whatsapp-line text-sm"></i>
                      {t('whatsapp')}
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCall(restaurant.phone);
                      }}
                      className="flex items-center gap-1 px-3 py-1 bg-orange-500 text-white text-sm font-medium rounded-full"
                    >
                      <i className="ri-phone-line text-sm"></i>
                      {t('call')}
                    </button>
                  </div>
                </div>

                {/* Phone Number Display */}
                <div className="flex items-center gap-1 mt-2 pt-2 border-t border-gray-100">
                  <i className="ri-phone-line text-gray-400 text-sm"></i>
                  <span className="text-sm text-gray-600">{restaurant.phone}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Restaurant Details Modal */}
      {showDetails && selectedRestaurant && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end">
          <div className="bg-white w-full rounded-t-3xl max-h-[90vh] overflow-y-auto">
            {/* Header Image */}
            <div className="relative h-64">
              <img 
                src={`https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28selectedRestaurant.image%29%7D&width=375&height=260&seq=modal-${selectedRestaurant.id}&orientation=landscape`}
                alt={selectedRestaurant.name}
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute top-4 right-4">
                <button 
                  onClick={() => setShowDetails(false)}
                  className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center"
                >
                  <i className="ri-close-line text-gray-700"></i>
                </button>
              </div>
              <div className="absolute top-4 left-4">
                <button className="w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center">
                  <i className="ri-heart-line text-gray-700"></i>
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              {/* Restaurant Info */}
              <div className="mb-6">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800">{selectedRestaurant.name}</h2>
                    <p className="text-orange-600 font-medium">{selectedRestaurant.cuisine}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1 mb-1">
                      <i className="ri-star-fill text-yellow-400"></i>
                      <span className="font-medium text-gray-800">{selectedRestaurant.rating}</span>
                    </div>
                    <span className="text-lg font-bold text-gray-800">{selectedRestaurant.price}</span>
                  </div>
                </div>
                
                <p className="text-gray-600 mb-4">{selectedRestaurant.description}</p>
                
                {/* Location & Time */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <i className="ri-map-pin-line text-gray-500"></i>
                    <span className="text-sm text-gray-600">{selectedRestaurant.location}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <i className="ri-time-line text-gray-500"></i>
                    <span className="text-sm text-gray-600">{selectedRestaurant.time}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <button 
                  onClick={() => handleCall(selectedRestaurant.phone)}
                  className="flex items-center justify-center gap-2 bg-orange-500 text-white py-3 rounded-2xl font-medium"
                >
                  <i className="ri-phone-line"></i>
                  {t('call')}
                </button>
                <button 
                  onClick={() => handleWhatsApp(selectedRestaurant.phone, selectedRestaurant.name)}
                  className="flex items-center justify-center gap-2 bg-green-500 text-white py-3 rounded-2xl font-medium"
                >
                  <i className="ri-whatsapp-line"></i>
                  {t('whatsapp')}
                </button>
              </div>

              {/* Additional Actions */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                <button 
                  onClick={() => handleDirections(selectedRestaurant.coordinates)}
                  className="flex flex-col items-center gap-2 p-3 bg-blue-50 rounded-xl"
                >
                  <i className="ri-navigation-line text-blue-600 text-xl"></i>
                  <span className="text-sm text-blue-600 font-medium">Yol Tarifi</span>
                </button>
                <button className="flex flex-col items-center gap-2 p-3 bg-purple-50 rounded-xl">
                  <i className="ri-bookmark-line text-purple-600 text-xl"></i>
                  <span className="text-sm text-purple-600 font-medium">Kaydet</span>
                </button>
                <button className="flex flex-col items-center gap-2 p-3 bg-gray-50 rounded-xl">
                  <i className="ri-share-line text-gray-600 text-xl"></i>
                  <span className="text-sm text-gray-600 font-medium">{t('share')}</span>
                </button>
              </div>

              {/* Contact Info */}
              <div className="border-t border-gray-100 pt-4">
                <h3 className="font-semibold text-gray-800 mb-3">İletişim Bilgileri</h3>
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <i className="ri-phone-line text-gray-500"></i>
                    <span className="text-gray-700">{selectedRestaurant.phone}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <i className="ri-map-pin-line text-gray-500"></i>
                    <span className="text-gray-700">{selectedRestaurant.location}, Bodrum</span>
                  </div>
                </div>
              </div>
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
