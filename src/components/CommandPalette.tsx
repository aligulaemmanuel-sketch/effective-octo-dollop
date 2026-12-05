"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Search } from "lucide-react";

const destinations = [
  { label: "View projects", href: "/#projects" },
  { label: "View technical skills", href: "/#skills" },
  { label: "Request a quote", href: "/#pricing" },
  { label: "Book a consultation", href: "/#contact" },
  { label: "View certification", href: "/#certification" },
  { label: "View CV", href: "/cv" },
];

export default function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    function handleKey(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((current) => !current);
      }
      if (event.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  const filtered = destinations.filter((item) => item.label.toLowerCase().includes(query.toLowerCase()));

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] grid place-items-start bg-[#050e1a]/70 px-4 pt-[18vh] backdrop-blur-md" role="dialog" aria-modal="true" aria-label="Command palette">
      <div className="mx-auto w-full max-w-xl overflow-hidden rounded-[22px] border border-[#65dbea]/25 bg-[#0b1b2b] shadow-2xl">
        <label className="flex items-center gap-3 border-b border-white/10 px-5">
          <Search size={18} className="text-[#65dbea]" />
          <input autoFocus value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Where do you want to go?" className="h-16 min-w-0 flex-1 bg-transparent text-white outline-none"/>
        </label>
        <div className="p-2">
          {filtered.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="flex items-center justify-between rounded-xl px-4 py-3 text-sm font-bold text-[#d8e6ea] transition hover:bg-white/[.07] hover:text-[#65dbea]">
              {item.label}<ArrowRight size={16}/>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
