"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { pricingCategories } from "@/data/services";
import Reveal from "@/components/Reveal";
import { agencyPackages } from "@/data/pricing";

export default function Pricing() {
  const [active, setActive] = useState(0);
  const category = pricingCategories[active];
  return (
    <section id="pricing" className="theme-section-muted py-24 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-[#687386]">04 / Pricing</p>
        <h2 className="mt-3 text-5xl font-bold tracking-tight">Clear starting points. <span className="text-[#48adb9]">Flexible scope.</span></h2>
        <Reveal className="mt-10 flex gap-2 overflow-x-auto">
          {pricingCategories.map((item, index) => (
            <button key={item.name} type="button" onClick={() => setActive(index)} className={`shrink-0 rounded-full border px-4 py-3 text-sm font-bold ${active === index ? "border-[#087b8c] bg-[#087b8c] text-white shadow-lg" : "border-[var(--line)] bg-[var(--surface-card)] text-[var(--text-primary)]"}`}>{item.name}</button>
          ))}
        </Reveal>
        <motion.div key={active} initial={{opacity:0,y:8}} animate={{opacity:1,y:0}} className="glass-card mt-5 grid overflow-hidden rounded-[22px] md:grid-cols-2">
          {category.items.map(([name, price]) => <div key={name} className="flex justify-between gap-5 border-b border-[#07111f]/10 p-5 text-sm"><strong>{name}</strong><span className="font-bold text-[#3e7e88]">{price}</span></div>)}
        </motion.div>
        {category.name === "AWS Cloud" && (
          <p className="mt-3 text-sm text-[#687386]">
            AWS usage charges are billed separately by AWS and are not included in these service fees.
          </p>
        )}
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {agencyPackages.map(({name, price, subtitle, features}) => (
            <article key={name} className={`glass-card elevation-2 rounded-[22px] p-7 ${name === "Growth" ? "relative !border-[#65dbea]/50 !bg-[#087b8c]/15" : ""}`}>
              {name === "Growth" && <span className="absolute right-5 top-5 rounded-full bg-[#65dbea] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#07111f]">Recommended</span>}
              <p className="text-xs font-bold uppercase tracking-wider text-[#48adb9]">{name}</p><h3 className="mt-3 text-3xl font-bold">KSh {price}</h3><p className="mt-2 text-sm text-[#687386]">{subtitle}</p>
              <ul className="my-6 space-y-3 border-t border-[#07111f]/10 pt-5">{features.map(feature => <li key={feature} className="text-sm">✓ {feature}</li>)}</ul>
              <a href="https://wa.me/254790197316" target="_blank" rel="noopener" className="block rounded-full bg-[#65dbea] px-5 py-3 text-center font-bold text-[#07111f]">Request quote</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
