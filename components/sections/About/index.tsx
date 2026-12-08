"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import type { AboutSectionData } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

export default function About({ data }: { data: AboutSectionData }) {
  return (
    <section id={data.id} className="w-full bg-[#f3f7fd] pt-12 pb-4">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.6, ease }}
        className="relative mx-auto flex w-full max-w-7xl flex-col items-center gap-6 overflow-hidden bg-white px-5 py-8 shadow-[0_10px_30px_rgba(20,70,150,0.08)] sm:px-8 lg:flex-row lg:gap-8 lg:px-12 lg:py-12"
      >
        <span aria-hidden className="absolute -left-10 top-6 hidden h-28 w-28 rounded-full bg-[#e7f1ff] lg:block" />
        <div className="relative shrink-0">
          <img src={data.logo} alt={data.logo_text} className="h-32 w-32 object-contain sm:h-36 sm:w-36" />
          <span className="sr-only">{data.year_label}</span>
        </div>
        <span aria-hidden className="hidden h-24 w-px bg-[#d5e4f7] lg:block" />
        <div className="min-w-0 flex-1 text-center lg:text-left">
          <h2 className="text-2xl font-extrabold text-[#1d4e9f] sm:text-[28px]">{data.title}</h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#5d6d86] lg:mx-0">{data.description}</p>
          <a href={data.button_href} className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#c5d4ea] px-4 py-2 text-sm font-semibold text-[#1d4e9f] transition hover:bg-[#f3f7ff]">
            {data.button_text}
            <ArrowRight className="h-4 w-4" />
          </a>
        </div>
        <div
          className="relative h-56 w-full sm:h-64 lg:h-52 lg:w-[460px] lg:shrink-0"
          style={{ clipPath: "url(#about-photo-shape)" }}
        >
          <Image src={data.image} alt={data.image_alt} fill className="object-cover" sizes="(max-width: 1024px) 100vw, 460px" />
        </div>
        <svg width="0" height="0" className="absolute" aria-hidden>
          <defs>
            <clipPath id="about-photo-shape" clipPathUnits="objectBoundingBox">
              <path d="M0.3,0.02 C0.1,0.08 0.0,0.22 0.08,0.4 C0.16,0.56 0.02,0.7 0.1,0.86 C0.16,0.98 0.28,0.98 0.36,0.98 L0.76,0.98 C0.94,0.98 1,0.84 1,0.68 L1,0.32 C1,0.16 0.94,0.02 0.76,0.02 Z" />
            </clipPath>
          </defs>
        </svg>
      </motion.div>
    </section>
  );
}
