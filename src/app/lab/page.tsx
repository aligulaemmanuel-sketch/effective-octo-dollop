import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DigitalLab from "@/components/DigitalLab";
import InteractiveTerminal from "@/components/InteractiveTerminal";
import ArchitectureChangelog from "@/components/ArchitectureChangelog";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Developer Lab and Technical Demonstrations",
  description:
    "Explore interactive software demos, architecture notes and technical experiments by Emmanuel Asuva.",
  path: "/lab",
});

export default function LabPage() {
  return (
    <main className="theme-shell min-h-screen">
      <Navbar />
      <div className="pt-20">
        <section className="theme-section py-20">
          <div className="mx-auto max-w-6xl px-5">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-[#687386]">Developer laboratory</p>
            <h1 className="mt-3 max-w-4xl text-5xl font-bold">Deep technical demonstrations <span className="text-[#48adb9]">off the homepage.</span></h1>
          </div>
        </section>
        <DigitalLab />
        <ArchitectureChangelog />
        <InteractiveTerminal />
      </div>
      <Footer />
    </main>
  );
}
