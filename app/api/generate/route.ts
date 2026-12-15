import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs";

const demoText = (kind: string, prompt: string, platform?: string) => {
  if (kind === "seo") return `SEO TITLE\n${prompt.slice(0, 52)} | Expert Tips & Ideas\n\nMETA DESCRIPTION\nDiscover practical insights about ${prompt.toLowerCase()}. Explore helpful tips, ideas and strategies designed to help your business grow.\n\nKEYWORD IDEAS\n• ${prompt.toLowerCase()}\n• best ${prompt.toLowerCase()} ideas\n• ${prompt.toLowerCase()} for beginners\n• affordable ${prompt.toLowerCase()} solutions\n\nOPTIMIZATION NOTES\n• Include the primary keyword naturally in the opening paragraph.\n• Use descriptive H2 headings that answer search intent.\n• Add internal links to related pages and a clear call to action.`;
  if (kind === "strategy") return `YOUR MARKETING STARTER STRATEGY\n\nPOSITIONING\nBuild a clear, memorable promise around the outcome your customers value most. Make your difference easy to understand in one sentence.\n\nTARGET AUDIENCE\n• Primary: people actively looking for a reliable solution in this category.\n• Secondary: customers who discover the brand through educational content and recommendations.\n\nCAMPAIGN IDEAS\n1. The problem-solver series: short weekly posts answering common customer questions.\n2. Behind the brand: show your process, people and customer stories.\n3. A focused offer: a time-bound introductory offer with a simple landing page.\n\nBRAND VOICE\nHelpful, confident, human and clear. Avoid jargon; lead with customer benefits.\n\nNEXT 7 DAYS\n• Day 1–2: interview three customers and collect their questions.\n• Day 3–4: publish two educational posts and one customer story.\n• Day 5–7: launch a simple lead-capture offer and review engagement.`;
  return `${platform || "SOCIAL"} CONTENT DRAFT\n\n${prompt}\n\n✨ Big ideas start with small steps. We're here to make the process simpler, smarter and more meaningful.\n\nReady to take the next step? Tell us what you're working toward and let's make it happen.\n\n#Marketing #SmallBusiness #GrowthStrategy\n\n---\n\nCREATIVE DIRECTION\n• Lead with a relatable customer problem.\n• Keep the opening line specific and engaging.\n• End with one clear call to action.\n• Adapt the wording to your brand voice before publishing.`;
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { kind, prompt, platform, businessName, industry, audience, tone } = body ?? {};
    if (!["content", "seo", "strategy"].includes(kind)) return NextResponse.json({ error: "Choose a valid tool." }, { status: 400 });
    if (typeof prompt !== "string" || prompt.trim().length < 4) return NextResponse.json({ error: "Please add a little more detail (at least 4 characters)." }, { status: 400 });
    if (prompt.length > 6000) return NextResponse.json({ error: "Please keep your brief under 6,000 characters." }, { status: 400 });

    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) return NextResponse.json({ result: demoText(kind, prompt, platform), mode: "demo" });

    const system = `You are MarketGenius AI, an expert ethical marketing strategist and copywriter. Create useful, specific, original marketing work. Avoid fabricated statistics, guarantees, fake testimonials, or unsupported claims. Use clear headings and actionable advice. If details are missing, make sensible assumptions and label them.`;
    const task = kind === "content"
      ? `Create polished ${platform || "social media"} marketing content. Brief: ${prompt}. Business: ${businessName || "not specified"}. Audience: ${audience || "not specified"}. Tone: ${tone || "confident and friendly"}. Provide a strong hook, complete draft, suitable CTA and relevant hashtags where appropriate.`
      : kind === "seo"
      ? `Act as an SEO specialist. Based on this topic/business brief: ${prompt}. Business: ${businessName || "not specified"}. Audience: ${audience || "not specified"}. Provide an SEO title, meta description, primary keyword, related keyword ideas, search intent and actionable on-page improvements. Do not claim live search volume or rankings.`
      : `Create a practical marketing strategy. Business: ${businessName || "not specified"}. Industry: ${industry || "not specified"}. Audience: ${audience || "not specified"}. Goals and context: ${prompt}. Include positioning, audience segments, brand voice, 3 campaign ideas, channel recommendations and a 7-day action plan.`;
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "content-type": "application/json", "x-api-key": apiKey, "anthropic-version": "2023-06-01" },
      body: JSON.stringify({ model: "claude-haiku-4-5-20251001", max_tokens: 1200, system, messages: [{ role: "user", content: task }] }),
      cache: "no-store"
    });
    if (!response.ok) {
      const errorBody = await response.text();
      console.error("Anthropic API error:", response.status, errorBody.slice(0, 500));
      return NextResponse.json({ error: "AI generation is temporarily unavailable. Check your API key and billing settings." }, { status: 502 });
    }
    const data = await response.json();
    const result = (data.content || []).filter((item: { type: string }) => item.type === "text").map((item: { text: string }) => item.text).join("\n");
    return NextResponse.json({ result, mode: "live" });
  } catch {
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 500 });
  }
}
