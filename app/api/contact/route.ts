import { NextRequest, NextResponse } from "next/server";
import { allowRequest } from "@/lib/rate-limit";
import { contactSchema } from "@/lib/validation";
import { saveContactEnquiry } from "@/lib/contact-enquiries";

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (!allowRequest(`contact:${ip}`, 4, 10 * 60 * 1000)) {
    return NextResponse.json({ message: "Please wait a few minutes before sending another message." }, { status: 429 });
  }
  const parsed = contactSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ message: "Please check the fields and try again." }, { status: 400 });

  try {
    await saveContactEnquiry(parsed.data);
    return NextResponse.json({ ok: true, message: "Thank you. Your enquiry has been received." }, { status: 201 });
  } catch {
    // Do not log the visitor's personal details or falsely report success.
    console.error("Contact enquiry database write failed.");
    return NextResponse.json({ message: "Your enquiry could not be saved. Please try again or email us directly." }, { status: 503 });
  }
}
