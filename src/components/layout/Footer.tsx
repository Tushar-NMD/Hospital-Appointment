"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { HeartPulse, Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function Footer() {
  const reduceMotion = useReducedMotion();

  return (
    <footer className="bg-[#172D35] text-white">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* MAIN FOOTER */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
          className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-16"
        >
          {/* BRAND */}
          <div className="lg:pr-6">
            <Link href="/#home" className="mb-6 inline-flex items-center gap-3 group">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1E4545] transition-transform duration-300 group-hover:rotate-[-8deg]">
                <HeartPulse
                  className="h-6 w-6 text-white"
                  strokeWidth={1.8}
                />
              </div>

              <span className="font-display text-2xl font-bold tracking-tight text-white">
                MedCare<span className="text-[#8CB9A8]">.</span>
              </span>
            </Link>

            <p className="max-w-xs text-sm leading-7 text-[#B5C5BF]">
              Your trusted healthcare partner. Making quality healthcare
              accessible through simple appointments and personalized care.
            </p>

            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-[#8CB9A8]">
              Your Health, Our Priority.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h4 className="mb-6 font-display text-base font-semibold text-white">
              Explore
            </h4>

            <ul className="space-y-4 text-sm">
              {[
                { name: "Home", href: "/#home" },
                { name: "Features", href: "/#features" },
                { name: "Testimonials", href: "/#testimonials" },
                { name: "FAQ", href: "/#faq" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group relative inline-flex items-center gap-1 pb-0.5 text-[#B5C5BF] transition-colors duration-300 hover:text-[#8CB9A8]"
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-[#8CB9A8] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* FOR USERS */}
          <div>
            <h4 className="mb-6 font-display text-base font-semibold text-white">
              Get Started
            </h4>

            <ul className="space-y-4 text-sm">
              {[
                { name: "Patient Login", href: "/auth/login?role=patient" },
                { name: "Patient Register", href: "/auth/register?role=patient" },
                { name: "Doctor Login", href: "/auth/login?role=doctor" },
                { name: "Doctor Register", href: "/auth/register?role=doctor" },
              ].map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="group relative inline-block pb-0.5 text-[#B5C5BF] transition-colors duration-300 hover:text-[#8CB9A8]"
                  >
                    {link.name}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-[#8CB9A8] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT */}
          <div>
            <h4 className="mb-6 font-display text-base font-semibold text-white">
              Get in Touch
            </h4>

            <ul className="space-y-5 text-sm text-[#B5C5BF]">
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#8CB9A8]" />
                <span>support@medcare.com</span>
              </li>

              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#8CB9A8]" />
                <span>+91 1800-MEDCARE</span>
              </li>

              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#8CB9A8]" />
                <span className="leading-6">
                  123 Healthcare Avenue,
                  New Delhi, India
                </span>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* BOTTOM FOOTER */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 py-7 text-center sm:flex-row">
          <p className="text-xs text-[#91A69D]">
            © {new Date().getFullYear()} MedCare. All rights reserved.
          </p>

          <p className="text-xs text-[#91A69D]">
            Designed with care for better healthcare.
          </p>
        </div>
      </div>
    </footer>
  );
}
