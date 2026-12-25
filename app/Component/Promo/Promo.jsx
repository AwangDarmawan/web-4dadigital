
import { Sparkles, Clock3 } from "lucide-react";
import TimerPromo from "./TimerPromo";
import { DISCOUNT } from "../Tema/DataTema";

const PROMO_END_DATE = "2027-12-22T23:59:59+07:00";

const WHATSAPP_URL =
  "https://wa.me/6283125307355?text=Halo%20saya%20ingin%20memesan%20undangan%20digital";

export default function Promo() {
  return (
    <section
      id="promo"
      aria-labelledby="promo-title"
      className="
        relative isolate w-full
        overflow-hidden
        px-4 py-12
        sm:px-6 sm:py-16
        lg:px-8 lg:py-20
      "
    >
      <div
        className="
          relative mx-auto
          w-full max-w-6xl
          overflow-hidden
          rounded-3xl
          border border-[#D6B75A]/30
          bg-white/80
          shadow-[0_0_50px_rgba(229,199,107,0.15)]
          backdrop-blur-xl
          sm:rounded-4xl
        "
      >
        {/* Decorative Background */}
        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute -right-20 -top-24
            size-64
            rounded-full
            bg-[#E5C76B]/20
            blur-[80px]
            sm:size-80
            sm:blur-[100px]
          "
        />

        <div
          className="
            relative z-10
            px-4 py-10
            sm:px-8 sm:py-12
            md:px-12 md:py-14
            lg:px-16 lg:py-16
          "
        >
          {/* Promo Header */}
          <header className="text-center">

            <div className="flex justify-center">
              <span
                className="
                  inline-flex items-center
                  gap-2 rounded-full
                  border border-[#D6B75A]/40
                  bg-[#E5C76B]/10
                  px-4 py-2
                  text-xs font-semibold
                  text-[#8B6B2E]
                  sm:text-sm
                "
              >
                <Sparkles
                  size={16}
                  aria-hidden="true"
                  className="shrink-0"
                />
                Promo Terbatas
              </span>
            </div>

            <h2
              id="promo-title"
              className="
                mt-6
                bg-linear-to-b
                from-[#E5C76B]
                via-[#C9A227]
                to-[#8B6B2E]
                bg-clip-text
                text-3xl
                font-black
                text-transparent
                drop-shadow-[0_0_30px_rgba(201,162,39,0.25)]
                sm:text-4xl
                md:text-5xl
                lg:text-6xl
                font-poppins
              "
            >
              Diskon -{DISCOUNT}%
            </h2>

            <p
              className="
                mx-auto mt-4
                max-w-2xl
                text-sm font-medium
                leading-relaxed
                text-[#7A6850]
                sm:text-base
                md:text-lg
                font-poppins
              "
            >
              Dapatkan promo spesial pembuatan
              undangan digital premium dengan
              desain elegan dan fitur lengkap.
            </p>

          </header>

          {/* Countdown */}
          <TimerPromo targetDate={PROMO_END_DATE} />

          {/* Call To Action */}
          <div className="mt-8 flex justify-center sm:mt-10">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pesan undangan digital melalui WhatsApp"
              className="
                inline-flex
                min-h-12
                w-full max-w-xs
                items-center justify-center
                rounded-xl
                bg-linear-to-r
                from-[#8B6B2E]
                via-[#C9A227]
                to-[#8B6B2E]
                px-6 py-3
                text-sm font-semibold
                text-white
                shadow-[0_0_30px_rgba(229,199,107,0.35)]
                transition-all duration-300
                hover:-translate-y-1
                hover:shadow-[0_0_40px_rgba(229,199,107,0.5)]
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-[#C9A227]
                sm:w-auto
                sm:px-8 sm:py-4
                sm:text-base
                font-space
              "
            >
              Pesan Sekarang
            </a>
          </div>

          {/* Promo Deadline */}
          <footer
            className="
              mt-5 flex flex-wrap
              items-center justify-center
              gap-2 text-center
              text-xs text-[#8B6B2E]
              sm:text-sm
            "
          >
            <Clock3
              size={16}
              aria-hidden="true"
              className="shrink-0"
            />

            <p>
              Promo berakhir{" "}
              <time dateTime={PROMO_END_DATE}>
                22 Desember 2027
              </time>
            </p>
          </footer>

        </div>
      </div>
    </section>
  );
}
