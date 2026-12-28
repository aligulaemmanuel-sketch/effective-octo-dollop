import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Emmanuel Asuva CV",
  description:
    "View the CV of Emmanuel Asuva, a software developer and AWS Certified Cloud Practitioner in Kenya.",
  path: "/cv",
});

export default function CVPage() {
  return (
    <main className="theme-dark-section min-h-screen">
      <Navbar />
      <div className="mx-auto max-w-4xl px-5 py-32">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-[#65dbea]">Curriculum vitae</p>
        <h1 className="mt-3 text-5xl font-bold">Emmanuel Asuva</h1>
        <p className="mt-3 text-lg text-[#b6c8d0]">Software Developer · AWS Cloud Practitioner · Visual Storyteller</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          <a href="mailto:aligulaemmanuel@gmail.com" className="glass-card rounded-2xl p-5"><span className="text-xs text-[#65dbea]">Email</span><strong className="mt-2 block break-all">aligulaemmanuel@gmail.com</strong></a>
          <a href="https://wa.me/254790197316" target="_blank" rel="noopener" className="glass-card rounded-2xl p-5"><span className="text-xs text-[#65dbea]">WhatsApp</span><strong className="mt-2 block">+254 790 197 316</strong></a>
          <a href="https://www.linkedin.com/in/aligula-emmanuel-12tm/" target="_blank" rel="noopener" className="glass-card rounded-2xl p-5"><span className="text-xs text-[#65dbea]">LinkedIn</span><strong className="mt-2 block">Professional profile</strong></a>
        </div>
        <section className="glass-card mt-8 rounded-[22px] p-7">
          <h2 className="text-2xl font-bold">Professional profile</h2>
          <p className="mt-4 leading-8 text-[#b6c8d0]">Software developer and AWS Certified Cloud Practitioner building responsive websites, practical business applications and cloud-ready solutions. Creative background in sound, photography, videography and editing.</p>
        </section>
        <section className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="glass-card rounded-[22px] p-7"><h2 className="text-xl font-bold">Technical skills</h2><p className="mt-4 leading-7 text-[#b6c8d0]">React, Next.js, TypeScript, JavaScript, HTML, CSS, Tailwind CSS, Python, Flask, Node.js, SQL, PostgreSQL, SQLite, Git and AWS.</p></div>
          <div className="glass-card rounded-[22px] p-7"><h2 className="text-xl font-bold">Certification</h2><p className="mt-4 leading-7 text-[#b6c8d0]">AWS Certified Cloud Practitioner. Cloud concepts, security, pricing and architecture fundamentals.</p></div>
        </section>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="/images/Emmanuel_Asuva_Professional_CV.pdf" download="Emmanuel_Asuva_Professional_CV.pdf" className="rounded-full bg-[#d7ff64] px-6 py-4 font-bold text-[#07111f]">Download CV</a>
          <Link href="/#projects" className="rounded-full border border-[#65dbea]/40 px-6 py-4 font-bold text-[#65dbea]">View projects</Link>
        </div>
      </div>
      <Footer />
    </main>
  );
}

