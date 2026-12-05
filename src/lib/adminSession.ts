import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "emmanuel_owner";

function secret() {
  return process.env.MEDIA_ADMIN_SECRET || process.env.ADMIN_PASSWORD || "";
}

export function verifyPassword(password: string) {
  const configured = process.env.ADMIN_PASSWORD;
  if (!configured) return false;
  const received = Buffer.from(password);
  const expected = Buffer.from(configured);
  return received.length === expected.length && timingSafeEqual(received, expected);
}

export function createSessionToken() {
  return createHmac("sha256", secret()).update("emmanuel-progress-owner").digest("hex");
}

export async function isOwner() {
  if (!secret()) return false;
  const store = await cookies();
  return store.get(COOKIE_NAME)?.value === createSessionToken();
}

export async function setOwnerCookie() {
  const store = await cookies();
  store.set(COOKIE_NAME, createSessionToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function clearOwnerCookie() {
  const store = await cookies();
  store.delete(COOKIE_NAME);
}
