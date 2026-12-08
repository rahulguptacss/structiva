"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import type { HeaderData } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Header({ data }: { data: HeaderData }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState(data.links[0]?.href ?? "#home");
  const hold = useRef<number | null>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      if (hold.current) return;
      const marker = 120;
      let current = data.links[0]?.href ?? "#home";
      data.links.forEach((link) => {
        const id = link.href.replace("#", "");
        const el = document.getElementById(id);
        const facilities = id === "academics" ? document.getElementById("facilities") : null;
        const reached = (node: HTMLElement | null) => Boolean(node && node.getBoundingClientRect().top <= marker);
        if (reached(el) || reached(facilities)) current = link.href;
      });
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [data.links]);

  const go = (href: string) => {
    setOpen(false);
    setActive(href);
    if (hold.current) window.clearTimeout(hold.current);
    hold.current = window.setTimeout(() => {
      hold.current = null;
    }, 900);
    if (href.startsWith("#")) {
      const next = `${window.location.pathname}${href}`;
      if (`${window.location.pathname}${window.location.hash}` !== next) {
        window.history.pushState(null, "", next);
      }
    }
    const el = document.getElementById(href.replace("#", ""));
    if (!el) return;
    window.setTimeout(() => {
      const top = el.getBoundingClientRect().top + window.scrollY - 88;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }, 40);
  };

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease }}
      className={`sticky top-0 z-50 border-b bg-white text-[#123a86] ${scrolled ? "border-[#e4edf8] shadow-[0_8px_24px_rgba(18,58,134,0.08)]" : "border-transparent"}`}
    >
      <div className="mx-auto flex h-[60px] w-full max-w-7xl items-center gap-4 px-4 sm:h-[66px] sm:px-8 lg:px-8">
        <motion.a
          href="#home"
          onClick={(e) => { e.preventDefault(); go("#home"); }}
          className="flex min-w-0 items-center gap-3"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <img src={data.logo} alt={data.logo_text} className="h-10 w-10 shrink-0 rounded-full object-cover sm:h-11 sm:w-11" />
          <span className="min-w-0">
            <span className="block truncate text-[18px] leading-none font-extrabold tracking-wide text-[#123a86] sm:text-[22px]">{data.name}</span>
            <span className="mt-1 block truncate text-[10px] font-semibold tracking-[0.14em] text-[#123a86] sm:text-[11px]">{data.tagline}</span>
          </span>
        </motion.a>

        <nav className="ml-auto mr-8 hidden items-center gap-3 lg:mr-16 lg:flex">
          {data.links.map((link, index) => {
            const on = active === link.href;
            return (
              <motion.a
                key={link.name}
                href={link.href}
                onClick={(e) => { e.preventDefault(); go(link.href); }}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: 0.08 + index * 0.04, ease }}
                whileHover={{ y: -1 }}
                className={`rounded-full px-3 py-1.5 text-[14px] font-semibold ${on ? "bg-[#1d6fe0] text-white" : "text-[#123a86] hover:text-[#1d6fe0]"}`}
              >
                {link.name}
              </motion.a>
            );
          })}
        </nav>

        <motion.button
          type="button"
          className="ml-auto inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#d5e3f6] text-[#123a86] lg:hidden"
          aria-label={open ? data.menu_close : data.menu_open}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          whileTap={{ scale: 0.94 }}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </motion.button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease }}
            className="overflow-hidden border-t border-[#e4edf8] bg-white lg:hidden"
          >
            <div className="flex flex-col gap-1 px-4 py-3">
              {data.links.map((link, index) => {
                const on = active === link.href;
                return (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => { e.preventDefault(); go(link.href); }}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.03 }}
                    className={`rounded-full px-4 py-2.5 text-sm font-semibold ${on ? "bg-[#1d6fe0] text-white" : "text-[#123a86]"}`}
                  >
                    {link.name}
                  </motion.a>
                );
              })}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
