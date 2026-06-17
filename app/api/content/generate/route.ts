import { NextRequest, NextResponse } from "next/server";
import { ContentType, Platform, Tone } from "@/app/types";

const MINIMAX_API_URL = process.env.MINIMAX_API_URL || "https://api.minimax.chat/v1/text/chatcompletion_v2";
const MINIMAX_API_KEY = process.env.MINIMAX_API_KEY || "";

const platformDescriptions: Record<Platform, string> = {
  x: "X (Twitter) — concise, punchy, max 280 characters, includes hashtags",
  linkedin: "LinkedIn — professional tone, longer-form thought leadership",
  instagram: "Instagram — visual-first, engaging caption with relevant hashtags",
  email: "Email — subject line + body, action-oriented, personal",
};

const toneInstructions: Record<Tone, string> = {
  professional: "Use a professional, authoritative tone.",
  casual: "Use a conversational, friendly tone.",
  humorous: "Use humor and wit, keep it light.",
  urgent: "Create urgency and excitement, convey time-sensitivity.",
};

const typeHints: Record<ContentType, string> = {
  social: "a short-form social media post",
  email: "a marketing email with subject line and body copy",
  blog: "a blog post introduction and key points (300-500 words)",
  caption: "a short, catchy social media caption",
};

function buildPrompt(
  userPrompt: string,
  type: ContentType,
  platform: Platform,
  tone: Tone
): string {
  return `You are a professional content creator. Write ${typeHints[type]} for ${platformDescriptions[platform]}.

${toneInstructions[tone]}

Topic/Brief: ${userPrompt}

Requirements:
- Make it engaging and authentic
- Include a clear call-to-action where appropriate
- Stay true to the platform's format and audience
- For social/caption: include 2-3 relevant hashtags at the end`;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { prompt, type, platform, tone } = body as {
      prompt: string;
      type: ContentType;
      platform: Platform;
      tone: Tone;
    };

    if (!prompt || !type || !platform || !tone) {
      return NextResponse.json(
        { error: "Missing required fields: prompt, type, platform, tone" },
        { status: 400 }
      );
    }

    // If no API key, return mock content
    if (!MINIMAX_API_KEY) {
      const mockContent = generateMockContent(type, platform, tone, prompt);
      return NextResponse.json({
        content: mockContent,
        tokens_used: Math.floor(mockContent.length / 4),
        mock: true,
      });
    }

    const systemPrompt = buildPrompt(prompt, type, platform, tone);

    const response = await fetch(MINIMAX_API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${MINIMAX_API_KEY}`,
      },
      body: JSON.stringify({
        model: "MiniMax-Text-01",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: `Generate content for: ${prompt}` },
        ],
        temperature: 0.7,
        max_tokens: 1000,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      console.error("MiniMax API error:", response.status, error);
      return NextResponse.json(
        { error: "AI generation failed", details: error },
        { status: 502 }
      );
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content?.trim() || "";

    if (!content) {
      return NextResponse.json(
        { error: "Empty response from AI" },
        { status: 502 }
      );
    }

    return NextResponse.json({
      content,
      tokens_used: data.usage?.total_tokens,
    });
  } catch (err: any) {
    console.error("Generate route error:", err);
    return NextResponse.json(
      { error: "Internal server error", details: err.message },
      { status: 500 }
    );
  }
}

function generateMockContent(
  type: ContentType,
  platform: Platform,
  tone: Tone,
  prompt: string
): string {
  const templates: Record<ContentType, string[]> = {
    social: [
      `Excited to share something big: ${prompt}. This is just the beginning. Stay tuned for what's coming next. #Innovation #Growth #AI`,
      `${prompt} — we're making it happen. Big things in the works. Thanks to everyone who believed in this vision. #BuildingInPublic`,
    ],
    email: [
      `Subject: Big News About ${prompt.split(" ").slice(0, 3).join(" ")}\n\nHi there,\n\nI wanted to personally reach out about something we've been working on: ${prompt}.\n\nThis has been a priority for us, and we're thrilled to finally share it with you.\n\n[CTA: Learn More / Get Started]\n\nBest,\nThe Team`,
    ],
    blog: [
      `# ${prompt.split(" ").slice(0, 5).join(" ").replace(/^[a-z]/, (c) => c.toUpperCase())}\n\nWe've been building toward this moment for a long time. ${prompt}. In this post, I'll walk you through exactly what this means for you and how to take advantage of it.\n\n## Why This Matters\n\nThe landscape is shifting. Those who adapt early will have a significant advantage.\n\n## What You Can Do Today\n\nStart small. Experiment. Learn. Then scale what works.\n\n## Looking Ahead\n\nThis is just the beginning of what we're building. More to come.`,
    ],
    caption: [
      `${prompt} // link in bio for more\n.\n.\n.\n#ContentCreation #Marketing #AI`,
      `POV: You just discovered ${prompt.split(" ").slice(0, 3).join(" ")}\n.\n.\n.\n#Trending #MustTry`,
    ],
  };

  const options = templates[type];
  const index = (prompt.length + type.length) % options.length;
  return options[index];
}
