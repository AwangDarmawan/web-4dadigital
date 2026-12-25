
import { MessageCircle } from "lucide-react";
import { FaInstagram } from "react-icons/fa";

const socials = [
  {
    name: "WhatsApp",
    icon: MessageCircle,
    link: "https://wa.me/6283125307355?text=Halo%20saya%20ingin%20bertanya%20mengenai%20tema%20undangan.",
  },
  {
    name: "Instagram",
    icon: FaInstagram,
    link: "https://www.instagram.com/awng_drmwn/",
  },
];

export default function SocialLinks() {
  return (
    <nav aria-label="Media sosial 4daDigital" className="mt-2">
      <ul className="flex items-center gap-4">
        {socials.map(({ name, icon: Icon, link }) => (
          <li key={name}>
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Kunjungi ${name} 4daDigital`}
              title={name}
              className="
                flex h-11 w-11
                items-center justify-center
                rounded-xl
                border border-[#8B6B2E]/50
                bg-white/5
                text-[#8B6B2E]
                transition-colors duration-200
                hover:border-[#C9A227]
                hover:bg-[#C9A227]/10
                hover:text-[#C9A227]
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[#C9A227]
              "
            >
              <Icon size={20} strokeWidth={2} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
