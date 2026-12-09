import { NextResponse } from "next/server";
import { z } from "zod";
import { getSupabaseAdmin } from "@/lib/supabaseAdmin";

const schema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.email().max(160),
  service: z.string().trim().min(1).max(120),
  message: z.string().trim().min(20).max(2000),
  website: z.string().max(120).optional(),
});

export async function POST(request: Request) {
  const parsed = schema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Please check the form details." }, { status: 400 });
  if (parsed.data.website) return NextResponse.json({ error: "Unable to submit." }, { status: 400 });

  try {
    const supabase = getSupabaseAdmin();
    const { error } = await supabase.from("portfolio_contact_enquiries").insert({
      name: parsed.data.name,
      email: parsed.data.email,
      service: parsed.data.service,
      message: parsed.data.message,
    });

    if (error) {
      console.error("Failed to save contact enquiry:", error.message);
      return NextResponse.json({ error: "Your enquiry could not be saved. Please try email or WhatsApp." }, { status: 503 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form Supabase configuration error:", error);
    return NextResponse.json({ error: "The enquiry service is not configured. Please use email or WhatsApp." }, { status: 503 });
  }
}
