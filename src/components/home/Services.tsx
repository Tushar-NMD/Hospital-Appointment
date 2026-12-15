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
} from "lucide-react";
import Card from "@/components/ui/Card";

const services = [
  {
    icon: Heart,
    title: "Cardiology",
    description: "Heart care specialists for comprehensive cardiovascular treatment",
    color: "bg-red-100 text-red-600",
  },
  {
    icon: Brain,
    title: "Neurology",
    description: "Expert neurologists for brain and nervous system disorders",
    color: "bg-purple-100 text-purple-600",
  },
  {
    icon: Bone,
    title: "Orthopedics",
    description: "Bone and joint specialists for musculoskeletal conditions",
    color: "bg-blue-100 text-blue-600",
  },
  {
    icon: Eye,
    title: "Ophthalmology",
    description: "Eye care professionals for vision problems and eye health",
    color: "bg-cyan-100 text-cyan-600",
  },
  {
    icon: Baby,
    title: "Pediatrics",
    description: "Child healthcare specialists for infants to adolescents",
    color: "bg-pink-100 text-pink-600",
  },
  {
    icon: Pill,
    title: "General Medicine",
    description: "Primary care physicians for overall health management",
    color: "bg-green-100 text-green-600",
  },
  {
    icon: Thermometer,
    title: "Internal Medicine",
    description: "Diagnosis and treatment of adult diseases and conditions",
    color: "bg-orange-100 text-orange-600",
  },
  {
    icon: Scissors,
    title: "Surgery",
    description: "Experienced surgeons for various surgical procedures",
    color: "bg-indigo-100 text-indigo-600",
  },
];

export default function Services() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">
            Medical Specialties
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-4">
            Our Healthcare Services
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Comprehensive medical care across multiple specialties with experienced doctors
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
            >
              <Card hover className="p-6 h-full text-center">
                <div
                  className={`w-14 h-14 ${service.color} rounded-md flex items-center justify-center mx-auto mb-4`}
                >
                  <service.icon className="w-7 h-7" />
                </div>
                <h3 className="font-display font-semibold text-lg text-gray-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {service.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
