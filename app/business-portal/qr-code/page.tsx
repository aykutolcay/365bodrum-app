
'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function BusinessQRCodePage() {
  const [activeTab, setActiveTab] = useState('generate');
  const [qrConfig, setQrConfig] = useState({
    type: 'business_profile',
    businessId: 'deniz-restaurant-bodrum',
    businessName: 'Deniz Restaurant',
    includeDiscount: false,
    discountType: 'percentage',
    discountValue: 10,
    discountDescription: '10% indirim',
    expiryDate: '',
    isActive: true
  });
  const [showPreview, setShowPreview] = useState(false);

  const qrTypes = [
    {
      id: 'business_profile',
      name: 'İşletme Profili',
      icon: 'ri-store-line',
      description: 'Müşteriler işletmenizi görüntüleyebilir',
      color: 'bg-blue-100 text-blue-600'
    },
    {
      id: 'menu',
      name: 'Dijital Menü',
      icon: 'ri-restaurant-line',
      description: 'Dijital menünüzü paylaşın',
      color: 'bg-green-100 text-green-600'
    },
    {
      id: 'reservation',
      name: 'Rezervasyon',
      icon: 'ri-calendar-check-line',
      description: 'Doğrudan rezervasyon alın',
      color: 'bg-purple-100 text-purple-600'
    },
    {
      id: 'review',
      name: 'Değerlendirme',
      icon: 'ri-star-line',
      description: 'Müşteri değerlendirmesi alın',
      color: 'bg-yellow-100 text-yellow-600'
    },
    {
      id: 'contact',
      name: 'İletişim',
      icon: 'ri-phone-line',
      description: 'İletişim bilgilerinizi paylaşın',
      color: 'bg-red-100 text-red-600'
    }
  ];

  const savedQRCodes = [
    {
      id: 1,
      name: 'Ana QR Kod',
      type: 'business_profile',
      scans: 1247,
      lastScan: '2 saat önce',
      isActive: true,
      createdAt: '2024-01-10'
    },
    {
      id: 2,
      name: 'Menü QR',
      type: 'menu',
      scans: 890,
      lastScan: '5 saat önce',
      isActive: true,
      createdAt: '2024-01-12'
    },
    {
      id: 3,
      name: 'Rezervasyon QR',
      type: 'reservation',
      scans: 456,
      lastScan: '1 gün önce',
      isActive: true,
      createdAt: '2024-01-14'
    },
    {
      id: 4,
      name: '10% İndirim QR',
      type: 'business_profile',
      scans: 324,
      lastScan: '3 gün önce',
      isActive: false,
      createdAt: '2024-01-08',
      hasDiscount: true,
      discountValue: 10
    }
  ];

  const handleGenerateQR = () => {
    // Mock QR generation
    console.log('Generating QR with config:', qrConfig);
    setShowPreview(true);
    alert('QR kod başarıyla oluşturuldu!');
  };

  const handleDownloadQR = (format) => {
    // Mock download functionality
    console.log(`Downloading QR in ${format} format`);
    alert(`QR kod ${format.toUpperCase()} formatında indiriliyor...`);
  };

  const handleToggleQRStatus = (qrId) => {
    // Mock toggle functionality  
    console.log(`Toggling QR ${qrId} status`);
    alert('QR kod durumu güncellendi!');
  };

  const getQRTypeInfo = (type) => {
    return qrTypes.find(qt => qt.id === type) || qrTypes[0];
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
            <h1 className="text-lg font-semibold text-gray-800">QR Kod Yönetimi</h1>
          </div>
        </div>
      </nav>

      {/* Tab Navigation */}
      <div className="fixed top-16 w-full bg-white border-b border-gray-100 z-40">
        <div className="flex">
          <button
            onClick={() => setActiveTab('generate')}
            className={`flex-1 py-3 text-sm font-medium ${
              activeTab === 'generate' 
                ? 'text-blue-600 border-b-2 border-blue-600' 
                : 'text-gray-600'
            }`}
          >
            QR Oluştur
          </button>
          <button
            onClick={() => setActiveTab('manage')}
            className={`flex-1 py-3 text-sm font-medium ${
              activeTab === 'manage' 
                ? 'text-blue-600 border-b-2 border-blue-600' 
                : 'text-gray-600'
            }`}
          >
            QR Kodlarım
          </button>
          <button
            onClick={() => setActiveTab('analytics')}
            className={`flex-1 py-3 text-sm font-medium ${
              activeTab === 'analytics' 
                ? 'text-blue-600 border-b-2 border-blue-600' 
                : 'text-gray-600'
            }`}
          >
            İstatistikler
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="pt-32 pb-20">
        {activeTab === 'generate' && (
          <div className="px-4 py-6 space-y-6">
            {/* QR Type Selection */}
            <div>
              <h2 className="text-lg font-bold text-gray-800 mb-4">QR Kod Türü</h2>
              <div className="grid grid-cols-1 gap-3">
                {qrTypes.map((type) => (
                  <button
                    key={type.id}
                    onClick={() => setQrConfig({ ...qrConfig, type: type.id })}
                    className={`p-4 rounded-xl border-2 transition-colors text-left ${
                      qrConfig.type === type.id 
                        ? 'border-blue-500 bg-blue-50' 
                        : 'border-gray-200 bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${type.color}`}>
                        <i className={`${type.icon} text-xl`}></i>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-800">{type.name}</h3>
                        <p className="text-sm text-gray-600">{type.description}</p>
                      </div>
                      {qrConfig.type === type.id && (
                        <i className="ri-check-line text-blue-600"></i>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Discount Configuration */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="font-bold text-gray-800 mb-4">İndirim Ayarları</h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-700">İndirim ekle</span>
                  <button
                    onClick={() => setQrConfig({ ...qrConfig, includeDiscount: !qrConfig.includeDiscount })}
                    className={`w-12 h-6 rounded-full transition-colors relative ${
                      qrConfig.includeDiscount ? 'bg-blue-500' : 'bg-gray-300'
                    }`}
                  >
                    <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-transform ${
                      qrConfig.includeDiscount ? 'translate-x-6' : 'translate-x-0.5'
                    }`}></div>
                  </button>
                </div>

                {qrConfig.includeDiscount && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">İndirim Türü</label>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          onClick={() => setQrConfig({ ...qrConfig, discountType: 'percentage' })}
                          className={`p-3 rounded-xl border transition-colors ${
                            qrConfig.discountType === 'percentage'
                              ? 'border-blue-500 bg-blue-50 text-blue-700'
                              : 'border-gray-200 bg-white text-gray-700'
                          }`}
                        >
                          Yüzde (%)
                        </button>
                        <button
                          onClick={() => setQrConfig({ ...qrConfig, discountType: 'fixed' })}
                          className={`p-3 rounded-xl border transition-colors ${
                            qrConfig.discountType === 'fixed'
                              ? 'border-blue-500 bg-blue-50 text-blue-700'
                              : 'border-gray-200 bg-white text-gray-700'
                          }`}
                        >
                          Sabit (₺)
                        </button>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">İndirim Miktarı</label>
                      <input
                        type="number"
                        value={qrConfig.discountValue}
                        onChange={(e) => setQrConfig({ ...qrConfig, discountValue: parseInt(e.target.value) || 0 })}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder={qrConfig.discountType === 'percentage' ? '10' : '50'}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">İndirim Açıklaması</label>
                      <input
                        type="text"
                        value={qrConfig.discountDescription}
                        onChange={(e) => setQrConfig({ ...qrConfig, discountDescription: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="İlk ziyaret indirimi"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Son Kullanma Tarihi</label>
                      <input
                        type="date"
                        value={qrConfig.expiryDate}
                        onChange={(e) => setQrConfig({ ...qrConfig, expiryDate: e.target.value })}
                        className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Generate Button */}
            <button
              onClick={handleGenerateQR}
              className="w-full py-4 bg-blue-600 text-white font-medium rounded-xl"
            >
              QR Kod Oluştur
            </button>
          </div>
        )}

        {activeTab === 'manage' && (
          <div className="px-4 py-6">
            <div className="space-y-4">
              {savedQRCodes.map((qr) => {
                const typeInfo = getQRTypeInfo(qr.type);
                return (
                  <div key={qr.id} className="bg-white rounded-2xl shadow-sm p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${typeInfo.color}`}>
                        <i className={`${typeInfo.icon} text-xl`}></i>
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-medium text-gray-800">{qr.name}</h3>
                          {qr.hasDiscount && (
                            <span className="px-2 py-1 bg-green-100 text-green-600 text-xs font-medium rounded-full">
                              %{qr.discountValue} İndirim
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600">{typeInfo.name}</p>
                      </div>
                      <div className="text-right">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                          qr.isActive ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                        }`}>
                          {qr.isActive ? 'Aktif' : 'Pasif'}
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                      <div>
                        <span className="text-gray-600">Tarama Sayısı:</span>
                        <span className="font-medium text-gray-800 ml-1">{qr.scans}</span>
                      </div>
                      <div>
                        <span className="text-gray-600">Son Tarama:</span>
                        <span className="font-medium text-gray-800 ml-1">{qr.lastScan}</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => setShowPreview(true)}
                        className="flex-1 py-2 bg-blue-100 text-blue-600 text-sm font-medium rounded-lg"
                      >
                        QR Kodunu Gör
                      </button>
                      <button
                        onClick={() => handleToggleQRStatus(qr.id)}
                        className={`flex-1 py-2 text-sm font-medium rounded-lg ${
                          qr.isActive 
                            ? 'bg-red-100 text-red-600' 
                            : 'bg-green-100 text-green-600'
                        }`}
                      >
                        {qr.isActive ? 'Pasif Yap' : 'Aktif Yap'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === 'analytics' && (
          <div className="px-4 py-6 space-y-6">
            {/* Overall Stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl shadow-sm p-4 text-center">
                <i className="ri-qr-scan-line text-2xl text-blue-600 mb-2"></i>
                <p className="text-2xl font-bold text-gray-800">2,917</p>
                <p className="text-sm text-gray-600">Toplam Tarama</p>
              </div>
              <div className="bg-white rounded-2xl shadow-sm p-4 text-center">
                <i className="ri-user-line text-2xl text-green-600 mb-2"></i>
                <p className="text-2xl font-bold text-gray-800">1,456</p>
                <p className="text-sm text-gray-600">Benzersiz Kullanıcı</p>
              </div>
              <div className="bg-white rounded-2xl shadow-sm p-4 text-center">
                <i className="ri-calendar-line text-2xl text-purple-600 mb-2"></i>
                <p className="text-2xl font-bold text-gray-800">287</p>
                <p className="text-sm text-gray-600">Bu Hafta</p>
              </div>
              <div className="bg-white rounded-2xl shadow-sm p-4 text-center">
                <i className="ri-arrow-up-line text-2xl text-orange-600 mb-2"></i>
                <p className="text-2xl font-bold text-gray-800">+23%</p>
                <p className="text-sm text-gray-600">Artış Oranı</p>
              </div>
            </div>

            {/* QR Performance */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="font-bold text-gray-800 mb-4">QR Kod Performansı</h3>
              <div className="space-y-4">
                {savedQRCodes.filter(qr => qr.isActive).map((qr) => {
                  const typeInfo = getQRTypeInfo(qr.type);
                  const maxScans = Math.max(...savedQRCodes.map(q => q.scans));
                  const percentage = (qr.scans / maxScans) * 100;
                  
                  return (
                    <div key={qr.id}>
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div className={`w-6 h-6 rounded-lg flex items-center justify-center ${typeInfo.color}`}>
                            <i className={`${typeInfo.icon} text-sm`}></i>
                          </div>
                          <span className="text-sm font-medium text-gray-800">{qr.name}</span>
                        </div>
                        <span className="text-sm text-gray-600">{qr.scans}</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-500 h-2 rounded-full transition-all duration-300"
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Recent Scans */}
            <div className="bg-white rounded-2xl shadow-sm p-6">
              <h3 className="font-bold text-gray-800 mb-4">Son Taramalar</h3>
              <div className="space-y-3">
                {[
                  { time: '2 saat önce', qr: 'Ana QR Kod', location: 'Masa 5' },
                  { time: '5 saat önce', qr: 'Menü QR', location: 'Terras 3' },
                  { time: '8 saat önce', qr: 'Ana QR Kod', location: 'Bahçe 2' },
                  { time: '1 gün önce', qr: 'Rezervasyon QR', location: 'Giriş' }
                ].map((scan, index) => (
                  <div key={index} className="flex items-center justify-between py-2">
                    <div>
                      <p className="text-sm font-medium text-gray-800">{scan.qr}</p>
                      <p className="text-xs text-gray-500">{scan.location}</p>
                    </div>
                    <span className="text-xs text-gray-500">{scan.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* QR Preview Modal */}
      {showPreview && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-sm w-full max-h-[80vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-100 p-4 rounded-t-3xl">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-800">QR Kodunuz</h2>
                <button 
                  onClick={() => setShowPreview(false)}
                  className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center"
                >
                  <i className="ri-close-line text-gray-600"></i>
                </button>
              </div>
            </div>
            
            <div className="p-6 text-center">
              {/* Mock QR Code */}
              <div className="w-64 h-64 bg-white border-2 border-gray-200 rounded-xl mx-auto mb-6 flex items-center justify-center">
                <div className="grid grid-cols-8 gap-1">
                  {Array.from({ length: 64 }, (_, i) => (
                    <div 
                      key={i}
                      className={`w-2 h-2 ${Math.random() > 0.5 ? 'bg-black' : 'bg-white'}`}
                    ></div>
                  ))}
                </div>
              </div>
              
              <h3 className="font-bold text-gray-800 mb-2">{qrConfig.businessName}</h3>
              <p className="text-gray-600 mb-4">
                {getQRTypeInfo(qrConfig.type).name}
              </p>
              
              {qrConfig.includeDiscount && (
                <div className="bg-green-50 border border-green-200 rounded-xl p-3 mb-6">
                  <p className="text-green-800 font-medium">
                    {qrConfig.discountDescription}
                  </p>
                  {qrConfig.expiryDate && (
                    <p className="text-xs text-green-600 mt-1">
                      Son kullanma: {new Date(qrConfig.expiryDate).toLocaleDateString('tr-TR')}
                    </p>
                  )}
                </div>
              )}
              
              <div className="space-y-3">
                <button
                  onClick={() => handleDownloadQR('png')}
                  className="w-full py-3 bg-blue-600 text-white font-medium rounded-xl"
                >
                  PNG olarak İndir
                </button>
                <button
                  onClick={() => handleDownloadQR('pdf')}
                  className="w-full py-3 bg-gray-100 text-gray-700 font-medium rounded-xl"
                >
                  PDF olarak İndir
                </button>
                <button
                  onClick={() => handleDownloadQR('svg')}
                  className="w-full py-3 bg-gray-100 text-gray-700 font-medium rounded-xl"
                >
                  SVG olarak İndir
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
