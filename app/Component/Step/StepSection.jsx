
import Image from "next/image";
import { Eye } from "lucide-react";
import { StepData } from "./StepData";

export default function StepSection() {
  return (
    <section
      id="penggunaan"
      aria-labelledby="penggunaan-title"
      className="bg-[#FFFDF8] py-16 sm:py-20 lg:py-28"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* HEADER */}
        <header className="mx-auto max-w-3xl text-center">

          <span className="
            inline-flex items-center rounded-full
            border border-[#D6B75A]/30
            bg-[#E5C76B]/10 px-4 py-2
            text-xs font-semibold tracking-wide
            text-[#8B6B2E] sm:text-sm
          ">
            Step by Step
          </span>

          <h2
            id="penggunaan-title"
            className="
              mt-5 font-poppins text-3xl font-black
              bg-linear-to-t from-[#E5C76B]
              via-[#C9A227] to-[#8B6B2E]
              bg-clip-text text-transparent
              sm:text-4xl md:text-5xl lg:text-6xl
            "
          >
            Cara Penggunaan Undangan Digital
          </h2>

          <p className="
            mx-auto mt-5 max-w-2xl
            font-poppins text-sm font-medium
            leading-7 text-[#7A6850]
            sm:text-base lg:text-lg
          ">
            Undangan digital mudah dibagikan,
            jumlah tamu tidak terbatas, dan isi
            undangan dapat disesuaikan dengan
            kebutuhan Anda.
          </p>

        </header>

        {/* STEP CARDS */}
        <div className="
          mt-12 grid grid-cols-1 gap-6
          sm:mt-14 sm:grid-cols-2
          xl:grid-cols-4
        ">
          {StepData.map((step) => (
            <article
              key={step.id}
              className="
                group flex h-full flex-col
                overflow-hidden rounded-3xl
                border border-[#D6B75A]/20
                bg-white shadow-sm
                transition-all duration-300
                hover:-translate-y-1
                hover:shadow-xl
                hover:shadow-[#C9A227]/10
              "
            >
              {/* IMAGE */}
              <figure className="
                relative h-56 shrink-0
                overflow-hidden bg-[#F8F3E7]
                sm:h-64
              ">
                <a
                  href={step.img.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Lihat gambar ${step.title}`}
                  className="absolute inset-0"
                >
                  <Image
                    src={step.img}
                    alt={step.alt}
                    fill
                    sizes="
                      (max-width: 639px) 100vw,
                      (max-width: 1279px) 50vw,
                      25vw
                    "
                    className="
                      object-contain p-2
                      transition-transform duration-500
                      group-hover:scale-105
                    "
                  />

                  <span className="
                    absolute bottom-3 left-1/2
                    inline-flex -translate-x-1/2
                    items-center gap-2 rounded-full
                    bg-white/90 px-3 py-2
                    text-xs font-semibold
                    text-[#8B6B2E] shadow-sm
                    transition-all duration-300
                    group-hover:bg-[#C9A227]
                    group-hover:text-white
                  ">
                    <Eye size={14} aria-hidden="true" />
                    Lihat Gambar
                  </span>
                </a>

                {/* NUMBER */}
                <span
                  aria-label={`Langkah ${step.id}`}
                  className="
                    absolute right-4 top-4 z-10
                    flex h-10 w-10 items-center
                    justify-center rounded-full
                    bg-[#C9A227] text-sm
                    font-bold text-white shadow-md
                  "
                >
                  {step.id}
                </span>

                <figcaption className="sr-only">
                  {step.alt}
                </figcaption>
              </figure>

              {/* CONTENT */}
              <div className="flex flex-1 flex-col p-5 sm:p-6">

                <h3 className="
                  font-poppins text-lg font-bold italic
                  bg-linear-to-b from-[#E5C76B]
                  via-[#C9A227] to-[#8B6B2E]
                  bg-clip-text text-transparent
                  sm:text-xl
                ">
                  {step.title}
                </h3>

                <p className="
                  mt-3 font-poppins text-sm
                  font-medium leading-7
                  text-[#7A6850] sm:text-base
                ">
                  {step.description}
                </p>

              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
