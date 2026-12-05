import Image from "next/image";
import { projects } from "@/data/projects";
import Reveal from "@/components/Reveal";

export default function Projects() {
  return (
    <section id="projects" className="theme-section py-24">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-[#687386]">03 / Selected work</p>
        <h2 className="mt-3 max-w-3xl text-5xl font-extrabold leading-[1.02] tracking-tight">Built for <span className="text-[#48adb9]">real impact.</span></h2>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={(index % 2) * .1} className={index === 0 ? "md:col-span-2" : ""}>
            <article className="glass-card elevation-2 group block overflow-hidden rounded-[22px] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_24px_50px_rgba(7,17,31,.16)]">
              {project.image ? <Image src={project.image} alt={`${project.title} project screenshot`} width={1200} height={700} unoptimized={project.image.startsWith("http")} className={`w-full object-cover ${index === 0 ? "h-[430px]" : "h-[300px]"}`}/> : <div className="grid h-[300px] place-items-center text-6xl text-white bg-gradient-to-br from-[#0f4e62] to-[#65dbea]">{project.title[0]}</div>}
              <div className="p-6">
                <p className="text-xs uppercase tracking-wider text-[#687386]">{project.category}</p>
                <div className="mt-2 flex items-start justify-between gap-4">
                  <h3 className="text-2xl font-bold">{project.title}</h3>
                  {project.flagship && <span className="shrink-0 rounded-full bg-[#d7ff64] px-3 py-1.5 text-xs font-bold text-[#07111f]">Flagship</span>}
                </div>
                <p className="mt-3 text-sm leading-6 text-[#687386]">{project.description}</p>
                <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#48adb9]">Problem solved</p>
                <p className="mt-1 text-sm leading-6 text-[#687386]">{project.problem}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span key={technology} className="rounded-full border border-[var(--line)] px-3 py-1.5 text-xs font-bold">{technology}</span>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  {project.caseStudy && <a href={project.caseStudy} className="rounded-full bg-[#087b8c] px-5 py-3 text-sm font-bold text-white">Read case study</a>}
                  <a href={project.url} target="_blank" rel="noopener" className="rounded-full border border-[var(--line)] px-5 py-3 text-sm font-bold">Live demo ↗</a>
                </div>
              </div>
            </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
