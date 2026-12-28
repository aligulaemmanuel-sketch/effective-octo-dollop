import Navbar from "@/components/Navbar";
import Pricing from "@/components/Pricing";
import Footer from "@/components/Footer";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Web Development Pricing",
  description:
    "Review web development and digital project pricing options for businesses and organizations.",
  path: "/pricing",
});

export default function Page() {
  return <main><Navbar /><div className="pt-20"><Pricing /></div><Footer /></main>;
}
