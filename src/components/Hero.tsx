"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import SocialLinks from "@/components/SocialLinks";

const hackathonAwards = [
  {
    category: "Hackathon",
    title: "Best Design",
    alt: "Best Design hackathon badge",
    href: "https://di1earning022025prod.s3.amazonaws.com/static/badges/TBL_Badge_Hackathon/badge_picture/best_design.png",
    image: "/images/awards/best-design.png",
  },
  {
    category: "Creativity",
    title: "Most Creative",
    alt: "Most Creative hackathon badge",
    href: "https://di1earning022025prod.s3.amazonaws.com/static/badges/TBL_Badge_Hackathon/badge_picture/most_creative.png",
    image: "/images/awards/most-creative.png",
  },
  {
    category: "Winner",
    title: "Hackathon 2026",
    alt: "Hackathon Winner 2026 badge",
    href: "https://di1earning022025prod.s3.amazonaws.com/static/badges/TBL_Badge_Hackathon/badge_picture/Gemini_Generated_Image_a89pkua89pkua89p-removebg.png",
    image: "/images/awards/hackathon-winner-2026.png",
  },
];

export default function Hero() {
  return (
    <section id="home" className="live-hero relative overflow-hidden pt-20">
      <div className="hero-glass-panel relative z-10 mx-auto my-14 max-w-6xl px-6 py-10 sm:my-20 sm:px-9 sm:py-14">
        <div className="hero-layout grid items-center gap-8 md:grid-cols-[1.12fr_.88fr] md:gap-12">
        <motion.div className="hero-copy" initial={{opacity: 0, y: 24}} animate={{opacity: 1, y: 0}} transition={{duration: .7}}>
          <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:.25}} className="mb-5 flex w-fit items-center gap-2 rounded-full border border-white/15 bg-white/[.07] px-3 py-2 text-[11px] font-bold uppercase tracking-[.16em] text-[#d7f4f3]">
            <span className="size-2 rounded-full bg-[#d7ff64] shadow-[0_0_14px_rgba(215,255,100,.8)]"/>
            Kenya · Available for remote opportunities
          </motion.div>
          <p className="mb-3 text-sm font-bold uppercase tracking-[.16em] text-[#a8bdc4]">Emmanuel Asuva</p>
          <h1 className="max-w-4xl text-[clamp(2.85rem,7vw,6.6rem)] font-extrabold leading-[.9] tracking-[-.06em]">
            Building digital solutions that <span className="text-[#d7ff64]">move businesses forward.</span>
          </h1>
          <h2 className="mt-6 max-w-3xl text-base font-bold uppercase leading-relaxed tracking-[.12em] text-[#eef5f5] sm:text-lg">Software Developer <span className="text-[#65dbea]">|</span> Web Solutions <span className="text-[#65dbea]">|</span> AWS Cloud Practitioner</h2>
          <p className="mt-5 max-w-xl text-base leading-7 text-[#bbcbd1] sm:text-lg sm:leading-8">I design and develop modern digital experiences, business applications and cloud-powered solutions that solve real-world problems.</p>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="rounded-full border border-[#65dbea]/30 bg-[#65dbea]/10 px-4 py-2 text-xs font-bold">AWS CCP</span>
            <span className="rounded-full border border-[#60a5fa]/30 bg-[#60a5fa]/10 px-4 py-2 text-xs font-bold">Python / Flask</span>
            <span className="rounded-full border border-[#60a5fa]/30 bg-[#60a5fa]/10 px-4 py-2 text-xs font-bold">React / TypeScript</span>
            <span className="rounded-full border border-[#fbbf24]/30 bg-[#fbbf24]/10 px-4 py-2 text-xs font-bold">AI Integration</span>
            <span className="rounded-full border border-[#c4b5fd]/30 bg-[#c4b5fd]/10 px-4 py-2 text-xs font-bold">Multimedia</span>
          </div>
          <div className="mt-5 flex flex-wrap gap-3 text-xs">
            <Link href="#certification" className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 p-2 pr-4">
              <Image src="/images/aws-certificate.png" alt="AWS Certified Cloud Practitioner" width={48} height={48}/>
              <span><small className="block uppercase tracking-widest text-[#65dbea]">Certified</small><strong>AWS Cloud Practitioner</strong></span>
            </Link>
            {hackathonAwards.map((award) => (
              <a
                key={award.title}
                href={award.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View ${award.alt}`}
                className="flex items-center gap-3 rounded-xl border border-white/15 bg-white/5 p-2 pr-4"
              >
                <Image src={award.image} alt={award.alt} width={64} height={64} sizes="64px" className="size-16 shrink-0 rounded-lg bg-white/10 object-contain p-1" />
                <span><small className="block uppercase tracking-widest text-[#65dbea]">{award.category}</small><strong>{award.title}</strong></span>
              </a>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <motion.div whileHover={{y:-3, scale:1.02}} whileTap={{scale:.98}}>
              <Link href="#projects" className="ripple-button elevation-2 flex items-center gap-2 rounded-2xl bg-amber-500 px-6 py-4 font-bold uppercase tracking-wide text-white transition-shadow hover:bg-amber-400 hover:shadow-[0_12px_30px_rgba(245,158,11,.25)]">Explore my work <ArrowRight size={18}/></Link>
            </motion.div>
            <motion.div whileHover={{y:-3}} whileTap={{scale:.98}}>
              <Link href="#certification" className="block rounded-2xl border border-[#65dbea]/50 bg-white/[.08] px-6 py-4 font-bold text-white transition-colors hover:border-[#65dbea] hover:bg-[#65dbea]/15">View certification</Link>
            </motion.div>
            <a href="/images/Emmanuel_Asuva_Professional_CV.pdf" download="Emmanuel_Asuva_Professional_CV.pdf" target="_blank" rel="noopener" className="block rounded-2xl border border-white/25 bg-white/[.05] px-6 py-4 font-bold text-white transition-colors hover:border-[#d7ff64] hover:text-[#d7ff64]">Download CV</a>
            <Link href="#contact" className="block rounded-2xl border border-white/25 bg-white/[.05] px-6 py-4 font-bold text-white transition-colors hover:border-[#65dbea] hover:text-[#65dbea]">Start a conversation</Link>
          </div>
          <SocialLinks className="mt-7" />
        </motion.div>
        <motion.div initial={{opacity: 0, x: 30}} animate={{opacity: 1, x: 0}} transition={{duration: .8, delay: .15}} className="hero-portrait-frame relative order-first md:order-none">
          <motion.div animate={{y:[0,-8,0], rotate:[1,2,1]}} transition={{duration:5, repeat:Infinity, ease:"easeInOut"}} className="hero-portrait-card">
            <Image src="/images/portrait-formal-orange.jpg" alt="Emmanuel Asuva in a formal portrait" width={700} height={900} priority className="mx-auto max-h-[520px] w-full object-cover"/>
          </motion.div>
        </motion.div>
      </div>
      </div>
    </section>
  );
}
