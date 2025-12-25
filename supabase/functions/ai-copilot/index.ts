import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { message, language, userProducts, marketData } = await req.json();
    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    // Build context about Bangladesh market and user data
    const systemPrompt = `You are ROI Copilot, an intelligent business assistant specialized in Bangladesh (BD) market insights. 

Your expertise includes:
- Bangladesh's 64 districts and their famous local products (e.g., Tangail Sarees, Bogura Doi, Rajshahi Mango/Silk, Dinajpur Lychee, Jamalpur Nakshi Kantha)
- Local market dynamics, seasonal trends, and cultural events (Pohela Boishakh, Eid, Durga Puja)
- E-commerce platforms popular in BD: Daraz, Evaly, Chaldal, PriyoShop
- Price optimization strategies for BD market
- Demand forecasting based on local events and seasons
- Competitor analysis in BD e-commerce space

${userProducts ? `User's current products: ${JSON.stringify(userProducts)}` : ''}
${marketData ? `Market context: ${JSON.stringify(marketData)}` : ''}

Guidelines:
- Provide actionable, data-driven insights
- Consider local cultural context and buying patterns
- Suggest products based on BD trends and seasons
- Answer in ${language === 'bn' ? 'Bengali (বাংলা)' : 'English'}
- Be concise but comprehensive
- Include specific product suggestions when asked "what to sell"`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: message },
        ],
        stream: true,
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again later." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Payment required. Please add credits." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const errorText = await response.text();
      console.error("AI gateway error:", response.status, errorText);
      throw new Error("AI gateway error");
    }

    return new Response(response.body, {
      headers: { ...corsHeaders, "Content-Type": "text/event-stream" },
    });
  } catch (error: unknown) {
    console.error("AI Copilot error:", error);
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return new Response(JSON.stringify({ error: errorMessage }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
