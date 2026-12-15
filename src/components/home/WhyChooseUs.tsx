"use client";

import { motion } from "framer-motion";
import { Shield, Clock, Award, Heart, CheckCircle, Users } from "lucide-react";

const reasons = [
  {
    icon: Shield,
    title: "100% Secure & Private",
    description: "Your medical data is encrypted and protected with industry-leading security standards",
  },
  {
    icon: Clock,
    title: "24/7 Availability",
    description: "Book appointments anytime, anywhere with our always-available online platform",
  },
  {
    icon: Award,
    title: "Verified Doctors",
    description: "All doctors are thoroughly verified and certified healthcare professionals",
  },
  {
    icon: Heart,
    title: "Patient-Centered Care",
    description: "We prioritize your health and comfort with personalized healthcare solutions",
  },
  {
    icon: CheckCircle,
    title: "Instant Confirmation",
    description: "Get immediate booking confirmation with all appointment details via email",
  },
  {
    icon: Users,
    title: "Trusted Community",
    description: "Join thousands of satisfied patients who trust us for their healthcare needs",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-primary-600 font-semibold text-sm uppercase tracking-wider">
            Our Commitment
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-gray-900 mt-2 mb-4">
            Why Choose MedCare
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Experience the difference with our comprehensive healthcare platform
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="flex gap-4"
            >
              <div className="flex-shrink-0">
                <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-md flex items-center justify-center">
                  <reason.icon className="w-6 h-6" />
                </div>
              </div>
              <div>
                <h3 className="font-display font-semibold text-lg text-gray-900 mb-2">
                  {reason.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
