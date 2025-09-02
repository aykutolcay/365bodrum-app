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
    const { qrCode, userId } = await req.json()
    
    const supabaseUrl = Deno.env.get('SUPABASE_URL')!
    const supabaseKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    const supabase = createClient(supabaseUrl, supabaseKey)

    // QR kodu veritabanında ara
    const { data: qrData, error: qrError } = await supabase
      .from('business_qr_codes')
      .select(`
        *,
        businesses!inner(
          id,
          business_name,
          business_type,
          phone,
          address
        )
      `)
      .eq('qr_code', qrCode)
      .eq('is_active', true)
      .single()

    if (qrError || !qrData) {
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'QR kod bulunamadı veya geçersiz' 
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 404 }
      )
    }

    // QR kodun süresinin dolup dolmadığını kontrol et
    if (qrData.valid_until && new Date(qrData.valid_until) < new Date()) {
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'QR kodun geçerlilik süresi dolmuş' 
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 }
      )
    }

    // Kullanım limitini kontrol et
    if (qrData.usage_limit && qrData.usage_count >= qrData.usage_limit) {
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'QR kodun kullanım limiti dolmuş' 
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 }
      )
    }

    // Kullanıcının bu QR kodu daha önce tarayıp taramadığını kontrol et
    const { data: existingScan } = await supabase
      .from('qr_scan_history')
      .select('*')
      .eq('user_id', userId)
      .eq('qr_code_id', qrData.id)
      .single()

    if (existingScan) {
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'Bu QR kodu daha önce taradınız',
          alreadyScanned: true,
          existingScan: existingScan
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 }
      )
    }

    // Tarama geçmişine kaydet
    const { error: scanError } = await supabase
      .from('qr_scan_history')
      .insert({
        user_id: userId,
        business_id: qrData.business_id,
        qr_code_id: qrData.id,
        discount_claimed: false,
        review_given: false
      })

    if (scanError) {
      throw scanError
    }

    // QR kod kullanım sayısını artır
    await supabase
      .from('business_qr_codes')
      .update({ usage_count: qrData.usage_count + 1 })
      .eq('id', qrData.id)

    // İşletme bilgileri ile birlikte başarılı yanıt döndür
    return new Response(
      JSON.stringify({ 
        success: true,
        business: {
          id: qrData.businesses.id,
          name: qrData.businesses.business_name,
          type: qrData.businesses.business_type,
          phone: qrData.businesses.phone,
          address: qrData.businesses.address
        },
        discount: {
          percentage: qrData.discount_percentage,
          description: qrData.discount_description,
          code: qrData.discount_code,
          validUntil: qrData.valid_until
        },
        qrCodeId: qrData.id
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