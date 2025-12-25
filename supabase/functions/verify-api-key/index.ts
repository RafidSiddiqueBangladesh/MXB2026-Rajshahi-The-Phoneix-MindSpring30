import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

// Get allowed origins from environment or use default for production
function getAllowedOrigins(): string[] {
  const envOrigins = Deno.env.get('ALLOWED_ORIGINS');
  if (envOrigins) {
    return envOrigins.split(',').map(o => o.trim()).filter(Boolean);
  }
  // Default to Lovable preview and production domains
  const supabaseUrl = Deno.env.get('SUPABASE_URL') || '';
  const projectRef = supabaseUrl.match(/https:\/\/([^.]+)\./)?.[1] || '';
  return [
    `https://${projectRef}.lovableproject.com`,
    `https://${projectRef}.lovable.app`,
    'https://lovable.dev',
  ];
}

function getCorsHeaders(origin: string | null): Record<string, string> {
  const allowedOrigins = getAllowedOrigins();
  const allowedOrigin = origin && allowedOrigins.some(allowed => 
    origin === allowed || origin.endsWith('.lovableproject.com') || origin.endsWith('.lovable.app')
  ) ? origin : '';
  
  return {
    'Access-Control-Allow-Origin': allowedOrigin,
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Vary': 'Origin',
  };
}

// Validation constants
const ALLOWED_PLATFORMS = ['facebook', 'youtube', 'google_analytics', 'twitter', 'instagram', 'tiktok'];
const MIN_API_KEY_LENGTH = 10;
const MAX_API_KEY_LENGTH = 2000;

function validatePlatform(platform: unknown): platform is string {
  return typeof platform === 'string' && ALLOWED_PLATFORMS.includes(platform.toLowerCase());
}

function validateApiKey(apiKey: unknown): { valid: boolean; error?: string } {
  if (typeof apiKey !== 'string') {
    return { valid: false, error: 'API key must be a string' };
  }
  if (apiKey.length < MIN_API_KEY_LENGTH) {
    return { valid: false, error: `API key too short (minimum ${MIN_API_KEY_LENGTH} characters)` };
  }
  if (apiKey.length > MAX_API_KEY_LENGTH) {
    return { valid: false, error: `API key too long (maximum ${MAX_API_KEY_LENGTH} characters)` };
  }
  // Check for potentially dangerous characters
  if (/[<>]/.test(apiKey)) {
    return { valid: false, error: 'API key contains invalid characters' };
  }
  return { valid: true };
}

serve(async (req) => {
  const origin = req.headers.get('origin');
  const corsHeaders = getCorsHeaders(origin);
  
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Limit request size (10KB max)
    const contentLength = req.headers.get('content-length');
    if (contentLength && parseInt(contentLength) > 10 * 1024) {
      return new Response(
        JSON.stringify({ valid: false, message: 'Request too large' }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 413 }
      );
    }

    const body = await req.json();
    const { platform, apiKey } = body;

    // Validate platform
    if (!validatePlatform(platform)) {
      return new Response(
        JSON.stringify({ valid: false, message: `Invalid platform. Allowed: ${ALLOWED_PLATFORMS.join(', ')}` }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 }
      );
    }

    // Validate API key format
    const keyValidation = validateApiKey(apiKey);
    if (!keyValidation.valid) {
      return new Response(
        JSON.stringify({ valid: false, message: keyValidation.error }),
        { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 400 }
      );
    }

    console.log(`Verifying API key for platform: ${platform}`);

    let valid = false;
    let message = '';

    switch (platform.toLowerCase()) {
      case 'facebook':
        // Verify Facebook Graph API token
        try {
          const fbResponse = await fetch(`https://graph.facebook.com/me?access_token=${encodeURIComponent(apiKey)}`);
          const fbData = await fbResponse.json();
          
          if (fbData.id) {
            valid = true;
            message = `Connected as ${fbData.name || 'Facebook User'}`;
          } else {
            message = 'Invalid Facebook token';
          }
        } catch {
          message = 'Could not verify Facebook token';
        }
        break;

      case 'youtube':
        // Verify YouTube Data API key
        try {
          const ytResponse = await fetch(
            `https://www.googleapis.com/youtube/v3/channels?part=snippet&mine=true&key=${encodeURIComponent(apiKey)}`,
            { headers: { 'Authorization': `Bearer ${apiKey}` } }
          );
          
          if (ytResponse.status === 200) {
            valid = true;
            message = 'YouTube API key verified';
          } else if (ytResponse.status === 403) {
            // Try with API key method
            const ytKeyResponse = await fetch(
              `https://www.googleapis.com/youtube/v3/search?part=snippet&q=test&maxResults=1&key=${encodeURIComponent(apiKey)}`
            );
            if (ytKeyResponse.status === 200) {
              valid = true;
              message = 'YouTube API key verified';
            } else {
              message = 'Invalid YouTube API key';
            }
          } else {
            message = 'Invalid YouTube API key';
          }
        } catch {
          message = 'Could not verify YouTube API key';
        }
        break;

      case 'google_analytics':
        // For GA, we check if the key format looks valid
        // Real verification would require OAuth flow
        if (apiKey.length >= 20) {
          valid = true;
          message = 'Google Analytics property ID accepted';
        } else {
          message = 'Invalid Google Analytics configuration';
        }
        break;

      default:
        // For other platforms, accept if key meets minimum requirements
        valid = true;
        message = `${platform} API key accepted`;
    }

    console.log(`Verification result for ${platform}: ${valid ? 'valid' : 'invalid'}`);

    return new Response(
      JSON.stringify({ valid, message }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error: unknown) {
    console.error('Error in verify-api-key:', error);
    return new Response(
      JSON.stringify({ valid: false, message: 'Verification failed' }),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' }, status: 500 }
    );
  }
});
