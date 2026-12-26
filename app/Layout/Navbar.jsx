
import Link from "next/link";
import MobileMenu from "./MobileMenu";

const menuItems = [
  { label: "Home", href: "/" },
  { label: "Detail", href: "#detail" },
  { label: "Promo", href: "#promo" },
  { label: "Customer", href: "#customer" },
  { label: "Tema", href: "#tema" },
  { label: "Penggunaan", href: "#penggunaan" },
  { label: "Artikel", href: "/artikel" },
];

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-[#D6B75A]/10 bg-transparent backdrop-blur-xl">

      <div className="mx-auto max-w-7xl px-5">

        <div className="flex h-20 items-center justify-between">

          {/* Logo */}
          <Link
            href="/"
            aria-label="4daDigital - Halaman utama"
            className="
              bg-linear-to-b
              from-[#8B6B2E]
              via-[#C9A227]
              to-[#E5C76B]
              bg-clip-text
              font-space
              text-2xl
              font-bold
              text-transparent
              drop-shadow-[0_0_15px_rgba(201,162,39,0.25)]
            "
          >
            4DADIGITAL
          </Link>

          {/* Desktop Menu */}
          <nav
            aria-label="Navigasi utama"
            className="hidden items-center gap-10 md:flex"
          >
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="nav-link"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Mobile Menu */}
          <MobileMenu menuItems={menuItems} />

        </div>
      </div>
    </header>
  );
}
