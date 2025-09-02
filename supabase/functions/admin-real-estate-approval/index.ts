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

    // Get user from JWT
    const jwt = authHeader.replace('Bearer ', '')
    const { data: { user }, error: userError } = await supabase.auth.getUser(jwt)
    if (userError || !user) throw new Error('Unauthorized')

    // Check if user is admin
    if (user.email !== 'welcometobodruminfo@gmail.com') {
      return new Response(
        JSON.stringify({ error: 'Bu işlem için admin yetkisi gerekli' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 403 }
      )
    }

    const { action, listingId, businessId, licenseNumber, approved, adminNotes } = await req.json()

    if (action === 'get_pending_listings') {
      // Get all pending listings
      const { data: listings, error } = await supabase
        .from('real_estate_listings')
        .select(`
          *,
          businesses(business_name, phone, email, real_estate_license)
        `)
        .eq('is_approved', false)
        .order('created_at', { ascending: true })

      if (error) throw error

      return new Response(
        JSON.stringify({
          success: true,
          listings: listings || []
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    if (action === 'get_pending_licenses') {
      // Get businesses waiting for license verification
      const { data: businesses, error } = await supabase
        .from('businesses')
        .select('*')
        .eq('business_type', 'real-estate')
        .eq('license_verified', false)
        .not('real_estate_license', 'is', null)
        .order('created_at', { ascending: true })

      if (error) throw error

      return new Response(
        JSON.stringify({
          success: true,
          businesses: businesses || []
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    if (action === 'approve_listing') {
      // Approve or reject listing
      const updateData = {
        is_approved: approved,
        is_active: approved,
        admin_notes: adminNotes,
        updated_at: new Date().toISOString()
      }

      if (approved) {
        updateData.approved_at = new Date().toISOString()
      }

      const { data, error } = await supabase
        .from('real_estate_listings')
        .update(updateData)
        .eq('id', listingId)
        .select()
        .single()

      if (error) throw error

      return new Response(
        JSON.stringify({
          success: true,
          message: approved ? 'İlan onaylandı ve yayınlandı' : 'İlan reddedildi',
          listing: data
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    if (action === 'verify_license') {
      // Verify real estate license
      const { data, error } = await supabase
        .from('businesses')
        .update({
          license_verified: approved,
          updated_at: new Date().toISOString()
        })
        .eq('id', businessId)
        .select()
        .single()

      if (error) throw error

      return new Response(
        JSON.stringify({
          success: true,
          message: approved ? 'Emlak yetki belgesi onaylandı' : 'Emlak yetki belgesi reddedildi',
          business: data
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    return new Response(
      JSON.stringify({ error: 'Geçersiz işlem' }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 }
    )

  } catch (error) {
    return new Response(
      JSON.stringify({ error: error.message }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }
    )
  }
})