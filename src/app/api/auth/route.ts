import { NextResponse } from "next/server";
import { clearOwnerCookie, isOwner, setOwnerCookie, verifyPassword } from "@/lib/adminSession";

export async function GET() {
  return NextResponse.json({ owner: await isOwner(), configured: Boolean(process.env.ADMIN_PASSWORD) });
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body?.password || !verifyPassword(body.password)) {
    return NextResponse.json({ error: "Incorrect password" }, { status: 401 });
  }
  await setOwnerCookie();
  return NextResponse.json({ owner: true });
}

export async function DELETE() {
  await clearOwnerCookie();
  return NextResponse.json({ owner: false });
}
