
import Hero from "./Component/Pertama/Hero";
import Fitur from "./Component/DetailFitur/Fitur";
import Promo from "./Component/Promo/Promo";
import ThemeGallery from "./Component/Tema/ThemeGallery";
import {
  Thema,
  DISCOUNT,
  CATEGORIES,
} from "./Component/Tema/DataTema";
import CustomerSection from "./Component/Customer/CustomerSection";
import StepSection from "./Component/Step/StepSection"
import Footer from "./Layout/Footer"
import FloatingWhatsApp  from "./Layout/FloatingWhatsApp"

export default function Home() {
  return (
    <main>
      <Hero />

      <Fitur />

      <Promo />
        <CustomerSection />

      {/* KATALOG TEMA UNDANGAN */}
      <section
        id="tema"
        aria-labelledby="tema-heading"
        className="relative py-20"
      >
        <div className="container mx-auto px-4">

          {/* HEADER SEO */}
          <header className="mx-auto max-w-2xl text-center">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#C9A227]">
              Koleksi Undangan Digital
            </p>

            <h1
              id="tema-heading"
               className="
                  mt-5
                  bg-linear-to-t
                  from-[#E5C76B]
                  via-[#C9A227]
                  to-[#8B6B2E]
                  bg-clip-text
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
                  font-poppins
                "
            >
              Pilihan Tema Undangan Digital
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-gray-600 sm:text-base">
              Tersedia berbagai pilihan desain undangan digital
              pernikahan dan khitanan dengan tema modern, adat,
              animasi bergerak, efek tulisan seperti sedang mengetik,
              hingga desain tanpa foto. Anda juga bebas request
              tema atau desain di luar katalog sesuai keinginan.
              Harga menyesuaikan konsep dan tingkat kesulitan desain.
            </p>
          </header>

          {/* FILTER DAN DAFTAR TEMA */}
          <ThemeGallery
            themes={Thema}
            categories={CATEGORIES}
            discount={DISCOUNT}
          />

        </div>
      </section>
      <StepSection/>
      <Footer/>
      <FloatingWhatsApp />
    </main>
  );
}
