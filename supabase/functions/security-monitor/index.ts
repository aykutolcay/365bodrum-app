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

    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      throw new Error('Unauthorized')
    }

    const { action, data } = await req.json()
    const userAgent = req.headers.get('User-Agent') || ''
    const clientIP = req.headers.get('CF-Connecting-IP') || 
                    req.headers.get('X-Forwarded-For') || 
                    req.headers.get('X-Real-IP') || 
                    '127.0.0.1'

    // Şüpheli aktivite kontrolü
    const suspiciousPatterns = [
      /bot/i, /crawler/i, /spider/i, /scraper/i, 
      /hack/i, /inject/i, /script/i, /alert/i
    ]
    
    const isSuspicious = suspiciousPatterns.some(pattern => 
      pattern.test(userAgent) || (data && JSON.stringify(data).match(pattern))
    )

    if (isSuspicious) {
      // Şüpheli aktiviteyi logla
      await supabase
        .from('security_logs')
        .insert({
          user_id: user.id,
          action: 'suspicious_activity',
          ip_address: clientIP,
          user_agent: userAgent,
          success: false,
          details: {
            detected_pattern: 'suspicious_user_agent_or_data',
            action: action,
            timestamp: new Date().toISOString()
          }
        })

      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'Güvenlik nedeniyle işlem reddedildi' 
        }),
        { 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
          status: 403 
        }
      )
    }

    if (action === 'rate_limit_check') {
      const { identifier, limit = 10, window = 60 } = data
      
      // Rate limiting kontrolü
      const windowStart = new Date(Date.now() - window * 1000)
      
      const { data: existingLimit } = await supabase
        .from('rate_limits')
        .select('*')
        .eq('identifier', identifier)
        .eq('action', 'api_call')
        .gte('window_start', windowStart.toISOString())
        .single()

      if (existingLimit) {
        if (existingLimit.count >= limit) {
          // Rate limit aşıldı
          await supabase
            .from('security_logs')
            .insert({
              user_id: user.id,
              action: 'rate_limit_exceeded',
              ip_address: clientIP,
              user_agent: userAgent,
              success: false,
              details: {
                identifier: identifier,
                count: existingLimit.count,
                limit: limit
              }
            })

          return new Response(
            JSON.stringify({ 
              success: false,
              error: 'Çok fazla istek gönderdiniz. Lütfen bekleyin.',
              retryAfter: window
            }),
            { 
              headers: { ...corsHeaders, 'Content-Type': 'application/json' },
              status: 429 
            }
          )
        } else {
          // Sayacı artır
          await supabase
            .from('rate_limits')
            .update({ count: existingLimit.count + 1 })
            .eq('id', existingLimit.id)
        }
      } else {
        // Yeni kayıt oluştur
        await supabase
          .from('rate_limits')
          .insert({
            identifier: identifier,
            action: 'api_call',
            count: 1,
            window_start: new Date().toISOString()
          })
      }

      return new Response(
        JSON.stringify({ 
          success: true,
          message: 'Rate limit kontrolü başarılı'
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )

    } else if (action === 'log_security_event') {
      const { eventType, details } = data

      await supabase
        .from('security_logs')
        .insert({
          user_id: user.id,
          action: eventType,
          ip_address: clientIP,
          user_agent: userAgent,
          success: true,
          details: details
        })

      return new Response(
        JSON.stringify({ 
          success: true,
          message: 'Güvenlik eventi loglandı'
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )

    } else if (action === 'validate_input') {
      const { inputData } = data
      const errors: string[] = []

      // Input validasyonu
      for (const [key, value] of Object.entries(inputData)) {
        if (typeof value === 'string') {
          // XSS kontrolü
          if (/<script|javascript:|on\w+=/i.test(value)) {
            errors.push(`${key} alanında güvenlik riski tespit edildi`)
          }
          
          // SQL injection kontrolü
          if (/(['";]|--|\||union|select|insert|update|delete|drop)/i.test(value)) {
            errors.push(`${key} alanında geçersiz karakter tespit edildi`)
          }
          
          // Uzunluk kontrolü
          if (value.length > 1000) {
            errors.push(`${key} alanı çok uzun`)
          }
        }
      }

      if (errors.length > 0) {
        await supabase
          .from('security_logs')
          .insert({
            user_id: user.id,
            action: 'input_validation_failed',
            ip_address: clientIP,
            user_agent: userAgent,
            success: false,
            details: {
              errors: errors,
              input_data: inputData
            }
          })

        return new Response(
          JSON.stringify({ 
            success: false,
            errors: errors
          }),
          { 
            headers: { ...corsHeaders, 'Content-Type': 'application/json' },
            status: 400 
          }
        )
      }

      return new Response(
        JSON.stringify({ 
          success: true,
          message: 'Input validasyonu başarılı'
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )

    } else if (action === 'get_security_report') {
      // Sadece admin kullanıcılar güvenlik raporunu görebilir
      const adminEmails = ['welcometobodruminfo@gmail.com']
      if (!adminEmails.includes(user.email || '')) {
        throw new Error('Bu işlem için yetkiniz yok')
      }

      const { data: securityLogs } = await supabase
        .from('security_logs')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(100)

      const { data: rateLimits } = await supabase
        .from('rate_limits')
        .select('*')
        .order('created_at', { ascending: false })
        .limit(50)

      return new Response(
        JSON.stringify({ 
          success: true,
          data: {
            security_logs: securityLogs || [],
            rate_limits: rateLimits || []
          }
        }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      )
    }

    return new Response(
      JSON.stringify({ 
        success: false,
        error: 'Geçersiz action'
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400 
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