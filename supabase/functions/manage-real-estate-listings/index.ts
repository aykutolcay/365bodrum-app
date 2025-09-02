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

    const { action, businessId, listingData, listingId } = await req.json()

    if (action === 'get_business_listings') {
      // Get business listings with count check
      const { data: business, error: businessError } = await supabase
        .from('businesses')
        .select('id, business_type, real_estate_license, license_verified')
        .eq('id', businessId)
        .eq('owner_id', user.id)
        .single()

      if (businessError || !business) {
        return new Response(
          JSON.stringify({ error: 'İşletme bulunamadı veya yetkiniz yok' }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 403 }
        )
      }

      if (business.business_type !== 'real-estate') {
        return new Response(
          JSON.stringify({ error: 'Bu işlem sadece emlak işletmeleri için geçerlidir' }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 }
        )
      }

      const { data: listings, error: listingsError } = await supabase
        .from('real_estate_listings')
        .select('*')
        .eq('business_id', businessId)
        .order('created_at', { ascending: false })

      if (listingsError) throw listingsError

      const activeLisingCount = listings?.filter(l => l.is_active).length || 0
      const canAddMore = activeLisingCount < 2

      return new Response(
        JSON.stringify({
          success: true,
          listings: listings || [],
          activeCount: activeLisingCount,
          maxFree: 2,
          canAddMore: canAddMore,
          business: business
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    if (action === 'create_listing') {
      // Check if business is real estate and verified
      const { data: business, error: businessError } = await supabase
        .from('businesses')
        .select('id, business_type, real_estate_license, license_verified')
        .eq('id', businessId)
        .eq('owner_id', user.id)
        .single()

      if (businessError || !business) {
        return new Response(
          JSON.stringify({ error: 'İşletme bulunamadı' }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 403 }
        )
      }

      if (business.business_type !== 'real-estate') {
        return new Response(
          JSON.stringify({ error: 'Bu işlem sadece emlak işletmeleri için geçerlidir' }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 }
        )
      }

      if (!business.license_verified) {
        return new Response(
          JSON.stringify({ error: 'Emlak yetki belgeniz henüz onaylanmamış. Lütfen bekleyin.' }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 }
        )
      }

      // Check free listing limit
      const { data: activeListings, error: countError } = await supabase
        .from('real_estate_listings')
        .select('id')
        .eq('business_id', businessId)
        .eq('is_active', true)

      if (countError) throw countError

      if (activeListings && activeListings.length >= 2) {
        return new Response(
          JSON.stringify({ 
            error: 'Ücretsiz ilan limitiniz dolmuş. Daha fazla ilan için bizimle iletişime geçin.',
            contactRequired: true 
          }),
          { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 }
        )
      }

      // Create listing (awaiting admin approval)
      const { data: newListing, error: insertError } = await supabase
        .from('real_estate_listings')
        .insert({
          business_id: businessId,
          title: listingData.title,
          description: listingData.description,
          property_type: listingData.property_type,
          listing_type: listingData.listing_type,
          price: listingData.price,
          location: listingData.location,
          bedrooms: listingData.bedrooms || 0,
          bathrooms: listingData.bathrooms || 0,
          area_sqm: listingData.area_sqm,
          features: listingData.features || [],
          images: listingData.images || [],
          is_active: false, // Admin onayı bekliyor
          is_approved: false
        })
        .select()
        .single()

      if (insertError) throw insertError

      return new Response(
        JSON.stringify({
          success: true,
          message: 'İlanınız oluşturuldu ve admin onayı bekleniyor.',
          listing: newListing
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    if (action === 'update_listing') {
      // Update existing listing
      const { data: listing, error: updateError } = await supabase
        .from('real_estate_listings')
        .update({
          title: listingData.title,
          description: listingData.description,
          property_type: listingData.property_type,
          listing_type: listingData.listing_type,
          price: listingData.price,
          location: listingData.location,
          bedrooms: listingData.bedrooms || 0,
          bathrooms: listingData.bathrooms || 0,
          area_sqm: listingData.area_sqm,
          features: listingData.features || [],
          images: listingData.images || [],
          updated_at: new Date().toISOString(),
          is_approved: false // Yeniden admin onayı gerekli
        })
        .eq('id', listingId)
        .eq('business_id', businessId)
        .select()
        .single()

      if (updateError) throw updateError

      return new Response(
        JSON.stringify({
          success: true,
          message: 'İlan güncellendi ve yeniden admin onayı bekleniyor.',
          listing: listing
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    if (action === 'delete_listing') {
      const { error: deleteError } = await supabase
        .from('real_estate_listings')
        .delete()
        .eq('id', listingId)
        .eq('business_id', businessId)

      if (deleteError) throw deleteError

      return new Response(
        JSON.stringify({
          success: true,
          message: 'İlan silindi'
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