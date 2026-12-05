"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { HeroSectionData } from "../../types";

export default function Hero({ data }: { data: HeroSectionData }) {
  const slides = data.slides;
  const loop = slides.length > 0 ? [...slides, slides[0]] : [];
  const [index, setIndex] = useState(0);
  const [instant, setInstant] = useState(false);

  useEffect(() => {
    if (slides.length < 2 || data.autoplay_ms <= 0) return;
    const timer = window.setInterval(() => setIndex((value) => value + 1), data.autoplay_ms);
    return () => window.clearInterval(timer);
  }, [slides.length, data.autoplay_ms, index]);

  useEffect(() => {
    if (!instant) return;
    const frame = window.requestAnimationFrame(() => setInstant(false));
    return () => window.cancelAnimationFrame(frame);
  }, [instant]);

  const go = (href: string) => {
    const el = document.getElementById(href.replace("#", ""));
    if (!el) return;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 88, behavior: "smooth" });
  };

  return (
    <section id={data.id} className="bg-[#f3f7fd]">
      <div className="relative h-[52dvh] w-full overflow-hidden bg-[#0e4eae] sm:h-[calc(100dvh-128px)]">
        <motion.div
          className="flex h-full w-full"
          animate={{ x: `-${index * 100}%` }}
          transition={instant ? { duration: 0 } : { duration: 0.9, ease: [0.45, 0.05, 0.2, 1] }}
          onAnimationComplete={() => {
            if (index < slides.length) return;
            setInstant(true);
            setIndex(0);
          }}
        >
          {loop.map((slide, slideIndex) => (
            <div key={`${slide.image}-${slideIndex}`} className="relative h-full min-w-full shrink-0">
              <Image src={slide.image} alt={slide.image_alt} fill priority={slideIndex === 0} className="object-cover object-[78%_center] sm:object-center" sizes="100vw" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0b3f92] via-[#1563d0]/80 to-[#1563d0]/10" />
              <div className="relative z-10 flex h-full items-center px-6 sm:px-10 lg:w-[52%] lg:px-14">
                <div>
                  <p className="text-lg text-white sm:text-2xl">{slide.eyebrow}</p>
                  <h1 className="mt-1 text-4xl font-extrabold tracking-wide text-white sm:text-6xl">{slide.title}</h1>
                  <p className="text-xl font-semibold text-white sm:text-3xl">{slide.subtitle}</p>
                  <p className="mt-3 text-sm text-white/90 sm:text-base">{slide.tagline}</p>
                  <a
                    href={slide.button_href}
                    onClick={(event) => {
                      event.preventDefault();
                      go(slide.button_href);
                    }}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#1d4e9f]"
                  >
                    {slide.button_text}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 gap-2">
          {slides.map((slide, dot) => (
            <button
              key={slide.image}
              type="button"
              aria-label={slide.image_alt}
              onClick={() => setIndex(dot)}
              className={`h-2.5 w-2.5 rounded-full ${dot === index % slides.length ? "bg-white" : "bg-white/55"}`}
            />
          ))}
        </div>

        <svg viewBox="0 0 1440 80" className="absolute bottom-0 left-0 z-10 h-10 w-full text-[#d7ebff] sm:h-14" preserveAspectRatio="none" aria-hidden>
          <path fill="currentColor" d="M0 50c220 36 420-28 680-8 180 14 360 28 520 6 90-8 170-20 240-16v48H0z" />
        </svg>
      </div>
    </section>
  );
}
