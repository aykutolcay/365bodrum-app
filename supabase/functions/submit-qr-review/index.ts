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
    const { userId, businessId, qrCodeId, rating, reviewText, discountClaimed } = await req.json()
    
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const supabase = createClient(supabaseUrl, supabaseKey)

    // Tarama geçmişini güncelle
    const { error: updateError } = await supabase
      .from('qr_scan_history')
      .update({
        review_given: rating ? true : false,
        review_rating: rating,
        review_text: reviewText,
        discount_claimed: discountClaimed || false
      })
      .eq('user_id', userId)
      .eq('business_id', businessId)
      .eq('qr_code_id', qrCodeId)

    if (updateError) {
      throw updateError
    }

    // Eğer değerlendirme verilmişse, business_reviews tablosuna da ekle
    if (rating) {
      const { error: reviewError } = await supabase
        .from('business_reviews')
        .insert({
          business_id: businessId,
          user_id: userId,
          rating: rating,
          review_text: reviewText,
          review_source: 'qr_scan',
          is_verified: true
        })

      if (reviewError) {
        console.error('Review insertion error:', reviewError)
        // Review hatası kritik değil, devam et
      }
    }

    return new Response(
      JSON.stringify({ 
        success: true,
        message: rating ? 'Değerlendirmeniz kaydedildi' : 'İşlem tamamlandı'
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200 
      }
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