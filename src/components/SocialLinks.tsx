import { FaGithub, FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa";

const socialLinks = [
  {
    label: "Instagram",
    href: "https://instagram.com/_by.manu.perspective",
    icon: <FaInstagram size={20} aria-hidden="true" />,
    color: "text-[#e1306c] hover:bg-[#c13584] hover:text-white",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/aligula-emmanuel-12tm/",
    icon: <FaLinkedin size={20} aria-hidden="true" />,
    color: "text-[#0a66c2] hover:bg-[#0a66c2] hover:text-white",
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/254790197316",
    icon: <FaWhatsapp size={20} aria-hidden="true" />,
    color: "text-[#25d366] hover:bg-[#25d366] hover:text-white",
  },
  {
    label: "GitHub",
    href: "https://github.com/aligulaemmanuel-sketch",
    icon: <FaGithub size={20} aria-hidden="true" />,
    color: "text-white hover:bg-[#333] hover:text-white",
  },
];

export default function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {socialLinks.map(({ label, href, icon, color }) => (
        <a
          key={label}
          aria-label={label}
          title={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`grid size-11 place-items-center rounded-full border border-white/25 bg-white/10 transition hover:-translate-y-1 ${color}`}
        >
          {icon}
        </a>
      ))}
    </div>
  );
}
