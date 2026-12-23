"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import {
  CalendarDays,
  Users,
  Mail,
  Clock3,
  ShieldCheck,
  Activity,
  ArrowUpRight,
} from "lucide-react";
import { SweepLink } from "@/components/home/SweepAction";

const features = [
  {
    icon: CalendarDays,
    title: "Effortless Appointment Booking",
    description:
      "Find the right doctor, explore available slots and schedule your appointment without unnecessary calls or waiting.",
    number: "01",
  },
  {
    icon: Users,
    title: "Doctors You Can Trust",
    description:
      "Explore doctor profiles with qualifications, specializations, experience and patient reviews.",
    number: "02",
  },
  {
    icon: Mail,
    title: "Instant Email Confirmations",
    description:
      "Get appointment details, confirmation updates and your serial number directly in your inbox.",
    number: "03",
  },
  {
    icon: Clock3,
    title: "Smart Queue Management",
    description:
      "Know your token number and follow your queue position for a more organized visit.",
    number: "04",
  },
  {
    icon: ShieldCheck,
    title: "Privacy Comes First",
    description:
      "Patient information is handled with security-focused practices and access controls.",
    number: "05",
  },
  {
    icon: Activity,
    title: "Live Appointment Updates",
    description:
      "Stay informed as appointment statuses change from confirmed to waiting and completed.",
    number: "06",
  },
];

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

export default function Features() {
  const sectionRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const ringRotate = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [0, 35]
  );

  return (
    <section
      ref={sectionRef}
      id="features"
      className="overflow-hidden bg-[#F7F6F2] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Heading */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: EASE_OUT }}
          className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#4D8276]">
              Why Choose MedCare
            </span>

            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#172D35] sm:text-4xl lg:text-5xl">
              Thoughtful features.
              <br />
              <span className="font-serif font-normal italic text-[#4D8276]">
                Better experiences.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-base leading-7 text-[#687A7B] lg:pb-2">
            Everything you need to make your healthcare journey
            simpler, more organized and more connected.
          </p>
        </motion.div>

        {/* Featured Layout */}
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Featured Main Feature */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, x: -26 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: EASE_OUT }}
            className="relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[28px] bg-[#244C47] p-8 text-white shadow-[0_20px_50px_rgba(23,45,53,0.12)] sm:p-10 lg:col-span-5 lg:min-h-[480px]"
          >
            <motion.div
              style={{ rotate: ringRotate }}
              className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border border-dashed border-white/15"
            />
            <div className="pointer-events-none absolute -right-10 -top-10 h-52 w-52 rounded-full border border-white/10" />

            <div className="relative z-10 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/60">
                Featured Benefit
              </span>

              <span className="text-sm text-white/50">01 / 06</span>
            </div>

            <div className="relative z-10">
              <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-[#C8DED1]">
                <CalendarDays size={30} strokeWidth={1.5} />
              </div>

              <h3 className="max-w-sm text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                Healthcare appointments, on your terms.
              </h3>

              <p className="mt-5 max-w-sm text-sm leading-7 text-white/65">
                Discover doctors, check their availability and book
                appointments at a time that fits your schedule.
              </p>

              <SweepLink
                href="/auth/register?role=patient"
                hoverFillClass="bg-[#4D8276]"
                clickFillClass="bg-[#163330]"
                className="mt-8 inline-flex items-center gap-3 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-sm font-medium text-[#E4F0E9] transition-[color,border-color,transform] duration-300 hover:border-[#8CB9A8] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#244C47]"
              >
                Simple. Convenient. Reliable.
                <ArrowUpRight
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </SweepLink>
            </div>
          </motion.div>

          {/* Other Features */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#DFE4DC]">
              {features.slice(1).map((feature, index) => {
                const Icon = feature.icon;

                return (
                  <motion.div
                    key={feature.title}
                    initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.08,
                      ease: EASE_OUT,
                    }}
                    className="group relative isolate flex gap-5 overflow-hidden rounded-xl px-3 py-6 first:pt-4 last:pb-4 sm:gap-7 sm:px-4"
                  >
                    {/* Left-to-right soft background wash on hover */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 -z-10 origin-left scale-x-0 bg-[#EEF3EE] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                    />

                    <div className="flex shrink-0 flex-col items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#E8EFEB] text-[#315F55] transition-colors duration-300 group-hover:bg-[#315F55] group-hover:text-white">
                        <Icon size={21} strokeWidth={1.7} />
                      </div>

                      <span className="text-[10px] font-semibold tracking-widest text-[#A0AAA3]">
                        {feature.number}
                      </span>
                    </div>

                    <div className="flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="text-lg font-semibold tracking-tight text-[#172D35] transition-colors group-hover:text-[#315F55] sm:text-xl">
                          {feature.title}
                        </h3>

                        <ArrowUpRight
                          size={18}
                          className="shrink-0 text-[#A0AAA3] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#315F55]"
                        />
                      </div>

                      <p className="mt-2 max-w-lg text-sm leading-7 text-[#7A8984]">
                        {feature.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
