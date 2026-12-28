"use client";

import { useRef } from "react";
import Image from "next/image";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  CalendarDays,
  Check,
  Clock3,
  HeartPulse,
} from "lucide-react";
import { heroSlides } from "@/lib/mock-data";
import BookAppointmentButton from "@/components/home/BookAppointmentButton";
import DoctorPortalButton from "@/components/home/DoctorPortalButton";

const steps = [
  {
    number: "01",
    title: "Find your specialist",
    description: "Choose a doctor based on speciality and availability.",
  },
  {
    number: "02",
    title: "Reserve your visit",
    description: "Pick a suitable time and receive your digital token.",
  },
  {
    number: "03",
    title: "Know when to arrive",
    description: "Follow your queue and avoid unnecessary waiting.",
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function HeroCarousel() {
  const heroRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const imageScale = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [1, 1] : [1, 1.07]
  );
  const imageY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [0, 28]
  );
  const tokenY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [0, -36]
  );
  const badgeY = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [0, -18]
  );

  return (
    <main id="home" className="bg-[#F7F6F2] text-[#172D35]">
      {/* HERO - Full Width with Overlay */}
      <section
        ref={heroRef}
        className="relative min-h-[85vh] overflow-hidden"
      >
        {/* Background Image - Full Width */}
        <div className="absolute inset-0">
          <motion.div
            style={{ scale: imageScale, y: imageY }}
            className="relative h-full w-full will-change-transform"
          >
            <Image
              src={heroSlides[0].image}
              alt="Doctor providing care to a patient"
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </motion.div>
          
          {/* Gradient Overlays */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#172D35]/95 via-[#172D35]/75 to-[#172D35]/40" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#172D35]/90 via-transparent to-transparent" />
        </div>

        {/* Content on Top of Image */}
        <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-16 pt-[140px] sm:px-8 sm:pt-32 lg:px-14 lg:pb-24 lg:pt-40">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_auto]">
            {/* LEFT CONTENT */}
            <div className="relative">
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: EASE_OUT }}
                className="mb-8 flex items-center gap-3"
              >
                {/* <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm"> */}
                  {/* <HeartPulse size={19} /> */}
                {/* </span> */}
                <span className="text-xs font-bold uppercase tracking-[0.19em] text-white/90">
                  A better way to access healthcare
                </span>
              </motion.div>

              <motion.h1
                initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT }}
                className="max-w-[650px] font-display text-[46px] font-semibold leading-[1.08] tracking-[-0.045em] text-white sm:text-6xl xl:text-[76px]"
              >
                Your health
                <br />
                deserves
                <span className="font-normal italic text-[#86C5B5]">
                  {" "}your time.
                </span>
              </motion.h1>

              <motion.p
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.16, ease: EASE_OUT }}
                className="mt-7 max-w-[460px] text-base leading-8 text-white/80 sm:text-lg"
              >
                Finding the right doctor should be simple. Book your
                appointment, receive your token and stay updated on
                your turn without waiting around.
              </motion.p>

              {/* ACTIONS */}
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.24, ease: EASE_OUT }}
                className="mt-9 flex flex-col gap-3 sm:flex-row"
              >
                <BookAppointmentButton variant="primary" />
                <DoctorPortalButton />
              </motion.div>

              {/* SMALL TRUST ROW */}
              <motion.div
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.32, ease: EASE_OUT }}
                className="mt-10 flex flex-wrap gap-x-6 gap-y-3 pt-6"
              >
                {["Simple booking", "Digital token", "Queue tracking"].map(
                  (item) => (
                    <span
                      key={item}
                      className="flex items-center gap-2 text-xs font-medium text-white/70"
                    >
                      <Check size={14} className="text-[#86C5B5]" />
                      {item}
                    </span>
                  )
                )}
              </motion.div>
            </div>

            {/* RIGHT SIDE - APPOINTMENT TOKEN CARD */}
            <motion.div
              style={{ y: tokenY }}
              initial={reduceMotion ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3, ease: EASE_OUT }}
              className="w-[min(320px,100%)] rounded-xl border border-white/10 bg-white/95 p-5 shadow-[0_18px_55px_rgba(0,0,0,0.3)] backdrop-blur-sm will-change-transform"
            >
              <div className="flex items-center justify-between border-b border-dashed border-[#DCE2DC] pb-4">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#8A9891]">
                    Appointment preview
                  </p>
                  <p className="mt-1 text-sm font-semibold text-[#263F38]">
                    Your queue token
                  </p>
                </div>

                <span className="rounded-full bg-[#E8F2EB] px-3 py-1 text-[10px] font-bold text-[#39745C]">
                  DEMO
                </span>
              </div>

              <div className="flex items-end justify-between pt-4">
                <div>
                  <p className="text-xs text-[#87938D]">Your number</p>
                  <p className="mt-1 font-display text-5xl font-semibold tracking-tight text-[#1E4545]">
                    015
                  </p>
                </div>

                <div className="pb-1 text-right">
                  <p className="text-xs text-[#87938D]">Now serving</p>
                  <p className="mt-1 text-xl font-semibold text-[#263F38]">
                    013
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center gap-2 border-t border-[#EDF0EA] pt-4 text-xs text-[#6B7B72]">
                <Clock3 size={14} className="text-[#4D8276]" />
                Example queue status · 1 patient ahead
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-[#F7F6F2]">
        <div className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-14 lg:py-20">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
            className="flex flex-col justify-between gap-5 md:flex-row md:items-end"
          >
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#4D8276]">
                The process
              </p>
              <h2 className="mt-4 max-w-[560px] font-display text-3xl font-semibold tracking-[-0.035em] text-[#172D35] sm:text-5xl">
                Three steps. One easier visit.
              </h2>
            </div>

            <p className="max-w-[340px] text-sm leading-7 text-[#75827B]">
              Everything you need to manage your appointment,
              from finding a specialist to knowing when it is your turn.
            </p>
          </motion.div>

          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {steps.map((step, index) => (
              <motion.article
                key={step.number}
                initial={reduceMotion ? false : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.1,
                  ease: EASE_OUT,
                }}
                className="group relative rounded-b-xl px-2 pb-4 pt-6 transition-colors duration-300"
              >
                {/* Animated top border from left on scroll */}
                <motion.span
                  aria-hidden="true"
                  initial={reduceMotion ? false : { scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{
                    duration: 0.7,
                    delay: index * 0.12,
                    ease: EASE_OUT,
                  }}
                  className="absolute inset-x-0 top-0 h-px origin-left bg-[#C9D2C9] transition-colors duration-300 group-hover:bg-[#4D8276]"
                />

                <div className="flex items-center justify-between">
                  <span className="font-display text-4xl font-medium text-[#4D8276] transition-transform duration-300 group-hover:translate-x-1">
                    {step.number}
                  </span>
                  {index === 0 ? (
                    <CalendarDays
                      size={21}
                      className="text-[#78958A] transition-colors duration-300 group-hover:text-[#1E4545]"
                    />
                  ) : index === 1 ? (
                    <HeartPulse
                      size={21}
                      className="text-[#78958A] transition-colors duration-300 group-hover:text-[#1E4545]"
                    />
                  ) : (
                    <Clock3
                      size={21}
                      className="text-[#78958A] transition-colors duration-300 group-hover:text-[#1E4545]"
                    />
                  )}
                </div>

                <h3 className="mt-7 text-lg font-semibold text-[#263F38] transition-colors duration-300 group-hover:text-[#1E4545]">
                  {step.title}
                </h3>

                <p className="mt-3 max-w-[310px] text-sm leading-7 text-[#75827B]">
                  {step.description}
                </p>
              </motion.article>
            ))}
          </div>

          <div className="mt-14 flex justify-end">
            <BookAppointmentButton 
              variant="secondary"
              showIcon={true}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
