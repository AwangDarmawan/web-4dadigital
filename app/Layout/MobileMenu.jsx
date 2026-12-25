
"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";

export default function MobileMenu({ menuItems }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Mobile Button */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Buka menu navigasi"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        className="
          relative
          rounded-lg
          border
          border-[#D6B75A]/40
          bg-[#C9A227]/10
          p-2
          shadow-[0_0_50px_rgba(201,162,39,0.45)]
          md:hidden
        "
      >
        <Menu
          size={28}
          className="
            text-yellow-500
            drop-shadow-[0_0_30px_rgba(201,162,39,0.20)]
          "
        />
      </button>

      {/* Mobile Drawer */}
      {open && (
        <div
          id="mobile-navigation"
          className="fixed inset-0 z-60 md:hidden"
        >

          {/* Overlay */}
          <button
            type="button"
            aria-label="Tutup menu navigasi"
            onClick={() => setOpen(false)}
            className="
              absolute
              inset-0
              h-full
              w-full
              bg-black/70
              backdrop-blur-md
            "
          />

          {/* Drawer */}
          <aside
            className="
              absolute
              right-0
              top-0
              flex
              h-dvh
              w-280px
              flex-col
              border-l
              border-violet-500/20
              bg-[#0b011f]
              shadow-[-10px_0_40px_rgba(0,0,0,0.5)]
              sm:w-[320px]
            "
          >

            {/* Header Drawer */}
            <div className="flex items-center justify-between border-b border-white/10 p-5">

              <h2
                className="
                  bg-linear-to-b
                  from-[#8B6B2E]
                  via-[#C9A227]
                  to-[#E5C76B]
                  bg-clip-text
                  font-space
                  text-lg
                  font-bold
                  text-transparent
                  drop-shadow-[0_0_15px_rgba(201,162,39,0.25)]
                "
              >
                Menu
              </h2>

              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Tutup menu"
                className="
                  rounded-lg
                  p-2
                  text-white
                  hover:bg-white/10
                "
              >
                <X size={24} />
              </button>

            </div>

            {/* Menu Items */}
            <nav
              aria-label="Navigasi mobile"
              className="flex flex-col gap-7 p-6"
            >
              {menuItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="
                    relative
                    inline-block
                    w-fit
                    font-space
                    text-lg
                    font-semibold
                    text-white
                    hover:bg-linear-to-t
                    hover:from-[#8B6B2E]
                    hover:via-[#C9A227]
                    hover:to-[#E5C76B]
                    hover:bg-clip-text
                    hover:text-transparent
                    after:absolute
                    after:left-0
                    after:-bottom-1
                    after:h-2px
                    after:w-0
                    after:bg-linear-to-r
                    after:from-[#E5C76B]
                    after:via-[#C9A227]
                    after:to-[#8B6B2E]
                    hover:after:w-1/2
                  "
                >
                  {item.label}
                </Link>
              ))}
            </nav>

          </aside>
        </div>
      )}
    </>
  );
}
