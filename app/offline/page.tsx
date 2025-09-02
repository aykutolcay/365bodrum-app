
'use client';

import Link from 'next/link';

export default function OfflinePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50 flex items-center justify-center p-4">
      <div className="text-center">
        <div className="w-20 h-20 mx-auto mb-6 bg-blue-100 rounded-full flex items-center justify-center">
          <i className="ri-wifi-off-line text-3xl text-blue-600"></i>
        </div>
        
        <h1 className="text-2xl font-bold text-gray-800 mb-3">
          İnternet Bağlantısı Yok
        </h1>
        
        <p className="text-gray-600 mb-6 max-w-sm mx-auto">
          Şu anda çevrimdışısınız. Lütfen internet bağlantınızı kontrol edin ve tekrar deneyin.
        </p>
        
        <div className="space-y-3">
          <button 
            onClick={() => window.location.reload()}
            className="w-full bg-blue-600 text-white py-3 px-6 rounded-2xl font-medium"
          >
            Tekrar Dene
          </button>
          
          <Link 
            href="/"
            className="block w-full bg-gray-100 text-gray-700 py-3 px-6 rounded-2xl font-medium"
          >
            Ana Sayfaya Dön
          </Link>
        </div>
        
        <div className="mt-8 p-4 bg-white rounded-2xl shadow-sm">
          <h3 className="font-semibold text-gray-800 mb-2">Çevrimdışı Özellikler:</h3>
          <ul className="text-sm text-gray-600 space-y-1">
            <li>• Favoriler listesi</li>
            <li>• Tarama geçmişi</li>
            <li>• Kayıtlı adresler</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
