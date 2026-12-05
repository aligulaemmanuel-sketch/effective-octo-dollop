"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import ThemeToggle from "@/components/ThemeToggle";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="glass-navbar elevation-2 fixed left-3 right-3 top-3 z-50 rounded-2xl border backdrop-blur-xl md:left-6 md:right-6">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 text-white sm:px-5">
        <Link href="/" className="flex items-center gap-3" aria-label="Emmanuel Asuva home">
          <Image src="/images/logo.png" alt="" width={48} height={48} priority className="size-12 object-contain drop-shadow-[0_0_12px_rgba(101,219,234,.22)]"/>
          <span className="brand-title leading-tight"><strong className="block text-sm font-extrabold tracking-wide">Emmanuel</strong><small className="block text-[9px] uppercase tracking-[.28em] text-[#65dbea]">Asuva</small></span>
        </Link>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button type="button" className="grid size-11 place-items-center rounded-xl border border-white/15 bg-white/5 md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}>{open ? <X/> : <Menu/>}</button>
        </div>
        <div className={`${open ? "flex" : "hidden"} absolute left-4 right-4 top-[4.75rem] flex-col gap-2 rounded-2xl border border-white/10 bg-[#102136]/95 p-3 text-sm shadow-2xl backdrop-blur-xl md:static md:flex md:flex-row md:items-center md:gap-2 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}>
          <Link className="rounded-lg px-4 py-3 text-[#d5e1e7] transition hover:bg-white/5 hover:text-[#65dbea]" href="/#mission" onClick={() => setOpen(false)}>Mission</Link>
          <Link className="rounded-lg px-4 py-3 text-[#d5e1e7] transition hover:bg-white/5 hover:text-[#65dbea]" href="/#skills" onClick={() => setOpen(false)}>Skills</Link>
          <Link className="rounded-lg px-4 py-3 text-[#d5e1e7] transition hover:bg-white/5 hover:text-[#65dbea]" href="/#services" onClick={() => setOpen(false)}>Services</Link>
          <Link className="rounded-lg px-4 py-3 text-[#d5e1e7] transition hover:bg-white/5 hover:text-[#65dbea]" href="/#projects" onClick={() => setOpen(false)}>Projects</Link>
          <Link className="rounded-lg px-4 py-3 text-[#d5e1e7] transition hover:bg-white/5 hover:text-[#65dbea]" href="/blog" onClick={() => setOpen(false)}>Blog</Link>
          <Link className="rounded-lg px-4 py-3 text-[#d5e1e7] transition hover:bg-white/5 hover:text-[#65dbea]" href="/lab" onClick={() => setOpen(false)}>Lab</Link>
          <Link className="rounded-lg px-4 py-3 text-[#d5e1e7] transition hover:bg-white/5 hover:text-[#65dbea]" href="/#contact" onClick={() => setOpen(false)}>Contact</Link>
          <Link className="rounded-lg px-4 py-3 text-[#d5e1e7] transition hover:bg-white/5 hover:text-[#65dbea]" href="/#certification" onClick={() => setOpen(false)}>Certification</Link>
          <Link href="/#contact" onClick={() => setOpen(false)} className="ml-1 rounded-full border border-[#d7ff64]/50 bg-[#d7ff64] px-5 py-3 font-bold text-[#07111f] transition hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(215,255,100,.18)]">Hire me</Link>
        </div>
      </nav>
    </header>
  );
}
