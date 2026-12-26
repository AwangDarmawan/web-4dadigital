
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { artikelData } from "../DataArtikel";

const domain = "https://4dadigital.web.id";

// SSG: Generate semua halaman artikel saat build
export function generateStaticParams() {
  return artikelData.map((artikel) => ({
    slug: artikel.slug,
  }));
}

// Metadata SEO setiap artikel
export async function generateMetadata({ params }) {
  const { slug } = await params;

  const artikel = artikelData.find(
    (item) => item.slug === slug
  );

  if (!artikel) return {};

  return {
    title: artikel.title,
    description: artikel.description,

    alternates: {
      canonical: `${domain}/artikel/${artikel.slug}`,
    },

    openGraph: {
      title: artikel.title,
      description: artikel.description,
      url: `${domain}/artikel/${artikel.slug}`,
      siteName: "4DA Digital",
      locale: "id_ID",
      type: "article",
      publishedTime: artikel.publishedAt,
      images: [
        {
          url: `${domain}${artikel.image}`,
          alt: artikel.imageAlt,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title: artikel.title,
      description: artikel.description,
      images: [`${domain}${artikel.image}`],
    },
  };
}

export default async function DetailArtikel({ params }) {
  const { slug } = await params;

  const artikel = artikelData.find(
    (item) => item.slug === slug
  );

  if (!artikel) notFound();

  // Structured Data: Article
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: artikel.title,
    description: artikel.description,
    image: `${domain}${artikel.image}`,
    datePublished: artikel.publishedAt,
    dateModified: artikel.publishedAt,
    inLanguage: "id-ID",

    author: {
      "@type": "Organization",
      name: "4DA Digital",
      url: domain,
    },

    publisher: {
      "@type": "Organization",
      name: "4DA Digital",
      url: domain,
    },

    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${domain}/artikel/${artikel.slug}`,
    },

    articleSection: artikel.category,
  };

  // Structured Data: Breadcrumb
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: domain,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Artikel",
        item: `${domain}/artikel`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: artikel.title,
        item: `${domain}/artikel/${artikel.slug}`,
      },
    ],
  };

  return (
    <main className="min-h-screen bg-white px-4 py-24">
      <article className="mx-auto max-w-3xl">

        {/* Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([
              jsonLd,
              breadcrumbJsonLd,
            ]).replace(/</g, "\\u003c"),
          }}
        />

        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 text-sm text-gray-500"
        >
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link href="/" className="hover:text-[#C9A227]">
                Home
              </Link>
            </li>

            <li aria-hidden="true">/</li>

            <li>
              <Link
                href="/artikel"
                className="hover:text-[#C9A227]"
              >
                Artikel
              </Link>
            </li>

            <li aria-hidden="true">/</li>

            <li
              aria-current="page"
              className="text-gray-800"
            >
              {artikel.category}
            </li>
          </ol>
        </nav>

        {/* Article Header */}
        <header>
          <span className="text-sm font-bold text-gray-900 ">
            {artikel.category}
          </span>

          <h1 className="mt-3 text-3xl font-black leading-tight text-[#C9A227]  sm:text-4xl">
            {artikel.title}
          </h1>

          <p className="mt-5 leading-relaxed text-gray-600">
            {artikel.description}
          </p>

          <time
            dateTime={artikel.publishedAt}
            className="mt-5 block text-xs text-gray-400"
          >
            Dipublikasikan: {artikel.publishedAt}
          </time>
        </header>

        {/* Featured Image */}
        <figure className="relative mt-8 aspect-video overflow-hidden rounded-2xl bg-[#FAF8F2]">
          <Image
            src={artikel.image}
            alt={artikel.imageAlt}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 768px"
            className="object-cover"
          />

          <figcaption className="sr-only">
            {artikel.imageAlt}
          </figcaption>
        </figure>

        {/* Article Content */}
        <section
          aria-label="Isi artikel"
          className="mt-10 space-y-6"
        >
          {artikel.content.map((item, index) => (
            item.type === "heading" ? (
              <h2
                key={index}
                className="pt-3 text-xl font-bold leading-snug text-gray-900 sm:text-2xl"
              >
                {item.text}
              </h2>
            ) : (
              <p
                key={index}
                className="text-base leading-8 text-gray-600"
              >
                {item.text}
              </p>
            )
          ))}
        </section>

        {/* CTA */}
        <footer className="mt-12 rounded-2xl bg-[#FAF7EF] p-6 sm:p-8">
          <h2 className="text-xl font-bold text-gray-900">
            Ingin Membuat Undangan Digital?
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-gray-600">
            Temukan berbagai pilihan tema undangan
            pernikahan dan khitanan dari 4DA Digital.
            Bebas request desain mulai Rp50.000.
          </p>

          <Link
            href="/#tema"
            className="mt-5 inline-flex rounded-full bg-[#C9A227] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#A78320]"
          >
            Lihat Tema Undangan →
          </Link>
        </footer>

        <nav aria-label="Navigasi artikel">
          <Link
            href="/artikel"
            className="mt-10 inline-block text-sm font-bold text-[#A78320] hover:text-[#C9A227]"
          >
            ← Kembali ke Artikel
          </Link>
        </nav>

      </article>
    </main>
  );
}
