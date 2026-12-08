"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Building2, GraduationCap, Trophy, Users } from "lucide-react";
import type { StatsSectionData } from "../../types";

function Counter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const match = value.match(/^(\d+)(.*)$/);
  const target = match ? Number(match[1]) : 0;
  const suffix = match ? match[2] : value;
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const duration = 1400;
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {match ? count : value}
      {match ? suffix : ""}
    </span>
  );
}

const icons: Record<string, typeof Users> = {
  cap: GraduationCap,
  users: Users,
  trophy: Trophy,
  building: Building2,
};

const ease = [0.22, 1, 0.36, 1] as const;

export default function Stats({ data }: { data: StatsSectionData }) {
  return (
    <section id={data.id} className="w-full bg-[#1d6fe0] text-white">
      <div className="mx-auto grid w-full max-w-7xl grid-cols-2 lg:grid-cols-4">
        {data.items.map((item, index) => {
          const Icon = icons[item.icon] ?? GraduationCap;
          return (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.45, delay: index * 0.08, ease }}
              className={`flex items-center justify-center gap-3 px-4 py-8 sm:gap-4 sm:py-12 ${index % 2 === 0 ? "border-r border-white/35" : ""} ${index < 2 ? "border-b border-white/35 lg:border-b-0" : ""} ${index < data.items.length - 1 ? "lg:border-r lg:border-white/35" : ""}`}
            >
              <Icon className="h-9 w-9 shrink-0 stroke-[1.4] sm:h-11 sm:w-11" />
              <span>
                <span className="block text-2xl font-extrabold leading-none sm:text-3xl"><Counter value={item.value} /></span>
                <span className="mt-1 block text-xs text-white/90 sm:text-sm">{item.label}</span>
              </span>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
