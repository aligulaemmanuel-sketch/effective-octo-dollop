import Image from "next/image";
import { projects } from "@/data/projects";
import Reveal from "@/components/Reveal";

export default function Projects() {
  return (
    <section id="projects" className="theme-section py-24">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-[#687386]">03 / Selected work</p>
        <h2 className="mt-3 max-w-3xl text-5xl font-extrabold leading-[1.02] tracking-tight">Built for <span className="text-[#48adb9]">real impact.</span></h2>
        <div className="mt-12 grid items-stretch gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={(index % 2) * .1} className={project.flagship ? "md:col-span-2" : ""}>
            <article className="glass-card elevation-2 group flex h-full flex-col overflow-hidden rounded-[8px] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_44px_rgba(7,17,31,.16)]">
              {project.image ? (
                <div className={`relative w-full overflow-hidden bg-[#091a29] ${project.flagship ? "aspect-[16/7]" : "aspect-[16/10]"}`}>
                  <Image src={project.image} alt={`${project.title} project screenshot`} width={1200} height={700} unoptimized={project.image.startsWith("http")} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"/>
                </div>
              ) : <div className="grid aspect-[16/10] place-items-center text-6xl text-white bg-gradient-to-br from-[#0f4e62] to-[#65dbea]">{project.title[0]}</div>}
              <div className="flex flex-1 flex-col p-6 sm:p-7">
                <p className="text-xs font-bold uppercase tracking-[.14em] text-[#687386]">{project.category}</p>
                <div className="mt-3 flex items-start justify-between gap-4">
                  <h3 className="text-2xl font-bold leading-tight">{project.title}</h3>
                  {project.flagship && <span className="shrink-0 rounded-full bg-[#d7ff64] px-3 py-1.5 text-xs font-bold text-[#07111f]">Flagship</span>}
                </div>
                <p className="mt-3 text-sm leading-6 text-[#687386]">{project.description}</p>
                <p className="mt-5 text-xs font-bold uppercase tracking-[.12em] text-[#48adb9]">Problem solved</p>
                <p className="mt-1 text-sm leading-6 text-[#687386]">{project.problem}</p>
                <div className="mt-5 flex min-h-14 flex-wrap content-start gap-2">
                  {project.technologies.map((technology) => (
                    <span key={technology} className="h-fit rounded-full border border-[var(--line)] px-3 py-1.5 text-xs font-bold">{technology}</span>
                  ))}
                </div>
                <div className="mt-auto pt-6 flex flex-wrap gap-3">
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
