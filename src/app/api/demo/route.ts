import { NextResponse } from "next/server";
import { getSupabaseServerClient } from "@/lib/supabase";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const full_name = String(body.full_name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const practice_name = String(body.practice_name ?? "").trim();

    if (!full_name || !email || !practice_name) {
      return NextResponse.json(
        { error: "Full name, work email, and practice name are required." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid work email address." },
        { status: 400 }
      );
    }

    const payload = {
      full_name,
      email,
      phone: body.phone ? String(body.phone).trim() : null,
      practice_name,
      specialty: body.specialty ? String(body.specialty).trim() : null,
      provider_count: body.provider_count ? String(body.provider_count).trim() : null,
      ehr_system: body.ehr_system ? String(body.ehr_system).trim() : null,
      notes: body.notes ? String(body.notes).trim() : null,
      source_page: "/schedule-a-demo",
    };

    const supabase = getSupabaseServerClient();
    if (supabase) {
      const { error } = await supabase.from("demo_requests").insert([payload]);
      if (error) {
        console.error("[PayerMD /api/demo] Supabase insert error:", error);
        return NextResponse.json(
          { error: "Unable to save your request right now. Please call +1 (833) 834-7233." },
          { status: 500 }
        );
      }
      return NextResponse.json({ ok: true, persisted: true });
    }

    // Local preview mode before Supabase env vars are configured
    console.info("[PayerMD /api/demo] Received demo request (Supabase not configured yet):", payload);
    return NextResponse.json({ ok: true, persisted: false });
  } catch (err) {
    console.error("[PayerMD /api/demo] Unexpected error:", err);
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}

