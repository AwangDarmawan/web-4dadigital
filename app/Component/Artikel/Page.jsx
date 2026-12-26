
import Link from "next/link";
import Image from "next/image";
import { artikelData } from "./DataArtikel";

export const metadata = {
  title: "Artikel Undangan Digital",
  description:
    "Temukan berbagai informasi, tips, dan inspirasi seputar undangan digital pernikahan dan khitanan bersama 4DA Digital.",
  alternates: {
    canonical: "/artikel",
  },
};

export default function ArtikelPage() {
  return (
    <main className="min-h-screen bg-white px-4 py-24">
      <section  className="mx-auto max-w-6xl">

        <div className="mb-12 text-center">
          <span className="text-sm font-semibold text-[#C9A227]">
            BLOG 4DA DIGITAL
          </span>

          <h1 className="mt-3 text-3xl font-black text-gray-900 sm:text-4xl">
            Artikel & Inspirasi Undangan Digital
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Temukan informasi, tips, dan inspirasi untuk
            membuat undangan digital pernikahan dan khitanan.
          </p>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {artikelData.map((artikel) => (
            <article
              key={artikel.slug}
              className="overflow-hidden rounded-2xl border border-gray-100 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <Link href={`/artikel/${artikel.slug}`}>
                <div className="relative aspect-16/10">
                  <Image
                    src={artikel.image}
                    alt={artikel.title}
                    fill
                    className="object-cover"
                  />
                </div>

                <div className="p-5">
                  <span className="text-xs font-semibold text-[#C9A227]">
                    {artikel.category}
                  </span>

                  <h2 className="mt-2 text-lg font-bold text-gray-900">
                    {artikel.title}
                  </h2>

                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-gray-600">
                    {artikel.description}
                  </p>

                  <span className="mt-5 inline-block text-sm font-bold text-[#A78320]">
                    Baca Selengkapnya →
                  </span>
                </div>
              </Link>
            </article>
          ))}
        </div>

      </section>
    </main>
  );
}
