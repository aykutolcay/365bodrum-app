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
    const { userId } = await req.json()
    
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const supabase = createClient(supabaseUrl, supabaseKey)

    // Kullanıcının tarama geçmişini getir
    const { data: scanHistory, error } = await supabase
      .from('qr_scan_history')
      .select(`
        *,
        businesses!inner(
          id,
          business_name,
          business_type,
          phone,
          address
        ),
        business_qr_codes!inner(
          discount_percentage,
          discount_description,
          discount_code
        )
      `)
      .eq('user_id', userId)
      .order('scanned_at', { ascending: false })
      .limit(20)

    if (error) {
      throw error
    }

    // Veriyi frontend için uygun formata dönüştür
    const formattedHistory = scanHistory.map(scan => ({
      id: scan.id,
      business: {
        id: scan.businesses.id,
        name: scan.businesses.business_name,
        type: scan.businesses.business_type,
        phone: scan.businesses.phone,
        address: scan.businesses.address
      },
      discount: {
        percentage: scan.business_qr_codes.discount_percentage,
        description: scan.business_qr_codes.discount_description,
        code: scan.business_qr_codes.discount_code
      },
      scannedAt: scan.scanned_at,
      discountClaimed: scan.discount_claimed,
      reviewGiven: scan.review_given,
      reviewRating: scan.review_rating,
      reviewText: scan.review_text
    }))

    return new Response(
      JSON.stringify({ 
        success: true,
        scanHistory: formattedHistory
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