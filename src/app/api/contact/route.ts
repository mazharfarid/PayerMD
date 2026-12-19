import { NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const full_name = String(body.full_name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const message = String(body.message ?? "").trim();

    if (!full_name || !email || !message) {
      return NextResponse.json(
        { error: "Full name, email, and message are required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const payload = {
      full_name,
      email,
      phone: body.phone ? String(body.phone).trim() : null,
      practice_name: body.practice_name ? String(body.practice_name).trim() : null,
      topic: body.topic ? String(body.topic).trim() : "General Support",
      message,
      source_page: "/contact",
    };

    const supabase = getSupabaseServerClient();
    if (supabase) {
      const { error } = await supabase.from("contact_inquiries").insert([payload]);
      if (error) {
        console.error("[PayerMD /api/contact] Supabase insert error:", error);
        return NextResponse.json(
          { error: "Unable to send your message right now. Please email info@payermd.net." },
          { status: 500 }
        );
      }
      return NextResponse.json({ ok: true, persisted: true });
    }

    console.info("[PayerMD /api/contact] Received inquiry (Supabase not configured yet):", payload);
    return NextResponse.json({ ok: true, persisted: false });
  } catch (err) {
    console.error("[PayerMD /api/contact] Unexpected error:", err);
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}

