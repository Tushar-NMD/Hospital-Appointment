
"use client";

import { motion } from "framer-motion";
import {
  Heart,
  Brain,
  Bone,
  Eye,
  Baby,
  Pill,
  Thermometer,
  Scissors,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    icon: Heart,
    title: "Cardiology",
    description:
      "Specialized care for your heart, circulation and cardiovascular health.",
    number: "01",
  },
  {
    icon: Brain,
    title: "Neurology",
    description:
      "Expert care for brain, spine and nervous system conditions.",
    number: "02",
  },
  {
    icon: Bone,
    title: "Orthopedics",
    description:
      "Treatment for bone, joint, muscle and mobility-related conditions.",
    number: "03",
  },
  {
    icon: Eye,
    title: "Ophthalmology",
    description:
      "Comprehensive eye examinations and vision care.",
    number: "04",
  },
  {
    icon: Baby,
    title: "Pediatrics",
    description:
      "Dedicated healthcare for infants, children and adolescents.",
    number: "05",
  },
  {
    icon: Pill,
    title: "General Medicine",
    description:
      "Everyday medical care, preventive guidance and health management.",
    number: "06",
  },
  {
    icon: Thermometer,
    title: "Internal Medicine",
    description:
      "Diagnosis and treatment of a wide range of adult health conditions.",
    number: "07",
  },
  {
    icon: Scissors,
    title: "Surgery",
    description:
      "Specialist surgical consultations and treatment planning.",
    number: "08",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="overflow-hidden bg-[#F7F6F2] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-14 flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <span className="mb-4 inline-block text-xs font-semibold uppercase tracking-[0.2em] text-[#4D8276]">
              Medical Specialties
            </span>

            <h2 className="font-display text-3xl font-semibold tracking-tight text-[#172D35] sm:text-4xl lg:text-5xl">
              Our healthcare
              <br />
              <span className="font-serif font-normal italic text-[#4D8276]">
                services.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-base leading-7 text-[#687A7B] lg:pb-2">
            From everyday health concerns to specialized treatments,
            find the right medical expertise for every stage of life.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 gap-x-10 sm:grid-cols-2 lg:grid-cols-4">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.07 }}
                // className="group border-b border-[#DFE4DC] py-8 first:pt-0 sm:first:pt-8 lg:py-9"
                className="group py-8 first:pt-0 sm:first:pt-8 lg:py-9"
              >
                {/* Top Row */}
                <div className="mb-8 flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-[0.15em] text-[#A0AAA3]">
                    {service.number}
                  </span>

                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E8EFEB] text-[#315F55] transition-all duration-300 group-hover:rotate-12 group-hover:bg-[#315F55] group-hover:text-white">
                    <Icon size={21} strokeWidth={1.6} />
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold tracking-tight text-[#172D35] transition-colors duration-300 group-hover:text-[#4D8276]">
                  {service.title}
                </h3>

                <p className="mt-3 min-h-[72px] text-sm leading-6 text-[#7A8984]">
                  {service.description}
                </p>

                {/* Bottom */}
                <div className="mt-6 flex items-center justify-between">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A0AAA3]">
                    Medical Care
                  </span>

                  <ArrowUpRight
                    size={18}
                    className="text-[#A0AAA3] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#315F55]"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
        

        
        </motion.div>

      </div>
    </section>
  );
}
