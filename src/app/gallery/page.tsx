import Navbar from "@/components/Navbar";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";
import { createPageMetadata } from "@/lib/seo";

export const metadata = createPageMetadata({
  title: "Photography and Visual Storytelling Gallery",
  description:
    "Explore photography and visual storytelling by Emmanuel Asuva, alongside software and cloud engineering work.",
  path: "/gallery",
});

export default function Page() {
  return (
    <main>
      <Navbar />
      <div className="pt-20"><Gallery /></div>
      <Footer />
    </main>
  );
}
