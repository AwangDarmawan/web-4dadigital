
"use client";

import { useEffect, useState } from "react";

const TIMER_ITEMS = [
  { key: "days", label: "Hari" },
  { key: "hours", label: "Jam" },
  { key: "minutes", label: "Menit" },
  { key: "seconds", label: "Detik" },
];

function calculateTimeLeft(targetDate) {
  const difference =
    new Date(targetDate).getTime() - Date.now();

  if (difference <= 0) return null;

  return {
    days: Math.floor(
      difference / (1000 * 60 * 60 * 24)
    ),
    hours: Math.floor(
      (difference / (1000 * 60 * 60)) % 24
    ),
    minutes: Math.floor(
      (difference / (1000 * 60)) % 60
    ),
    seconds: Math.floor(
      (difference / 1000) % 60
    ),
  };
}

function TimerSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="
        mx-auto mt-10
        grid max-w-3xl
        grid-cols-2 gap-3
        sm:grid-cols-4 sm:gap-4
      "
    >
      {TIMER_ITEMS.map((item) => (
        <div
          key={item.key}
          className="
            flex min-h-28
            flex-col items-center
            justify-center gap-3
            rounded-2xl
            border border-[#D6B75A]/30
            bg-white p-4
            sm:min-h-32 sm:p-5
          "
        >
          <span className="h-9 w-14 animate-pulse rounded-md bg-[#E5C76B]/20" />
          <span className="h-3 w-10 animate-pulse rounded bg-[#E5C76B]/20" />
        </div>
      ))}
    </div>
  );
}

export default function TimerPromo({ targetDate }) {
  const [timeLeft, setTimeLeft] = useState(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const updateTimer = () => {
      setTimeLeft(calculateTimeLeft(targetDate));
      setIsLoaded(true);
    };

    updateTimer();

    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [targetDate]);

  if (!isLoaded) {
    return <TimerSkeleton />;
  }

  if (!timeLeft) {
    return (
      <p
        role="status"
        className="
          mt-10 text-center
          text-sm font-bold
          text-red-500 sm:text-base
        "
      >
        Promo telah berakhir.
      </p>
    );
  }

  return (
    <div
      role="timer"
      aria-label="Hitung mundur berakhirnya promo"
      className="
        mx-auto mt-10
        grid max-w-3xl
        grid-cols-2 gap-3
        sm:grid-cols-4 sm:gap-4
      "
    >
      {TIMER_ITEMS.map((item) => (
        <div
          key={item.key}
          className="
            flex min-w-0
            flex-col items-center
            justify-center
            rounded-2xl
            border border-[#D6B75A]/30
            bg-white
            p-4
            shadow-[0_0_25px_rgba(229,199,107,0.12)]
            transition-shadow duration-300
            hover:shadow-[0_0_30px_rgba(229,199,107,0.25)]
            sm:p-5
            md:p-6
          "
        >
          <span
            className="
              text-2xl
              font-black
              tabular-nums
              text-[#C9A227]
              sm:text-3xl
              md:text-4xl
              font-space
            "
          >
            {String(timeLeft[item.key]).padStart(2, "0")}
          </span>

          <span
            className="
              mt-2
              text-xs
              text-[#7A6850]
              sm:text-sm
            "
          >
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}
