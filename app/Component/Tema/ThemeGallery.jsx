
"use client";

import { useMemo, useState } from "react";
import ThemaSection from "./ThemaSection";

// ========================================
// FILTER KATEGORI
// ========================================

function ThemeFilter({
  categories,
  activeCategory,
  onCategoryChange,
}) {
  return (
    <nav
      aria-label="Filter kategori tema undangan"
      className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
    >
      {categories.map((category) => {
        const isActive =
          activeCategory === category.value;

        return (
          <button
            key={category.value}
            type="button"
            aria-pressed={isActive}
            onClick={() =>
              onCategoryChange(category.value)
            }
            className={`
              min-h-10 rounded-xl border px-3 py-2
              text-xs font-semibold transition-all duration-300
              focus-visible:outline-2
              focus-visible:outline-offset-2
              focus-visible:outline-[#C9A227]
              sm:px-5 sm:py-3 sm:text-sm

              ${
                isActive
                  ? "border-transparent bg-linear-to-r from-[#E5C76B] via-[#C9A227] to-[#8B6B2E] text-white shadow-md"
                  : "border-[#D6B75A]/30 bg-white text-[#7A6850] hover:border-[#C9A227] hover:bg-[#E5C76B]/10"
              }
            `}
          >
            {category.label}
          </button>
        );
      })}
    </nav>
  );
}

// ========================================
// GALERI TEMA
// ========================================

export default function ThemeGallery({
  themes,
  categories,
  discount,
}) {
  const [activeCategory, setActiveCategory] =
    useState("all");

  // FILTER TEMA
  const filteredThemes = useMemo(() => {
    if (activeCategory === "all") {
      return themes;
    }

    return themes.filter(
      (theme) => theme.category === activeCategory
    );
  }, [themes, activeCategory]);

  return (
    <div className="mt-8 sm:mt-10">

      {/* FILTER */}
      <ThemeFilter
        categories={categories}
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      {/* JUMLAH TEMA */}
      <p
        aria-live="polite"
        className="mt-6 text-center text-sm font-semibold text-[#7A6850] sm:text-base"
      >
        Menampilkan{" "}
        <span className="text-[#C9A227]">
          {filteredThemes.length}
        </span>{" "}
        dari{" "}
        <span className="text-[#C9A227]">
          {themes.length}
        </span>{" "}
        Template
      </p>

      {/* DAFTAR TEMA */}
      {filteredThemes.length > 0 ? (
        <ul
          aria-label="Daftar tema undangan digital"
          className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 md:grid-cols-3 md:gap-5 lg:grid-cols-4 lg:gap-6"
        >
          {filteredThemes.map((item) => (
            <ThemaSection
              key={item.id}
              theme={item}
              discount={discount}
            />
          ))}
        </ul>
      ) : (
        <p
          role="status"
          className="py-16 text-center text-sm text-[#7A6850] sm:text-base"
        >
          Belum ada tema dalam kategori ini.
        </p>
      )}

    </div>
  );
}
