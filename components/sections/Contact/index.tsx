"use client";

import { FormEvent, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import type { ContactSectionData } from "../../types";

const ease = [0.22, 1, 0.36, 1] as const;
const field = "h-12 w-full rounded-xl border border-[#d5e4f5] bg-[#f7fbff] px-4 text-sm text-[#16325c] outline-none placeholder:text-[#8aa0bf] focus:border-[#1d6fe0] focus:bg-white";

export default function Contact({ data }: { data: ContactSectionData }) {
  const [sent, setSent] = useState(false);
  const [inquiry, setInquiry] = useState("");
  const [inquiryOpen, setInquiryOpen] = useState(false);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent(true);
  };

  const details = [
    { icon: MapPin, text: data.address, href: "" },
    { icon: Phone, text: data.phone, href: data.phone_href },
    { icon: Mail, text: data.email, href: data.email_href },
    { icon: Clock, text: data.hours, href: "" },
  ];

  return (
    <section id={data.id} className="w-full bg-[#f7fbff] px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid w-full max-w-7xl gap-5 lg:grid-cols-[0.9fr_1.1fr]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease }}
          className="rounded-[28px] bg-[#eaf3ff] p-6 sm:p-8"
        >
          <h2 className="flex items-center gap-2 text-2xl font-extrabold text-[#1d4e9f]">
            <Phone className="h-6 w-6" />
            {data.title}
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-[#5c6d86]">{data.text}</p>
          <ul className="mt-6 space-y-3">
            {details.map((item, index) => {
              const Icon = item.icon;
              const row = (
                <span className="flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-sm font-medium text-[#16325c]">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1d6fe0] text-white">
                    <Icon className="h-4 w-4" />
                  </span>
                  {item.text}
                </span>
              );
              return (
                <motion.li
                  key={item.text}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.08 + index * 0.06, duration: 0.4, ease }}
                >
                  {item.href ? <a href={item.href} className="block hover:opacity-80">{row}</a> : row}
                </motion.li>
              );
            })}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, delay: 0.08, ease }}
          className="rounded-[28px] bg-white p-6 shadow-[0_10px_30px_rgba(20,70,150,0.08)] sm:p-8"
        >
          <h3 className="text-2xl font-extrabold text-[#1d4e9f]">{data.form_title}</h3>
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.p key="thanks" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-8 text-lg font-semibold text-[#16325c]">
                {data.success_message}
              </motion.p>
            ) : (
              <motion.form key="form" onSubmit={onSubmit} className="mt-5" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div className="grid gap-3 sm:grid-cols-2">
                  <input required name="name" placeholder={data.name_placeholder} aria-label={data.name_placeholder} className={field} />
                  <input required type="email" name="email" placeholder={data.email_placeholder} aria-label={data.email_placeholder} className={field} />
                  <input
                    required
                    name="phone"
                    inputMode="numeric"
                    pattern="[0-9]*"
                    placeholder={data.phone_placeholder}
                    aria-label={data.phone_placeholder}
                    className={field}
                    onChange={(e) => {
                      e.target.value = e.target.value.replace(/\D/g, "");
                    }}
                  />
                  <div className="relative">
                    <input type="hidden" name="inquiry" value={inquiry} required />
                    <button
                      type="button"
                      aria-label={data.inquiry_label}
                      aria-expanded={inquiryOpen}
                      onClick={() => setInquiryOpen((value) => !value)}
                      className={`${field} flex items-center justify-between text-left ${inquiry ? "text-[#16325c]" : "text-[#8aa0bf]"}`}
                    >
                      {inquiry || data.inquiry_label}
                      <ChevronDown className={`h-4 w-4 text-[#1d6fe0] transition ${inquiryOpen ? "rotate-180" : ""}`} />
                    </button>
                    <AnimatePresence>
                      {inquiryOpen && (
                        <motion.ul
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          className="absolute z-20 mt-2 w-full overflow-hidden rounded-xl border border-[#d5e4f5] bg-white py-1 shadow-[0_12px_30px_rgba(20,70,150,0.12)]"
                        >
                          {data.inquiry_options.map((option) => (
                            <li key={option}>
                              <button
                                type="button"
                                onClick={() => {
                                  setInquiry(option);
                                  setInquiryOpen(false);
                                }}
                                className={`w-full px-4 py-2.5 text-left text-sm ${inquiry === option ? "bg-[#eaf3ff] font-semibold text-[#1d6fe0]" : "text-[#16325c] hover:bg-[#f4f8fd]"}`}
                              >
                                {option}
                              </button>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>
                  <input required name="student" placeholder={data.student_placeholder} aria-label={data.student_placeholder} className={field} />
                  <input required name="class" placeholder={data.class_placeholder} aria-label={data.class_placeholder} className={field} />
                  <textarea required name="message" rows={4} placeholder={data.message_placeholder} aria-label={data.message_placeholder} className={`${field} h-28 py-3 sm:col-span-2`} />
                </div>
                <motion.button
                  type="submit"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#1d6fe0] px-6 py-3 text-sm font-bold text-white"
                >
                  <Send className="h-4 w-4" />
                  {data.button_text}
                </motion.button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
