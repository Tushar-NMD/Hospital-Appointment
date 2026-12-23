"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Star,
  ChevronLeft,
  ChevronRight,
  Quote,
} from "lucide-react";
import { testimonials } from "@/lib/mock-data";
import { SweepButton } from "@/components/home/SweepAction";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const reduceMotion = useReducedMotion();

  const next = () =>
    setCurrent((prev) => (prev + 1) % testimonials.length);

  const prev = () =>
    setCurrent(
      (prev) => (prev - 1 + testimonials.length) % testimonials.length
    );

  return (
    <section
      id="testimonials"
      className="overflow-hidden bg-[#F7F6F2] py-20 sm:py-10"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* SECTION HEADING */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <span className="mb-4 inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#4D8276]">
            Testimonials
          </span>

          <h2 className="font-display text-3xl font-semibold tracking-tight text-[#172D35] sm:text-4xl lg:text-5xl">
            Stories that speak
            <span className="font-serif font-normal italic text-[#4D8276]">
              {" "}for themselves.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-[#667773]">
            Hear from patients and doctors who trust MedCare
            for a simpler and more comfortable healthcare experience.
          </p>
        </motion.div>

        {/* TESTIMONIAL SLIDER */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: EASE_OUT }}
          className="relative mx-auto max-w-5xl"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={reduceMotion ? false : { opacity: 0, x: 35 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, x: -35 }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
              className="relative py-10 sm:py-14"
            >
              {/* QUOTE ICON */}
              <div className="absolute right-2 top-5 text-[#DDE8E0] sm:right-5 sm:top-8">
                <Quote size={55} strokeWidth={1.2} />
              </div>

              {/* RATING */}
              <div className="mb-9 flex justify-center gap-1 sm:justify-start">
                {Array.from({
                  length: testimonials[current].rating,
                }).map((_, i) => (
                  <Star
                    key={i}
                    size={17}
                    className="fill-[#C49A52] text-[#C49A52]"
                  />
                ))}
              </div>

              {/* TESTIMONIAL CONTENT */}
              <blockquote className="relative z-10 mx-auto max-w-4xl text-center font-display text-2xl font-medium leading-relaxed tracking-tight text-[#263F38] sm:text-3xl lg:text-4xl">
                &ldquo;{testimonials[current].content}&rdquo;
              </blockquote>

              {/* USER DETAILS */}
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
                <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-[#D8E5DB]">
                  <Image
                    src={testimonials[current].image}
                    alt={testimonials[current].name}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>

                <div className="text-center sm:text-left">
                  <h3 className="font-display text-base font-semibold text-[#172D35]">
                    {testimonials[current].name}
                  </h3>

                  <p className="mt-1 text-sm font-medium text-[#4D8276]">
                    {testimonials[current].role}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* SLIDER CONTROLS */}
          <div className="mt-9 flex items-center justify-between">
            <p className="text-xs font-medium tracking-wider text-[#87918D]">
              <span className="text-[#315F55]">
                {String(current + 1).padStart(2, "0")}
              </span>
              {" "}/{" "}
              {String(testimonials.length).padStart(2, "0")}
            </p>

            <div className="flex items-center gap-5">
              {/* DOTS */}
              <div className="flex items-center gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === current
                        ? "w-8 bg-[#315F55]"
                        : "w-1.5 bg-[#C9D2C9] hover:bg-[#78958A]"
                    }`}
                    aria-label={`Testimonial ${i + 1}`}
                    aria-current={i === current ? "true" : undefined}
                  />
                ))}
              </div>

              {/* ARROWS with left-to-right background sweep on hover & click */}
              <div className="flex items-center gap-2">
                <SweepButton
                  type="button"
                  onClick={prev}
                  hoverFillClass="bg-[#315F55]"
                  clickFillClass="bg-[#1E4545]"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D7DFD9] bg-transparent text-[#315F55] transition-[color,border-color,transform] duration-300 hover:border-[#315F55] hover:text-white active:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315F55] focus-visible:ring-offset-2"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft size={19} />
                </SweepButton>

                <SweepButton
                  type="button"
                  onClick={next}
                  hoverFillClass="bg-[#315F55]"
                  clickFillClass="bg-[#1E4545]"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D7DFD9] bg-transparent text-[#315F55] transition-[color,border-color,transform] duration-300 hover:border-[#315F55] hover:text-white active:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#315F55] focus-visible:ring-offset-2"
                  aria-label="Next testimonial"
                >
                  <ChevronRight size={19} />
                </SweepButton>
              </div>
            </div>
          </div>
        </motion.div>

        {/* BOTTOM MESSAGE */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 pt-8 text-center"
        />
      </div>
    </section>
  );
}
