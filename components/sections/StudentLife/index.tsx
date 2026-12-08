"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Drama, Leaf, PersonStanding, Users } from "lucide-react";
import type { LifeSectionData } from "../../types";

const icons: Record<string, typeof Users> = {
  culture: Drama,
  sports: PersonStanding,
  clubs: Leaf,
  leadership: Users,
  users: Users,
};

const ease = [0.22, 1, 0.36, 1] as const;

export default function StudentLife({ data }: { data: LifeSectionData }) {
  const TitleIcon = icons[data.title_icon] ?? Users;

  return (
    <section id={data.id} className="w-full bg-[#f7fbff] px-4 py-10 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.55, ease }}
        className="mx-auto flex w-full max-w-7xl flex-col items-center gap-5 rounded-[28px] bg-[#eaf3ff] p-4 sm:p-5 lg:flex-row lg:gap-6 lg:pr-6"
      >
        <div className="relative h-56 w-full overflow-hidden rounded-[22px] sm:h-64 lg:h-52 lg:w-[380px] lg:shrink-0">
          <Image src={data.image} alt={data.image_alt} fill className="object-cover" sizes="340px" />
        </div>

        <div className="min-w-0 flex-1 px-2 text-center lg:px-2 lg:text-left">
          <h2 className="flex items-center justify-center gap-2 text-xl font-extrabold text-[#1d4e9f] sm:text-2xl lg:justify-start">
            <TitleIcon className="h-6 w-6" strokeWidth={1.75} />
            {data.title}
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#5c6d86] lg:mx-0">{data.text}</p>
        </div>

        <div className="flex w-full items-stretch justify-between rounded-full bg-white px-2 py-3 shadow-sm sm:px-4 lg:w-auto lg:shrink-0">
          {data.items.map((item, index) => {
            const Icon = icons[item.icon] ?? Users;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + index * 0.06, duration: 0.4, ease }}
                className={`flex min-w-16 flex-1 flex-col items-center gap-1 px-2 text-[11px] font-semibold text-[#1d4e9f] sm:min-w-20 sm:text-xs ${index > 0 ? "border-l border-[#d7e4f5]" : ""}`}
              >
                <Icon className="h-5 w-5" strokeWidth={1.75} />
                {item.label}
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
