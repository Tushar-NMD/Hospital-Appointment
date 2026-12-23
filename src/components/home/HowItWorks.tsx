"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  UserPlus,
  Search,
  CalendarDays,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

const steps = [
  {
    icon: UserPlus,
    title: "Create Your Account",
    description:
      "Get started in minutes. Create your patient account with a few basic details.",
  },
  {
    icon: Search,
    title: "Find Your Doctor",
    description:
      "Explore experienced doctors, compare profiles and find the right specialist.",
  },
  {
    icon: CalendarDays,
    title: "Book Your Visit",
    description:
      "Choose a convenient date and available time slot that works for you.",
  },
  {
    icon: CheckCircle2,
    title: "Get The Care You Need",
    description:
      "Visit your doctor, receive expert guidance and take the next step towards better health.",
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function HowItWorks() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-[#F7F6F2] py-20 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Section Heading */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
          className="mx-auto mb-16 max-w-2xl text-center"
        >
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#4D8276]">
            Simple Process
          </span>

          <h2 className="font-display text-3xl font-semibold tracking-tight text-[#172D35] sm:text-4xl lg:text-5xl">
            Better healthcare,
            <br />
            <span className="font-serif italic font-normal text-[#4D8276]">
              made simple.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-[#687A7B]">
            From finding the right specialist to booking your visit,
            getting quality healthcare has never been easier.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="relative grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {/* Connecting Line drawn left-to-right on scroll */}
          <motion.div
            aria-hidden="true"
            initial={reduceMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.9, delay: 0.15, ease: EASE_OUT }}
            className="absolute left-[12%] right-[12%] top-10 hidden h-px origin-left bg-[#C9D6CE] lg:block"
          />

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.title}
                initial={reduceMotion ? false : { opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.12,
                  ease: EASE_OUT,
                }}
                className="group relative"
              >
                <div className="relative h-full overflow-hidden rounded-2xl border border-[#E5E5DC] bg-[#FCFBF8] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#A9C2B7] hover:shadow-[0_14px_38px_rgba(23,45,53,0.08)] sm:p-8">
                  {/* Left-to-right bottom accent bar on hover */}
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#1E4545] to-[#4D8276] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                  />

                  {/* Icon and Number */}
                  <div className="relative z-10 mb-8 flex items-center justify-between">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#DCE7DF] bg-[#E8EFEB] text-[#315F55] transition-all duration-300 group-hover:bg-[#315F55] group-hover:text-white">
                      <Icon size={27} strokeWidth={1.6} />
                    </div>

                    <span className="font-serif text-4xl italic text-[#D5DED7] transition-colors duration-300 group-hover:text-[#9CB7AA]">
                      0{index + 1}
                    </span>
                  </div>

                  {/* Content */}
                  <h3 className="mb-3 text-xl font-semibold tracking-tight text-[#172D35]">
                    {step.title}
                  </h3>

                  <p className="text-sm leading-7 text-[#7A8984]">
                    {step.description}
                  </p>

                  {/* Bottom Indicator */}
                  <div className="mt-7 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#4D8276]">
                    <span>Step {index + 1}</span>
                    {index < steps.length - 1 && (
                      <ArrowRight
                        size={14}
                        className="transition-transform duration-300 group-hover:translate-x-1"
                      />
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
