
import Image from "next/image";
import { Heart } from "lucide-react";
import { Customer } from "./DataCustomer";

export default function CustomerSection() {
  // Duplikasi data untuk infinite marquee
  const customers = [...Customer, ...Customer];

  return (
    <section
      id="customer"
      aria-labelledby="customer-title"
      className="
        relative
        overflow-hidden
        px-4
        py-16
        sm:px-6
        sm:py-20
        lg:py-24
      "
    >
      <div className="mx-auto max-w-7xl">

        {/* HEADER */}
        <header className="mx-auto max-w-3xl text-center">

          {/* BADGE */}
          <div className="flex justify-center">
            <span
              className="
                inline-flex
                items-center
                gap-2
                rounded-full
                border
                border-[#D6B75A]/40
                bg-[#E5C76B]/10
                px-4
                py-2
                font-semibold
                text-xs
                text-[#8B6B2E]
                sm:text-sm
              "
            >
              <Heart
                size={16}
                aria-hidden="true"
                className="fill-[#C9A227]/20"
              />
              Customer Bahagia
            </span>
          </div>

          {/* MAIN HEADING */}
          <h2
            id="customer-title"
            className="
              mt-5
              bg-linear-to-b
              from-[#E5C76B]
              via-[#C9A227]
              to-[#8B6B2E]
              bg-clip-text
              font-black
              font-poppins
              text-3xl
              leading-tight
              text-transparent
              sm:text-4xl
              md:text-5xl
              lg:text-6xl
            "
          >
            Pasangan yang Mempercayai 4daDigital
          </h2>

          {/* DESCRIPTION */}
          <p
            className="
              mx-auto
              mt-4
              max-w-2xl
              font-poppins
              text-sm
              font-medium
              leading-7
              text-[#7A6850]
              sm:text-base
              sm:leading-8
            "
          >
            Terima kasih kepada seluruh pasangan yang telah
            mempercayakan momen spesial mereka kepada 4daDigital
            melalui layanan undangan digital pernikahan yang
            elegan dan berkesan.
          </p>

        </header>

        {/* CUSTOMER MARQUEE */}
        <div
          className="
            customer-marquee
            mt-12
            sm:mt-14
          "
          role="region"
          aria-label="Daftar pelanggan 4daDigital"
        >
          <ul
            aria-label="Pasangan pelanggan undangan digital"
            className="
              customer-track
              flex
              w-max
              items-start
              gap-6
              sm:gap-10
              lg:gap-12
            "
          >
            {customers.map((customer, index) => {
              const isDuplicate = index >= Customer.length;

              return (
                <li
                  key={`${customer.id}-${index}`}
                  aria-hidden={isDuplicate ? true : undefined}
                  className="
                    group
                    flex
                    w-28
                    shrink-0
                    flex-col
                    items-center
                    text-center
                    sm:w-32
                    md:w-36
                  "
                >
                  {/* CUSTOMER IMAGE */}
                  <div
                    className="
                      relative
                      h-20
                      w-20
                      rounded-full
                      bg-linear-to-r
                      from-[#E5C76B]
                      via-[#C9A227]
                      to-[#8B6B2E]
                      p-0.75
                      transition-transform
                      duration-300
                      group-hover:scale-105
                      sm:h-24
                      sm:w-24
                      md:h-28
                      md:w-28
                    "
                  >
                    <Image
                      src={customer.image}
                      alt={`Foto pelanggan ${customer.name}`}
                      width={112}
                      height={112}
                      sizes="
                        (max-width: 640px) 80px,
                        (max-width: 768px) 96px,
                        112px
                      "
                      className="
                        h-full
                        w-full
                        rounded-full
                        border-2
                        border-white
                        bg-white
                        object-cover
                      "
                    />
                  </div>

                  {/* CUSTOMER NAME */}
                  <h3
                    className="
                      mt-3
                      font-space
                      text-xs
                      font-bold
                      leading-snug
                      text-[#5B5347]
                      sm:text-sm
                    "
                  >
                    {customer.name}
                  </h3>

                  {/* CUSTOMER TYPE */}
                  <p
                    className="
                      mt-1
                      font-poppins
                      text-[10px]
                      leading-relaxed
                      text-[#9A8A75]
                      sm:text-xs
                    "
                  >
                    {customer.type}
                  </p>

                </li>
              );
            })}
          </ul>
        </div>

      </div>
    </section>
  );
}
