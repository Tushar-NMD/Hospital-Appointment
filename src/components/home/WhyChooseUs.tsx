
"use client";

import { motion } from "framer-motion";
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

export default function WhyChooseUs() {
  return (
    // <section className="border-t border-[#E5E5DC] bg-[#F7F6F2] py-20 sm:py-24">
    // <section className="bg-[#F7F6F2] py-12 sm:py-16">
    <section className="bg-[#F7F6F2] pt-4 pb-20 sm:pt-6 sm:pb-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">

        {/* SECTION HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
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
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                }}
                className="group border-t border-[#D8DED5] pt-7"
              >
                {/* ICON AND NUMBER */}
                <div className="mb-7 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8EFEB] text-[#315F55] transition-all duration-300 group-hover:bg-[#315F55] group-hover:text-white">
                    <Icon size={22} strokeWidth={1.7} />
                  </div>

                  <span className="font-display text-sm font-medium tracking-wider text-[#A0AAA3]">
                    0{index + 1}
                  </span>
                </div>

                {/* CONTENT */}
                <h3 className="font-display text-lg font-semibold text-[#263F38] transition-colors duration-300 group-hover:text-[#4D8276]">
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
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 flex flex-col items-center justify-center pt-9 text-center sm:flex-row sm:gap-3"
        >
         
        </motion.div>

      </div>
    </section>
  );
}
