
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { faqItems } from "@/lib/mock-data";

export default function FAQ() {
  const [openId, setOpenId] = useState<string | null>("1");

  return (
    <section id="faq" className="bg-[#F7F6F2] py-12 sm:py-10">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">

        {/* SECTION HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <span className="mb-4 inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#4D8276]">
            Need Help?
          </span>

          <h2 className="font-display text-3xl font-semibold tracking-tight text-[#172D35] sm:text-4xl">
            Frequently Asked Questions
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-base leading-7 text-[#667773]">
            Find answers to common questions about appointments,
            doctors, bookings and your healthcare experience.
          </p>
        </motion.div>

        {/* FAQ ITEMS */}
        <div className="space-y-4">
          {faqItems.map((item, index) => {
            const isOpen = openId === item.id;

            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.06,
                }}
                className="group overflow-hidden rounded-2xl bg-white shadow-[0_3px_18px_rgba(23,45,53,0.04)] transition-shadow duration-300 hover:shadow-[0_8px_25px_rgba(23,45,53,0.08)]"
              >
                <button
                  type="button"
                  onClick={() =>
                    setOpenId(isOpen ? null : item.id)
                  }
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-7"
                >
                  <span className={`font-display text-base font-semibold leading-7 transition-colors duration-300 sm:text-lg ${
                    isOpen ? "text-[#315F55]" : "text-[#263F38]"
                  }`}>
                    {item.question}
                  </span>

                  <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${
                    isOpen
                      ? "bg-[#315F55] text-white"
                      : "bg-[#E8EFEB] text-[#315F55] group-hover:bg-[#315F55] group-hover:text-white"
                  }`}>
                    {isOpen ? (
                      <Minus size={17} strokeWidth={2} />
                    ) : (
                      <Plus size={17} strokeWidth={2} />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-5 pb-6 sm:px-7">
                        <div className="h-px w-full bg-[#EEF1EC]" />
                        <p className="pt-4 text-sm leading-7 text-[#75827B] sm:text-base">
                          {item.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
