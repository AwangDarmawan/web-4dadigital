
import Image from "next/image";
import { FaPaperPlane, FaWhatsapp } from "react-icons/fa";

const WHATSAPP_NUMBER = "6283125307355";

const formatRupiah = (value) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(value);
};

export default function ThemaSection({ theme, discount }) {
  const promoPrice = Math.round(
    theme.price * (1 - discount / 100)
  );

  const whatsappMessage = encodeURIComponent(
    `Halo, saya tertarik memesan undangan digital dengan tema ${theme.title}. Saya ingin bertanya lebih lanjut mengenai tema ini. Berikut link demonya: ${theme.demo}`
  );

  const whatsappUrl =
    `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;

  return (
    <li className="min-w-0 h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#D6B75A]/30 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">

        {/* GAMBAR */}
        <div className="relative aspect-[4/5] overflow-hidden bg-[#F8F5ED]">
          <Image
            src={theme.image}
            alt={`Contoh desain undangan digital ${theme.title}`}
            fill
            sizes="(max-width: 639px) 50vw, (max-width: 1023px) 33vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />

          <span className="absolute left-2 top-2 rounded-full bg-red-100 px-2 py-1 text-[10px] font-bold text-red-600 sm:left-3 sm:top-3 sm:text-xs">
            Diskon {discount}%
          </span>
        </div>

        {/* INFORMASI */}
        <div className="flex flex-1 flex-col p-3 sm:p-4 md:p-5">

          <h3 className="min-h-9 text-xs font-bold leading-relaxed text-[#5B5347] sm:text-sm md:text-base">
            {theme.title}
          </h3>

          {/* HARGA */}
          <div className="mt-2">
            <p className="text-[10px] text-gray-400 line-through sm:text-xs">
              {formatRupiah(theme.price)}
            </p>

            <p className="mt-1 text-sm font-black text-[#C9A227] sm:text-lg md:text-xl lg:text-2xl">
              {formatRupiah(promoPrice)}
            </p>
          </div>

          {/* TOMBOL */}
          <div className="mt-auto flex flex-col gap-2 pt-4">

                  <a
          href={theme.demo}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Lihat demo tema ${theme.title}`}
          className="
            flex min-h-10 w-full items-center justify-center gap-2
            rounded-lg
            bg-linear-to-r from-[#E5C76B] via-[#C9A227] to-[#8B6B2E]
            px-2 py-2 text-xs font-semibold text-white
            transition-all duration-300 ease-out
            hover:scale-[1.03] hover:brightness-110 hover:shadow-lg
            active:scale-[0.97]
            sm:min-h-11 sm:text-sm
          "
        >
          <FaPaperPlane aria-hidden="true" />
          Lihat Contoh
        </a>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Pesan tema ${theme.title} melalui WhatsApp`}
          className="
            flex min-h-10 w-full items-center justify-center gap-2
            rounded-lg
            bg-linear-to-r from-[#25D366] via-[#20BD5A] to-[#128C7E]
            px-2 py-2 text-xs font-semibold text-white
            transition-all duration-300 ease-out
            hover:scale-[1.03] hover:brightness-110 hover:shadow-lg
            active:scale-[0.97]
            sm:min-h-11 sm:text-sm
          "
        >
          <FaWhatsapp size={16} aria-hidden="true" />
          Pesan
        </a>

          </div>
        </div>
      </article>
    </li>
  );
}
