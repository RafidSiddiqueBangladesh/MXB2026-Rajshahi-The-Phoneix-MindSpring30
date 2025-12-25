// Lovable Cloud Function: inventory-ocr
// Extract product fields from an uploaded image using Lovable AI (multimodal)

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
const MAX_IMAGE_SIZE_BYTES = 5 * 1024 * 1024; // 5MB
const ALLOWED_IMAGE_TYPES = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];

type OcrItem = {
  name?: string;
  name_bn?: string | null;
  category?: string | null;
  price?: number | null;
  cost?: number | null;
  stock?: number | null;
  sku?: string | null;
  platform?: string | null;
};

function validateImageDataUrl(dataUrl: string): { valid: boolean; error?: string } {
  // Check if it's a valid data URL format
  const dataUrlRegex = /^data:(image\/[a-zA-Z+]+);base64,/;
  const match = dataUrl.match(dataUrlRegex);
  
  if (!match) {
    return { valid: false, error: 'Invalid image data URL format' };
  }

  const mimeType = match[1];
  if (!ALLOWED_IMAGE_TYPES.includes(mimeType)) {
    return { valid: false, error: `Unsupported image type. Allowed: ${ALLOWED_IMAGE_TYPES.join(', ')}` };
  }

  // Extract base64 content and check size
  const base64Content = dataUrl.split(',')[1];
  if (!base64Content) {
    return { valid: false, error: 'Invalid base64 content' };
  }

  // Calculate approximate size (base64 is ~33% larger than original)
  const approximateSize = (base64Content.length * 3) / 4;
  if (approximateSize > MAX_IMAGE_SIZE_BYTES) {
    return { valid: false, error: `Image too large. Maximum size is ${MAX_IMAGE_SIZE_BYTES / (1024 * 1024)}MB` };
  }

  return { valid: true };
}

serve(async (req) => {
  const origin = req.headers.get('origin');
  const corsHeaders = getCorsHeaders(origin);
  
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    // Limit request size (10MB max to account for base64 overhead)
    const contentLength = req.headers.get('content-length');
    if (contentLength && parseInt(contentLength) > 10 * 1024 * 1024) {
      return new Response(
        JSON.stringify({ error: 'Request too large' }),
        { status: 413, headers: { ...corsHeaders, "Content-Type": "application/json" } }
      );
    }

    const body = await req.json();
    const { imageDataUrl } = body;

    if (!imageDataUrl || typeof imageDataUrl !== "string") {
      return new Response(JSON.stringify({ error: "imageDataUrl is required and must be a string" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Validate image data URL
    const validation = validateImageDataUrl(imageDataUrl);
    if (!validation.valid) {
      return new Response(JSON.stringify({ error: validation.error }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    const system =
      "You extract inventory product fields from an image (receipt/label). Return best-effort values; if unknown, omit or set null. Output must follow the tool schema.";

    const userText =
      "Extract product fields from this image. Fields: name, name_bn (optional), category, price, cost, stock, sku. If currency present, output only numeric price/cost. If multiple items, pick the main/first one.";

    const requestBody = {
      model: "google/gemini-2.5-flash",
      messages: [
        { role: "system", content: system },
        {
          role: "user",
          content: [
            { type: "text", text: userText },
            { type: "image_url", image_url: { url: imageDataUrl } },
          ],
        },
      ],
      tools: [
        {
          type: "function",
          function: {
            name: "return_item",
            description: "Return extracted product fields.",
            parameters: {
              type: "object",
              properties: {
                item: {
                  type: "object",
                  properties: {
                    name: { type: "string" },
                    name_bn: { type: ["string", "null"] },
                    category: { type: ["string", "null"] },
                    price: { type: ["number", "null"] },
                    cost: { type: ["number", "null"] },
                    stock: { type: ["number", "null"] },
                    sku: { type: ["string", "null"] },
                  },
                  additionalProperties: false,
                },
              },
              required: ["item"],
              additionalProperties: false,
            },
          },
        },
      ],
      tool_choice: { type: "function", function: { name: "return_item" } },
      modalities: ["image", "text"],
    };

    const resp = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestBody),
    });

    if (!resp.ok) {
      if (resp.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limits exceeded, please try again later." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (resp.status === 402) {
        return new Response(JSON.stringify({ error: "Credits required, please add credits to continue." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      console.error("AI gateway error:", resp.status);
      return new Response(JSON.stringify({ error: "Processing failed" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const data = await resp.json();
    const call = data?.choices?.[0]?.message?.tool_calls?.[0];
    const argsStr = call?.function?.arguments;
    if (!argsStr) throw new Error("No tool output");

    const parsed = JSON.parse(argsStr) as { item: OcrItem };

    // Light normalization and sanitization
    const item: OcrItem = {
      name: typeof parsed.item.name === 'string' ? parsed.item.name.slice(0, 500) : undefined,
      name_bn: typeof parsed.item.name_bn === 'string' ? parsed.item.name_bn.slice(0, 500) : null,
      category: typeof parsed.item.category === 'string' ? parsed.item.category.slice(0, 100) : null,
      price: typeof parsed.item.price === 'number' ? parsed.item.price : null,
      cost: typeof parsed.item.cost === 'number' ? parsed.item.cost : null,
      stock: typeof parsed.item.stock === 'number' ? Math.floor(parsed.item.stock) : null,
      sku: typeof parsed.item.sku === 'string' ? parsed.item.sku.slice(0, 100) : null,
      platform: "OCR",
    };

    return new Response(JSON.stringify({ item }), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("inventory-ocr error:", e);
    return new Response(JSON.stringify({ error: "Failed to process image" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
