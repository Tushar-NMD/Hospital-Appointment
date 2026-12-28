
"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Users,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Calendar,
  Settings,
  IndianRupee,
  CreditCard,
  Loader2,
  TrendingUp,
} from "lucide-react";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import AppointmentRow from "@/components/doctor/AppointmentRow";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { useApp } from "@/context/AppContext";
import { Appointment, AppointmentStatus } from "@/types";
import { getTodayString, formatDate, formatCurrency } from "@/lib/utils";

type FilterStatus = "all" | AppointmentStatus;
type TimeFilter = "today" | "week" | "month" | "all";

export default function DoctorDashboardPage() {
  const router = useRouter();
  const { user, doctorProfile, fetchDoctorAppointments } = useApp();
  const [filter, setFilter] = useState<FilterStatus>("all");
  const [timeFilter, setTimeFilter] = useState<TimeFilter>("today");
  const [selectedDate, setSelectedDate] = useState(getTodayString());
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [stats, setStats] = useState({
    total: 0,
    waiting: 0,
    confirmed: 0,
    inProgress: 0,
    completed: 0,
    cancelled: 0,
    paymentPending: 0,
    paymentCollected: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user && doctorProfile && !doctorProfile.profileComplete) {
      router.push("/doctor/profile");
    }
  }, [user, doctorProfile, router]);

  const loadAppointments = useCallback(async () => {
    setLoading(true);
    
    // For week, month, and all filters, don't send date param to get all appointments
    const dateParam = timeFilter === "today" ? selectedDate : "";
    
    const data = await fetchDoctorAppointments(dateParam);
    
    // Filter appointments based on time filter
    let filteredAppointments = data.appointments;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (timeFilter === "today") {
      // Show only today's appointments
      filteredAppointments = data.appointments.filter((apt: Appointment) => {
        const aptDate = new Date(apt.date);
        aptDate.setHours(0, 0, 0, 0);
        return aptDate.getTime() === today.getTime();
      });
    } else if (timeFilter === "week") {
      // Show last 7 days
      const weekAgo = new Date(today);
      weekAgo.setDate(today.getDate() - 7);
      
      filteredAppointments = data.appointments.filter((apt: Appointment) => {
        const aptDate = new Date(apt.date);
        aptDate.setHours(0, 0, 0, 0);
        return aptDate >= weekAgo && aptDate <= today;
      });
    } else if (timeFilter === "month") {
      // Show last 30 days
      const monthAgo = new Date(today);
      monthAgo.setDate(today.getDate() - 30);
      
      filteredAppointments = data.appointments.filter((apt: Appointment) => {
        const aptDate = new Date(apt.date);
        aptDate.setHours(0, 0, 0, 0);
        return aptDate >= monthAgo && aptDate <= today;
      });
    }
    // else timeFilter === "all" - show all appointments (no filtering)
    
    setAppointments(filteredAppointments);
    
    // Recalculate stats for filtered data
    const active = filteredAppointments.filter((a: Appointment) => a.status !== "cancelled");
    const recalculatedStats = {
      total: filteredAppointments.length,
      waiting: filteredAppointments.filter((a: Appointment) => a.status === "waiting").length,
      confirmed: filteredAppointments.filter((a: Appointment) => a.status === "confirmed").length,
      inProgress: filteredAppointments.filter((a: Appointment) => a.status === "in-progress").length,
      completed: filteredAppointments.filter((a: Appointment) => a.status === "completed").length,
      cancelled: filteredAppointments.filter((a: Appointment) => a.status === "cancelled").length,
      paymentPending: active.filter((a: Appointment) => a.paymentStatus === "pending").length,
      paymentCollected: active
        .filter((a: Appointment) => a.paymentStatus === "paid")
        .reduce((sum: number, a: Appointment) => sum + a.consultationFee, 0),
    };
    
    setStats(recalculatedStats);
    setLoading(false);
  }, [fetchDoctorAppointments, selectedDate, timeFilter]);

  useEffect(() => {
    loadAppointments();
  }, [loadAppointments]);

  const filtered =
    filter === "all"
      ? appointments
      : appointments.filter((a) => a.status === filter);

  const statCards = [
    {
      label: "Total Today",
      value: stats.total,
      icon: Users,
      color: "bg-[#E1EBE4] text-[#315F55]",
    },
    {
      label: "Waiting",
      value: stats.waiting,
      icon: AlertCircle,
      color: "bg-[#F3EEDC] text-[#8A7440]",
    },
    {
      label: "Confirmed",
      value: stats.confirmed,
      icon: Clock,
      color: "bg-[#E5ECE8] text-[#526E64]",
    },
    {
      label: "In Progress",
      value: stats.inProgress,
      icon: Calendar,
      color: "bg-[#E8EFEB] text-[#526E64]",
    },
    {
      label: "Completed",
      value: stats.completed,
      icon: CheckCircle,
      color: "bg-[#DCECE2] text-[#347451]",
    },
    {
      label: "Cancelled",
      value: stats.cancelled,
      icon: XCircle,
      color: "bg-[#F5E7E5] text-[#B45B54]",
    },
  ];

  const filters: { key: FilterStatus; label: string }[] = [
    { key: "all", label: "All" },
    { key: "waiting", label: "Waiting" },
    { key: "confirmed", label: "Confirmed" },
    { key: "in-progress", label: "In Progress" },
    { key: "completed", label: "Completed" },
    { key: "cancelled", label: "Cancelled" },
  ];

  return (
    <ProtectedRoute allowedRole="doctor">
      <div className="min-h-screen bg-[#F0F4F0] pt-24 pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8"
          >
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-[#E1EBE4] rounded-xl flex items-center justify-center">
                  <LayoutDashboard className="w-5 h-5 text-[#315F55]" />
                </div>
                <h1 className="font-display text-3xl font-bold text-[#243D35]">
                  Doctor Dashboard
                </h1>
              </div>
              <p className="text-[#6B8278]">
                Welcome, {user?.name}. Manage your daily patient appointments.
              </p>
            </div>

            <Link href="/doctor/profile">
              <Button
                variant="outline"
                size="sm"
                className="!border-[#6B9B89] !text-[#315F55] hover:!bg-[#E1EBE4]"
              >
                <Settings className="w-4 h-4" />
                Edit Profile
              </Button>
            </Link>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
            {statCards.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="p-4 !border-[#DCE8E1]">
                  <div
                    className={`w-8 h-8 rounded-lg ${stat.color} flex items-center justify-center mb-2`}
                  >
                    <stat.icon className="w-4 h-4" />
                  </div>
                  <div className="text-2xl font-bold text-[#243D35]">
                    {stat.value}
                  </div>
                  <div className="text-xs text-[#6B8278]">{stat.label}</div>
                </Card>
              </motion.div>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 gap-4 mb-6">
            <Card className="p-4 flex items-center gap-4 !border-[#DCE8E1]">
              <div className="w-10 h-10 rounded-xl bg-[#F3EEDC] text-[#8A7440] flex items-center justify-center">
                <CreditCard className="w-5 h-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#243D35]">
                  {stats.paymentPending}
                </p>
                <p className="text-sm text-[#6B8278]">Payments Pending</p>
              </div>
            </Card>

            <Card className="p-4 flex items-center gap-4 !border-[#DCE8E1]">
              <div className="w-10 h-10 rounded-xl bg-[#DCECE2] text-[#347451] flex items-center justify-center">
                <IndianRupee className="w-5 h-5" />
              </div>
              <div>
                <p className="text-2xl font-bold text-[#243D35]">
                  {formatCurrency(stats.paymentCollected)}
                </p>
                <p className="text-sm text-[#6B8278]">
                  {timeFilter === "today" ? "Collected Today" : timeFilter === "week" ? "Collected (7 Days)" : timeFilter === "month" ? "Collected (30 Days)" : "Total Collected"}
                </p>
              </div>
            </Card>
          </div>

          <Card className="p-4 mb-6 !border-[#DCE8E1]">
            <div className="flex flex-col gap-4">
              {/* Time Filter Tabs */}
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-[#315F55]" />
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setTimeFilter("today")}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      timeFilter === "today"
                        ? "bg-[#315F55] text-white shadow-sm"
                        : "bg-[#E8EFEB] text-[#526E64] hover:bg-[#DCE8E1]"
                    }`}
                  >
                    Today
                  </button>
                  <button
                    onClick={() => setTimeFilter("week")}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      timeFilter === "week"
                        ? "bg-[#315F55] text-white shadow-sm"
                        : "bg-[#E8EFEB] text-[#526E64] hover:bg-[#DCE8E1]"
                    }`}
                  >
                    Last 7 Days
                  </button>
                  <button
                    onClick={() => setTimeFilter("month")}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      timeFilter === "month"
                        ? "bg-[#315F55] text-white shadow-sm"
                        : "bg-[#E8EFEB] text-[#526E64] hover:bg-[#DCE8E1]"
                    }`}
                  >
                    Last 30 Days
                  </button>
                  <button
                    onClick={() => setTimeFilter("all")}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      timeFilter === "all"
                        ? "bg-[#315F55] text-white shadow-sm"
                        : "bg-[#E8EFEB] text-[#526E64] hover:bg-[#DCE8E1]"
                    }`}
                  >
                    All Time
                  </button>
                </div>
              </div>
              
              {/* Status Filter and Date Picker */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                {timeFilter === "today" && (
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-[#315F55]" />
                    <div>
                      <input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="px-3 py-1.5 rounded-lg border border-[#C7D9CE] bg-[#F8FAF8] text-[#315F55] text-sm focus:outline-none focus:ring-2 focus:ring-[#6B9B89]"
                      />
                      <p className="text-xs text-[#6B8278] mt-1">
                        {formatDate(selectedDate)}
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  {filters.map((f) => (
                    <button
                      key={f.key}
                      onClick={() => setFilter(f.key)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                        filter === f.key
                          ? "bg-[#315F55] text-white shadow-sm"
                          : "bg-[#E8EFEB] text-[#526E64] hover:bg-[#DCE8E1]"
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          <div>
            <h2 className="font-display font-semibold text-lg text-[#243D35] mb-4">
              {timeFilter === "today" ? "Patient Queue (Serial Order)" : timeFilter === "all" ? "All Appointments (Including Upcoming)" : "Appointments History"}
            </h2>

            {loading ? (
              <div className="flex justify-center py-20">
                <Loader2 className="w-8 h-8 text-[#315F55] animate-spin" />
              </div>
            ) : filtered.length === 0 ? (
              <Card className="p-12 text-center !border-[#DCE8E1]">
                <Users className="w-12 h-12 text-[#A5B8AC] mx-auto mb-4" />
                <p className="text-[#6B8278]">
                  No appointments for this date
                  {filter !== "all" ? ` with status "${filter}"` : ""}.
                </p>
              </Card>
            ) : (
              <div className="space-y-3">
                {filtered.map((apt, index) => (
                  <motion.div
                    key={apt.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.03 }}
                  >
                    <AppointmentRow
                      appointment={apt}
                      onRefresh={loadAppointments}
                    />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
