"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  Shield,
  Clock,
  Award,
  Heart,
  CheckCircle,
  Users,
} from "lucide-react";

const reasons = [
  {
    icon: Shield,
    title: "100% Secure & Private",
    description:
      "Your medical data is encrypted and protected with industry-leading security standards.",
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    description:
      "Book appointments anytime, anywhere with our always-available online platform.",
  },
  {
    icon: Award,
    title: "Verified Doctors",
    description:
      "All doctors are thoroughly verified and certified healthcare professionals.",
  },
  {
    icon: Heart,
    title: "Patient-Centered Care",
    description:
      "We prioritize your health and comfort with personalized healthcare solutions.",
  },
  {
    icon: CheckCircle,
    title: "Instant Confirmation",
    description:
      "Get immediate booking confirmation with all appointment details via email.",
  },
  {
    icon: Users,
    title: "Trusted Community",
    description:
      "Join thousands of satisfied patients who trust us for their healthcare needs.",
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function WhyChooseUs() {
  const reduceMotion = useReducedMotion();

  return (
    <section className="bg-[#F7F6F2] pb-20 pt-4 sm:pb-24 sm:pt-6">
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
            Our Commitment
          </span>

          <h2 className="font-display text-3xl font-semibold tracking-tight text-[#172D35] sm:text-4xl lg:text-5xl">
            Care you can trust,
            <span className="font-serif font-normal italic text-[#4D8276]">
              {" "}every step.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-[#667773]">
            We believe healthcare should be simple, secure, and centered
            around you. Here is what makes your experience with MedCare different.
          </p>
        </motion.div>

        {/* REASONS GRID */}
        <div className="grid gap-x-12 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {reasons.map((reason, index) => {
            const Icon = reason.icon;

            return (
              <motion.article
                key={reason.title}
                initial={reduceMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                  ease: EASE_OUT,
                }}
                className="group relative pt-7"
              >
                {/* Animated base line drawing left-to-right on scroll */}
                <motion.span
                  aria-hidden="true"
                  initial={reduceMotion ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{
                    duration: 0.65,
                    delay: index * 0.07,
                    ease: EASE_OUT,
                  }}
                  className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left bg-[#D8DED5]"
                />

                {/* Accent top border sweep left-to-right on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-[#315F55] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                />

                {/* ICON AND NUMBER */}
                <div className="mb-7 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8EFEB] text-[#315F55] transition-all duration-300 group-hover:bg-[#315F55] group-hover:text-white">
                    <Icon size={22} strokeWidth={1.7} />
                  </div>

                  <span className="font-display text-sm font-medium tracking-wider text-[#A0AAA3] transition-colors duration-300 group-hover:text-[#4D8276]">
                    0{index + 1}
                  </span>
                </div>

                {/* CONTENT */}
                <h3 className="font-display text-lg font-semibold text-[#263F38] transition-colors duration-300 group-hover:text-[#315F55]">
                  {reason.title}
                </h3>

                <p className="mt-3 max-w-[340px] text-sm leading-7 text-[#75827B]">
                  {reason.description}
                </p>
              </motion.article>
            );
          })}
        </div>

        {/* BOTTOM MESSAGE */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 flex flex-col items-center justify-center pt-9 text-center sm:flex-row sm:gap-3"
        />
      </div>
    </section>
  );
}
