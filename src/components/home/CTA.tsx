"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";

export default function CTA() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative bg-gradient-to-br from-primary-900 via-primary-800 to-blue-950 rounded-2xl p-12 sm:p-16 overflow-hidden shadow-xl border border-primary-700/40"
        >
          <div className="absolute top-0 right-0 w-72 h-72 bg-primary-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3" />

          <div className="relative text-center">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Take Control of Your Health?
            </h2>
            <p className="text-primary-100 text-lg mb-8 max-w-2xl mx-auto">
              Join thousands of patients and doctors using MedCare for seamless
              healthcare appointment management.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link href="/auth/register?role=patient">
                <Button
                  size="lg"
                  variant="primary"
                  className="border border-primary-400/50 shadow-lg shadow-primary-900/40"
                >
                  Register as Patient
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <Link href="/auth/register?role=doctor">
                <Button
                  size="lg"
                  variant="ghost"
                  className="bg-primary-800/80 text-primary-50 border border-primary-400/40 hover:bg-primary-700 shadow-lg"
                >
                  Register as Doctor
                </Button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
