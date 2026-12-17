
"use client";

import { motion } from "framer-motion";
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

export default function HowItWorks() {
  return (
    <section className="bg-[#F7F6F2] py-20 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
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

          {/* Connecting Line */}
          <div className="absolute left-[12%] right-[12%] top-10 hidden h-px bg-[#D7E1D9] lg:block" />

          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
                className="group relative"
              >
                <div className="relative h-full rounded-2xl border border-[#E5E5DC] bg-[#FCFBF8] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#A9C2B7] hover:shadow-[0_12px_35px_rgba(23,45,53,0.06)] sm:p-8">

                  {/* Icon and Number */}
                  <div className="relative z-10 mb-8 flex items-center justify-between">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#DCE7DF] bg-[#E8EFEB] text-[#315F55] transition-all duration-300 group-hover:bg-[#315F55] group-hover:text-white">
                      <Icon size={27} strokeWidth={1.6} />
                    </div>

                    <span className="font-serif text-4xl italic text-[#D5DED7]">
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
                      <ArrowRight size={14} />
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
