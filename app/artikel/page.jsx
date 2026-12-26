
import Link from "next/link";
import Image from "next/image";
import { artikelData } from "./DataArtikel";

export const metadata = {
  title: "Artikel Undangan Digital Pernikahan & Khitanan",
  description:
    "Baca tips, informasi, dan inspirasi seputar undangan digital pernikahan dan khitanan dari 4DA Digital.",
  alternates: {
    canonical: "/artikel",
  },
};

export default function ArtikelPage() {
  return (
    <main className="min-h-screen bg-white px-4 py-24">
      <section
        id="artikel"
        aria-labelledby="artikel-title"
        className="mx-auto max-w-6xl"
      >
        <header className="mb-12 text-center">
          <span className="text-sm font-semibold text-gray-900 ">
            BLOG 4DA DIGITAL
          </span>

          <h1
            id="artikel-title"
            className="mt-3 text-3xl font-black  text-[#C9A227] sm:text-4xl"
          >
            Artikel & Inspirasi Undangan Digital
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-gray-600">
            Temukan tips, informasi, dan inspirasi untuk
            membuat undangan digital pernikahan dan khitanan
            yang menarik dan berkesan.
          </p>
        </header>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {artikelData.map((artikel) => (
            <article
              key={artikel.slug}
              className="group overflow-hidden rounded-2xl border border-gray-100 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <Link
                href={`/artikel/${artikel.slug}`}
                aria-label={`Baca artikel ${artikel.title}`}
                className="block"
              >
                <div className="relative aspect-16/10 overflow-hidden bg-[#FAF8F2]">
                  <Image
                    src={artikel.image}
                    alt={artikel.imageAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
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

                  <time
                    dateTime={artikel.publishedAt}
                    className="mt-4 block text-xs text-gray-400"
                  >
                    {artikel.publishedAt}
                  </time>

                  <span className="mt-5 inline-flex rounded-full bg-[#A78320] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#C9A227]">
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
