import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Pricing from "@/components/Pricing";
import Skills from "@/components/Skills";
import QuotationEstimator from "@/components/QuotationEstimator";
import CommandPalette from "@/components/CommandPalette";
import AudiencePaths from "@/components/AudiencePaths";
import CloudEngineering from "@/components/CloudEngineering";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="theme-shell min-h-screen">
      <Navbar /><CommandPalette /><Hero /><AudiencePaths /><About /><Skills /><Services /><CloudEngineering /><Projects /><Pricing /><QuotationEstimator /><ContactForm /><Footer />
    </main>
  );
}
