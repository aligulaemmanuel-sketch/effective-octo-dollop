import Navbar from "@/components/Navbar";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Contact Emmanuel Asuva",
  description:
    "Contact Emmanuel Asuva about web development, cloud engineering, business applications and creative projects.",
  path: "/contact",
});

export default function Page() {
  return <main><Navbar /><div className="pt-20"><ContactForm /></div><Footer /></main>;
}
