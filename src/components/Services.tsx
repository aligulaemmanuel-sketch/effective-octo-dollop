import { Cloud, Code2, Camera, Clapperboard } from "lucide-react";
import Reveal from "@/components/Reveal";

const services = [
  [Code2, "Web & Software", "Landing pages, business websites, e-commerce, booking, inventory and custom applications."],
  [Cloud, "AWS Cloud", "Account setup, deployment, storage, backups, billing reviews, budget alerts, cloud consultation and maintenance."],
  [Camera, "Photography", "Portraits, products, business coverage, events and personal-branding shoots."],
  [Clapperboard, "Video & Editing", "Promotional videos, event coverage, reels, business content and monthly social production."]
] as const;

export default function Services() {
  return (
    <section id="services" className="theme-dark-section py-24 scroll-mt-24">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-[#65dbea]">02 / Services</p>
        <h2 className="mt-3 max-w-3xl text-5xl font-extrabold leading-[1.02] tracking-tight">One partner. <span className="text-[#65dbea]">Every digital need.</span></h2>
        <div className="mt-12 grid border-l border-t border-white/15 md:grid-cols-2 lg:grid-cols-4">
          {services.map(([Icon, title, text], index) => (
            <Reveal key={title} delay={index * .08} className="glass-card min-h-80 m-2 p-8 transition-transform duration-300 hover:-translate-y-1">
              <Icon className="mt-8 text-[#65dbea]" size={32}/><h3 className="mt-8 text-xl font-bold">{title}</h3><p className="mt-5 leading-7 text-[#9dafbb]">{text}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 grid overflow-hidden rounded-[22px] border border-white/15 md:grid-cols-[1.15fr_.85fr]">
          <div className="glass-card rounded-none p-8">
            <p className="text-xs font-bold uppercase tracking-[.16em] text-[#65dbea]">AWS &amp; Cloud support</p>
            <h3 className="mt-3 text-3xl font-bold">Set up. Deploy. Maintain.</h3>
            <p className="mt-4 max-w-xl leading-7 text-[#9dafbb]">Practical AWS support for small businesses and developers, explained in clear language and scoped to actual needs.</p>
            <div className="mt-6 flex flex-wrap gap-2 text-xs font-bold">
              {["AWS account setup", "Website deployment", "Cloud storage", "Backups", "Budget alerts", "Billing review"].map((item) => (
                <span key={item} className="rounded-full border border-[#65dbea]/25 px-3 py-2">{item}</span>
              ))}
            </div>
          </div>
          <div className="grid place-items-center bg-[#65dbea] p-8 text-[#07111f]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.16em]">Need a cloud consultation?</p>
              <a href="https://wa.me/254790197316" target="_blank" rel="noopener" className="mt-4 block rounded-full border-2 border-[#07111f] px-5 py-3 text-center font-bold transition hover:bg-[#07111f] hover:text-white">Ask on WhatsApp</a>
            </div>
          </div>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          <article className="glass-card elevation-1 rounded-[22px] p-7"><p className="text-xs font-bold uppercase text-[#65dbea]">Cloud & Dev</p><h3 className="mt-3 text-xl font-bold">AWS · Python · Flask · SQLite · Git</h3><p className="mt-4 leading-7 text-[#9dafbb]">AWS Cloud Practitioner, backend development and Git/GitHub workflows.</p></article>
          <article id="skills" className="glass-card elevation-1 scroll-mt-24 rounded-[22px] p-7"><p className="text-xs font-bold uppercase text-[#c4b5fd]">Software Stack</p><h3 className="mt-3 text-xl font-bold">Front-end · Back-end · Databases</h3><p className="mt-4 leading-7 text-[#9dafbb]">HTML, CSS, JavaScript, Bootstrap, GitHub, DOM, Node.js, SQL, PostgreSQL, React, Redux, Python, OOP and TypeScript.</p></article>
          <article className="glass-card elevation-1 rounded-[22px] p-7"><p className="text-xs font-bold uppercase text-[#fbbf24]">Creative & AI</p><h3 className="mt-3 text-xl font-bold">Media · Editing · Automation</h3><p className="mt-4 leading-7 text-[#9dafbb]">Photography, videography, photo and video editing, sound engineering, LLMs and AI-assisted workflows.</p></article>
        </div>
      </div>
    </section>
  );
}
