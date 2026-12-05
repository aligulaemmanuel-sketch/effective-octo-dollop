import Reveal from "@/components/Reveal";

const approaches = [
  { label: "01 / Understand", title: "Start with the real problem", text: "Clarify the user, desired outcome, constraints and existing process before choosing a framework or database." },
  { label: "02 / Design", title: "Keep the system understandable", text: "Define the data flow, page structure and integration points, then choose the smallest reliable solution." },
  { label: "03 / Build", title: "Deliver in visible increments", text: "Create responsive interfaces and working backend logic, with clear states for loading, success and errors." },
  { label: "04 / Validate", title: "Test, document and improve", text: "Check responsive behavior and real user journeys, verify links and forms, then document deployment and handover." },
];

export default function ProblemSolving() {
  return (
    <section className="theme-dark-section py-24">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-[#65dbea]">How I solve problems</p>
        <h2 className="mt-3 max-w-3xl text-5xl font-bold tracking-tight">A clear process for <span className="text-[#65dbea]">technical decisions.</span></h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {approaches.map((item, index) => (
            <Reveal key={item.label} delay={index * 0.06} className="glass-card elevation-2 rounded-[22px] p-7">
              <p className="text-xs font-bold uppercase tracking-[.16em] text-[#65dbea]">{item.label}</p>
              <h3 className="mt-4 text-2xl font-bold">{item.title}</h3>
              <p className="mt-4 leading-7 text-[#9dafbb]">{item.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
