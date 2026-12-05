import Navbar from "@/components/Navbar";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";

export default function Page() {
  return (
    <main>
      <Navbar />
      <div className="pt-20"><Gallery /></div>
      <Footer />
    </main>
  );
}
