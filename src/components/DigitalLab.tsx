"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Calculator, ExternalLink, QrCode } from "lucide-react";

export default function DigitalLab() {
  const [amount, setAmount] = useState(50000);
  const [months, setMonths] = useState(12);
  const monthly = useMemo(() => amount / months, [amount, months]);

  return (
    <section className="theme-section py-24">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-[#687386]">Emmanuel&apos;s Digital Lab</p>
        <h2 className="mt-3 max-w-3xl text-5xl font-bold tracking-tight">Small experiments. <span className="text-[#48adb9]">Visible thinking.</span></h2>
        <div className="mt-10 grid gap-5 lg:grid-cols-[1fr_1fr]">
          <article className="glass-card elevation-2 rounded-[24px] p-7">
            <div className="flex items-center justify-between">
              <Calculator className="text-[#48adb9]" size={28}/>
              <span className="rounded-full border border-[#48adb9]/25 px-3 py-1.5 text-xs font-bold text-[#48adb9]">Working demo</span>
            </div>
            <h3 className="mt-6 text-2xl font-bold">Savings target calculator</h3>
            <p className="mt-3 text-sm leading-6 text-[#687386]">A simple demonstration of business logic and interactive interface design.</p>
            <label className="mt-6 grid gap-2 text-sm font-bold">Target amount: KSh {amount.toLocaleString()}
              <input type="range" min="5000" max="500000" step="5000" value={amount} onChange={(event) => setAmount(Number(event.target.value))}/>
            </label>
            <label className="mt-5 grid gap-2 text-sm font-bold">Time period: {months} months
              <input type="range" min="3" max="48" value={months} onChange={(event) => setMonths(Number(event.target.value))}/>
            </label>
            <div className="mt-6 rounded-2xl bg-[#087b8c] p-5 text-white">
              <p className="text-xs uppercase tracking-wider text-[#c6f5f6]">Monthly contribution</p>
              <p className="mt-2 text-3xl font-bold">KSh {monthly.toLocaleString(undefined, { maximumFractionDigits: 0 })}</p>
            </div>
          </article>
          <article className="glass-card elevation-2 rounded-[24px] p-7">
            <QrCode className="text-[#48adb9]" size={28}/>
            <h3 className="mt-6 text-2xl font-bold">QR code utility</h3>
            <p className="mt-3 text-sm leading-6 text-[#687386]">Generate a practical QR code link from a validated URL.</p>
            <QrDemo/>
          </article>
        </div>
      </div>
    </section>
  );
}

function QrDemo() {
  const [value, setValue] = useState("");
  const [src, setSrc] = useState("");

  function create(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      const url = new URL(value);
      setSrc(`https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(url.href)}`);
    } catch {
      setSrc("");
    }
  }

  return (
    <form onSubmit={create} className="mt-6">
      <label className="grid gap-2 text-sm font-bold">Website URL
        <input type="url" value={value} onChange={(event) => setValue(event.target.value)} placeholder="https://example.com" required className="rounded-xl border border-[var(--line)] bg-[var(--surface-card)] px-4 py-3"/>
      </label>
      <button type="submit" className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#087b8c] px-5 py-3 text-sm font-bold text-white">Generate QR <ExternalLink size={15}/></button>
      {src && <Image src={src} alt="Generated QR code" width={192} height={192} unoptimized className="mt-5 size-48 rounded-xl bg-white p-3"/>}
    </form>
  );
}
