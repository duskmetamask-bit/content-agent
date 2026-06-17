import { NextRequest, NextResponse } from "next/server";
import { mockContentItems } from "@/app/data";

export async function GET(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  const item = mockContentItems.find((i) => i.id === params.id);
  if (!item) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ item });
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  const item = mockContentItems.find((i) => i.id === params.id);
  if (!item) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  try {
    const body = await request.json();
    const updated = { ...item, ...body, updated_at: new Date().toISOString() };
    return NextResponse.json({ item: updated });
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: { id: string } }
) {
  const item = mockContentItems.find((i) => i.id === params.id);
  if (!item) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json({ success: true });
}
