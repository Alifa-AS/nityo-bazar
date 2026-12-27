"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

// Slide er lekha, price ar chobi ekhan theke bodlaben
const slides = [
  { title: "Healthy Vegetables", subtitle: "to Your Kitchen", price: "৳85", image: "/images/banner1.png" },
  { title: "Fresh Fruits", subtitle: "Every Morning", price: "৳120", image: "/images/banner1.png" },
  { title: "Daily Essentials", subtitle: "at Your Door", price: "৳99", image: "/images/banner1.png" },
];

const tag = "inline-block rounded bg-red-500 px-2 py-1 text-xs font-semibold text-white";
const button = "mt-6 inline-block rounded-full bg-zinc-900 px-6 py-3 text-sm font-semibold text-white hover:bg-orange-500";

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
    <main className="min-h-screen bg-[#080808] px-3 py-4 sm:px-8 lg:px-12">
      <section className="mx-auto grid max-w-[1344px] gap-4 lg:grid-cols-[2.2fr_1fr]">
        {/* 1st: Slider */}
        <div
          className="relative min-w-0 overflow-hidden rounded-2xl text-zinc-900"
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
                <div className="absolute inset-0 bg-gradient-to-r from-white/85 via-white/40 to-transparent" />

                <div className="relative">
                  <span className={tag}>Exclusive offer</span>
                  <h2 className="mt-4 text-3xl font-bold leading-tight lg:text-5xl">
                    {slide.title}
                    <br />
                    {slide.subtitle}
                  </h2>
                  <p className="mt-4 text-zinc-600">
                    Starting From <span className="text-xl font-bold text-red-500">{slide.price}</span>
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
                className={`h-2.5 rounded-full transition-all ${i === current ? "w-7 bg-zinc-900" : "w-2.5 bg-zinc-400"}`}
              />
            ))}
          </div>
        </div>

        {/* 2nd: Sthir card */}
        <div className="relative min-h-[360px] overflow-hidden rounded-2xl text-center text-zinc-900">
          <Image
            src="/images/banner2.png"
            alt="Fresh vegetables"
            fill
            sizes="(max-width: 1024px) 100vw, 30vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white/85 via-white/30 to-transparent" />

          <div className="relative px-6 pt-8">
            <span className={tag}>Exclusive offer</span>
            <h2 className="mt-4 text-2xl leading-snug">
              Fresh Vegetable for
              <br />
              <strong>Healthy Life</strong>
            </h2>
            <p className="mt-3 text-zinc-600">
              Starting From <span className="font-bold text-red-500">৳85</span>
            </p>
            <Link href="/shop" className={button}>Shop Now</Link>
          </div>
        </div>
      </section>
    </main>
  );
}