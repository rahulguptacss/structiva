"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { GraduationCap, Medal, Star, Trophy, Users } from "lucide-react";
import type { AchievementsSectionData } from "../../types";

const icons: Record<string, typeof Trophy> = {
  medal: Medal,
  cap: GraduationCap,
  users: Users,
  star: Star,
  trophy: Trophy,
};

const ease = [0.22, 1, 0.36, 1] as const;

export default function Achievements({ data }: { data: AchievementsSectionData }) {
  return (
    <section id={data.id} className="w-full bg-[#f4f8fd] px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-6 rounded-[28px] bg-[#eaf3ff] px-4 py-8 sm:px-6 lg:flex-row lg:gap-0 lg:px-8 lg:py-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease }}
          className="relative h-20 w-20 shrink-0 sm:h-24 sm:w-24"
        >
          <Image src={data.image} alt={data.image_alt} fill className="object-contain" sizes="96px" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.05, ease }}
          className="max-w-xs text-center lg:px-8 lg:text-left"
        >
          <h2 className="text-xl font-extrabold text-[#1d4e9f] sm:text-2xl">{data.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-[#5c6d86]">{data.text}</p>
        </motion.div>

        <div className="grid w-full grid-cols-2 gap-4 sm:grid-cols-4 lg:flex-1">
          {data.items.map((item, index) => {
            const Icon = icons[item.icon] ?? Star;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.08 + index * 0.07, ease }}
                className="px-2 text-center lg:border-l lg:border-[#d5e4f5]"
              >
                <Icon className="mx-auto h-8 w-8 text-[#1d4e9f]" strokeWidth={1.6} />
                <p className="mx-auto mt-2 max-w-[140px] text-xs font-bold leading-snug text-[#1d4e9f] sm:text-sm">{item.title}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
