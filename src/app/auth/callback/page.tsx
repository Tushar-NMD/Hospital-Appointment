"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Loader2, AlertCircle } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function AuthCallbackPage() {
  const router = useRouter();
  const { syncKindeSession } = useApp();
  const [error, setError] = useState("");
  const startedRef = useRef(false);

  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;

    const completeAuth = async () => {
      const result = await syncKindeSession();
      if (!result.success || !result.user) {
        setError(result.message || "Authentication could not be completed.");
        return;
      }

      if (result.user.role === "doctor") {
        if (result.doctorProfile && !result.doctorProfile.profileComplete) {
          router.replace("/doctor/profile");
        } else {
          router.replace("/doctor/dashboard");
        }
        return;
      }

      router.replace("/patient/doctors");
    };

    completeAuth();
  }, [syncKindeSession, router]);

  if (error) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F7F6F2] px-5 py-12">
        <div className="w-full max-w-md rounded-2xl border border-[#E5E5DC] bg-white p-8 text-center shadow-sm">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-600">
            <AlertCircle size={24} />
          </div>
          <h1 className="font-display text-xl font-semibold text-[#172D35]">
            Sign-in incomplete
          </h1>
          <p className="mt-2 text-sm text-[#667773]">{error}</p>
          <Link
            href="/auth/login"
            className="mt-6 inline-flex items-center justify-center rounded-xl bg-[#315F55] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#264C43]"
          >
            Back to Sign In
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F7F6F2] px-5 py-12">
      <div className="text-center">
        <Loader2 className="mx-auto h-9 w-9 animate-spin text-[#315F55]" />
        <p className="mt-4 font-display text-base font-medium text-[#172D35]">
          Completing your sign in...
        </p>
        <p className="mt-1 text-sm text-[#667773]">
          Preparing your MedCare dashboard
        </p>
      </div>
    </main>
  );
}
