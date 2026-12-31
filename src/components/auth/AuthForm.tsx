"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { CredentialResponse, GoogleLogin } from "@react-oauth/google";
import { Stethoscope, UserRound, ArrowLeft, Loader2 } from "lucide-react";
import { useApp } from "@/context/AppContext";
import { UserRole } from "@/types";

export default function AuthForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const role = (searchParams.get("role") as UserRole) || "patient";
  const { googleLogin } = useApp();

  const isDoctor = role === "doctor";
  const googleClientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const googleContainerRef = useRef<HTMLDivElement>(null);
  const [googleButtonWidth, setGoogleButtonWidth] = useState(380);

  useEffect(() => {
    const el = googleContainerRef.current;
    if (!el) return;

    const updateWidth = () => {
      const width = Math.floor(el.getBoundingClientRect().width);
      if (width > 0) {
        setGoogleButtonWidth(Math.min(Math.max(width, 220), 400));
      }
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleGoogleSuccess = async (credentialResponse: CredentialResponse) => {
    setError("");
    if (!credentialResponse.credential) {
      setError("Google authentication did not return a credential.");
      return;
    }

    setLoading(true);
    try {
      const result = await googleLogin(credentialResponse.credential, role);
      if (result.success) {
        router.push(isDoctor ? "/doctor/dashboard" : "/patient/doctors");
        return;
      }
      setError(result.message);
    } catch {
      setError("Google authentication failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleError = () => {
    setError("Google sign-in was cancelled or failed. Please try again.");
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F7F6F2] px-5 pb-12 pt-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-[420px]"
      >
        {/* HEADING */}
        <div className="mb-9 text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8EFEB] text-[#315F55]">
            {isDoctor ? (
              <Stethoscope size={27} strokeWidth={1.7} />
            ) : (
              <UserRound size={27} strokeWidth={1.7} />
            )}
          </div>

          <h1 className="font-display text-3xl font-semibold tracking-tight text-[#172D35]">
            Sign in to MedCare
          </h1>
          <p className="mt-2 text-sm text-[#667773]">
            {isDoctor
              ? "Doctor Portal — authorized doctor accounts only."
              : "Patient Portal — sign in or get started with Google."}
          </p>
        </div>

        {/* ROLE SELECTOR */}
        <div className="mb-7 grid grid-cols-2 gap-3">
          <Link
            href="/auth/login?role=patient"
            onClick={() => setError("")}
            className={`flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold transition-all ${
              !isDoctor
                ? "bg-[#315F55] text-white"
                : "bg-[#E8EFEB] text-[#64776F] hover:text-[#315F55]"
            }`}
          >
            <UserRound size={17} />
            Patient
          </Link>

          <Link
            href="/auth/login?role=doctor"
            onClick={() => setError("")}
            className={`flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold transition-all ${
              isDoctor
                ? "bg-[#315F55] text-white"
                : "bg-[#E8EFEB] text-[#64776F] hover:text-[#315F55]"
            }`}
          >
            <Stethoscope size={17} />
            Doctor
          </Link>
        </div>

        {/* GOOGLE LOGIN CARD */}
        <div className="rounded-2xl border border-[#E5E5DC] bg-white p-6 shadow-sm">
          {error && (
            <p className="mb-4 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </p>
          )}

          <div
            ref={googleContainerRef}
            className={`flex flex-col items-center justify-center transition-opacity ${
              loading ? "pointer-events-none opacity-60" : ""
            }`}
          >
            {loading ? (
              <div className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#DCE2DC] bg-[#FAFBF8] py-3.5 text-sm font-semibold text-[#315F55]">
                <Loader2 size={18} className="animate-spin" />
                Signing you in...
              </div>
            ) : googleClientId ? (
              <GoogleLogin
                onSuccess={handleGoogleSuccess}
                onError={handleGoogleError}
                text="continue_with"
                theme="outline"
                size="large"
                shape="rectangular"
                width={googleButtonWidth}
                logo_alignment="center"
              />
            ) : (
              <button
                type="button"
                onClick={() =>
                  setError(
                    "Google Sign-In is not configured. Please set NEXT_PUBLIC_GOOGLE_CLIENT_ID."
                  )
                }
                className="flex w-full items-center justify-center gap-3 rounded-xl border border-[#DCE2DC] bg-white py-3.5 text-sm font-semibold text-[#172D35] shadow-sm transition-all hover:border-[#A9C2B7] hover:bg-[#FAFBF8]"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                  />
                </svg>
                Continue with Google
              </button>
            )}
          </div>
        </div>

        {/* BACK HOME */}
        <div className="mt-8 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-[#829087] transition-colors hover:text-[#315F55]"
          >
            <ArrowLeft size={15} />
            Back to Home
          </Link>
        </div>
      </motion.div>
    </main>
  );
}
