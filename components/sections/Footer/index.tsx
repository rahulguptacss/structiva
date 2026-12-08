"use client";

import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone, Youtube } from "lucide-react";
import { motion } from "framer-motion";
import type { FooterData } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

function SocialIcon({ name }: { name: string }) {
  if (name === "Facebook") return <Facebook className="h-4 w-4" />;
  if (name === "Instagram") return <Instagram className="h-4 w-4" />;
  if (name === "YouTube") return <Youtube className="h-4 w-4" />;
  return <Linkedin className="h-4 w-4" />;
}

export default function Footer({ data }: { data: FooterData }) {
  const columns = [data.links.slice(0, Math.ceil(data.links.length / 2)), data.links.slice(Math.ceil(data.links.length / 2))];
  const contacts = [
    { icon: MapPin, text: data.address_label, href: "" },
    { icon: Phone, text: data.phone_label, href: data.phone_href },
    { icon: Mail, text: data.email_label, href: data.email_href },
  ];

  return (
    <footer className="bg-[#0c2f6b] text-white">
      <div className="mx-auto grid w-full max-w-7xl gap-8 px-6 py-14 sm:px-8 lg:grid-cols-[1.1fr_1.4fr_0.9fr] lg:items-center lg:gap-0 lg:px-8">
        <motion.div
          className="flex flex-col gap-4 lg:border-r lg:border-white/25 lg:pr-10"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, ease }}
        >
          <div className="flex items-center gap-4">
            <motion.img
              src={data.logo}
              alt={data.logo_text}
              className="h-16 w-16 shrink-0 rounded-full bg-white object-cover sm:h-[72px] sm:w-[72px]"
              whileHover={{ scale: 1.04 }}
            />
            <span>
              <span className="block text-2xl font-extrabold tracking-wide">{data.name}</span>
              <span className="mt-1 block text-sm text-white/80">{data.tagline}</span>
            </span>
          </div>
          <span className="flex gap-2">
            {data.socials.map((social) => (
              <motion.a
                key={social.name}
                href={social.href}
                aria-label={social.name}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -2 }}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 hover:border-white"
              >
                <SocialIcon name={social.name} />
              </motion.a>
            ))}
          </span>
        </motion.div>

        <motion.div
          className="lg:border-r lg:border-white/25 lg:px-10"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.08, ease }}
        >
          <h2 className="text-base font-bold">{data.links_title}</h2>
          <div className="mt-4 grid grid-cols-2 gap-x-8 gap-y-2 text-sm text-white/85">
            {columns.map((column, columnIndex) => (
              <div key={columnIndex} className="space-y-2">
                {column.map((link) => (
                  <motion.a key={link.name} href={link.href} className="block hover:text-white" whileHover={{ x: 3 }}>
                    {link.name}
                  </motion.a>
                ))}
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="lg:pl-10"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: 0.16, ease }}
        >
          <h2 className="text-base font-bold">{data.contact_title}</h2>
          <ul className="mt-4 space-y-3 text-sm text-white/85">
            {contacts.map((item) => {
              const Icon = item.icon;
              const row = (
                <span className="flex items-start gap-2">
                  <Icon className="mt-0.5 h-4 w-4 shrink-0" />
                  {item.text}
                </span>
              );
              return (
                <li key={item.text}>
                  {item.href ? (
                    <a href={item.href} className="hover:text-white">{row}</a>
                  ) : (
                    row
                  )}
                </li>
              );
            })}
          </ul>
        </motion.div>
      </div>

      <motion.p
        className="border-t border-white/15 px-4 py-3 text-center text-xs text-white/70"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45, delay: 0.1 }}
      >
        {data.copyright}{" "}
        <a href={data.powered_by.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-white hover:underline">
          {data.powered_by.name}
        </a>
      </motion.p>
    </footer>
  );
}
