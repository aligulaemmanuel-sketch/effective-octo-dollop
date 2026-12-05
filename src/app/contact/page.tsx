import Navbar from "@/components/Navbar";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export default function Page() {
  return <main><Navbar /><div className="pt-20"><ContactForm /></div><Footer /></main>;
}
