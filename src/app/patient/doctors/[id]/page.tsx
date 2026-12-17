
"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Star,
  MapPin,
  Clock,
  IndianRupee,
  ArrowLeft,
  Calendar,
  Award,
  CheckCircle,
  Mail,
  Loader2,
} from "lucide-react";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Avatar from "@/components/ui/Avatar";
import Textarea from "@/components/ui/Textarea";
import PaymentMethodSelect from "@/components/patient/PaymentMethodSelect";
import { useApp } from "@/context/AppContext";
import {
  DoctorProfile,
  PaymentMethod,
  User,
  RazorpayResponse,
} from "@/types";
import { cn, formatCurrency } from "@/lib/utils";

export default function DoctorDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { user, fetchDoctor, fetchSlots, bookAppointment } = useApp();

  const doctorId = params.id as string;

  const [doctor, setDoctor] = useState<User | null>(null);
  const [profile, setProfile] = useState<DoctorProfile | null>(null);
  const [pageLoading, setPageLoading] = useState(true);

  const [selectedDate, setSelectedDate] = useState("");
  const [selectedSlot, setSelectedSlot] = useState("");
  const [availableSlots, setAvailableSlots] = useState<string[]>([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [symptoms, setSymptoms] = useState("");
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | "">("");
  const [booking, setBooking] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDoctor(doctorId).then((data) => {
      if (data) {
        setDoctor(data.user);
        setProfile(data.profile);
      }
      setPageLoading(false);
    });
  }, [doctorId, fetchDoctor]);

  useEffect(() => {
    if (!selectedDate) {
      setAvailableSlots([]);
      return;
    }

    setSlotsLoading(true);
    setSelectedSlot("");

    fetchSlots(doctorId, selectedDate).then((slots) => {
      setAvailableSlots(slots);
      setSlotsLoading(false);
    });
  }, [selectedDate, doctorId, fetchSlots]);

  const getMinDate = () => new Date().toISOString().split("T")[0];

  const handleBook = async () => {
    if (!selectedDate || !selectedSlot || !symptoms.trim()) {
      setError("Please select date, time slot, and describe your symptoms");
      return;
    }

    if (!paymentMethod) {
      setError("Please select a payment method");
      return;
    }

    if (paymentMethod === "upi") {
      await handleRazorpayPayment();
      return;
    }

    setBooking(true);
    setError("");

    const result = await bookAppointment({
      doctorId,
      date: selectedDate,
      timeSlot: selectedSlot,
      symptoms,
      paymentMethod,
    });

    if (result.success) {
      setSuccess(true);
    } else {
      setError(result.message);
    }

    setBooking(false);
  };

  const loadRazorpayScript = (): Promise<boolean> => {
    if (typeof window !== "undefined" && window.Razorpay) {
      return Promise.resolve(true);
    }

    return new Promise((resolve) => {
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.async = true;
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handleRazorpayPayment = async () => {
    setBooking(true);
    setError("");

    try {
      const orderRes = await fetch("/api/payment/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: profile!.consultationFee,
          doctorId,
          date: selectedDate,
          timeSlot: selectedSlot,
        }),
      });

      const orderData = await orderRes.json();

      if (!orderData.success || !orderData.data) {
        setError(orderData.message || "Failed to create payment order");
        setBooking(false);
        return;
      }

      if (orderData.data.mode === "manual_upi" || !orderData.data.order) {
        const result = await bookAppointment({
          doctorId,
          date: selectedDate,
          timeSlot: selectedSlot,
          symptoms,
          paymentMethod: "upi",
        });

        if (result.success) {
          setSuccess(true);
        } else {
          setError(result.message);
        }

        setBooking(false);
        return;
      }

      const loaded = await loadRazorpayScript();

      if (!loaded) {
        setError("Failed to load payment gateway. Please try again.");
        setBooking(false);
        return;
      }

      const options = {
        key: orderData.data.key,
        amount: orderData.data.order.amount,
        currency: "INR",
        name: "MedCare Hospital",
        description: `Consultation with ${doctor?.name}`,
        order_id: orderData.data.order.id,

        handler: async (response: RazorpayResponse) => {
          const result = await bookAppointment({
            doctorId,
            date: selectedDate,
            timeSlot: selectedSlot,
            symptoms,
            paymentMethod: "upi",
            razorpayPaymentId: response.razorpay_payment_id,
            razorpayOrderId: response.razorpay_order_id,
            razorpaySignature: response.razorpay_signature,
          });

          if (result.success) {
            setSuccess(true);
          } else {
            setError(result.message);
          }

          setBooking(false);
        },

        prefill: {
          name: user?.name || "",
          email: user?.email || "",
          contact: user?.phone || "",
        },

        theme: {
          color: "#315F55",
        },

        modal: {
          ondismiss: () => {
            setError("Payment cancelled");
            setBooking(false);
          },
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (err) {
      console.error("Razorpay error:", err);
      setError("Payment initialization failed");
      setBooking(false);
    }
  };

  // Loading State
  if (pageLoading) {
    return (
      <ProtectedRoute allowedRole="patient">
        <div className="min-h-screen flex items-center justify-center pt-24 bg-[#F7F8F4]">
          <Loader2 className="w-8 h-8 text-[#315F55] animate-spin" />
        </div>
      </ProtectedRoute>
    );
  }

  // Doctor Not Found
  if (!doctor || !profile) {
    return (
      <ProtectedRoute allowedRole="patient">
        <div className="min-h-screen flex items-center justify-center pt-24 bg-[#F7F8F4]">
          <p className="text-[#75827B]">Doctor not found.</p>
        </div>
      </ProtectedRoute>
    );
  }

  // Booking Success
  if (success) {
    return (
      <ProtectedRoute allowedRole="patient">
        <div className="min-h-screen flex items-center justify-center pt-24 px-4 bg-[#F7F8F4]">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center max-w-md"
          >
            <div className="w-20 h-20 bg-[#E8EFEB] rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="w-10 h-10 text-[#315F55]" />
            </div>

            <h2 className="font-display text-2xl font-bold text-[#172D35] mb-2">
              Appointment Booked!
            </h2>

            <p className="text-[#75827B] mb-4">
              Your appointment with {doctor.name} has been confirmed.
            </p>

            <div className="flex items-center justify-center gap-2 text-sm text-[#315F55] bg-[#E8EFEB] rounded-xl p-3 mb-6">
              <Mail className="w-4 h-4" />
              Confirmation email sent to your inbox
            </div>

            <div className="flex flex-wrap gap-3 justify-center">
              <Link href="/patient/appointments">
                <Button className="!bg-[#315F55] !text-white hover:!bg-[#264C43]">
                  View My Appointments
                </Button>
              </Link>

              <Button
                variant="outline"
                onClick={() => router.push("/patient/doctors")}
                className="!border-[#B5C9BF] !text-[#315F55] hover:!bg-[#E8EFEB]"
              >
                Browse More Doctors
              </Button>
            </div>
          </motion.div>
        </div>
      </ProtectedRoute>
    );
  }

  return (
    <ProtectedRoute allowedRole="patient">
      <div className="min-h-screen bg-[#F7F8F4] pt-24 pb-12">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Back Button */}
          <Link
            href="/patient/doctors"
            className="inline-flex items-center gap-2 text-[#75827B] hover:text-[#315F55] mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Doctors
          </Link>

          <div className="grid lg:grid-cols-3 gap-8">

            {/* Left Section */}
            <div className="lg:col-span-2 space-y-6">

              {/* Doctor Profile */}
              <Card className="p-6 border border-[#E3E9E4]">
                <div className="flex flex-col sm:flex-row gap-6">

                  <Avatar
                    src={doctor.photo || profile.image}
                    name={doctor.name}
                    size="xl"
                    className="mx-auto sm:mx-0"
                  />

                  <div className="min-w-0 flex-1">
                    <h1 className="font-display text-2xl font-bold text-[#172D35]">
                      {doctor.name}
                    </h1>

                    <p className="text-[#4D8276] font-semibold text-lg">
                      {profile.specialization}
                    </p>

                    <div className="flex items-center gap-1 mt-2">
                      <Star
                        className="w-5 h-5 text-[#D9A441]"
                        fill="currentColor"
                      />

                      <span className="font-bold text-[#172D35]">
                        {profile.rating}
                      </span>

                      <span className="text-[#9AA69F] text-sm">
                        ({profile.totalPatients}+ patients)
                      </span>
                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-3 text-sm">

                      <div className="flex items-center gap-2 text-[#75827B]">
                        <Award className="w-4 h-4 text-[#4D8276] shrink-0" />
                        {profile.degree}
                      </div>

                      <div className="flex items-center gap-2 text-[#75827B]">
                        <Clock className="w-4 h-4 text-[#4D8276] shrink-0" />
                        {profile.experience} years exp.
                      </div>

                      <div className="flex items-center gap-2 text-[#75827B]">
                        <MapPin className="w-4 h-4 text-[#4D8276] shrink-0" />
                        {profile.hospital}
                      </div>

                      <div className="flex items-center gap-2 text-[#75827B]">
                        <IndianRupee className="w-4 h-4 text-[#4D8276] shrink-0" />
                        ₹{profile.consultationFee} fee
                      </div>

                    </div>
                  </div>
                </div>
              </Card>

              {/* About */}
              <Card className="p-6 border border-[#E3E9E4]">
                <h2 className="font-display font-semibold text-lg mb-3 text-[#172D35]">
                  About
                </h2>

                <p className="text-[#75827B] leading-relaxed">
                  {profile.bio}
                </p>
              </Card>

              {/* Available Days */}
              <Card className="p-6 border border-[#E3E9E4]">
                <h2 className="font-display font-semibold text-lg mb-3 text-[#172D35]">
                  Available Days
                </h2>

                <div className="flex flex-wrap gap-2">
                  {profile.availableDays.map((day) => (
                    <span
                      key={day}
                      className="px-3 py-1.5 bg-[#E8EFEB] text-[#315F55] rounded-lg text-sm font-medium"
                    >
                      {day}
                    </span>
                  ))}
                </div>
              </Card>

            </div>

            {/* Right Section - Booking */}
            <div>
              <Card className="p-6 sticky top-28 border border-[#E3E9E4] shadow-sm">

                <h2 className="font-display font-semibold text-lg mb-4 flex items-center gap-2 text-[#172D35]">
                  <Calendar className="w-5 h-5 text-[#315F55]" />
                  Book Appointment
                </h2>

                <div className="space-y-4">

                  {/* Date */}
                  <div>
                    <label className="block text-sm font-medium text-[#172D35] mb-1.5">
                      Select Date
                    </label>

                    <input
                      type="date"
                      min={getMinDate()}
                      value={selectedDate}
                      onChange={(e) => setSelectedDate(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl border border-[#DCE5DF] bg-white text-[#172D35] focus:outline-none focus:ring-2 focus:ring-[#4D8276] focus:border-[#4D8276]"
                    />
                  </div>

                  {/* Time Slots */}
                  {selectedDate && (
                    <div>
                      <label className="block text-sm font-medium text-[#172D35] mb-1.5">
                        Select Time Slot
                      </label>

                      {slotsLoading ? (
                        <div className="flex justify-center py-4">
                          <Loader2 className="w-5 h-5 text-[#315F55] animate-spin" />
                        </div>
                      ) : availableSlots.length === 0 ? (
                        <p className="text-sm text-red-500">
                          No slots available for this date
                        </p>
                      ) : (
                        <div className="grid grid-cols-2 gap-2">
                          {availableSlots.map((slot) => (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setSelectedSlot(slot)}
                              className={cn(
                                "px-3 py-2 rounded-xl text-sm font-medium border transition-all",
                                selectedSlot === slot
                                  ? "bg-[#315F55] text-white border-[#315F55]"
                                  : "bg-white text-[#315F55] border-[#DCE5DF] hover:border-[#4D8276] hover:bg-[#E8EFEB]"
                              )}
                            >
                              {slot}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Symptoms */}
                  <Textarea
                    id="symptoms"
                    label="Symptoms / Reason for Visit"
                    placeholder="Describe your symptoms or reason for the visit..."
                    rows={3}
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                  />

                  {/* Payment Method */}
                  <PaymentMethodSelect
                    value={paymentMethod}
                    onChange={setPaymentMethod}
                    fee={profile.consultationFee}
                  />

                  {paymentMethod === "upi" && (
                    <div className="p-3 rounded-xl bg-[#E8EFEB] border border-[#DCE5DF] text-sm text-[#315F55]">
                      Pay {formatCurrency(profile.consultationFee)} securely via Razorpay.
                      Payment will be processed when you click Confirm Booking.
                    </div>
                  )}

                  {/* Error */}
                  {error && (
                    <div className="p-3 rounded-xl bg-red-50 text-red-600 text-sm">
                      {error}
                    </div>
                  )}

                  {/* Confirm Booking */}
                  <Button
                    className="!bg-[#315F55] !text-white hover:!bg-[#264C43] w-full rounded-xl transition-all duration-300"
                    size="lg"
                    onClick={handleBook}
                    disabled={booking || !selectedDate || !selectedSlot || !paymentMethod}
                  >
                    {booking ? "Booking..." : "Confirm Booking"}
                  </Button>

                  <p className="text-xs text-[#9AA69F] text-center">
                    You will receive an email confirmation with your serial number
                  </p>

                </div>
              </Card>
            </div>

          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
