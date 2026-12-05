import { NextResponse } from "next/server";
import { del, list, put } from "@vercel/blob";
import { isOwner } from "@/lib/adminSession";

type ProgressItem = {
  id: string;
  title: string;
  caption: string;
  type: "image" | "video";
  url: string;
  mimeType: string;
  createdAt: number;
};

export async function GET() {
  try {
    const { blobs } = await list({ prefix: "progress/meta/", limit: 100 });
    const items = (
      await Promise.all(
        blobs.map(async blob => {
          try {
            const response = await fetch(blob.url, { cache: "no-store" });
            if (!response.ok) return null;
            return await response.json() as ProgressItem;
          } catch {
            return null;
          }
        })
      )
    ).filter((item): item is ProgressItem => Boolean(item));
    items.sort((a, b) => b.createdAt - a.createdAt);
    return NextResponse.json({ items });
  } catch {
    return NextResponse.json({ items: [] });
  }
}

export async function POST(request: Request) {
  if (!(await isOwner())) {
    return NextResponse.json({ error: "Owner access required" }, { status: 401 });
  }
  const form = await request.formData();
  const file = form.get("file");
  const title = String(form.get("title") || "").trim();
  const caption = String(form.get("caption") || "").trim();
  if (!(file instanceof File)) return NextResponse.json({ error: "Choose a photo or video" }, { status: 400 });
  if (title.length < 2) return NextResponse.json({ error: "Add a short title" }, { status: 400 });
  const isImage = file.type.startsWith("image/");
  const isVideo = file.type.startsWith("video/");
  if (!isImage && !isVideo) return NextResponse.json({ error: "Unsupported media type" }, { status: 400 });
  if (file.size > (isVideo ? 100 : 20) * 1024 * 1024) return NextResponse.json({ error: "Media file is too large" }, { status: 400 });

  const id = crypto.randomUUID();
  const extension = file.name.split(".").pop()?.replace(/[^a-z0-9]/gi, "") || "media";
  const media = await put(`progress/media/${id}.${extension}`, file, { access: "public", addRandomSuffix: false });
  const item: ProgressItem = {
    id,
    title,
    caption,
    type: isVideo ? "video" : "image",
    url: media.url,
    mimeType: file.type,
    createdAt: Date.now(),
  };
  await put(`progress/meta/${id}.json`, JSON.stringify(item), {
    access: "public",
    addRandomSuffix: false,
    allowOverwrite: true,
  });
  return NextResponse.json({ item });
}

export async function DELETE(request: Request) {
  if (!(await isOwner())) {
    return NextResponse.json({ error: "Owner access required" }, { status: 401 });
  }
  const body = await request.json().catch(() => null);
  if (!body?.id || !body?.url) return NextResponse.json({ error: "Media ID is required" }, { status: 400 });
  const { blobs } = await list({ prefix: `progress/meta/${body.id}.json` });
  if (blobs[0]) await del(blobs[0].url);
  if (body.url) await del(body.url);
  return NextResponse.json({ success: true });
}
