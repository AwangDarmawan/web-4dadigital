
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-[#050014] px-6 text-center text-white">
      <h1 className="text-8xl font-black bg-linear-to-r from-[#E5C76B] to-[#8B6B2E] bg-clip-text text-transparent">
        404
      </h1>

      <h2 className="mt-6 text-2xl font-bold">
        Halaman Tidak Ditemukan
      </h2>

      <p className="mt-3 text-gray-400">
        Maaf, halaman yang kamu cari tidak tersedia.
      </p>

      <Link
        href="/"
        className="mt-8 rounded-full bg-[#C9A227] px-7 py-3 font-bold text-[#050014]"
      >
        Kembali ke Beranda
      </Link>
    </main>
  );
}
