"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
} from "framer-motion";
import { Users, Stethoscope, CalendarDays, Star } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "50,000+",
    target: 50000,
    suffix: "+",
    decimals: 0,
    label: "Happy Patients",
    description: "People who trust our care",
  },
  {
    icon: Stethoscope,
    value: "500+",
    target: 500,
    suffix: "+",
    decimals: 0,
    label: "Expert Doctors",
    description: "Experienced healthcare professionals",
  },
  {
    icon: CalendarDays,
    value: "100,000+",
    target: 100000,
    suffix: "+",
    decimals: 0,
    label: "Appointments",
    description: "Bookings made simpler",
  },
  {
    icon: Star,
    value: "4.9/5",
    target: 4.9,
    suffix: "/5",
    decimals: 1,
    label: "Patient Rating",
    description: "Rated by our community",
  },
];

function AnimatedStatValue({
  target,
  suffix,
  decimals,
  fallback,
}: {
  target: number;
  suffix: string;
  decimals: number;
  fallback: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(reduceMotion ? fallback : `0${suffix}`);

  useEffect(() => {
    if (reduceMotion) {
      setDisplay(fallback);
      return;
    }
    if (!inView) return;

    const controls = animate(0, target, {
      duration: 1.35,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => {
        if (decimals > 0) {
          setDisplay(`${latest.toFixed(decimals)}${suffix}`);
        } else {
          setDisplay(`${Math.round(latest).toLocaleString("en-US")}${suffix}`);
        }
      },
    });

    return () => controls.stop();
  }, [inView, target, suffix, decimals, fallback, reduceMotion]);

  return <span ref={ref}>{display}</span>;
}

export default function Statistics() {
  return (
    <section className="bg-[#F7F6F2] py-20 sm:py-24">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#4D8276]">
            Our Impact
          </span>

          <h2 className="font-display text-3xl font-semibold tracking-tight text-[#172D35] sm:text-4xl lg:text-5xl">
            Healthcare built around{" "}
            <span className="font-serif italic font-normal text-[#4D8276]">
              people.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-[#687A7B]">
            Every number represents a step towards making quality healthcare
            more accessible, simple, and reliable.
          </p>
        </motion.div>

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative overflow-hidden rounded-2xl border border-[#E5E5DC] bg-[#FCFBF8] p-7 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#A9C2B7] hover:shadow-[0_14px_38px_rgba(23,45,53,0.08)] sm:p-8"
              >
                {/* Left-to-right bottom accent bar on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-gradient-to-r from-[#1E4545] to-[#4D8276] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                />

                <div className="mb-8 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8EFEB] text-[#315F55] transition-colors duration-300 group-hover:bg-[#315F55] group-hover:text-white">
                    <Icon size={22} strokeWidth={1.7} />
                  </div>

                  <span className="text-xs font-medium tracking-wider text-[#A0AAA3]">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="text-3xl font-semibold tracking-tight text-[#172D35] sm:text-4xl">
                  <AnimatedStatValue
                    target={stat.target}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                    fallback={stat.value}
                  />
                </h3>

                <p className="mt-2 font-semibold text-[#315F55]">
                  {stat.label}
                </p>

                <p className="mt-2 text-sm leading-6 text-[#87918D]">
                  {stat.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
