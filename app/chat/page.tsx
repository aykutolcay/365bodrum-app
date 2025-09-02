'use client';

import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { createClient } from '@supabase/supabase-js';
import { useRouter } from 'next/navigation';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
);

export default function ChatPage() {
  const [user, setUser] = useState<any>(null);
  const [conversations, setConversations] = useState<any[]>([]);
  const [selectedConversation, setSelectedConversation] = useState<any>(null);
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    checkUserAndLoadData();
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const checkUserAndLoadData = async () => {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        router.push('/auth/login?message=Mesajlaşma için kayıt olmanız gerekiyor&returnUrl=' + encodeURIComponent(window.location.pathname));
        return;
      }

      setUser(user);
      await loadConversations(user.id);
    } catch (error) {
      console.error('Sohbet verileri yüklenirken hata:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadConversations = async (userId: string) => {
    // Mock conversations - gerçek implementasyonda Supabase'den gelecek
    const mockConversations = [
      {
        id: '1',
        type: 'business',
        participant: {
          name: 'Marina Restaurant',
          avatar: 'MR',
          status: 'online',
          role: 'İşletme'
        },
        lastMessage: {
          content: 'Rezervasyonunuz onaylandı! Saat 20:00\'da sizi bekliyoruz.',
          timestamp: '2 dk önce',
          unread: true
        },
        business_id: 'marina-restaurant'
      },
      {
        id: '2',
        type: 'business',
        participant: {
          name: 'Bodrum Kalesi Rehberi',
          avatar: 'BK',
          status: 'online',
          role: 'Rehber'
        },
        lastMessage: {
          content: 'Merhaba! Bodrum Kalesi hakkında sorularınızı yanıtlayabilirim.',
          timestamp: '15 dk önce',
          unread: false
        },
        business_id: 'bodrum-castle'
      },
      {
        id: '3',
        type: 'support',
        participant: {
          name: 'Bodrum Guide Destek',
          avatar: 'BD',
          status: 'online',
          role: 'Destek'
        },
        lastMessage: {
          content: 'Size nasıl yardımcı olabilirim?',
          timestamp: '1 saat önce',
          unread: false
        }
      },
      {
        id: '4',
        type: 'business',
        participant: {
          name: 'Sunset Beach Club',
          avatar: 'SB',
          status: 'offline',
          role: 'İşletme'
        },
        lastMessage: {
          content: 'Teşekkürler! Yarın saat 14:00\'te sunbed rezervasyonunuz hazır.',
          timestamp: '3 saat önce',
          unread: false
        },
        business_id: 'sunset-beach'
      }
    ];
    
    setConversations(mockConversations);
    
    // İlk sohbeti seç
    if (mockConversations.length > 0) {
      await selectConversation(mockConversations[0]);
    }
  };

  const selectConversation = async (conversation: any) => {
    setSelectedConversation(conversation);
    await loadMessages(conversation.id);
  };

  const loadMessages = async (conversationId: string) => {
    // Mock messages
    const mockMessages: any = {
      '1': [
        {
          id: '1',
          sender: 'business',
          content: 'Merhaba! Marina Restaurant\'a hoş geldiniz. Size nasıl yardımcı olabiliriz?',
          timestamp: '10:30',
          status: 'delivered'
        },
        {
          id: '2',
          sender: 'user',
          content: 'Merhaba, bu akşam 4 kişilik masa rezervasyonu yapmak istiyorum.',
          timestamp: '10:32',
          status: 'read'
        },
        {
          id: '3',
          sender: 'business',
          content: 'Tabii ki! Hangi saati tercih edersiniz? 19:00, 20:00 veya 21:00 saatleri müsait.',
          timestamp: '10:33',
          status: 'delivered'
        },
        {
          id: '4',
          sender: 'user',
          content: 'Saat 20:00 uygun olur.',
          timestamp: '10:35',
          status: 'read'
        },
        {
          id: '5',
          sender: 'business',
          content: 'Mükemmel! 4 kişilik masa rezervasyonunuz 20:00 için onaylandı. İsim için teşekkürler!',
          timestamp: '10:36',
          status: 'delivered'
        }
      ],
      '2': [
        {
          id: '1',
          sender: 'business',
          content: 'Bodrum Kalesi\'ne hoş geldiniz! Ben rehberiniz. Kale hakkında merak ettiklerinizi sorabilirsiniz.',
          timestamp: '09:15',
          status: 'delivered'
        },
        {
          id: '2',
          sender: 'user',
          content: 'Kalenin tarihi hakkında bilgi alabilir miyim?',
          timestamp: '09:17',
          status: 'read'
        },
        {
          id: '3',
          sender: 'business',
          content: 'Bodrum Kalesi, 15. yüzyılda Rodos Şövalyeleri tarafından inşa edilmiştir. Bugün Sualtı Arkeoloji Müzesi olarak hizmet veriyor.',
          timestamp: '09:18',
          status: 'delivered'
        }
      ]
    };

    setMessages(mockMessages[conversationId] || []);
  };

  const sendMessage = async () => {
    if (!newMessage.trim() || !selectedConversation || sending) return;

    setSending(true);
    
    const message = {
      id: Date.now().toString(),
      sender: 'user',
      content: newMessage.trim(),
      timestamp: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
      status: 'sending'
    };

    setMessages(prev => [...prev, message]);
    setNewMessage('');

    // Simulate API call
    setTimeout(() => {
      setMessages(prev => 
        prev.map(msg => 
          msg.id === message.id 
            ? { ...msg, status: 'delivered' }
            : msg
        )
      );
      
      // Auto reply simulation
      setTimeout(() => {
        const autoReply = {
          id: (Date.now() + 1).toString(),
          sender: 'business',
          content: 'Mesajınızı aldım, en kısa sürede size dönüş yapacağım.',
          timestamp: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' }),
          status: 'delivered'
        };
        setMessages(prev => [...prev, autoReply]);
      }, 1000);
      
      setSending(false);
    }, 500);
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'sending': return 'ri-time-line';
      case 'delivered': return 'ri-check-line';
      case 'read': return 'ri-check-double-line';
      default: return 'ri-check-line';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-orange-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Sohbetler yükleniyor...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50">
        <div className="px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/profile" className="w-8 h-8 flex items-center justify-center">
              <i className="ri-arrow-left-line text-xl text-gray-700"></i>
            </Link>
            {selectedConversation ? (
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">
                      {selectedConversation.participant.avatar}
                    </span>
                  </div>
                  {selectedConversation.participant.status === 'online' && (
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                  )}
                </div>
                <div>
                  <h1 className="text-lg font-semibold text-gray-800">
                    {selectedConversation.participant.name}
                  </h1>
                  <p className="text-xs text-gray-600">
                    {selectedConversation.participant.status === 'online' ? 'Çevrimiçi' : 'Çevrimdışı'} • {selectedConversation.participant.role}
                  </p>
                </div>
              </div>
            ) : (
              <h1 className="text-lg font-semibold text-gray-800">Mesajlar</h1>
            )}
          </div>
          <div className="flex items-center gap-3">
            <button className="w-8 h-8 flex items-center justify-center">
              <i className="ri-phone-line text-xl text-gray-600"></i>
            </button>
            <button className="w-8 h-8 flex items-center justify-center">
              <i className="ri-more-line text-xl text-gray-600"></i>
            </button>
          </div>
        </div>
      </nav>

      <div className="pt-16 flex-1 flex">
        {/* Conversations List */}
        <div className={`${selectedConversation ? 'hidden md:block md:w-80' : 'w-full'} bg-white border-r border-gray-200`}>
          <div className="p-4 border-b border-gray-200">
            <div className="relative">
              <input
                type="text"
                placeholder="Sohbet ara..."
                className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-full text-sm outline-none"
              />
              <i className="ri-search-line absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
            </div>
          </div>

          <div className="overflow-y-auto">
            <div className="p-4">
              <h3 className="text-sm font-medium text-gray-500 mb-3">AKTIF SOHBETLER</h3>
              <div className="space-y-2">
                {conversations.map((conversation) => (
                  <button
                    key={conversation.id}
                    onClick={() => selectConversation(conversation)}
                    className={`w-full p-3 rounded-xl text-left transition-colors ${
                      selectedConversation?.id === conversation.id
                        ? 'bg-blue-50 border border-blue-200'
                        : 'hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="relative flex-shrink-0">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                          <span className="text-white font-semibold">
                            {conversation.participant.avatar}
                          </span>
                        </div>
                        {conversation.participant.status === 'online' && (
                          <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                        )}
                        {conversation.lastMessage.unread && (
                          <div className="absolute -top-1 -right-1 w-4 h-4 bg-blue-500 rounded-full"></div>
                        )}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h4 className="font-semibold text-gray-800 truncate">
                            {conversation.participant.name}
                          </h4>
                          <span className="text-xs text-gray-500">
                            {conversation.lastMessage.timestamp}
                          </span>
                        </div>
                        <p className={`text-sm truncate ${
                          conversation.lastMessage.unread ? 'text-gray-800 font-medium' : 'text-gray-600'
                        }`}>
                          {conversation.lastMessage.content}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-blue-600 bg-blue-100 px-2 py-0.5 rounded-full">
                            {conversation.participant.role}
                          </span>
                        </div>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Chat Area */}
        {selectedConversation ? (
          <div className="flex-1 flex flex-col">
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                    message.sender === 'user'
                      ? 'bg-blue-500 text-white'
                      : 'bg-white text-gray-800 shadow-sm'
                  }`}>
                    <p className="text-sm">{message.content}</p>
                    <div className={`flex items-center justify-between mt-1 ${
                      message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'
                    }`}>
                      <span className="text-xs">{message.timestamp}</span>
                      {message.sender === 'user' && (
                        <i className={`${getStatusIcon(message.status)} text-xs ml-2`}></i>
                      )}
                    </div>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Message Input */}
            <div className="p-4 bg-white border-t border-gray-200">
              <div className="flex items-center gap-3">
                <button className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                  <i className="ri-attachment-line text-gray-600"></i>
                </button>
                <div className="flex-1 relative">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
                    placeholder="Bir mesaj yazın..."
                    className="w-full pl-4 pr-12 py-3 bg-gray-100 rounded-full outline-none"
                  />
                  <button className="absolute right-2 top-1/2 transform -translate-y-1/2 w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                    <i className="ri-emotion-line text-gray-600"></i>
                  </button>
                </div>
                <button
                  onClick={sendMessage}
                  disabled={!newMessage.trim() || sending}
                  className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center disabled:opacity-50"
                >
                  <i className={`${sending ? 'ri-loader-4-line animate-spin' : 'ri-send-plane-fill'} text-white`}></i>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-chat-3-line text-2xl text-gray-400"></i>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Bir sohbet seçin
              </h3>
              <p className="text-gray-600">
                İşletmelerle iletişime geçin veya destek alın
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Bottom Navigation - Mobile Only */}
      <nav className="md:hidden fixed bottom-0 w-full bg-white border-t border-gray-100">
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