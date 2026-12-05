import Reveal from "@/components/Reveal";

const milestones = [
  { step: "01", title: "Creative foundation", text: "Built practical skills in sound, photography, videography and editing, developing a strong eye for presentation." },
  { step: "02", title: "Software development", text: "Developed responsive websites and interactive applications using HTML, CSS, JavaScript, React and Next.js." },
  { step: "03", title: "Backend and data", text: "Expanded into Python, Flask, SQL, PostgreSQL, APIs and database-backed application logic." },
  { step: "04", title: "AWS cloud", text: "Earned the AWS Certified Cloud Practitioner credential and added cloud deployment and architecture fundamentals." },
];

export default function CareerTimeline() {
  return (
    <section className="theme-section-muted py-24">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-xs font-bold uppercase tracking-[.18em] text-[#687386]">Journey / Career timeline</p>
        <h2 className="mt-3 max-w-3xl text-5xl font-bold tracking-tight">From visual craft to <span className="text-[#48adb9]">digital systems.</span></h2>
        <div className="mt-12 grid gap-4 md:grid-cols-4">
          {milestones.map((milestone, index) => (
            <Reveal key={milestone.step} delay={index * 0.07} className="glass-card elevation-2 rounded-[22px] p-6">
              <p className="text-xs font-bold text-[#48adb9]">{milestone.step}</p>
              <h3 className="mt-5 text-xl font-bold">{milestone.title}</h3>
              <p className="mt-4 text-sm leading-7 text-[#687386]">{milestone.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
