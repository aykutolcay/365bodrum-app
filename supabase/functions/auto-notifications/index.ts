import { serve } from "https://deno.land/std@0.168.0/http/server.ts"
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders })
  }

  try {
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const supabase = createClient(supabaseUrl, supabaseKey)

    const { trigger, data } = await req.json()

    if (trigger === 'new_user_welcome') {
      // Yeni kullanıcı hoş geldin bildirimi
      const { userId } = data
      
      await supabase
        .from('user_notifications')
        .insert({
          user_id: userId,
          title: 'Bodrum QR Guide\'a Hoş Geldiniz! 🎉',
          message: 'Bodrum\'un en güzel yerlerini keşfetmeye hazır olun! İlk QR kodunuzu tarayarak özel indirimleri kaçırmayın.',
          type: 'info',
          data: {
            welcome: true,
            action_url: '/scan-qr'
          }
        })

    } else if (trigger === 'reservation_confirmed') {
      // Rezervasyon onay bildirimi
      const { userId, businessName, reservationDate, guestCount } = data
      
      await supabase
        .from('user_notifications')
        .insert({
          user_id: userId,
          title: 'Rezervasyonunuz Onaylandı ✅',
          message: `${businessName} için ${reservationDate} tarihinde ${guestCount} kişilik rezervasyonunuz onaylandı.`,
          type: 'success',
          data: {
            reservation: true,
            business_name: businessName,
            date: reservationDate,
            guest_count: guestCount
          }
        })

    } else if (trigger === 'reservation_reminder') {
      // Rezervasyon hatırlatma bildirimi
      const { userId, businessName, reservationTime } = data
      
      await supabase
        .from('user_notifications')
        .insert({
          user_id: userId,
          title: 'Rezervasyon Hatırlatması ⏰',
          message: `${businessName} için rezervasyonunuz ${reservationTime} da başlayacak. Lütfen zamanında gelin!`,
          type: 'info',
          data: {
            reminder: true,
            business_name: businessName,
            time: reservationTime
          }
        })

    } else if (trigger === 'favorite_discount') {
      // Favori işletme indirim bildirimi
      const { businessId, businessName, discount, code } = data
      
      // Favorilere eklemiş kullanıcıları bul
      const { data: favoriteUsers } = await supabase
        .from('user_favorites')
        .select('user_id')
        .eq('business_id', businessId)

      if (favoriteUsers && favoriteUsers.length > 0) {
        const notifications = favoriteUsers.map((fav: any) => ({
          user_id: fav.user_id,
          title: `${businessName} - Özel İndirim! 🎁`,
          message: `Favori mekanınızdan %${discount} indirim fırsatı! Kodu kullanmayı unutmayın: ${code}`,
          type: 'promotion',
          data: {
            business_id: businessId,
            business_name: businessName,
            discount: discount,
            code: code,
            favorite_promotion: true
          }
        }))

        await supabase
          .from('user_notifications')
          .insert(notifications)
      }

    } else if (trigger === 'review_response') {
      // İşletme yanıt bildirimi
      const { userId, businessName, reviewId } = data
      
      await supabase
        .from('user_notifications')
        .insert({
          user_id: userId,
          title: 'Yorumunuza Yanıt Geldi 💬',
          message: `${businessName} değerlendirmenize yanıt verdi. Yanıtı görmek için tıklayın.`,
          type: 'info',
          data: {
            review_response: true,
            business_name: businessName,
            review_id: reviewId
          }
        })

    } else if (trigger === 'nearby_promotion') {
      // Yakındaki promosyon bildirimi
      const { userId, businessName, businessId, distance, promotion } = data
      
      await supabase
        .from('user_notifications')
        .insert({
          user_id: userId,
          title: 'Yakınınızda Fırsat! 📍',
          message: `${distance}m uzaklıktaki ${businessName}'da ${promotion} var! Kaçırmayın!`,
          type: 'promotion',
          data: {
            business_id: businessId,
            business_name: businessName,
            distance: distance,
            promotion: promotion,
            location_based: true
          }
        })

    } else if (trigger === 'achievement_unlocked') {
      // Başarım kilidi açma bildirimi
      const { userId, achievementName, achievementType } = data
      
      await supabase
        .from('user_notifications')
        .insert({
          user_id: userId,
          title: 'Yeni Başarım Kazandınız! 🏆',
          message: `Tebrikler! "${achievementName}" başarımını kazandınız. Bodrum\'u keşfetmeye devam edin!`,
          type: 'success',
          data: {
            achievement: true,
            achievement_name: achievementName,
            achievement_type: achievementType
          }
        })

    } else if (trigger === 'weather_alert') {
      // Hava durumu uyarısı
      const { weather, temperature, condition } = data
      
      // Aktif kullanıcılara gönder
      const { data: activeUsers } = await supabase
        .from('user_profiles')
        .select('id')
        .eq('is_active', true)

      if (activeUsers && activeUsers.length > 0) {
        const notifications = activeUsers.map((user: any) => ({
          user_id: user.id,
          title: `Bodrum Hava Durumu ${condition === 'sunny' ? '☀️' : condition === 'rainy' ? '🌧️' : '⛅'}`,
          message: `Bugün Bodrum'da ${temperature}°C, ${weather}. Geziniz için uygun kıyafetler tercih edin!`,
          type: 'info',
          data: {
            weather: true,
            temperature: temperature,
            condition: condition
          }
        }))

        await supabase
          .from('user_notifications')
          .insert(notifications)
      }

    } else if (trigger === 'event_reminder') {
      // Etkinlik hatırlatma bildirimi
      const { eventName, eventDate, eventLocation, interestedUsers } = data
      
      if (interestedUsers && interestedUsers.length > 0) {
        const notifications = interestedUsers.map((userId: string) => ({
          user_id: userId,
          title: 'Etkinlik Hatırlatması 🎪',
          message: `${eventName} etkinliği ${eventDate} tarihinde ${eventLocation}'da gerçekleşecek!`,
          type: 'info',
          data: {
            event: true,
            event_name: eventName,
            event_date: eventDate,
            event_location: eventLocation
          }
        }))

        await supabase
          .from('user_notifications')
          .insert(notifications)
      }
    }

    return new Response(
      JSON.stringify({ 
        success: true,
        message: 'Otomatik bildirim gönderildi'
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    )

  } catch (error) {
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: error.message 
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400 
      }
    )
  }
})