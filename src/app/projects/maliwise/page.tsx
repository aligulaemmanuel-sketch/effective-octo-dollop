import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Maliwise Group Finance Platform",
  description:
    "Maliwise is a secure group-finance platform for savings, contributions and loans, built with auditable financial records.",
  path: "/projects/maliwise",
});

const features = [
  "Personal and group savings workspaces",
  "Group-scoped roles and permission management",
  "Manual contributions with balanced ledger entries",
  "Savings goals, loan requests and approval decisions",
  "Audit history and contribution CSV reporting",
  "Functional M-Pesa Daraja STK Push with provider-status reconciliation",
];

const safeguards = [
  ["Ledger integrity", "PostgreSQL as the source of truth, database transactions and balanced double-entry records."],
  ["Tenant isolation", "Group-scoped queries and server-side permission checks for protected records."],
  ["Payment verification", "Daraja payment callbacks are checked against provider status before a contribution is posted to the ledger."],
  ["Account security", "HTTP-only sessions, expiring reset links, email verification, password hashing and rate limits."],
];

export default function MaliwiseCaseStudy() {
  return (
    <main className="theme-shell min-h-screen">
      <Navbar />
      <section className="theme-dark-section pb-24 pt-32">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-[#d7ff64]">Flagship project case study</p>
          <h1 className="mt-4 max-w-4xl text-5xl font-bold leading-[1.02] md:text-7xl">Maliwise: a secure group-finance platform.</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#bdcbd3]">A full-stack application for savings groups, contributions, loans, personal finance and auditable financial records.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="https://maliwise-web.onrender.com/" target="_blank" rel="noopener" className="rounded-full bg-[#d7ff64] px-6 py-4 font-bold text-[#07111f]">Open live product ↗</a>
            <Link href="/#projects" className="rounded-full border border-[#65dbea]/40 px-6 py-4 font-bold text-[#65dbea]">All projects</Link>
          </div>
        </div>
      </section>
      <section className="theme-section py-24">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 lg:grid-cols-[1.1fr_.9fr]">
          <div className="grid gap-5">
            <figure>
              <Image src="/images/maliwise-dashboard.png" alt="Maliwise group finance dashboard in dark theme" width={1200} height={800} priority className="h-auto w-full rounded-[24px] border border-[var(--line)] object-cover shadow-[0_20px_60px_rgba(15,35,56,.12)]"/>
              <figcaption className="mt-2 text-sm text-[#687386]">Group finance dashboard in dark theme.</figcaption>
            </figure>
            <figure>
              <Image src="/images/maliwise-dashboard-light.png" alt="Maliwise group finance dashboard in light theme" width={1200} height={800} className="h-auto w-full rounded-[24px] border border-[var(--line)] object-cover shadow-[0_20px_60px_rgba(15,35,56,.12)]"/>
              <figcaption className="mt-2 text-sm text-[#687386]">The same workspace in light theme.</figcaption>
            </figure>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[.16em] text-[#48adb9]">Problem</p>
            <h2 className="mt-3 text-3xl font-bold">Savings groups need accountable digital records.</h2>
            <p className="mt-4 leading-8 text-[#687386]">Maliwise organizes member roles, group activity, contributions, savings goals and loan decisions into a tenant-scoped workspace with auditable entries.</p>
            <p className="mt-6 text-xs font-bold uppercase tracking-[.16em] text-[#48adb9]">Technology</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {["Next.js", "TypeScript", "NestJS", "PostgreSQL", "Prisma", "M-Pesa Daraja API"].map((item) => (
                <span key={item} className="rounded-full border border-[var(--line)] px-3 py-2 text-xs font-bold">{item}</span>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="theme-section-muted py-24">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-xs font-bold uppercase tracking-[.16em] text-[#687386]">Product features</p>
          <h2 className="mt-3 text-4xl font-bold">Implemented capabilities</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <article key={feature} className="glass-card elevation-2 rounded-[22px] p-6">
                <span className="text-[#48adb9]">✓</span>
                <p className="mt-3 font-bold">{feature}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="theme-section py-24">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-xs font-bold uppercase tracking-[.16em] text-[#687386]">Engineering safeguards</p>
          <h2 className="mt-3 text-4xl font-bold">Built around financial-system boundaries.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {safeguards.map(([title, text]) => (
              <article key={title} className="glass-card elevation-2 rounded-[22px] p-7">
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="mt-3 leading-7 text-[#687386]">{text}</p>
              </article>
            ))}
          </div>
          <p className="mt-6 rounded-2xl border border-amber-500/25 bg-amber-500/10 p-5 text-sm leading-7 text-[#687386]">
            <strong>Payment note:</strong> M-Pesa Daraja STK Push is functional, and payment status is verified with the provider before ledger posting. Loan approval is a recorded decision rather than a disbursement.
          </p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
