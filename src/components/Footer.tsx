import Link from "next/link";
import Image from "next/image";
import SocialLinks from "@/components/SocialLinks";

export default function Footer() {
  return (
    <footer id="connect" className="theme-dark-section border-t py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 md:flex-row">
        <Link href="/" className="flex items-center gap-3 font-bold"><Image src="/images/emmanuel-asuva-logo.png" alt="" width={56} height={56} className="size-14 rounded-lg object-contain"/>Emmanuel Asuva</Link>
        <p className="text-sm text-[#7d8c98]">Developer · Visual storyteller · Nairobi, Kenya</p>
        <SocialLinks />
      </div>
    </footer>
  );
}
