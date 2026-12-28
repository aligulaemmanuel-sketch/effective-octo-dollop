import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Software Projects and Case Studies",
  description:
    "Browse software projects by Emmanuel Asuva, including web applications, cloud systems and product case studies.",
  path: "/projects",
});

export default function Page() {
  return <main><Navbar /><div className="pt-20"><Projects /></div><Footer /></main>;
}
