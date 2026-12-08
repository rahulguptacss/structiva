"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, BookOpen, Layers } from "lucide-react";
import type { ProgramsSectionData } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;
const icons = { book: BookOpen, layers: Layers };

export default function Programs({ data }: { data: ProgramsSectionData }) {
  const cards = [
    {
      id: data.academics_id,
      icon: data.academics_icon,
      title: data.academics_title,
      text: data.academics_text,
      button: data.academics_button,
      href: data.academics_href,
      image: data.academics_image,
      alt: data.academics_image_alt,
    },
    {
      id: data.facilities_id,
      icon: data.facilities_icon,
      title: data.facilities_title,
      text: data.facilities_text,
      button: data.facilities_button,
      href: data.facilities_href,
      image: data.facilities_image,
      alt: data.facilities_image_alt,
    },
  ];

  return (
    <section className="w-full bg-[#f4f8fd] py-14">
      <div className="mx-auto grid w-full max-w-7xl gap-4 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        {cards.map((card, index) => {
          const Icon = icons[card.icon as keyof typeof icons] ?? BookOpen;
          return (
            <motion.article
              key={card.id}
              id={card.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.55, delay: index * 0.08, ease }}
              whileHover={{ y: -4 }}
              className="grid items-center overflow-hidden rounded-[26px] bg-white shadow-[0_8px_24px_rgba(20,70,150,0.06)] lg:grid-cols-[1.05fr_0.95fr]"
            >
              <div className="px-6 py-6 sm:px-8">
                <h2 className="flex items-center gap-2 text-xl font-extrabold text-[#1d4e9f] sm:text-2xl">
                  <Icon className="h-6 w-6" strokeWidth={1.75} />
                  {card.title}
                </h2>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#5c6d86]">{card.text}</p>
                <a href={card.href} className="mt-5 inline-flex items-center gap-2 rounded-full border border-[#1d4e9f] px-4 py-2 text-sm font-semibold text-[#1d4e9f] transition hover:bg-white">
                  {card.button}
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
              <div className="relative mx-3 mt-1 mb-4 h-56 overflow-hidden rounded-2xl sm:h-64 lg:mx-4 lg:my-5 lg:h-[240px]">
                <Image
                  src={card.image}
                  alt={card.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
