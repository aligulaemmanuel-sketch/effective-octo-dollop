import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Developer Articles and Guides",
  description:
    "Practical articles on choosing a website stack, planning cloud deployments and documenting software projects.",
  path: "/blog",
});

const articles = [
  { title: "How to choose a website stack", summary: "A practical framework for choosing frontend, backend and hosting based on the actual business need." },
  { title: "Planning a cloud deployment", summary: "The questions to resolve before deploying a website or application on AWS or another cloud platform." },
  { title: "Turning a project into a case study", summary: "How to document the problem, solution, technology and personal contribution without exaggerating results." },
];

export default function BlogPage() {
  return (
    <main className="theme-shell min-h-screen">
      <Navbar />
      <section className="theme-section py-32">
        <div className="mx-auto max-w-6xl px-5">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-[#687386]">Developer knowledge hub</p>
          <h1 className="mt-3 max-w-3xl text-5xl font-bold">Lessons from building <span className="text-[#48adb9]">digital products.</span></h1>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {articles.map((article) => (
              <article key={article.title} className="glass-card elevation-2 rounded-[22px] p-7">
                <p className="text-xs font-bold uppercase text-[#48adb9]">Technical article</p>
                <h2 className="mt-4 text-2xl font-bold">{article.title}</h2>
                <p className="mt-4 leading-7 text-[#687386]">{article.summary}</p>
              </article>
            ))}
          </div>
          <Link href="/#contact" className="mt-8 inline-block rounded-full bg-[#65dbea] px-6 py-4 font-bold text-[#07111f]">Discuss a project</Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}
