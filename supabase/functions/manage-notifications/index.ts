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

    // Kullanıcı kimliğini al
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      throw new Error('Kullanıcı doğrulanamadı')
    }

    const { action, notificationId, title, message, type, data } = await req.json()

    if (action === 'create') {
      // Yeni bildirim oluştur
      const { data: notification, error } = await supabase
        .from('user_notifications')
        .insert({
          user_id: user.id,
          title,
          message,
          type: type || 'info',
          data: data || {}
        })
        .select()
        .single()

      if (error) throw error

      return new Response(
        JSON.stringify({ 
          success: true,
          notification,
          message: 'Bildirim oluşturuldu'
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    } else if (action === 'list') {
      // Kullanıcının bildirimlerini listele
      const { data: notifications, error } = await supabase
        .from('user_notifications')
        .select('*')
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      if (error) throw error

      return new Response(
        JSON.stringify({ 
          success: true,
          notifications: notifications || []
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    } else if (action === 'mark_read') {
      // Bildirimi okundu olarak işaretle
      const { error } = await supabase
        .from('user_notifications')
        .update({ 
          is_read: true,
          updated_at: new Date().toISOString()
        })
        .eq('id', notificationId)
        .eq('user_id', user.id)

      if (error) throw error

      return new Response(
        JSON.stringify({ 
          success: true,
          message: 'Bildirim okundu olarak işaretlendi'
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    } else if (action === 'mark_all_read') {
      // Tüm bildirimleri okundu olarak işaretle
      const { error } = await supabase
        .from('user_notifications')
        .update({ 
          is_read: true,
          updated_at: new Date().toISOString()
        })
        .eq('user_id', user.id)
        .eq('is_read', false)

      if (error) throw error

      return new Response(
        JSON.stringify({ 
          success: true,
          message: 'Tüm bildirimler okundu olarak işaretlendi'
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    } else if (action === 'delete') {
      // Bildirimi sil
      const { error } = await supabase
        .from('user_notifications')
        .delete()
        .eq('id', notificationId)
        .eq('user_id', user.id)

      if (error) throw error

      return new Response(
        JSON.stringify({ 
          success: true,
          message: 'Bildirim silindi'
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    } else if (action === 'settings') {
      const { settings } = await req.json()
      
      // Bildirim ayarlarını güncelle
      const { error } = await supabase
        .from('notification_settings')
        .upsert({
          user_id: user.id,
          ...settings,
          updated_at: new Date().toISOString()
        })

      if (error) throw error

      return new Response(
        JSON.stringify({ 
          success: true,
          message: 'Bildirim ayarları güncellendi'
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    } else if (action === 'get_settings') {
      // Bildirim ayarlarını getir
      const { data: settings, error } = await supabase
        .from('notification_settings')
        .select('*')
        .eq('user_id', user.id)
        .single()

      if (error && error.code !== 'PGRST116') throw error

      return new Response(
        JSON.stringify({ 
          success: true,
          settings: settings || {
            push_notifications: true,
            email_notifications: true,
            sms_notifications: false,
            marketing_notifications: true,
            location_notifications: true,
            review_notifications: true,
            favorite_notifications: true
          }
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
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