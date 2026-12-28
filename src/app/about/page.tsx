import Navbar from "@/components/Navbar";
import About from "@/components/About";
import Footer from "@/components/Footer";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "About",
  description:
    "Meet Emmanuel Asuva, a Kenyan software developer, AWS Cloud Practitioner, photographer and visual storyteller.",
  path: "/about",
});

export default function Page() {
  return <main><Navbar /><div className="pt-20"><About /></div><Footer /></main>;
}
