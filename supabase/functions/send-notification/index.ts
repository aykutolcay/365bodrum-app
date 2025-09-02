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
    const authHeader = req.headers.get('Authorization')!
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const supabase = createClient(supabaseUrl, supabaseKey, {
      global: { headers: { Authorization: authHeader } }
    })

    const { 
      action, 
      userId, 
      userIds, 
      title, 
      message, 
      type = 'info', 
      data = {},
      businessId,
      locationRadius = 5000 
    } = await req.json()

    if (action === 'send_single') {
      // Tek kullanıcıya bildirim gönder
      const { data: notification, error } = await supabase
        .from('user_notifications')
        .insert({
          user_id: userId,
          title,
          message,
          type,
          data
        })
        .select()
        .single()

      if (error) throw error

      return new Response(
        JSON.stringify({ 
          success: true,
          notification,
          message: 'Bildirim gönderildi'
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    } 
    
    else if (action === 'send_multiple') {
      // Birden fazla kullanıcıya bildirim gönder
      const notifications = userIds.map((id: string) => ({
        user_id: id,
        title,
        message,
        type,
        data
      }))

      const { data: sentNotifications, error } = await supabase
        .from('user_notifications')
        .insert(notifications)
        .select()

      if (error) throw error

      return new Response(
        JSON.stringify({ 
          success: true,
          count: sentNotifications.length,
          message: `${sentNotifications.length} kullanıcıya bildirim gönderildi`
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }
    
    else if (action === 'send_location_based') {
      // Konum bazlı bildirim gönder
      const { latitude, longitude } = data
      
      if (!latitude || !longitude) {
        throw new Error('Konum bilgileri gerekli')
      }

      // Belirtilen konuma yakın kullanıcıları bul (bu örnek için tüm aktif kullanıcıları alıyoruz)
      const { data: activeUsers, error: usersError } = await supabase
        .from('user_profiles')
        .select('id')
        .eq('is_active', true)

      if (usersError) throw usersError

      const notifications = activeUsers.map((user: any) => ({
        user_id: user.id,
        title,
        message,
        type,
        data: { ...data, location_based: true }
      }))

      const { data: sentNotifications, error } = await supabase
        .from('user_notifications')
        .insert(notifications)
        .select()

      if (error) throw error

      return new Response(
        JSON.stringify({ 
          success: true,
          count: sentNotifications.length,
          message: `Konum bazlı ${sentNotifications.length} bildirim gönderildi`
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }
    
    else if (action === 'send_business_promotion') {
      // İşletme promosyonu bildirimi
      if (!businessId) {
        throw new Error('İşletme ID gerekli')
      }

      // İşletme bilgilerini al
      const { data: business, error: businessError } = await supabase
        .from('businesses')
        .select('business_name, business_type, latitude, longitude')
        .eq('id', businessId)
        .single()

      if (businessError) throw businessError

      // İşletmeyi favorilere eklemiş kullanıcıları bul
      const { data: favoriteUsers, error: favError } = await supabase
        .from('user_favorites')
        .select('user_id')
        .eq('business_id', businessId)

      if (favError) throw favError

      // Yakındaki kullanıcıları da bul (basit örnek)
      const { data: nearbyUsers, error: nearbyError } = await supabase
        .from('user_profiles')
        .select('id')
        .eq('is_active', true)

      if (nearbyError) throw nearbyError

      // Tüm hedef kullanıcıları birleştir
      const allTargetUsers = [
        ...favoriteUsers.map((f: any) => f.user_id),
        ...nearbyUsers.map((u: any) => u.id)
      ]
      
      const uniqueUsers = [...new Set(allTargetUsers)]

      const notifications = uniqueUsers.map((userId: string) => ({
        user_id: userId,
        title: `${business.business_name} - Özel Fırsat!`,
        message,
        type: 'promotion',
        data: {
          ...data,
          business_id: businessId,
          business_name: business.business_name,
          business_type: business.business_type
        }
      }))

      const { data: sentNotifications, error } = await supabase
        .from('user_notifications')
        .insert(notifications)
        .select()

      if (error) throw error

      return new Response(
        JSON.stringify({ 
          success: true,
          count: sentNotifications.length,
          message: `İşletme promosyonu ${sentNotifications.length} kullanıcıya gönderildi`
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }
    
    else if (action === 'send_system_announcement') {
      // Sistem duyurusu - tüm aktif kullanıcılara
      const { data: activeUsers, error: usersError } = await supabase
        .from('user_profiles')
        .select('id')
        .eq('is_active', true)

      if (usersError) throw usersError

      const notifications = activeUsers.map((user: any) => ({
        user_id: user.id,
        title,
        message,
        type,
        data
      }))

      const { data: sentNotifications, error } = await supabase
        .from('user_notifications')
        .insert(notifications)
        .select()

      if (error) throw error

      return new Response(
        JSON.stringify({ 
          success: true,
          count: sentNotifications.length,
          message: `Sistem duyurusu ${sentNotifications.length} kullanıcıya gönderildi`
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    else {
      throw new Error('Geçersiz aksiyon')
    }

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