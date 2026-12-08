"use client";

import { Facebook, Instagram, Linkedin, Mail, Phone, Youtube } from "lucide-react";
import { motion } from "framer-motion";
import type { TopbarData } from "../../types";

function SocialIcon({ name }: { name: string }) {
  if (name === "Facebook") return <Facebook className="h-3.5 w-3.5" />;
  if (name === "Instagram") return <Instagram className="h-3.5 w-3.5" />;
  if (name === "YouTube") return <Youtube className="h-3.5 w-3.5" />;
  return <Linkedin className="h-3.5 w-3.5" />;
}

export default function Topbar({ data }: { data: TopbarData }) {
  return (
    <motion.div
      initial={{ y: -12, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="bg-[#0c2f6b] text-white"
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-3 px-4 py-2 text-xs sm:px-8 sm:text-sm lg:px-8">
        <p className="hidden truncate font-medium sm:block">{data.hours}</p>
        <div className="ml-auto flex items-center gap-3 sm:gap-5">
          <a href={data.phone_href} className="inline-flex shrink-0 items-center gap-1.5 hover:text-[#d7e6ff]">
            <Phone className="h-3.5 w-3.5" />
            <span>{data.phone_label}</span>
          </a>
          <a href={data.email_href} className="inline-flex max-w-[180px] items-center gap-1.5 truncate hover:text-[#d7e6ff] sm:max-w-none">
            <Mail className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{data.email_label}</span>
          </a>
          <span className="hidden items-center gap-2 lg:flex">
            {data.socials.map((social) => (
              <motion.a
                key={social.name}
                href={social.href}
                aria-label={social.name}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                className="flex h-7 w-7 items-center justify-center rounded-full border border-white/25"
              >
                <SocialIcon name={social.name} />
              </motion.a>
            ))}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
