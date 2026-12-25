
import Image from "next/image";
import Link from "next/link";
import SocialLinks from "./SocialLink";

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="
        relative
        isolate
        flex
        min-h-[calc(100svh-5rem)]
        scroll-mt-20
        items-center
        overflow-hidden
        px-5
        pb-12
        pt-28
        sm:px-8
        sm:pb-16
        lg:px-10
        lg:py-20
      "
    >
      {/* Background Decoration */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          -right-40
          top-1/4
          -z-10
          h-96
          w-96
          rounded-full
          bg-[#C9A227]/10
          blur-[120px]
        "
      />

      <div className="mx-auto w-full max-w-7xl">
        <div
          className="
            grid
            grid-cols-1
            items-center
            gap-8
            lg:grid-cols-2
            lg:gap-14
          "
        >
          {/* RIGHT IMAGE - Mobile & Tablet: Top */}
          <figure
            className="
              order-1
              flex
              min-w-0
              items-center
              justify-center
              lg:order-2
              lg:justify-end
            "
          >
            
            <Image
            src="/Img/Wedding3.webp"
            alt="Contoh desain undangan digital pernikahan elegan dari 4daDigital"
            width={480}
            height={600}
            preload
            sizes="(max-width: 639px) 240px, (max-width: 767px) 300px, 380px"
            className="
                mt-5
                h-auto
                w-full
                max-w-60
                sm:max-w-75
                md:max-w-95
                lg:max-w-95
                xl:max-w-95
                object-contain
                bg-transparent
                drop-shadow-[0_0_45px_rgba(229,199,107,0.50)]
                transition-transform
                duration-300
                hover:scale-105
            "
            />

          </figure>

          {/* LEFT CONTENT - Mobile & Tablet: Bottom */}
          <div className="order-2 min-w-0 lg:order-1">
            <header>
              {/* Status */}
              <span
                className="
                  inline-flex
                  items-center
                  gap-2
                  rounded-full
                  border
                  border-[#C9A227]/30
                  bg-[#C9A227]/10
                  px-4
                  py-2
                  font-space
                  text-xs
                  font-semibold
                  text-[#806522]
                  shadow-[0_0_30px_rgba(229,199,107,0.20)]
                  sm:text-sm
                "
              >
                <span aria-hidden="true">✨</span>
                4daDigital
              </span>

              {/* Main Heading */}
              <h1
                id="hero-title"
                className="
                  mt-5
                  bg-linear-to-t
                  from-[#E5C76B]
                  via-[#C9A227]
                  to-[#8B6B2E]
                  bg-clip-text
                  font-space
                  text-4xl
                  font-extrabold
                  leading-[1.1]
                  tracking-tight
                  text-transparent
                  drop-shadow-[0_0_25px_rgba(201,162,39,0.20)]
                  sm:text-5xl
                  md:text-6xl
                  lg:text-6xl
                  xl:text-7xl
                "
              >
               Undangan Digital Pernikahan Dan Khitanan
              </h1>

              {/* Subtitle */}
              <h2
                className="
                  mt-5
                  max-w-xl
                  font-space
                  text-lg
                  font-bold
                  leading-snug
                  text-[#7A6850]
                  sm:text-xl
                  md:text-2xl
                "
              >
                 Buat Undangan Digital Elegan, Modern, dan Responsif
              </h2>

              {/* Description */}
              <p
                className="
                  mt-5
                  max-w-xl
                  font-space
                  text-sm
                  font-medium
                  leading-7
                  text-[#7A6850]
                  sm:text-base
                  sm:leading-8
                  md:text-lg
                "
              >
              Wujudkan undangan digital impianmu bersama 4daDigital! 💍
              Tersedia undangan pernikahan dan khitanan dengan desain elegan, modern, dan responsif, mulai Diskon 60% mulai dari Rp50.000 saja!

              Pilih berbagai tema menarik dan bebas request desain, warna, animasi, tulisan bergerak, musik, foto, hingga fitur sesuai keinginanmu. Jumlah tamu tanpa batas, dan undangan bisa langsung dibagikan melalui WhatsApp.

              Proses pengerjaan sekitar 1–7 hari, sesuai tingkat kerumitan desain dan permintaan.

              Desain sesuai keinginan, harga terjangkau, momen istimewa jadi lebih berkesan bersama 4daDigital! ✨
              </p>
            </header>

            {/* Social Media */}
            <nav
              aria-label="Media sosial 4daDigital"
              className="mt-7"
            >
              <SocialLinks />
            </nav>

            {/* CTA */}
            <div className="mt-8">
              <Link
                href="#tema"
                aria-label="Lihat Tema"
                className="
                  inline-flex
                  min-h-12
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  bg-linear-to-r
                  from-[#55471e]
                  via-[#C9A227]
                  to-[#8B6B2E]
                  px-7
                  py-3
                  font-space
                  text-sm
                  font-bold
                  text-white
                  shadow-[0_0_30px_rgba(201,162,39,0.25)]
                  transition-colors
                  duration-200
                  hover:brightness-110
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[#C9A227]
                  sm:text-base
                "
              >
                LIHAT TEMA
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
