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
    const { action, businessId, reservationId, status, cancelReason } = await req.json()
    
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const supabase = createClient(supabaseUrl, supabaseKey)

    if (action === 'get_reservations') {
      // Get all reservations for the business
      const { data: reservations, error } = await supabase
        .from('reservations')
        .select(`
          *,
          user_profiles(full_name, phone)
        `)
        .eq('business_id', businessId)
        .order('created_at', { ascending: false })

      if (error) throw error

      // Group reservations by status
      const groupedReservations = {
        pending: reservations?.filter(r => r.status === 'pending') || [],
        confirmed: reservations?.filter(r => r.status === 'confirmed') || [],
        completed: reservations?.filter(r => r.status === 'completed') || [],
        cancelled: reservations?.filter(r => r.status === 'cancelled') || []
      }

      return new Response(
        JSON.stringify({ 
          success: true, 
          reservations: groupedReservations 
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    if (action === 'update_status') {
      // Update reservation status
      const updateData = {
        status,
        updated_at: new Date().toISOString()
      }

      if (status === 'cancelled' && cancelReason) {
        updateData.cancel_reason = cancelReason
        updateData.cancelled_at = new Date().toISOString()
      }

      if (status === 'confirmed') {
        updateData.confirmed_at = new Date().toISOString()
      }

      if (status === 'completed') {
        updateData.completed_at = new Date().toISOString()
      }

      const { data, error } = await supabase
        .from('reservations')
        .update(updateData)
        .eq('id', reservationId)
        .eq('business_id', businessId)
        .select()

      if (error) throw error

      // Send notification to user (placeholder)
      const notificationMessage = {
        'confirmed': 'Rezervasyonunuz onaylandı!',
        'cancelled': 'Rezervasyonunuz iptal edildi.',
        'completed': 'Rezervasyonunuz tamamlandı. Değerlendirme yapabilirsiniz.'
      }

      // Here you would normally send a push notification or email
      console.log(`Notification: ${notificationMessage[status]}`)

      return new Response(
        JSON.stringify({ 
          success: true, 
          message: `Rezervasyon durumu ${status} olarak güncellendi`,
          reservation: data[0]
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    if (action === 'get_reservation_details') {
      // Get detailed reservation information
      const { data: reservation, error } = await supabase
        .from('reservations')
        .select(`
          *,
          user_profiles(full_name, phone, email),
          business_reviews(rating, comment, created_at)
        `)
        .eq('id', reservationId)
        .eq('business_id', businessId)
        .single()

      if (error) throw error

      return new Response(
        JSON.stringify({ 
          success: true, 
          reservation 
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    return new Response(
      JSON.stringify({ 
        success: false, 
        error: 'Invalid action' 
      }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 }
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