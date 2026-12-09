import Reveal from "@/components/Reveal";

export default function ArchitectureChangelog() {
  return (
    <section className="theme-section-muted py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-6 lg:grid-cols-2">
          <Reveal className="glass-card elevation-2 rounded-[24px] p-7">
            <p className="text-xs font-bold uppercase tracking-[.16em] text-[#48adb9]">Architecture showcase</p>
            <h2 className="mt-3 text-3xl font-bold">Portfolio system</h2>
            <div className="mt-7 grid grid-cols-3 gap-3 text-center text-xs font-bold">
              {["Next.js UI", "Server routes", "Supabase"].map((item) => (
                <div key={item} className="rounded-xl border border-[var(--line)] px-3 py-5">{item}</div>
              ))}
            </div>
            <p className="mt-5 leading-7 text-[#687386]">A server-rendered Next.js application with typed components, route handlers, secure owner authentication, Supabase Storage for public media, and a private database for gallery metadata and contact enquiries.</p>
          </Reveal>
          <Reveal delay={0.08} className="glass-card elevation-2 rounded-[24px] p-7">
            <p className="text-xs font-bold uppercase tracking-[.16em] text-[#48adb9]">Project changelog</p>
            <h2 className="mt-3 text-3xl font-bold">Recent evolution</h2>
            <ul className="mt-7 space-y-5">
              <li className="border-l-2 border-[#48adb9] pl-4"><strong>2026 — Portfolio redesign</strong><p className="mt-1 text-sm leading-6 text-[#687386]">Premium visual system, audience paths, project case-study details and technical sections.</p></li>
              <li className="border-l-2 border-[#65dbea] pl-4"><strong>2026 — Utility features</strong><p className="mt-1 text-sm leading-6 text-[#687386]">Quotation estimator, interactive terminal, command palette and CV page.</p></li>
              <li className="border-l-2 border-[#d7ff64] pl-4"><strong>Next — Client platform</strong><p className="mt-1 text-sm leading-6 text-[#687386]">Planned secure consultation, project requests and milestone tracking after requirements are defined.</p></li>
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
