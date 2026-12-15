"use client";

import { motion } from "framer-motion";
import { Users, Stethoscope, Calendar, Star } from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "50,000+",
    label: "Happy Patients",
    color: "bg-blue-100 text-blue-600",
  },
  {
    icon: Stethoscope,
    value: "500+",
    label: "Expert Doctors",
    color: "bg-green-100 text-green-600",
  },
  {
    icon: Calendar,
    value: "100,000+",
    label: "Appointments Booked",
    color: "bg-purple-100 text-purple-600",
  },
  {
    icon: Star,
    value: "4.9/5",
    label: "Average Rating",
    color: "bg-orange-100 text-orange-600",
  },
];

export default function Statistics() {
  return (
    <section className="py-20 bg-gradient-to-br from-primary-600 to-primary-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
            Trusted by Thousands
          </h2>
          <p className="text-white/90 text-lg max-w-2xl mx-auto">
            Join our growing community of satisfied patients and healthcare professionals
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-md p-6 text-center hover:bg-white/20 transition-all duration-300"
            >
              <div className={`w-14 h-14 ${stat.color} rounded-md flex items-center justify-center mx-auto mb-4`}>
                <stat.icon className="w-7 h-7" />
              </div>
              <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-white/80 font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
