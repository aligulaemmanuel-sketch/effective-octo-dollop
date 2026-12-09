import { NextResponse } from "next/server";
import { z } from "zod";
import { isOwner } from "@/lib/adminSession";
import { getSupabaseAdmin, getSupabaseStorageBucket } from "@/lib/supabaseAdmin";

type ProgressRow = {
  id: string;
  title: string;
  caption: string;
  media_type: "image" | "video";
  mime_type: string;
  storage_path: string;
  created_at: string;
};

const deleteSchema = z.object({ id: z.string().uuid() });

export async function GET() {
  try {
    const supabase = getSupabaseAdmin();
    const bucket = getSupabaseStorageBucket();
    const { data, error } = await supabase
      .from("portfolio_progress")
      .select("id,title,caption,media_type,mime_type,storage_path,created_at")
      .order("created_at", { ascending: false })
      .limit(100);

    if (error) {
      console.error("Failed to load progress items:", error.message);
      return NextResponse.json({ error: "Progress gallery is temporarily unavailable." }, { status: 503 });
    }

    const items = ((data ?? []) as ProgressRow[]).map((item) => ({
      id: item.id,
      title: item.title,
      caption: item.caption,
      type: item.media_type,
      mimeType: item.mime_type,
      url: supabase.storage.from(bucket).getPublicUrl(item.storage_path).data.publicUrl,
      createdAt: Date.parse(item.created_at),
    }));

    return NextResponse.json({ items });
  } catch (error) {
    console.error("Supabase gallery configuration error:", error);
    return NextResponse.json({ error: "Progress gallery is not configured." }, { status: 503 });
  }
}

export async function POST(request: Request) {
  if (!(await isOwner())) {
    return NextResponse.json({ error: "Owner access required" }, { status: 401 });
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "Invalid upload form." }, { status: 400 });
  }

  const file = form.get("file");
  const title = String(form.get("title") || "").trim();
  const caption = String(form.get("caption") || "").trim();
  if (!(file instanceof File)) return NextResponse.json({ error: "Choose a photo or video" }, { status: 400 });
  if (title.length < 2 || title.length > 120) return NextResponse.json({ error: "Title must be between 2 and 120 characters." }, { status: 400 });
  if (caption.length > 2000) return NextResponse.json({ error: "Description is too long." }, { status: 400 });

  const isImage = file.type.startsWith("image/");
  const isVideo = file.type.startsWith("video/");
  if (!isImage && !isVideo) return NextResponse.json({ error: "Unsupported media type" }, { status: 400 });
  if (file.size > (isVideo ? 100 : 20) * 1024 * 1024) return NextResponse.json({ error: "Media file is too large" }, { status: 400 });

  const id = crypto.randomUUID();
  const extension = file.name.split(".").pop()?.replace(/[^a-z0-9]/gi, "") || "media";
  const storagePath = `progress/${id}.${extension}`;

  try {
    const supabase = getSupabaseAdmin();
    const bucket = getSupabaseStorageBucket();
    const { error: uploadError } = await supabase.storage.from(bucket).upload(storagePath, file, {
      contentType: file.type,
      upsert: false,
    });

    if (uploadError) {
      console.error("Failed to upload progress media:", uploadError.message);
      return NextResponse.json({ error: "Media upload failed. Check Supabase Storage configuration." }, { status: 502 });
    }

    const createdAt = new Date().toISOString();
    const { data, error: insertError } = await supabase
      .from("portfolio_progress")
      .insert({
        id,
        title,
        caption,
        media_type: isVideo ? "video" : "image",
        mime_type: file.type,
        storage_path: storagePath,
        created_at: createdAt,
      })
      .select("id,title,caption,media_type,mime_type,storage_path,created_at")
      .single();

    if (insertError) {
      const { error: cleanupError } = await supabase.storage.from(bucket).remove([storagePath]);
      if (cleanupError) console.error("Failed to clean up media after metadata error:", cleanupError.message);
      console.error("Failed to save progress metadata:", insertError.message);
      return NextResponse.json({ error: "Media uploaded but gallery metadata could not be saved." }, { status: 500 });
    }

    const item = data as ProgressRow;
    return NextResponse.json({
      item: {
        id: item.id,
        title: item.title,
        caption: item.caption,
        type: item.media_type,
        mimeType: item.mime_type,
        url: supabase.storage.from(bucket).getPublicUrl(item.storage_path).data.publicUrl,
        createdAt: Date.parse(item.created_at),
      },
    });
  } catch (error) {
    console.error("Progress upload configuration error:", error);
    return NextResponse.json({ error: "Progress upload is not configured." }, { status: 503 });
  }
}

export async function DELETE(request: Request) {
  if (!(await isOwner())) {
    return NextResponse.json({ error: "Owner access required" }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = deleteSchema.safeParse(body);
  if (!parsed.success) return NextResponse.json({ error: "A valid media ID is required." }, { status: 400 });

  try {
    const supabase = getSupabaseAdmin();
    const bucket = getSupabaseStorageBucket();
    const { data: item, error: lookupError } = await supabase
      .from("portfolio_progress")
      .select("storage_path")
      .eq("id", parsed.data.id)
      .maybeSingle();

    if (lookupError) {
      console.error("Failed to find progress item:", lookupError.message);
      return NextResponse.json({ error: "Could not load the progress item." }, { status: 503 });
    }
    if (!item) return NextResponse.json({ error: "Progress item not found." }, { status: 404 });

    const { error: storageError } = await supabase.storage.from(bucket).remove([item.storage_path]);
    if (storageError) {
      console.error("Failed to delete progress media:", storageError.message);
      return NextResponse.json({ error: "Media could not be deleted from storage." }, { status: 502 });
    }

    const { error: deleteError } = await supabase.from("portfolio_progress").delete().eq("id", parsed.data.id);
    if (deleteError) {
      console.error("Failed to delete progress metadata:", deleteError.message);
      return NextResponse.json({ error: "Media was removed, but its gallery record could not be deleted." }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Progress deletion configuration error:", error);
    return NextResponse.json({ error: "Progress deletion is not configured." }, { status: 503 });
  }
}
