import Image from "next/image";
import Reveal from "@/components/Reveal";

export default function About() {
  return (
    <>
      <section id="certification" className="glass-cert border-y py-20">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 md:grid-cols-[1.1fr_.9fr]">
          <Reveal><Image src="/images/aws-cloud-practitioner-certificate.jpg" alt="AWS Certified Cloud Practitioner certificate" width={900} height={650} className="h-auto w-full rounded-2xl bg-white object-contain p-3"/></Reveal>
          <Reveal delay={.12}>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-[#65dbea]">Featured Credential</p>
            <h2 className="mt-3 text-4xl font-extrabold tracking-tight">AWS Certified Cloud Practitioner</h2>
            <p className="mt-5 leading-8 text-[#cbd8df]">My AWS certification reflects my foundation in cloud concepts, security, pricing, and architecture basics. It complements my full-stack development work by strengthening how I design, deploy, and maintain reliable digital systems.</p>
            <div className="mt-5 flex flex-wrap gap-2 text-xs font-bold uppercase text-[#dffcff]">
              <span className="rounded-full border border-[#65dbea]/30 px-3 py-2">Cloud</span>
              <span className="rounded-full border border-[#65dbea]/30 px-3 py-2">Security</span>
              <span className="rounded-full border border-[#65dbea]/30 px-3 py-2">Architecture</span>
            </div>
            </Reveal>
        </div>
      </section>
      <section id="mission" className="theme-section py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 md:grid-cols-2">
          <Reveal><Image src="/images/emmanuel-camera-operator-1.jpg" alt="Emmanuel operating a professional video camera" width={800} height={900} className="h-[560px] w-full rounded-[22px] bg-[#07111f] object-contain"/></Reveal>
          <Reveal delay={.12}>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-[#687386]">01 / About me</p>
            <h2 className="mt-3 text-5xl font-bold leading-tight tracking-tight">Technology meets <span className="text-[#48adb9]">visual storytelling.</span></h2>
            <p className="mt-7 leading-8 text-[#687386]">I am an <strong>AWS Certified Cloud Practitioner</strong> and <strong>full-stack developer</strong> focused on building practical, accessible products for people and businesses.</p>
            <p className="mt-4 leading-8 text-[#687386]">My background in sound, photography, videography and editing gives me a strong eye for usability and presentation. I combine that perspective with React, TypeScript, Python, databases and AWS fundamentals to turn requirements into reliable digital solutions.</p>
            <p className="mt-4 font-bold text-[#07111f]">My approach: understand the problem, build the simplest useful solution, test it, and improve it.</p>
            <div className="mt-6 flex flex-wrap gap-2 text-xs font-bold" aria-label="Software skills">
              {["HTML","CSS","JavaScript","Bootstrap","GitHub","DOM","Node.js","Databases","SQL","PostgreSQL","React","Redux","Python","OOP","TypeScript"].map(skill => (
                <span key={skill} className="rounded-full border border-[#087b8c]/25 bg-[#65dbea]/10 px-3 py-2 text-[#087b8c]">{skill}</span>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-2 text-xs">
              <span className="rounded-full border border-[#07111f]/15 px-3 py-2">$ cloud_status: certified</span>
              <span className="rounded-full border border-[#07111f]/15 px-3 py-2">$ multimedia: production_ready</span>
              <span className="rounded-full border border-[#07111f]/15 px-3 py-2">$ ai_learning: active</span>
            </div>
            </Reveal>
        </div>
      </section>
    </>
  );
}
