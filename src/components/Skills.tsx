import Reveal from "@/components/Reveal";
import { skillGroups } from "@/data/skills";

export default function Skills() {
  return (
    <section id="skills" className="theme-section py-24">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-[#687386]">02 / Technical skills</p>
        <h2 className="mt-3 max-w-3xl text-5xl font-bold leading-[1.02] tracking-tight">Built across the <span className="text-[#48adb9]">full product stack.</span></h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {skillGroups.map((group, index) => (
            <Reveal key={group.name} delay={index * 0.06} className="glass-card elevation-2 rounded-[22px] p-6">
              <p className="text-xs font-bold uppercase tracking-[.16em] text-[#48adb9]">{group.name}</p>
              <ul className="mt-5 space-y-3">
                {group.skills.map((skill) => (
                  <li key={skill} className="flex items-center gap-3 text-sm font-bold">
                    <span className="size-1.5 rounded-full bg-[#65dbea]" />
                    {skill}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
