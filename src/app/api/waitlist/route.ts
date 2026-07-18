import { NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { waitlistSubscribers } from "@/db/schema";
import { eq } from "drizzle-orm";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const email = String(body?.email ?? "")
      .trim()
      .toLowerCase();
    const university = String(body?.university ?? "").trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { error: "Enter a valid email address." },
        { status: 400 },
      );
    }

    const existing = await db
      .select({ id: waitlistSubscribers.id })
      .from(waitlistSubscribers)
      .where(eq(waitlistSubscribers.email, email))
      .limit(1);

    if (existing.length > 0) {
      return NextResponse.json({
        message: "You're already on the list — we'll be in touch soon!",
      });
    }

    await db.insert(waitlistSubscribers).values({
      email,
      university: university || null,
    });

    return NextResponse.json(
      { message: "You're in! Check your inbox for next steps." },
      { status: 201 },
    );
  } catch (error) {
    console.error("waitlist error", error);
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 },
    );
  }
}
