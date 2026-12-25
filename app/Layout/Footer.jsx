
import Link from "next/link";
import {
  MapPin,
  ArrowUpRight,
  Heart,
} from "lucide-react";

const ADDRESS =
  "Kp. Halimun RT 003/RW 004, Desa Warudoyong, Kecamatan Cikalongkulon, Kabupaten Cianjur, Jawa Barat, Indonesia";

const MAPS_URL =
  "https://www.google.com/maps/place/6%C2%B042'34.4%22S+107%C2%B014'03.7%22E/@-6.7095448,107.2317825,761m/data=!3m2!1e3!4b1!4m4!3m3!8m2!3d-6.7095448!4d107.2343574";

const MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=-6.7095448,107.2343574&z=16&output=embed";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Detail", href: "#detail" },
  { label: "Promo", href: "#promo" },
  { label: "Customer", href: "#customer" },
  { label: "Tema", href: "#tema" },
  { label: "Penggunaan", href: "#penggunaan" },
];

export default function Footer() {
  return (
    <footer
      className="bg-[#17130B] text-white"
      aria-label="Footer 4DA Digital"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* MAIN FOOTER */}
        <div className="
          grid grid-cols-1 gap-10
          py-14 sm:py-16
          md:grid-cols-2
          lg:grid-cols-3 lg:gap-12
        ">

          {/* BRAND */}
          <div>
            <Link
              href="/"
              aria-label="4DA Digital - Beranda"
              className="inline-block"
            >
              <span className="
                bg-linear-to-r
                from-[#E5C76B]
                via-[#C9A227]
                to-[#8B6B2E]
                bg-clip-text
                text-3xl font-black
                text-transparent
              ">
                4DA DIGITAL
              </span>
            </Link>

            <p className="
              mt-4 max-w-sm
              text-sm leading-7
              text-[#D0C5AE]
              sm:text-base
            ">
              Layanan pembuatan undangan digital
              pernikahan dan khitanan dengan desain
              elegan, modern, responsif, serta dapat
              disesuaikan dengan keinginan Anda.
            </p>

            <p className="
              mt-4 text-sm
              font-medium text-[#C9A227]
            ">
              Wujudkan undangan digital impian Anda.
            </p>
          </div>

          {/* NAVIGATION */}
          <nav aria-label="Navigasi footer">
            <h2 className="
              text-lg font-bold
              text-[#E5C76B]
            ">
              Navigasi
            </h2>

            <ul className="mt-5 space-y-3">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="
                      inline-flex items-center gap-2
                      text-sm text-[#D0C5AE]
                      transition-colors duration-300
                      hover:text-[#E5C76B]
                      sm:text-base
                    "
                  >
                    {item.label}
                    <ArrowUpRight
                      size={14}
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* ADDRESS */}
          <div>
            <h2 className="
              text-lg font-bold
              text-[#E5C76B]
            ">
              Alamat Kami
            </h2>

            <address className="
              mt-5 not-italic
              text-sm leading-7
              text-[#D0C5AE]
              sm:text-base
            ">
              <div className="flex items-start gap-3">
                <MapPin
                  size={20}
                  className="mt-1 shrink-0 text-[#C9A227]"
                  aria-hidden="true"
                />

                <p>{ADDRESS}</p>
              </div>
            </address>

            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Lihat alamat 4DA Digital di Google Maps"
              className="
                mt-5 inline-flex items-center gap-2
                rounded-lg
                bg-linear-to-r
                from-[#E5C76B]
                via-[#C9A227]
                to-[#8B6B2E]
                px-4 py-3
                text-sm font-bold text-white
                transition-all duration-300
                hover:scale-[1.03]
                hover:brightness-110
                hover:shadow-lg
                active:scale-95
              "
            >
              <MapPin size={16} aria-hidden="true" />
              Lihat Google Maps
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>

        </div>

        {/* GOOGLE MAPS */}
        <section
          aria-labelledby="footer-location-title"
          className="pb-10"
        >
          <h2
            id="footer-location-title"
            className="
              mb-4 text-lg font-bold
              text-[#E5C76B]
            "
          >
            Lokasi 4DA Digital
          </h2>

          <div className="
            overflow-hidden rounded-2xl
            border border-[#D6B75A]/20
            bg-[#211B10]
          ">
            <iframe
              src={MAPS_EMBED_URL}
              title="Peta lokasi 4DA Digital di Kp. Halimun, Desa Warudoyong, Cikalongkulon, Cianjur"
              width="100%"
              height="280"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="
                block h-64 w-full
                sm:h-72 lg:h-80
              "
            />
          </div>
        </section>

        {/* COPYRIGHT */}
        <div className="
          flex flex-col items-center
          justify-between gap-4
          border-t border-white/10
          py-6 text-center
          sm:flex-row sm:text-left
        ">
          <p className="
            text-xs leading-6
            text-[#B8AD98]
            sm:text-sm
          ">
             4DA Digital.
            All Rights Reserved.
          </p>

          <p className="
            flex items-center gap-1
            text-xs text-[#B8AD98]
            sm:text-sm
          ">
            Dibuat dengan
            <Heart
              size={14}
              className="fill-[#C9A227] text-[#C9A227]"
              aria-label="cinta"
            />
            oleh 4DA Digital
          </p>
        </div>

      </div>
    </footer>
  );
}
