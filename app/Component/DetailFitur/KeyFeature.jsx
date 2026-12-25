
import { CheckCircle2 } from "lucide-react";

const features = [
  "Desain Elegan & Premium",
  "Responsive Semua Device",
  "Hitung Mundur Acara",
  "Galeri Foto & Video",
  "Love Story Timeline",
  "Google Maps Lokasi",
  "Konfirmasi Kehadiran",
  "Musik Latar Otomatis",
  "Intro Tampilan Awal",
  "Custom Tamu Unlimited",
];

export default function KeyFeatures() {
  return (
    <section
      id="fitur"
      aria-labelledby="features-title"
      className="relative w-full overflow-hidden py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <header className="mb-8 text-center sm:mb-10 lg:mb-12">
          <h2
            id="features-title"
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
            Fitur Unggulan
          </h2>

          <p className="
            mx-auto
            mt-3
            max-w-2xl
            text-sm
            leading-relaxed
            text-[#7A6850]
            sm:text-base
            md:text-lg
            font-poppins
          ">
            Nikmati berbagai fitur unggulan untuk membuat
            undangan digital lebih elegan, modern, dan berkesan.
          </p>
        </header>

        {/* Features List */}
        <ul
          className="
            grid
            grid-cols-1
            gap-3
            sm:grid-cols-2
            sm:gap-4
            lg:grid-cols-2
            lg:gap-5
          "
        >
          {features.map((item, ) => (
            <li
              key={item}
              className="
                group
                relative
                isolate
                overflow-hidden
                rounded-xl
                border
                border-[#D6B75A]/40
                bg-white/80
                p-4
                shadow-[0_0_20px_rgba(229,199,107,0.10)]
                backdrop-blur-xl
                transition-all
                duration-300
                hover:-translate-y-1
                hover:border-[#E5C76B]
                hover:shadow-[0_0_35px_rgba(229,199,107,0.25)]
                sm:rounded-2xl
                sm:p-5
                md:p-6
              "
            >
              {/* Top Gradient Border */}
              <span
                aria-hidden="true"
                className="
                  absolute
                  inset-x-0
                  top-0
                  h-0.75
                  bg-linear-to-r
                  from-[#8B6B2E]
                  via-[#C9A227]
                  to-[#E5C76B]
                "
              />

              {/* Gold Glow */}
              <span
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute
                  -right-10
                  -top-10
                  -z-10
                  size-24
                  rounded-full
                  bg-[#E5C76B]/20
                  blur-2xl
                  transition-opacity
                  duration-300
                  group-hover:bg-[#E5C76B]/30
                "
              />

              {/* Feature Content */}
              <div className="flex items-center gap-3">
                <CheckCircle2
                  size={22}
                  strokeWidth={2}
                  aria-hidden="true"
                  className="
                    shrink-0
                    text-[#C9A227]
                    sm:size-6
                  "
                />

                <span className="
                  min-w-0
                  wrap-break-word
                  text-sm
                  leading-relaxed
                  text-[#7A6850]
                  sm:text-base
                  md:text-lg
                  font-space
                ">
                  {item}
                </span>
              </div>
            </li>
          ))}
        </ul>

      </div>
    </section>
  );
}
