"use client";

import Image from "next/image";
import Reveal from "@/components/Reveal";
import { photography } from "@/data/photography";
import { useEffect, useRef, useState } from "react";
import { ImagePlus, LockKeyhole, LogOut, Trash2, UploadCloud, Video } from "lucide-react";

type ProgressItem = {
  id: string;
  title: string;
  caption: string;
  type: "image" | "video";
  url: string;
  mimeType: string;
  createdAt: number;
};

export default function Gallery() {
  const [items, setItems] = useState<ProgressItem[]>([]);
  const [owner, setOwner] = useState(false);
  const [configured, setConfigured] = useState(true);
  const [showLogin, setShowLogin] = useState(false);
  const [password, setPassword] = useState("");
  const [title, setTitle] = useState("");
  const [caption, setCaption] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [dragging, setDragging] = useState(false);
  const [status, setStatus] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch("/api/progress", { cache: "no-store" })
      .then(async response => {
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Unable to load the public gallery.");
        return data;
      })
      .then(data => setItems(data.items || []))
      .catch((error: Error) => setStatus(error.message));
    fetch("/api/auth")
      .then(response => response.json())
      .then(data => {
        setOwner(Boolean(data.owner));
        setConfigured(data.configured !== false);
      })
      .catch(() => setConfigured(false));
  }, []);

  useEffect(() => () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
  }, [previewUrl]);

  function selectFile(file?: File) {
    if (!file) return;
    const isImage = file.type.startsWith("image/");
    const isVideo = file.type.startsWith("video/");
    const limit = isVideo ? 100 * 1024 * 1024 : 20 * 1024 * 1024;
    if (!isImage && !isVideo) return setStatus("Choose an image or video file.");
    if (file.size > limit) return setStatus(isVideo ? "Videos must be smaller than 100 MB." : "Images must be smaller than 20 MB.");
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setStatus("");
  }

  async function login(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const response = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (response.ok) {
      setOwner(true);
      setShowLogin(false);
      setPassword("");
      setStatus("Owner access unlocked.");
    } else {
      setStatus("Incorrect owner password.");
    }
  }

  async function logout() {
    await fetch("/api/auth", { method: "DELETE" });
    setOwner(false);
  }

  async function upload(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!selectedFile) return setStatus("Select a photo or video first.");
    if (title.trim().length < 2) return setStatus("Add a short progress title.");
    const form = new FormData();
    form.set("file", selectedFile);
    form.set("title", title.trim());
    form.set("caption", caption.trim());
    setStatus("Publishing progress...");
    const response = await fetch("/api/progress", { method: "POST", body: form });
    const data = await response.json();
    if (!response.ok) {
      setStatus(data.error || "Upload failed.");
      return;
    }
    setItems(current => [data.item, ...current]);
    setTitle("");
    setCaption("");
    setSelectedFile(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl("");
    if (inputRef.current) inputRef.current.value = "";
    setStatus("Progress published successfully.");
  }

  async function removeItem(item: ProgressItem) {
    if (!window.confirm(`Remove "${item.title}" from the public gallery?`)) return;
    const response = await fetch("/api/progress", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: item.id, url: item.url }),
    });
    if (response.ok) setItems(current => current.filter(entry => entry.id !== item.id));
  }

  return (
    <section className="theme-section-muted py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-[#4ba0aa]">05 / Progress & creative work</p>
            <h1 className="mt-3 max-w-4xl text-4xl font-extrabold leading-[1.06] tracking-tight sm:text-6xl">Document the process behind <span className="text-[#48adb9]">every result.</span></h1>
            <p className="mt-5 max-w-2xl leading-7 text-[#687386] dark:text-[#b6c5cd]">A transparent view of recent builds, shoots, experiments and milestones.</p>
          </div>
          {owner ? (
            <button onClick={logout} className="glass-card inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-[var(--text-primary)]"><LogOut size={16}/> Owner logout</button>
          ) : (
            <button onClick={() => configured ? setShowLogin(true) : setStatus("Set ADMIN_PASSWORD and Supabase server environment variables on the deployment first.")} className="glass-card inline-flex shrink-0 items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold text-[var(--text-primary)]"><LockKeyhole size={16}/> Owner access</button>
          )}
        </div>

        <section className="mt-12" aria-labelledby="photography-heading">
          <p className="text-xs font-bold uppercase tracking-[.16em] text-[#687386] dark:text-[#afbdc5]">Photography &amp; production</p>
          <h2 id="photography-heading" className="mt-2 text-3xl font-bold">Selected moments and behind-the-scenes work</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {photography.map(photo => (
              <figure key={photo.src} className="glass-card overflow-hidden rounded-[20px]">
                <div className="relative aspect-[4/5]">
                  <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-cover"/>
                </div>
                <figcaption className="p-4 text-sm font-bold">{photo.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        {showLogin && (
          <form onSubmit={login} className="glass-card mt-7 flex flex-col gap-3 rounded-2xl p-4 sm:flex-row sm:items-center">
            <LockKeyhole className="text-[#48adb9]" size={20}/>
            <label className="sr-only" htmlFor="owner-password">Owner password</label>
            <input id="owner-password" type="password" value={password} onChange={event => setPassword(event.target.value)} placeholder="Owner password" className="min-w-0 flex-1 rounded-xl border border-[#07111f]/15 bg-white/60 px-4 py-3 text-[#07111f] outline-none focus:border-[#48adb9] dark:border-white/15 dark:bg-black/20 dark:text-white" required/>
            <button type="submit" className="rounded-xl bg-[#65dbea] px-5 py-3 font-bold text-[#07111f]">Unlock</button>
            <button type="button" onClick={() => setShowLogin(false)} className="px-3 py-2 text-sm font-bold">Cancel</button>
          </form>
        )}

        {owner && (
          <form onSubmit={upload} className="glass-card mt-8 grid gap-5 rounded-[26px] p-5 sm:p-7 lg:grid-cols-[.9fr_1.1fr]">
            <div
              onDragEnter={() => setDragging(true)}
              onDragOver={event => { event.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={event => { event.preventDefault(); setDragging(false); selectFile(event.dataTransfer.files[0]); }}
              className={`grid min-h-64 place-items-center rounded-2xl border border-dashed p-5 text-center transition ${dragging ? "border-[#48adb9] bg-[#65dbea]/10" : "border-[#07111f]/20 dark:border-white/15"}`}
            >
              {previewUrl ? (
                selectedFile?.type.startsWith("video/")
                  ? <video src={previewUrl} controls className="max-h-72 w-full rounded-xl object-contain"/>
                  : <Image src={previewUrl} alt="Selected progress preview" width={700} height={500} unoptimized className="max-h-72 w-full rounded-xl object-contain"/>
              ) : (
                <div>
                  <UploadCloud className="mx-auto text-[#48adb9]" size={44}/>
                  <p className="mt-3 font-bold">Drop a photo or video here</p>
                  <p className="mt-1 text-xs text-[#687386] dark:text-[#afbdc5]">Images up to 20 MB · Videos up to 100 MB</p>
                </div>
              )}
              <button type="button" onClick={() => inputRef.current?.click()} className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#07111f]/15 px-4 py-2 text-sm font-bold dark:border-white/15">
                {selectedFile?.type.startsWith("video/") ? <Video size={16}/> : <ImagePlus size={16}/>} Choose media
              </button>
              <input ref={inputRef} type="file" accept="image/*,video/*" className="hidden" onChange={event => selectFile(event.target.files?.[0])}/>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-[.16em] text-[#4ba0aa]">New public update</p>
              <label className="mt-4 grid gap-2 text-sm font-bold">Progress title<input value={title} onChange={event => setTitle(event.target.value)} className="rounded-xl border border-[#07111f]/15 bg-white/60 px-4 py-3 text-[#07111f] outline-none focus:border-[#48adb9] dark:border-white/15 dark:bg-black/20 dark:text-white" placeholder="Example: Website launch preview"/></label>
              <label className="mt-4 grid gap-2 text-sm font-bold">Description<textarea value={caption} onChange={event => setCaption(event.target.value)} rows={4} className="rounded-xl border border-[#07111f]/15 bg-white/60 px-4 py-3 text-[#07111f] outline-none focus:border-[#48adb9] dark:border-white/15 dark:bg-black/20 dark:text-white" placeholder="What changed, what was tested, or what comes next?"/></label>
              <button type="submit" className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#65dbea] px-5 py-4 font-bold text-[#07111f] shadow-[0_12px_28px_rgba(101,219,234,.16)]"><UploadCloud size={18}/> Publish to public gallery</button>
            </div>
          </form>
        )}

        {status && <p className="mt-5 rounded-xl border border-[#48adb9]/20 bg-[#65dbea]/10 px-4 py-3 text-sm font-bold text-[#327984]" role="status">{status}</p>}

        <div className="mt-10 flex items-end justify-between">
          <div><p className="text-xs font-bold uppercase tracking-[.16em] text-[#687386] dark:text-[#afbdc5]">Public progress log</p><h2 className="mt-1 text-2xl font-bold">{items.length} {items.length === 1 ? "update" : "updates"}</h2></div>
        </div>

        {items.length === 0 ? (
          <div className="glass-card mt-5 grid min-h-72 place-items-center rounded-[24px] p-8 text-center">
            <div><ImagePlus className="mx-auto text-[#48adb9]" size={44}/><p className="mt-4 font-bold">No progress updates yet</p><p className="mt-2 max-w-md text-sm text-[#687386] dark:text-[#afbdc5]">Published work will appear here for every visitor.</p></div>
          </div>
        ) : (
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, index) => (
              <Reveal key={item.id} delay={(index % 6) * .05}>
                <article className="glass-card group overflow-hidden rounded-[24px] transition duration-500 hover:-translate-y-2 hover:shadow-[0_24px_60px_rgba(15,35,56,.16)]">
                  {item.type === "video" ? (
                    <video src={item.url} controls preload="metadata" className="h-64 w-full bg-black object-cover"/>
                  ) : (
                    <Image src={item.url} alt={item.title} width={900} height={700} unoptimized className="h-64 w-full object-cover transition duration-700 group-hover:scale-[1.03]"/>
                  )}
                  <div className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <div><p className="text-xs uppercase tracking-wider text-[#687386] dark:text-[#afbdc5]">{new Date(item.createdAt).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })}</p><h3 className="mt-1 text-xl font-bold">{item.title}</h3></div>
                      {owner && <button type="button" onClick={() => removeItem(item)} className="grid size-9 shrink-0 place-items-center rounded-full border border-red-500/20 text-red-500 transition hover:bg-red-500 hover:text-white" aria-label={`Delete ${item.title}`}><Trash2 size={15}/></button>}
                    </div>
                    {item.caption && <p className="mt-3 text-sm leading-6 text-[#687386] dark:text-[#afbdc5]">{item.caption}</p>}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
