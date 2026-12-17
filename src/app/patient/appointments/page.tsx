
"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  Clock,
  Hash,
  Mail,
  History,
  IndianRupee,
  CreditCard,
  Loader2,
  RefreshCw,
  Stethoscope,
  FileText,
  Activity,
} from "lucide-react";
import Link from "next/link";

import ProtectedRoute from "@/components/auth/ProtectedRoute";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import WaitingProgressLine from "@/components/patient/WaitingProgressLine";
import CancelRequestSection from "@/components/patient/CancelRequestSection";
import { useApp } from "@/context/AppContext";
import { Appointment } from "@/types";

import {
  formatCurrency,
  formatDate,
  getPaymentMethodLabel,
  getPaymentStatusColor,
  getPaymentStatusLabel,
  getStatusColor,
  getStatusLabel,
} from "@/lib/utils";

const POLL_INTERVAL = 5000;

function isLiveAppointment(apt: Appointment) {
  return ["waiting", "confirmed", "in-progress"].includes(apt.status);
}

export default function PatientAppointmentsPage() {
  const { fetchPatientAppointments, requestCancelAppointment } = useApp();

  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadAppointments = useCallback(
    async (silent = false) => {
      if (!silent) setRefreshing(true);

      try {
        const data = await fetchPatientAppointments();
        setAppointments(data);
      } catch (error) {
        console.error("Failed to load appointments:", error);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [fetchPatientAppointments]
  );

  useEffect(() => {
    loadAppointments();
  }, [loadAppointments]);

  const hasLiveAppointments = appointments.some(isLiveAppointment);

  useEffect(() => {
    if (!hasLiveAppointments) return;

    const interval = setInterval(() => {
      loadAppointments(true);
    }, POLL_INTERVAL);

    return () => clearInterval(interval);
  }, [hasLiveAppointments, loadAppointments]);

  return (
    <ProtectedRoute allowedRole="patient">
      <main className="min-h-screen bg-[#F7F6F2] pt-24 pb-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-9"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="mb-3 flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8EFEB] text-[#315F55]">
                    <History size={22} strokeWidth={1.8} />
                  </div>

                  <h1 className="font-display text-3xl font-bold tracking-tight text-[#172D35] sm:text-4xl">
                    My Appointments
                  </h1>
                </div>

                <p className="text-sm leading-6 text-[#75827B] sm:text-base">
                  Track your appointments, monitor queue status and manage
                  your bookings.
                </p>
              </div>

              {hasLiveAppointments && (
                <div className="flex items-center gap-2 rounded-full bg-[#E8EFEB] px-3.5 py-2 text-xs font-medium text-[#315F55]">
                  <RefreshCw
                    size={14}
                    className={refreshing ? "animate-spin" : ""}
                  />
                  Live updates · 5s
                </div>
              )}
            </div>
          </motion.div>

          {/* Loading */}
          {loading ? (
            <div className="flex min-h-[300px] flex-col items-center justify-center gap-3">
              <Loader2
                size={32}
                className="animate-spin text-[#315F55]"
              />
              <p className="text-sm text-[#75827B]">
                Loading your appointments...
              </p>
            </div>
          ) : appointments.length === 0 ? (

            /* Empty State */
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="rounded-2xl border border-[#E3E9E4] bg-transparent p-10 text-center shadow-sm sm:p-14">
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8EFEB] text-[#315F55]">
                  <Calendar size={30} strokeWidth={1.6} />
                </div>

                <h2 className="mb-2 font-display text-xl font-bold text-[#172D35]">
                  No appointments yet
                </h2>

                <p className="mx-auto mb-6 max-w-sm text-sm leading-6 text-[#75827B]">
                  {/* You haven't booked any appointments. Find a doctor and */}
                  You haven&apos;t booked any appointments. Find a doctor and
                  schedule your first consultation.
                </p>

                <Link
                  href="/patient/doctors"
                  className="inline-flex items-center justify-center rounded-xl bg-[#315F55] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#264C43]"
                >
                  Browse Doctors
                </Link>
              </Card>
            </motion.div>
          ) : (

            /* Appointments List */
            <div className="space-y-5">
              {appointments.map((apt, index) => (
                <motion.div
                  key={apt.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.35,
                    delay: Math.min(index * 0.05, 0.3),
                  }}
                >
                  <Card className="overflow-hidden rounded-2xl border border-[#E3E9E4] bg-transparent shadow-sm transition-all duration-300 hover:border-[#B5C9BF] hover:shadow-md">
                    <div className="p-5 sm:p-6">

                      {/* Appointment Header */}
                      <div className="mb-5 flex flex-wrap items-start justify-between gap-4">
                        <div className="min-w-0 flex-1">
                          <div className="mb-2 flex flex-wrap items-center gap-2">
                            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E8EFEB] text-[#315F55]">
                              <Stethoscope size={18} />
                            </div>

                            <h3 className="font-display text-lg font-bold text-[#172D35]">
                              {apt.doctorName}
                            </h3>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            <Badge className={getStatusColor(apt.status)}>
                              {getStatusLabel(apt.status)}
                            </Badge>

                            <Badge
                              className={getPaymentStatusColor(
                                apt.paymentStatus
                              )}
                            >
                              {getPaymentStatusLabel(apt.paymentStatus)}
                            </Badge>
                          </div>
                        </div>

                        <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#E8EFEB]">
                          <span className="font-display text-xl font-bold text-[#315F55]">
                            #{apt.serialNumber}
                          </span>
                        </div>
                      </div>

                      {/* Appointment Details */}
                      <div className="grid gap-4 rounded-xl bg-[#F0F1ED] p-4 sm:grid-cols-2">
                        <div className="flex items-center gap-3">
                          <Calendar size={17} className="shrink-0 text-[#4D8276]" />
                          <div>
                            <p className="text-xs text-[#9AA69F]">
                              Appointment Date
                            </p>
                            <p className="text-sm font-medium text-[#172D35]">
                              {formatDate(apt.date)}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <Clock size={17} className="shrink-0 text-[#4D8276]" />
                          <div>
                            <p className="text-xs text-[#9AA69F]">
                              Time Slot
                            </p>
                            <p className="text-sm font-medium text-[#172D35]">
                              {apt.timeSlot}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <Hash size={17} className="shrink-0 text-[#4D8276]" />
                          <div>
                            <p className="text-xs text-[#9AA69F]">
                              Serial Number
                            </p>
                            <p className="text-sm font-medium text-[#172D35]">
                              #{apt.serialNumber}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <IndianRupee size={17} className="shrink-0 text-[#4D8276]" />
                          <div>
                            <p className="text-xs text-[#9AA69F]">
                              Consultation Fee
                            </p>
                            <p className="text-sm font-semibold text-[#172D35]">
                              {formatCurrency(apt.consultationFee)}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <CreditCard size={17} className="shrink-0 text-[#4D8276]" />
                          <div>
                            <p className="text-xs text-[#9AA69F]">
                              Payment Method
                            </p>
                            <p className="text-sm font-medium text-[#172D35]">
                              {getPaymentMethodLabel(apt.paymentMethod)}
                            </p>
                          </div>
                        </div>

                        {apt.emailSent && (
                          <div className="flex items-center gap-3">
                            <Mail size={17} className="shrink-0 text-[#4D8276]" />
                            <div>
                              <p className="text-xs text-[#9AA69F]">
                                Notification
                              </p>
                              <p className="text-sm font-medium text-[#315F55]">
                                Email sent
                              </p>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Live Queue Status - Compact Width */}
                      {apt.queueInfo && isLiveAppointment(apt) && (
                        <div className="mt-5 max-w-2xl">
                          <WaitingProgressLine
                            status={apt.status}
                            queueInfo={apt.queueInfo}
                          />
                        </div>
                      )}

                      {/* Symptoms */}
                      {apt.symptoms && (
                        <div className="mt-5 max-w-2xl rounded-xl border border-[#E3E9E4] bg-transparent p-4">
                          <div className="mb-2 flex items-center gap-2">
                            <Activity size={16} className="text-[#4D8276]" />
                            <span className="text-sm font-semibold text-[#172D35]">
                              Symptoms
                            </span>
                          </div>

                          <p className="text-sm leading-6 text-[#75827B]">
                            {apt.symptoms}
                          </p>
                        </div>
                      )}

                      {/* Doctor Notes */}
                      {apt.notes && (
                        <div className="mt-3 max-w-2xl rounded-xl border border-[#DCE8E1] bg-[#E8EFEB] p-4">
                          <div className="mb-2 flex items-center gap-2">
                            <FileText size={16} className="text-[#315F55]" />
                            <span className="text-sm font-semibold text-[#315F55]">
                              Doctor Notes
                            </span>
                          </div>

                          <p className="text-sm leading-6 text-[#526E64]">
                            {apt.notes}
                          </p>
                        </div>
                      )}

                      {/* Cancellation */}
                      {isLiveAppointment(apt) && (
                        <div className="mt-5 border-t border-[#E3E9E4] pt-4">
                          <CancelRequestSection
                            appointment={apt}
                            onSubmit={requestCancelAppointment}
                            onSuccess={() => loadAppointments(true)}
                          />
                        </div>
                      )}
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </main>
    </ProtectedRoute>
  );
}
