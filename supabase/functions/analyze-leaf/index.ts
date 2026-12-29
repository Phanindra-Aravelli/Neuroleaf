import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const { imageBase64 } = await req.json();
    if (!imageBase64) {
      return new Response(JSON.stringify({ error: "No image provided" }), {
        status: 400,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) throw new Error("LOVABLE_API_KEY is not configured");

    // Strip data URL prefix if present
    const base64Data = imageBase64.replace(/^data:image\/[a-z]+;base64,/, "");

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          {
            role: "system",
            content: `You are an expert agricultural plant pathologist AI. Your job is to analyze leaf/crop images.

STEP 1: Determine if the image shows a plant leaf or crop. If it does NOT show a plant leaf or crop (e.g. it's a person, animal, object, food, building, random photo), respond with EXACTLY this JSON:
{"isLeaf": false, "error": "This image does not appear to be a leaf or crop. Please upload a clear photo of a plant leaf for disease analysis."}

STEP 2: If it IS a leaf/crop image, analyze it for diseases. Respond with EXACTLY this JSON structure (no markdown, no code blocks, just raw JSON):
{
  "isLeaf": true,
  "cropName": "string - name of the crop/plant",
  "diseaseName": "string - name of the disease, or 'Healthy' if no disease detected",
  "confidence": number between 70-99,
  "severity": "low" | "medium" | "high" (use "low" if healthy),
  "symptoms": ["array of observed symptoms"],
  "sideEffects": ["array of effects on crop growth/yield"],
  "causes": ["array of disease causes"],
  "cureMethods": ["array of recommended cure methods"],
  "organicTreatments": ["array of organic treatment suggestions"],
  "chemicalTreatments": ["array of chemical treatment options"],
  "fertilizers": ["array of fertilizer recommendations"],
  "pesticides": ["array of pesticide recommendations"],
  "preventionTips": ["array of prevention techniques"]
}

IMPORTANT: Return ONLY valid JSON. No markdown formatting, no code blocks, no extra text.`,
          },
          {
            role: "user",
            content: [
              {
                type: "text",
                text: "Analyze this image. Is it a plant leaf or crop? If yes, identify any diseases and provide detailed recommendations.",
              },
              {
                type: "image_url",
                image_url: {
                  url: `data:image/jpeg;base64,${base64Data}`,
                },
              },
            ],
          },
        ],
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Rate limit exceeded. Please try again in a moment." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "AI service credits exhausted. Please try again later." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const text = await response.text();
      console.error("AI gateway error:", response.status, text);
      return new Response(JSON.stringify({ error: "AI analysis failed. Please try again." }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;

    if (!content) {
      return new Response(JSON.stringify({ error: "No analysis result received." }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Parse the AI response - clean any markdown formatting
    let parsed;
    try {
      const cleaned = content.replace(/```json\n?/g, "").replace(/```\n?/g, "").trim();
      parsed = JSON.parse(cleaned);
    } catch {
      console.error("Failed to parse AI response:", content);
      return new Response(JSON.stringify({ error: "Failed to parse analysis. Please try again." }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify(parsed), {
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("analyze-leaf error:", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "Unknown error" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
