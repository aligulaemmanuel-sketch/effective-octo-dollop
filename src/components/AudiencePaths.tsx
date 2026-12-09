import Link from "next/link";
import { BriefcaseBusiness, Code2 } from "lucide-react";
import Reveal from "@/components/Reveal";

export default function AudiencePaths() {
  return (
    <section className="theme-section py-20">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-[#687386]">Choose your path</p>
        <h2 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight">Built for opportunities <span className="text-[#48adb9]">and partnerships.</span></h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <Reveal className="glass-card elevation-2 rounded-[24px] p-7">
            <BriefcaseBusiness className="text-[#48adb9]" size={30}/>
            <p className="mt-6 text-xs font-bold uppercase tracking-[.16em] text-[#48adb9]">Hiring for a role</p>
            <h3 className="mt-3 text-2xl font-bold">Looking for a software developer?</h3>
            <p className="mt-4 leading-7 text-[#687386]">Review technical skills, AWS certification, working projects and my engineering approach.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="/images/Emmanuel_Asuva_Professional_CV.pdf" download="Emmanuel_Asuva_Professional_CV.pdf" target="_blank" rel="noopener" className="rounded-full bg-[#087b8c] px-5 py-3 text-sm font-bold text-white">Download CV</a>
              <Link href="/#projects" className="rounded-full border border-[var(--line)] px-5 py-3 text-sm font-bold">Review projects</Link>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="rounded-[24px] bg-[#087b8c] p-7 text-white shadow-[0_20px_50px_rgba(8,123,140,.18)]">
            <Code2 className="text-[#d7ff64]" size={30}/>
            <p className="mt-6 text-xs font-bold uppercase tracking-[.16em] text-[#d7ff64]">Starting a project</p>
            <h3 className="mt-3 text-2xl font-bold">Need a website or digital product?</h3>
            <p className="mt-4 leading-7 text-[#d8eff1]">Explore services, estimate a starting budget and discuss the right scope for your business.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/#pricing" className="rounded-full bg-[#d7ff64] px-5 py-3 text-sm font-bold text-[#07111f]">See pricing</Link>
              <Link href="/#contact" className="rounded-full border border-white/30 px-5 py-3 text-sm font-bold">Request a quote</Link>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
