import Navbar from "@/components/Navbar";
import Services from "@/components/Services";
import ServiceFaq from "@/components/ServiceFaq";
import Footer from "@/components/Footer";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Web Development and Cloud Services",
  description:
    "Explore web development, business applications and cloud engineering services for organizations in Kenya.",
  path: "/services",
});

export default function Page() {
  return <main><Navbar /><div className="pt-20"><Services /><ServiceFaq /></div><Footer /></main>;
}
