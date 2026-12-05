import Reveal from "@/components/Reveal";

const areas = [
  ["AWS foundations", "Account setup, IAM concepts, cloud billing and AWS Certified Cloud Practitioner knowledge."],
  ["Deployment", "Deploy responsive websites and full-stack applications with appropriate cloud or static hosting workflows."],
  ["Storage and backup", "Cloud storage setup, backup planning and cost-conscious resource configuration."],
  ["Monitoring", "Design monitoring and alert concepts for application health, availability and operational visibility."],
];

export default function CloudEngineering() {
  return (
    <section className="theme-dark-section py-24">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-[#65dbea]">AWS / Cloud engineering</p>
        <h2 className="mt-3 max-w-4xl text-5xl font-bold leading-[1.02]">Cloud support grounded in <span className="text-[#65dbea]">practical delivery.</span></h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {areas.map(([title, text], index) => (
            <Reveal key={title} delay={index * 0.06} className="glass-card elevation-2 rounded-[22px] p-7">
              <p className="text-xs font-bold text-[#65dbea]">0{index + 1}</p>
              <h3 className="mt-4 text-2xl font-bold">{title}</h3>
              <p className="mt-4 leading-7 text-[#9dafbb]">{text}</p>
            </Reveal>
          ))}
        </div>
        <div className="mt-6 rounded-[22px] border border-white/10 bg-white/[.03] p-6 text-sm leading-7 text-[#b6c8d0]">
          <strong className="text-[#d7ff64]">Status clarity:</strong> AWS services and cloud support described here reflect current service experience and practical learning scope. Architecture diagrams and AWS-specific implementation demonstrations should be published only after the underlying projects are tested.
        </div>
      </div>
    </section>
  );
}
