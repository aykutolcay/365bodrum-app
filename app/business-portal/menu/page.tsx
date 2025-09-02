'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function BusinessMenuPage() {
  const [activeTab, setActiveTab] = useState('menu');
  const [editingItem, setEditingItem] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);

  const [menuItems, setMenuItems] = useState([
    {
      id: 1,
      category: 'ana-yemek',
      name: 'Izgara Levrek',
      description: 'Taze levrek, mevsim sebzeleri ile',
      price: 85,
      image: 'Grilled sea bass dish with seasonal vegetables, Mediterranean cuisine, elegant plating, restaurant quality food photography, natural lighting',
      isActive: true
    },
    {
      id: 2,
      category: 'meze',
      name: 'Deniz Börülcesi',
      description: 'Zeytinyağlı taze börülce',
      price: 25,
      image: 'Turkish sea beans meze, olive oil, traditional appetizer, fresh vegetables, Mediterranean style, restaurant presentation',
      isActive: true
    },
    {
      id: 3,
      category: 'tatli',
      name: 'Künefe',
      description: 'Antep fıstığı ile servis',
      price: 35,
      image: 'Traditional Turkish kunefe dessert with pistachios, cheese pastry, sweet syrup, Middle Eastern dessert, restaurant quality',
      isActive: true
    }
  ]);

  const [hotelRooms, setHotelRooms] = useState([
    {
      id: 1,
      type: 'deluxe',
      name: 'Deluxe Deniz Manzaralı',
      description: 'Geniş balkon, minibar, klima',
      price: 1200,
      originalPrice: 1500,
      capacity: 2,
      amenities: ['Deniz Manzarası', 'Balkon', 'Minibar', 'Wi-Fi'],
      image: 'Luxury hotel room with sea view, modern interior, balcony, comfortable bed, elegant design, Mediterranean hotel style',
      isActive: true
    },
    {
      id: 2,
      type: 'suite',
      name: 'Suit Oda',
      description: 'Ayrı oturma alanı, jakuzi',
      price: 2200,
      originalPrice: 2800,
      capacity: 4,
      amenities: ['Jakuzi', 'Oturma Alanı', 'Mini Mutfak', 'Terras'],
      image: 'Hotel suite room with separate living area, jacuzzi, luxury amenities, spacious accommodation, premium hotel interior',
      isActive: true
    }
  ]);

  const [serviceItems, setServiceItems] = useState([
    {
      id: 1,
      category: 'tedavi',
      name: 'Derin Temizlik Facial',
      description: '60 dakika yüz bakımı',
      price: 350,
      duration: 60,
      image: 'Professional facial treatment, spa environment, relaxing atmosphere, skincare therapy, wellness center, clean modern design',
      isActive: true
    },
    {
      id: 2,
      category: 'masaj',
      name: 'Aromaterapi Masajı',
      description: '90 dakika tam vücut masajı',
      price: 500,
      duration: 90,
      image: 'Aromatherapy massage therapy, essential oils, spa treatment room, relaxation, wellness massage, therapeutic environment',
      isActive: true
    }
  ]);

  const categories = {
    menu: [
      { id: 'meze', name: 'Mezeler', icon: 'ri-bowl-line' },
      { id: 'corbalar', name: 'Çorbalar', icon: 'ri-bowl-fill' },
      { id: 'salatalar', name: 'Salatalar', icon: 'ri-leaf-line' },
      { id: 'ana-yemek', name: 'Ana Yemekler', icon: 'ri-restaurant-line' },
      { id: 'tatli', name: 'Tatlılar', icon: 'ri-cake-3-line' },
      { id: 'icecek', name: 'İçecekler', icon: 'ri-cup-line' }
    ],
    rooms: [
      { id: 'standard', name: 'Standard', icon: 'ri-hotel-bed-line' },
      { id: 'deluxe', name: 'Deluxe', icon: 'ri-vip-crown-line' },
      { id: 'suite', name: 'Suite', icon: 'ri-building-4-line' },
      { id: 'villa', name: 'Villa', icon: 'ri-home-4-line' }
    ],
    services: [
      { id: 'tedavi', name: 'Tedaviler', icon: 'ri-heart-pulse-line' },
      { id: 'masaj', name: 'Masajlar', icon: 'ri-hand-heart-line' },
      { id: 'guzellik', name: 'Güzellik', icon: 'ri-magic-line' },
      { id: 'fitness', name: 'Fitness', icon: 'ri-run-line' }
    ]
  };

  const businessType = 'restaurant'; // restaurant, hotel, services

  const getCurrentItems = () => {
    if (activeTab === 'menu') return menuItems;
    if (activeTab === 'rooms') return hotelRooms;
    return serviceItems;
  };

  const getCurrentCategories = () => {
    if (activeTab === 'menu') return categories.menu;
    if (activeTab === 'rooms') return categories.rooms;
    return categories.services;
  };

  const handleAddItem = (newItem) => {
    const items = getCurrentItems();
    const newId = Math.max(...items.map(item => item.id)) + 1;
    const itemWithId = { ...newItem, id: newId, isActive: true };
    
    if (activeTab === 'menu') {
      setMenuItems([...menuItems, itemWithId]);
    } else if (activeTab === 'rooms') {
      setHotelRooms([...hotelRooms, itemWithId]);
    } else {
      setServiceItems([...serviceItems, itemWithId]);
    }
    
    setShowAddForm(false);
  };

  const handleUpdateItem = (updatedItem) => {
    if (activeTab === 'menu') {
      setMenuItems(menuItems.map(item => item.id === updatedItem.id ? updatedItem : item));
    } else if (activeTab === 'rooms') {
      setHotelRooms(hotelRooms.map(item => item.id === updatedItem.id ? updatedItem : item));
    } else {
      setServiceItems(serviceItems.map(item => item.id === updatedItem.id ? updatedItem : item));
    }
    setEditingItem(null);
  };

  const handleToggleStatus = (itemId) => {
    if (activeTab === 'menu') {
      setMenuItems(menuItems.map(item => 
        item.id === itemId ? { ...item, isActive: !item.isActive } : item
      ));
    } else if (activeTab === 'rooms') {
      setHotelRooms(hotelRooms.map(item => 
        item.id === itemId ? { ...item, isActive: !item.isActive } : item
      ));
    } else {
      setServiceItems(serviceItems.map(item => 
        item.id === itemId ? { ...item, isActive: !item.isActive } : item
      ));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/business-portal" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-arrow-left-line text-xl text-gray-700"></i>
            </Link>
            <h1 className="text-lg font-semibold text-gray-800">Fiyat Listesi</h1>
          </div>
          <button
            onClick={() => setShowAddForm(true)}
            className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center"
          >
            <i className="ri-add-line text-white text-xl"></i>
          </button>
        </div>
      </nav>

      {/* Tab Navigation */}
      <div className="fixed top-16 w-full bg-white border-b border-gray-100 z-40">
        <div className="flex">
          <button
            onClick={() => setActiveTab('menu')}
            className={`flex-1 py-3 text-sm font-medium ${
              activeTab === 'menu' 
                ? 'text-blue-600 border-b-2 border-blue-600' 
                : 'text-gray-600'
            }`}
          >
            Menü
          </button>
          <button
            onClick={() => setActiveTab('rooms')}
            className={`flex-1 py-3 text-sm font-medium ${
              activeTab === 'rooms' 
                ? 'text-blue-600 border-b-2 border-blue-600' 
                : 'text-gray-600'
            }`}
          >
            Odalar
          </button>
          <button
            onClick={() => setActiveTab('services')}
            className={`flex-1 py-3 text-sm font-medium ${
              activeTab === 'services' 
                ? 'text-blue-600 border-b-2 border-blue-600' 
                : 'text-gray-600'
            }`}
          >
            Hizmetler
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-32 pb-20">
        <div className="px-4 py-6 space-y-4">
          {getCurrentItems().map((item) => (
            <div key={item.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="flex">
                <div className="w-20 h-20 flex-shrink-0">
                  <img 
                    src={`https://readdy.ai/api/search-image?query=$%7BencodeURIComponent%28item.image%29%7D&width=80&height=80&seq=${activeTab}-${item.id}&orientation=squarish`}
                    alt={item.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <div className="flex-1 p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-800">{item.name}</h3>
                      <p className="text-sm text-gray-600">{item.description}</p>
                      {item.duration && (
                        <p className="text-xs text-blue-600 mt-1">{item.duration} dakika</p>
                      )}
                      {item.capacity && (
                        <p className="text-xs text-green-600 mt-1">{item.capacity} kişi</p>
                      )}
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2">
                        {item.originalPrice && (
                          <span className="text-sm text-gray-400 line-through">₺{item.originalPrice}</span>
                        )}
                        <span className="font-bold text-green-600">₺{item.price}</span>
                      </div>
                      {activeTab === 'rooms' && <span className="text-xs text-gray-500">/gece</span>}
                    </div>
                  </div>
                  
                  {item.amenities && (
                    <div className="flex flex-wrap gap-1 mb-2">
                      {item.amenities.slice(0, 3).map((amenity, index) => (
                        <span key={index} className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded-full">
                          {amenity}
                        </span>
                      ))}
                      {item.amenities.length > 3 && (
                        <span className="text-xs text-gray-500">+{item.amenities.length - 3}</span>
                      )}
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        item.isActive ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                      }`}>
                        {item.isActive ? 'Aktif' : 'Pasif'}
                      </span>
                      {getCurrentCategories().find(cat => cat.id === item.category || cat.id === item.type)?.name && (
                        <span className="bg-blue-100 text-blue-600 text-xs px-2 py-1 rounded-full">
                          {getCurrentCategories().find(cat => cat.id === item.category || cat.id === item.type)?.name}
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => setEditingItem(item)}
                        className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center"
                      >
                        <i className="ri-edit-line text-blue-600 text-sm"></i>
                      </button>
                      <button
                        onClick={() => handleToggleStatus(item.id)}
                        className={`w-8 h-8 rounded-full flex items-center justify-center ${
                          item.isActive ? 'bg-red-100' : 'bg-green-100'
                        }`}
                      >
                        <i className={`text-sm ${
                          item.isActive 
                            ? 'ri-eye-off-line text-red-600' 
                            : 'ri-eye-line text-green-600'
                        }`}></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add/Edit Form Modal */}
      {(showAddForm || editingItem) && (
        <ItemFormModal
          item={editingItem}
          activeTab={activeTab}
          categories={getCurrentCategories()}
          onSave={editingItem ? handleUpdateItem : handleAddItem}
          onClose={() => {
            setShowAddForm(false);
            setEditingItem(null);
          }}
        />
      )}
    </div>
  );
}

function ItemFormModal({ item, activeTab, categories, onSave, onClose }) {
  const [formData, setFormData] = useState(item || {
    name: '',
    description: '',
    price: '',
    originalPrice: '',
    category: categories[0]?.id || '',
    type: categories[0]?.id || '',
    duration: '',
    capacity: '',
    amenities: [],
    image: ''
  });
  const [newAmenity, setNewAmenity] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const processedData = {
      ...formData,
      price: parseFloat(formData.price) || 0,
      originalPrice: formData.originalPrice ? parseFloat(formData.originalPrice) : null,
      duration: formData.duration ? parseInt(formData.duration) : null,
      capacity: formData.capacity ? parseInt(formData.capacity) : null
    };
    
    if (!processedData.image) {
      if (activeTab === 'menu') {
        processedData.image = `Delicious ${formData.name} dish, restaurant quality food photography, appetizing presentation, professional culinary photography`;
      } else if (activeTab === 'rooms') {
        processedData.image = `${formData.name} hotel room, elegant interior design, comfortable accommodation, luxury hospitality`;
      } else {
        processedData.image = `${formData.name} spa service, wellness treatment, relaxing environment, professional spa facility`;
      }
    }
    
    onSave(processedData);
  };

  const addAmenity = () => {
    if (newAmenity.trim() && !formData.amenities.includes(newAmenity.trim())) {
      setFormData({
        ...formData,
        amenities: [...formData.amenities, newAmenity.trim()]
      });
      setNewAmenity('');
    }
  };

  const removeAmenity = (amenity) => {
    setFormData({
      ...formData,
      amenities: formData.amenities.filter(a => a !== amenity)
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-sm w-full max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white border-b border-gray-100 p-4 rounded-t-3xl">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-gray-800">
              {item ? 'Düzenle' : 'Yeni Ekle'}
            </h2>
            <button 
              onClick={onClose}
              className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
            >
              <i className="ri-close-line text-gray-600"></i>
            </button>
          </div>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">İsim</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Açıklama</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows="3"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Kategori</label>
            <select
              value={formData.category || formData.type}
              onChange={(e) => setFormData({ 
                ...formData, 
                ...(activeTab === 'rooms' ? { type: e.target.value } : { category: e.target.value })
              })}
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Fiyat (₺)</label>
              <input
                type="number"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Eski Fiyat (₺)</label>
              <input
                type="number"
                value={formData.originalPrice || ''}
                onChange={(e) => setFormData({ ...formData, originalPrice: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="İsteğe bağlı"
              />
            </div>
          </div>

          {activeTab === 'services' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Süre (dakika)</label>
              <input
                type="number"
                value={formData.duration || ''}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}

          {activeTab === 'rooms' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Kapasite (kişi)</label>
              <input
                type="number"
                value={formData.capacity || ''}
                onChange={(e) => setFormData({ ...formData, capacity: e.target.value })}
                className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          )}

          {(activeTab === 'rooms' || activeTab === 'services') && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Özellikler</label>
              <div className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={newAmenity}
                  onChange={(e) => setNewAmenity(e.target.value)}
                  className="flex-1 px-3 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Yeni özellik"
                  onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), addAmenity())}
                />
                <button
                  type="button"
                  onClick={addAmenity}
                  className="px-3 py-2 bg-blue-600 text-white rounded-lg"
                >
                  <i className="ri-add-line"></i>
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {formData.amenities.map((amenity, index) => (
                  <span
                    key={index}
                    className="bg-blue-100 text-blue-700 text-sm px-2 py-1 rounded-full flex items-center gap-1"
                  >
                    {amenity}
                    <button
                      type="button"
                      onClick={() => removeAmenity(amenity)}
                      className="text-blue-500 hover:text-blue-700"
                    >
                      <i className="ri-close-line text-xs"></i>
                    </button>
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-3 bg-gray-100 text-gray-700 font-medium rounded-xl"
            >
              İptal
            </button>
            <button
              type="submit"
              className="flex-1 py-3 bg-blue-600 text-white font-medium rounded-xl"
            >
              {item ? 'Güncelle' : 'Ekle'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}