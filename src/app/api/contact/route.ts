import { NextResponse } from "next/server";
import { z } from "zod";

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

  const endpoint = process.env.CONTACT_FORM_ENDPOINT;
  if (!endpoint) {
    const subject = encodeURIComponent(`Portfolio enquiry: ${parsed.data.service}`);
    const body = encodeURIComponent(`Name: ${parsed.data.name}\nEmail: ${parsed.data.email}\nService: ${parsed.data.service}\n\n${parsed.data.message}`);
    return NextResponse.json({ mailto: `mailto:aligulaemmanuel@gmail.com?subject=${subject}&body=${body}` });
  }

  const response = await fetch(endpoint, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(parsed.data),
  });
  if (!response.ok) return NextResponse.json({ error: "The enquiry could not be sent. Please use email or WhatsApp." }, { status: 502 });
  return NextResponse.json({ success: true });
}
