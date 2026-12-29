"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

// Slide text 
const slides = [
  { title: "Everything You Need,", subtitle: "Every Day", price: "৳85", image: "/images/banner1.png" },
  { title: "Fresh Groceries", subtitle: "for Your Kitchen", price: "৳120", image: "/images/banner2.png" },
  { title: "Home Essentials", subtitle: "at Your Door", price: "৳99", image: "/images/banner1.png" },
];

const tag = "inline-block rounded-full bg-[#f48721] px-3 py-1 text-xs font-semibold text-white";
const button = "mt-6 inline-block rounded-xl bg-[#f48721] px-6 py-3 text-sm font-semibold text-white hover:bg-[#f48721]/90";

export default function Home() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);

  // Proti 4 second por slide bodlabe, mouse rakhle thembe
  useEffect(() => {
    if (paused) return;
    const timer = setTimeout(() => setCurrent((c) => (c + 1) % slides.length), 4000);
    return () => clearTimeout(timer);
  }, [current, paused]);

  return (
    <main className="min-h-screen px-3 py-4 sm:px-8 lg:px-12">
      <section className="mx-auto grid max-w-[1344px] gap-4 lg:grid-cols-[2.2fr_1fr]">
        {/* 1st: Slider */}
        <div
          className="relative min-w-0 overflow-hidden rounded-2xl text-[#3b2314] dark:text-white"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div
            className="flex h-full transition-transform duration-700 motion-reduce:transition-none"
            style={{ transform: `translateX(-${current * 100}%)` }}
          >
            {slides.map((slide, i) => (
              <div
                key={slide.title}
                inert={i !== current}
                className="relative flex min-h-[360px] w-full shrink-0 items-center px-6 pb-14 pt-8 sm:min-h-[440px] sm:px-12"
              >
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  priority={i === 0}
                  sizes="(max-width: 1024px) 100vw, 70vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#fff4e6] via-[#fff4e6]/80 via-35% to-transparent to-65% max-sm:via-[#fff4e6]/85 max-sm:to-[#fff4e6]/50 dark:from-black/85 dark:via-black/55 dark:via-50% dark:to-100%" />

                <div className="relative">
                  <span className={tag}>Exclusive offer</span>
                  <h2 className="mt-4 text-3xl font-bold leading-tight lg:text-[42px]">
                    {slide.title}
                    <br />
                    {slide.subtitle}
                  </h2>
                  <p className="mt-4 text-[#6b4a35] dark:text-zinc-200">
                    Starting From <span className="text-xl font-bold text-[#f48721] dark:text-[#f48721]">{slide.price}</span>
                  </p>
                  <Link href="/shop" className={button}>Shop Now</Link>
                </div>
              </div>
            ))}
          </div>

          {/* Dots */}
          <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2">
            {slides.map((slide, i) => (
              <button
                key={slide.title}
                type="button"
                aria-label={`Slide ${i + 1}`}
                onClick={() => setCurrent(i)}
                className={`h-2.5 rounded-full transition-all ${i === current ? "w-7 bg-[#f48721]" : "w-2.5 bg-zinc-400 dark:bg-white/60"}`}
              />
            ))}
          </div>
        </div>

        {/* 2nd: Sthir card */}
        <div className="relative min-h-[360px] overflow-hidden rounded-2xl text-center text-[#3b2314] dark:text-white">
          <Image
            src="/images/banner2.png"
            alt="Fresh groceries"
            fill
            sizes="(max-width: 1024px) 100vw, 30vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#fff4e6] via-[#fff4e6]/85 via-40% to-transparent to-65% dark:from-black/90 dark:via-black/55 dark:via-50% dark:to-100%" />

          <div className="relative px-6 pt-8">
            <span className={tag}>Exclusive offer</span>
            <h2 className="mt-4 text-2xl leading-snug">
              Fresh Groceries for
              <br />
              <strong>Healthy Living</strong>
            </h2>
            <p className="mt-3 text-[#6b4a35] dark:text-zinc-200">
              Starting From <span className="font-bold text-[#f48721] dark:text-[#f48721]">৳85</span>
            </p>
            <Link href="/shop" className={button}>Shop Now</Link>
          </div>
        </div>
      </section>
    </main>
  );
}