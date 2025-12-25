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
const MAX_QUERY_LENGTH = 500;
const MAX_LIMIT = 50;

function sanitizeQuery(query: string): string {
  // Remove potentially dangerous characters while keeping search functionality
  return query
    .replace(/[<>]/g, '') // Remove HTML brackets
    .trim()
    .slice(0, MAX_QUERY_LENGTH);
}

Deno.serve(async (req) => {
  const origin = req.headers.get('origin');
  const corsHeaders = getCorsHeaders(origin);
  
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    // Limit request size (100KB max)
    const contentLength = req.headers.get('content-length');
    if (contentLength && parseInt(contentLength) > 100 * 1024) {
      return new Response(
        JSON.stringify({ success: false, error: 'Request too large' }),
        { status: 413, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const body = await req.json();
    const { query, options } = body;

    if (!query || typeof query !== 'string') {
      return new Response(
        JSON.stringify({ success: false, error: 'Query is required and must be a string' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    // Validate and sanitize query
    const sanitizedQuery = sanitizeQuery(query);
    if (sanitizedQuery.length === 0) {
      return new Response(
        JSON.stringify({ success: false, error: 'Query cannot be empty' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const apiKey = Deno.env.get('FIRECRAWL_API_KEY');
    if (!apiKey) {
      console.error('FIRECRAWL_API_KEY not configured');
      return new Response(
        JSON.stringify({ success: false, error: 'Firecrawl connector not configured' }),
        { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('Searching:', sanitizedQuery.slice(0, 50) + (sanitizedQuery.length > 50 ? '...' : ''));

    // Sanitize options
    const safeLimit = typeof options?.limit === 'number' 
      ? Math.min(Math.max(1, options.limit), MAX_LIMIT) 
      : 10;
    
    const safeOptions = {
      limit: safeLimit,
      lang: typeof options?.lang === 'string' ? options.lang.slice(0, 10) : undefined,
      country: typeof options?.country === 'string' ? options.country.slice(0, 10) : undefined,
      tbs: typeof options?.tbs === 'string' ? options.tbs.slice(0, 50) : undefined,
    };

    const response = await fetch('https://api.firecrawl.dev/v1/search', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        query: sanitizedQuery,
        ...safeOptions,
        scrapeOptions: {
          formats: ['markdown'],
        },
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error('Firecrawl API error:', data);
      return new Response(
        JSON.stringify({ success: false, error: 'Search request failed' }),
        { status: response.status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    console.log('Search successful');
    return new Response(
      JSON.stringify(data),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  } catch (error) {
    console.error('Error searching:', error);
    return new Response(
      JSON.stringify({ success: false, error: 'Failed to process request' }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
