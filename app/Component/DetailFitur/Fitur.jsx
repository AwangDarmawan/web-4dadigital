import Image from "next/image";
import KeyFeatures from "./KeyFeature";

export default function Fitur() {
  return (
    <section
      id="detail"
      aria-labelledby="fitur-title"
      className="relative flex min-h-screen items-center py-16 sm:py-20"
    >
      <div className="container mx-auto w-full max-w-7xl px-5 lg:px-10">
        {/* SECTION HEADER */}
        <header className="mb-10 text-center sm:mb-12">
          <h2
            id="fitur-title"
            className="
              bg-linear-to-b
              from-[#E5C76B]
              via-[#C9A227]
              to-[#8B6B2E]
              bg-clip-text
              text-3xl
              font-black
              text-transparent
              drop-shadow-[0_0_25px_rgba(201,162,39,0.25)]
              sm:text-4xl
              md:text-5xl
              font-poppins
            "
          >
            Detail Fitur
          </h2>

          <p
            data-aos="fade-down-right"
            className="
              mx-auto
              mt-3
              max-w-2xl
              text-sm
              font-semibold
              leading-relaxed
              text-[#7A6850]
              sm:text-base
              md:text-lg
              font-poppins
            "
          >
            Fitur lengkap untuk membuat momen spesial Anda lebih berkesan.
          </p>
        </header>

        {/* MAIN CONTENT */}
        <div
          className="
            mt-8
            grid
            grid-cols-1
            items-center
            gap-10
            sm:gap-12
            lg:grid-cols-2
            lg:gap-8
            xl:gap-14
          "
        >
          {/* FEATURE CONTENT */}
          <article
            className="
              order-2
              min-w-0
              lg:order-1
            "
          >
            <span
              data-aos="fade-down-right"
              className="
                inline-flex
                items-center
                gap-2
                rounded-full
                border
                border-[#C9A227]/30
                bg-[#E5C76B]/10
                px-4
                py-2
                text-xs
                font-semibold
                text-[#55471e]
                shadow-[0_0_30px_rgba(229,199,107,0.25)]
                transition-transform
                duration-300
                hover:scale-105
                sm:text-sm
                font-space
              "
            >
              ✨ Fitur 4daDigital
            </span>

            <div className="mt-5">
              <KeyFeatures />
            </div>
          </article>

          {/* FEATURE IMAGE */}
          <figure
            data-aos="fade-down-left"
            className="
              order-1
              flex
              min-w-0
              justify-center
              lg:order-2
            "
          >
            <div className="relative flex w-full justify-center">
              {/* DECORATIVE GLOW */}
              <div
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute
                  inset-10
                  rounded-full
                  bg-[#E5C76B]/15
                  blur-3xl
                "
              />

              <Image
                src="/Img/adats1.webp"
                alt="Ilustrasi desain undangan digital 4daDigital"
                width={600}
                height={700}
                sizes="
                  (max-width: 639px) 75vw,
                  (max-width: 1023px) 55vw,
                  (max-width: 1279px) 40vw,
                  480px
                "
                className="
                  relative
                  h-auto
                  w-[75%]
                  max-w-60
                  object-contain
                  drop-shadow-[0_0_45px_rgba(229,199,107,0.50)]
                  transition-transform
                  duration-300
                  hover:scale-105
                  sm:max-w-75
                  md:w-[55%]
                  md:max-w-95
                  lg:w-[85%]
                  xl:w-[90%]
                "
              />
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}