import { NextRequest, NextResponse } from "next/server";
import { mockContentItems } from "@/app/data";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const status = searchParams.get("status");
  const type = searchParams.get("type");
  const platform = searchParams.get("platform");

  let items = [...mockContentItems];

  if (status) items = items.filter((i) => i.status === status);
  if (type) items = items.filter((i) => i.content_type === type);
  if (platform) items = items.filter((i) => i.platform === platform);

  return NextResponse.json({ items });
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { title, body: contentBody, content_type, platform, tone, status } = body;

    if (!contentBody || !content_type || !platform) {
      return NextResponse.json(
        { error: "Missing required fields: body, content_type, platform" },
        { status: 400 }
      );
    }

    const newItem = {
      id: Math.random().toString(36).slice(2),
      title: title || null,
      body: contentBody,
      content_type,
      platform,
      tone: tone || null,
      status: status || "draft",
      scheduled_at: null,
      published_at: null,
      engagement_metrics: {},
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    return NextResponse.json({ item: newItem }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}
