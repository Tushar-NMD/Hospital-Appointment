
"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Search, Stethoscope, Loader2 } from "lucide-react";

import ProtectedRoute from "@/components/auth/ProtectedRoute";
import DoctorCard from "@/components/patient/DoctorCard";
import Input from "@/components/ui/Input";
import { useApp } from "@/context/AppContext";
import { DoctorProfile, User } from "@/types";

type Doctor = {
  user: User;
  profile: DoctorProfile;
};

export default function DoctorsPage() {
  const { fetchDoctors } = useApp();

  const [search, setSearch] = useState("");
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);

  const loadDoctors = useCallback(async () => {
    setLoading(true);

    try {
      const data = await fetchDoctors(search.trim() || undefined);
      setDoctors(data);
    } catch (error) {
      console.error("Failed to fetch doctors:", error);
      setDoctors([]);
    } finally {
      setLoading(false);
    }
  }, [fetchDoctors, search]);

  useEffect(() => {
    const timer = setTimeout(() => {
      loadDoctors();
    }, 300);

    return () => clearTimeout(timer);
  }, [loadDoctors]);

  return (
    <ProtectedRoute allowedRole="patient">
      <main className="min-h-screen bg-[#F7F6F2] pt-24 pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-9"
          >
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8EFEB] text-[#315F55]">
                <Stethoscope size={22} strokeWidth={1.8} />
              </div>

              <h1 className="font-display text-3xl font-bold tracking-tight text-[#172D35] sm:text-4xl">
                Find Your Doctor
              </h1>
            </div>

            <p className="max-w-2xl text-sm leading-6 text-[#75827B] sm:text-base">
              Connect with experienced healthcare professionals and find the
              right specialist for your needs.
            </p>
          </motion.div>

          {/* Search */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-9"
          >
            <div className="relative max-w-2xl">
              <Search
                size={19}
                strokeWidth={1.8}
                className="absolute left-4 top-1/2 z-10 -translate-y-1/2 text-[#75827B]"
              />

              <Input
                placeholder="Search by doctor name, specialization..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="h-14 rounded-xl border border-[#DCE5DF] bg-transparent pl-12 text-[#172D35] placeholder:text-[#9AA69F] shadow-sm transition-all focus:border-[#4D8276] focus:ring-2 focus:ring-[#4D8276]/10"
              />
            </div>
          </motion.div>

          {/* Doctors List */}
          {loading ? (
            <div className="flex min-h-[300px] items-center justify-center">
              <div className="flex flex-col items-center gap-3">
                <Loader2
                  size={32}
                  className="animate-spin text-[#315F55]"
                />
                <p className="text-sm text-[#75827B]">
                  Finding available doctors...
                </p>
              </div>
            </div>
          ) : doctors.length === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex min-h-[300px] flex-col items-center justify-center text-center"
            >
              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8EFEB] text-[#315F55]">
                <Stethoscope size={30} strokeWidth={1.5} />
              </div>

              <h2 className="mb-2 text-lg font-semibold text-[#172D35]">
                No doctors found
              </h2>

              <p className="max-w-sm text-sm leading-6 text-[#75827B]">
                We couldn't find any doctors matching your search. Try another
                name or specialization.
              </p>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {doctors.map(({ user, profile }, index) => (
                <motion.div
                  key={user.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(index * 0.05, 0.3),
                  }}
                >
                  <DoctorCard user={user} profile={profile} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </main>
    </ProtectedRoute>
  );
}
