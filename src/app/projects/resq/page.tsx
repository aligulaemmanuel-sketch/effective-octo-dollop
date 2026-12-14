import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "ResQ Kenya | Emergency Response Project",
  description: "ResQ Kenya is an emergency response platform for SOS requests, nearby services, first-aid guidance and role-based dispatch operations.",
  openGraph: {
    title: "ResQ Kenya | Emergency Response Platform",
    description: "SOS requests, nearby responders, first-aid guides and dispatch operations built by Emmanuel Asuva.",
    type: "website",
    images: ["/images/resq-kenya-dashboard.png"],
  },
};

const features = [
  "SOS emergency request flow",
  "Nearby help and emergency service directory",
  "First-aid guidance while help is on the way",
  "Public, dispatcher, responder and administrator roles",
  "Emergency history and medical profile sections",
  "National emergency call shortcuts",
];

export default function ResqCaseStudy() {
  return (
    <main className="theme-shell min-h-screen">
      <Navbar />
      <section className="theme-dark-section pb-20 pt-32">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-[#d7ff64]">Emergency response project</p>
          <h1 className="mt-4 max-w-4xl text-5xl font-bold leading-[1.02] md:text-7xl">ResQ Kenya: emergency support within reach.</h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-[#bdcbd3]">A role-aware emergency response experience for SOS requests, nearby help, safety guidance and dispatch operations.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="https://resq-kenya.onrender.com/" target="_blank" rel="noopener" className="rounded-full bg-[#d7ff64] px-6 py-4 font-bold text-[#07111f]">Open ResQ Kenya ↗</a>
            <Link href="/#projects" className="rounded-full border border-[#65dbea]/40 px-6 py-4 font-bold text-[#65dbea]">All projects</Link>
          </div>
        </div>
      </section>

      <section className="theme-section py-20">
        <div className="mx-auto grid max-w-6xl items-start gap-10 px-5 lg:grid-cols-[1.15fr_.85fr]">
          <Image src="/images/resq-kenya-dashboard.png" alt="ResQ Kenya emergency dashboard" width={1200} height={700} priority className="h-auto w-full rounded-[8px] border border-[var(--line)] object-cover shadow-[0_20px_60px_rgba(15,35,56,.12)]" />
          <div>
            <p className="text-xs font-bold uppercase tracking-[.16em] text-[#48adb9]">Project overview</p>
            <h2 className="mt-3 text-3xl font-bold">Clear emergency actions for stressful moments.</h2>
            <p className="mt-4 leading-8 text-[#687386]">ResQ Kenya presents emergency numbers, nearby support, first-aid resources and SOS actions in a focused interface designed for fast scanning.</p>
            <p className="mt-6 text-xs font-bold uppercase tracking-[.16em] text-[#48adb9]">Technology</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {["React", "TypeScript", "Vite", "Express", "Prisma", "PostgreSQL"].map((item) => (
                <span key={item} className="rounded-full border border-[var(--line)] px-3 py-2 text-xs font-bold">{item}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="theme-section-muted py-20">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-xs font-bold uppercase tracking-[.16em] text-[#687386]">Implemented capabilities</p>
          <h2 className="mt-3 text-4xl font-bold">Built for public and operational use.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <article key={feature} className="glass-card elevation-2 rounded-[8px] p-6">
                <span className="text-[#48adb9]">✓</span>
                <p className="mt-3 font-bold">{feature}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
