import { createClient } from "@supabase/supabase-js";
import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

import { SWEDEN_GUIDE_STAGES } from "@/lib/sweden-study-guide";

const registrationSchema = z.object({
  fullName: z.string().trim().min(2).max(100),
  email: z.string().trim().toLowerCase().email().max(160),
  applicationStage: z.enum(SWEDEN_GUIDE_STAGES),
  acceptedTerms: z.literal(true),
  middleName: z.string().max(100),
});

export async function POST(request: NextRequest) {
  try {
    const parsed = registrationSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Check the form and complete all required fields." },
        { status: 400 },
      );
    }

    const registration = parsed.data;
    if (registration.middleName) {
      return NextResponse.json({ success: true }, { status: 201 });
    }

    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!supabaseUrl || !serviceRoleKey) {
      return NextResponse.json(
        { error: "Guide registration is temporarily unavailable." },
        { status: 503 },
      );
    }

    const supabase = createClient(supabaseUrl, serviceRoleKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });
    const { error } = await supabase.from("sweden_guide_registrations").insert({
      full_name: registration.fullName,
      email: registration.email,
      application_stage: registration.applicationStage,
      accepted_terms: registration.acceptedTerms,
    });

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json(
          { success: true, alreadyRegistered: true },
          { status: 200 },
        );
      }

      console.error("Sweden guide registration insert error:", error);
      return NextResponse.json(
        { error: "We could not unlock the guide. Please try again." },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.error("Sweden guide registration error:", error);
    return NextResponse.json(
      { error: "We could not unlock the guide. Please try again." },
      { status: 500 },
    );
  }
}
