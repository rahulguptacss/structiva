"use client";

import { motion } from "framer-motion";
import { ArrowRight, FilePenLine } from "lucide-react";
import type { AdmissionSectionData } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Admission({ data }: { data: AdmissionSectionData }) {
  return (
    <section id={data.id} className="w-full bg-[#f7fbff] px-4 py-12 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.55, ease }}
        className="relative mx-auto flex w-full max-w-7xl flex-col items-start gap-4 overflow-hidden rounded-[28px] bg-[#1d6fe0] px-5 py-7 text-white sm:flex-row sm:items-center sm:justify-between sm:rounded-full sm:px-8 sm:py-7"
      >
        <span aria-hidden className="pointer-events-none absolute -right-10 -bottom-16 h-40 w-40 rounded-full bg-[#4d90ef]" />
        <div className="relative flex items-center gap-4">
          <FilePenLine className="h-9 w-9 shrink-0" strokeWidth={1.5} />
          <span className="hidden h-10 w-px bg-white/50 sm:block" />
          <div>
            <h2 className="text-lg font-extrabold sm:text-2xl">{data.title}</h2>
            <p className="text-sm text-white/85">{data.text}</p>
          </div>
        </div>
        <motion.a
          href={data.button_href}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.98 }}
          className="relative inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#1d4e9f]"
        >
          {data.button_text}
          <ArrowRight className="h-4 w-4" />
        </motion.a>
      </motion.div>
    </section>
  );
}
