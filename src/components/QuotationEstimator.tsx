"use client";

import { useState } from "react";

export default function QuotationEstimator() {
  const [service, setService] = useState("Business website");
  const [pages, setPages] = useState(5);
  const [features, setFeatures] = useState<string[]>([]);

  const base = service === "Custom software" ? 100000 : service === "E-commerce" ? 65000 : 25000;
  const pageCost = Math.max(0, pages - 5) * 2500;
  const featureCost = features.reduce((total, feature) => total + ({ "Contact form": 3000, "M-Pesa / payments": 20000, "Database": 25000, "AWS deployment": 8000, "Analytics": 3000 }[feature] || 0), 0);
  const estimate = base + pageCost + featureCost;

  function toggleFeature(feature: string) {
    setFeatures((current) => current.includes(feature) ? current.filter((item) => item !== feature) : [...current, feature]);
  }

  const enquiry = `Hello Emmanuel, I would like a quote for ${service}. My estimate is approximately KSh ${estimate.toLocaleString()}, with ${pages} pages and ${features.length ? features.join(", ") : "no optional add-ons"}.`;

  return (
    <section className="theme-section-muted py-24">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-[#687386]">Project estimator</p>
        <h2 className="mt-3 max-w-3xl text-5xl font-bold tracking-tight">Get an indicative <span className="text-[#48adb9]">starting budget.</span></h2>
        <div className="glass-card mt-10 grid overflow-hidden rounded-[22px] md:grid-cols-[1.1fr_.9fr]">
          <div className="grid gap-5 p-6 sm:p-8">
            <label className="grid gap-2 text-sm font-bold">Project type
              <select value={service} onChange={(event) => setService(event.target.value)} className="rounded-xl border border-[var(--line)] bg-[var(--surface-card)] p-3 text-[var(--text-primary)]">
                <option>Business website</option><option>E-commerce</option><option>Custom software</option>
              </select>
            </label>
            <label className="grid gap-3 text-sm font-bold">Page count: {pages}
              <input type="range" min="1" max="20" value={pages} onChange={(event) => setPages(Number(event.target.value))}/>
            </label>
            <fieldset>
              <legend className="mb-3 text-sm font-bold">Optional features</legend>
              <div className="flex flex-wrap gap-2">
                {["Contact form", "M-Pesa / payments", "Database", "AWS deployment", "Analytics"].map((feature) => (
                  <button key={feature} type="button" onClick={() => toggleFeature(feature)} className={`rounded-full border px-4 py-2 text-sm font-bold ${features.includes(feature) ? "border-[#087b8c] bg-[#087b8c] text-white" : "border-[var(--line)]"}`}>{feature}</button>
                ))}
              </div>
            </fieldset>
          </div>
          <div className="flex flex-col justify-between bg-[#087b8c] p-6 text-white sm:p-8">
            <div><p className="text-xs font-bold uppercase tracking-[.16em] text-[#c6f5f6]">Indicative estimate</p><p className="mt-3 text-4xl font-extrabold">KSh {estimate.toLocaleString()}</p><p className="mt-3 text-sm leading-6 text-[#d7ecee]">Starting estimate only. Final scope, revisions, hosting and maintenance are confirmed before work begins.</p></div>
            <a href={`https://wa.me/254790197316?text=${encodeURIComponent(enquiry)}`} target="_blank" rel="noopener" className="mt-8 rounded-full bg-[#d7ff64] px-5 py-4 text-center font-bold text-[#07111f]">Discuss this estimate</a>
          </div>
        </div>
      </div>
    </section>
  );
}
