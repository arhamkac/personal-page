import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Letter from "@/lib/models/Letter";

export async function POST(req: NextRequest) {
  try {
    await connectDB();
    const { content, stickers, textStyle, theme, isAnonymous, isPublic, envelopeStyle, envStickers, recipientName, paddingLeft } = await req.json();
    if (!content?.trim()) return NextResponse.json({ error: "Letter is empty." }, { status: 400 });
    const letter = await Letter.create({ content, stickers, textStyle, theme, isAnonymous, isPublic, envelopeStyle, envStickers, recipientName, paddingLeft });
    return NextResponse.json(letter, { status: 201 });
  } catch (err: unknown) {
    return NextResponse.json({ error: err instanceof Error ? err.message : "Server error" }, { status: 500 });
  }
}

export async function GET() {
  try {
    await connectDB();
    const letters = await Letter.find({ isPublic: true }).sort({ createdAt: -1 }).limit(20);
    return NextResponse.json(letters);
  } catch (err: unknown) {
    return NextResponse.json({ error: err instanceof Error ? err.message : "Server error" }, { status: 500 });
  }
}
