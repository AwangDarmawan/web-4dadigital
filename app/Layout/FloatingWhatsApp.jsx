import { FaWhatsapp } from "react-icons/fa";

export default function FloatingWhatsApp() {
  const phoneNumber = "6283125307355";

  const message = encodeURIComponent(
    "Halo 4DA Digital, saya ingin memesan undangan digital."
  );

  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Pesan undangan digital melalui WhatsApp"
      title="Pesan Sekarang"
      className="
        group fixed bottom-5 right-4 z-50
        flex h-12 w-12 items-center justify-center
        rounded-full
        bg-[#25D366] text-white
        shadow-lg shadow-green-900/20
        transition-all duration-300 ease-out
        hover:scale-110 hover:bg-[#20BD5A]
        hover:shadow-xl hover:shadow-green-900/30
        active:scale-95
        sm:bottom-6 sm:right-6
        sm:h-14 sm:w-14
      "
    >
      <FaWhatsapp
        size={27}
        aria-hidden="true"
        className="transition-transform duration-300 group-hover:rotate-12 sm:text-3xl"
      />

      <span
        className="
          pointer-events-none absolute right-full mr-3
          translate-x-2 whitespace-nowrap rounded-lg
          bg-[#17130B] px-3 py-2
          text-xs font-semibold text-white
          opacity-0 shadow-lg
          transition-all duration-300
          group-hover:translate-x-0 group-hover:opacity-100
        "
      >
        Pesan Sekarang
      </span>
    </a>
  );
}