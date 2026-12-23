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
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  Clock3,
  HeartPulse,
  MoveRight,
} from "lucide-react";
import { heroSlides } from "@/lib/mock-data";
import { SweepLink } from "@/components/home/SweepAction";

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
      {/* HERO */}
      <section
        ref={heroRef}
        className="mx-auto max-w-[1440px] px-5 pb-16 pt-[108px] sm:px-8 sm:pt-28 lg:px-14 lg:pb-24 lg:pt-32"
      >
        <div className="grid items-center gap-12 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16">
          {/* LEFT */}
          <div className="relative z-10">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE_OUT }}
              className="mb-8 flex items-center gap-3"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#DDEBE6] text-[#287565]">
                <HeartPulse size={19} />
              </span>
              <span className="text-xs font-bold uppercase tracking-[0.19em] text-[#52716B]">
                A better way to access healthcare
              </span>
            </motion.div>

            <motion.h1
              initial={reduceMotion ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: EASE_OUT }}
              className="max-w-[650px] font-display text-[46px] font-semibold leading-[1.08] tracking-[-0.045em] text-[#172D35] sm:text-6xl xl:text-[76px]"
            >
              Your health
              <br />
              deserves
              <span className="font-normal italic text-[#4D8276]">
                {" "}your time.
              </span>
            </motion.h1>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.16, ease: EASE_OUT }}
              className="mt-7 max-w-[460px] text-base leading-8 text-[#667773] sm:text-lg"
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
              <SweepLink
                href="/auth/register?role=patient"
                hoverFillClass="bg-[#2D675B]"
                clickFillClass="bg-[#122F2D]"
                className="inline-flex min-h-14 items-center justify-center gap-5 rounded-full bg-[#1E4545] px-7 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(30,69,69,0.2)] transition-[box-shadow,transform] duration-300 hover:shadow-[0_14px_34px_rgba(30,69,69,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4545] focus-visible:ring-offset-4"
              >
                Book an appointment
                <ArrowUpRight
                  size={19}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </SweepLink>

              <SweepLink
                href="/auth/login?role=doctor"
                hoverFillClass="bg-[#1E4545]"
                clickFillClass="bg-[#122F2D]"
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-[#D7DFD9] bg-transparent px-7 text-sm font-semibold text-[#29433E] transition-[color,border-color,transform] duration-300 hover:border-[#1E4545] hover:text-white active:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4545] focus-visible:ring-offset-4"
              >
                Doctor portal
                <ArrowRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </SweepLink>
            </motion.div>

            {/* SMALL TRUST ROW */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32, ease: EASE_OUT }}
              className="mt-10 flex flex-wrap gap-x-6 gap-y-3 border-[#E3E5DE] pt-6"
            >
              {["Simple booking", "Digital token", "Queue tracking"].map(
                (item) => (
                  <span
                    key={item}
                    className="flex items-center gap-2 text-xs font-medium text-[#65766F]"
                  >
                    <Check size={14} className="text-[#4D8276]" />
                    {item}
                  </span>
                )
              )}
            </motion.div>
          </div>

          {/* RIGHT IMAGE COMPOSITION */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.75, delay: 0.14, ease: EASE_OUT }}
            className="relative mx-auto w-full max-w-[650px] lg:ml-auto"
          >
            <div className="relative aspect-[4/4.15] overflow-hidden rounded-[180px_180px_18px_18px] bg-[#DCE7DF] sm:aspect-[5/4.5]">
              <motion.div
                style={{ scale: imageScale, y: imageY }}
                className="relative h-full w-full will-change-transform"
              >
                <Image
                  src={heroSlides[0].image}
                  alt="Doctor providing care to a patient"
                  fill
                  priority
                  sizes="(min-width: 1024px) 52vw, 100vw"
                  className="object-cover"
                />
              </motion.div>

              <div className="absolute inset-0 bg-gradient-to-t from-[#132E2A]/55 via-transparent to-transparent" />

              <div className="absolute bottom-8 left-7 right-7 text-white sm:bottom-10 sm:left-10">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/75">
                  Healthcare, made simpler
                </p>
                <p className="mt-2 max-w-[340px] font-display text-2xl font-medium leading-snug sm:text-3xl">
                  More time for life. Less time in queues.
                </p>
              </div>
            </div>

            {/* APPOINTMENT TOKEN */}
            <motion.div
              style={{ y: tokenY }}
              initial={reduceMotion ? false : { opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3, ease: EASE_OUT }}
              className="absolute -bottom-8 left-3 w-[min(290px,85%)] rounded-xl border border-[#E6E8E1] bg-white p-5 shadow-[0_18px_55px_rgba(24,48,40,0.13)] will-change-transform sm:-left-10 sm:bottom-10"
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

            {/* SMALL DECORATIVE LABEL */}
            <motion.div
              style={{ y: badgeY }}
              initial={reduceMotion ? false : { opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.36, ease: EASE_OUT }}
              className="absolute -right-2 top-8 hidden items-center gap-3 rounded-full border border-white/70 bg-[#F7F6F2] px-4 py-3 shadow-lg will-change-transform sm:flex lg:-right-5"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4D8276] opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#4D8276]" />
              </span>
              <span className="text-xs font-semibold tracking-wide text-[#385B50]">
                Care that respects your time
              </span>
            </motion.div>
          </motion.div>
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
            <SweepLink
              href="/auth/register?role=patient"
              hoverFillClass="bg-[#1E4545]"
              clickFillClass="bg-[#122F2D]"
              className="inline-flex items-center gap-3 rounded-full border border-[#C9D4CC] bg-white/60 px-6 py-3.5 text-sm font-semibold text-[#1E4545] transition-[color,border-color,transform] duration-300 hover:border-[#1E4545] hover:text-white active:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4545] focus-visible:ring-offset-4"
            >
              Start with your appointment
              <MoveRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </SweepLink>
          </div>
        </div>
      </section>
    </main>
  );
}
