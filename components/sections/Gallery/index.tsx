"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, ImageIcon, X } from "lucide-react";
import type { GallerySectionData } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Gallery({ data }: { data: GallerySectionData }) {
  const [open, setOpen] = useState<number | null>(null);
  const [expanded, setExpanded] = useState(false);
  const items = data.items;
  const visible = expanded ? items : items.slice(0, 4);

  const prev = () => setOpen((value) => (value == null ? value : (value - 1 + items.length) % items.length));
  const next = () => setOpen((value) => (value == null ? value : (value + 1) % items.length));

  useEffect(() => {
    if (open == null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
      if (event.key === "ArrowLeft") prev();
      if (event.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, items.length]);

  return (
    <section id={data.id} className="w-full bg-[#f7fbff] py-16">
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-8 lg:px-8">
        <motion.div
          className="mb-6 flex items-center justify-center gap-4"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease }}
        >
          <span className="hidden h-px w-24 bg-[#7eb6ef] sm:block" />
          <h2 className="flex items-center gap-2 text-xl font-extrabold text-[#1d4e9f] sm:text-2xl">
            <ImageIcon className="h-5 w-5" />
            {data.title}
          </h2>
          <span className="hidden h-px w-24 bg-[#7eb6ef] sm:block" />
        </motion.div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {visible.map((item, index) => (
            <motion.button
              key={item.image}
              type="button"
              onClick={() => setOpen(index)}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.06, ease }}
              whileHover={{ y: -4 }}
              className="relative h-36 cursor-pointer overflow-hidden rounded-2xl sm:h-44 lg:h-52"
            >
              <Image src={item.image} alt={item.image_alt} fill className="object-cover" sizes="(max-width: 1024px) 50vw, 25vw" />
            </motion.button>
          ))}
        </div>
        {items.length > 4 && !expanded && (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => setExpanded(true)}
              className="rounded-full border border-[#1d4e9f] px-5 py-2.5 text-sm font-semibold text-[#1d4e9f]"
            >
              {data.view_more_text}
            </button>
          </div>
        )}
      </div>

      <AnimatePresence>
        {open != null && (
          <motion.div
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
          >
            <button type="button" aria-label={data.close_aria} onClick={() => setOpen(null)} className="absolute top-4 right-4 text-white">
              <X className="h-7 w-7" />
            </button>
            <button
              type="button"
              aria-label={data.prev_aria}
              onClick={(event) => { event.stopPropagation(); prev(); }}
              className="absolute left-3 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#1d4e9f] sm:left-6"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <motion.div
              key={items[open].image}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.25 }}
              className="relative h-[70vh] w-[min(1000px,86vw)]"
              onClick={(event) => event.stopPropagation()}
            >
              <Image src={items[open].image} alt={items[open].image_alt} fill className="rounded-2xl object-contain" sizes="90vw" />
            </motion.div>
            <button
              type="button"
              aria-label={data.next_aria}
              onClick={(event) => { event.stopPropagation(); next(); }}
              className="absolute right-3 flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#1d4e9f] sm:right-6"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
