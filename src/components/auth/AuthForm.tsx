"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Stethoscope,
  UserRound,
  Eye,
  EyeOff,
  ArrowLeft,
  Mail,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { UserRole } from "@/types";

interface AuthFormProps {
  mode?: "login" | "register";
}

export default function AuthForm({ mode = "login" }: AuthFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const role = (searchParams.get("role") as UserRole) || "patient";
  const { login } = useApp();

  const isDoctor = role === "doctor";
  const googleConnectionId =
    process.env.NEXT_PUBLIC_KINDE_GOOGLE_CONNECTION_ID;
  const emailConnectionId = process.env.NEXT_PUBLIC_KINDE_EMAIL_CONNECTION_ID;

  const [otpEmail, setOtpEmail] = useState("");
  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const startKindeAuth = (options?: {
    loginHint?: string;
    connectionId?: string;
  }) => {
    const params = new URLSearchParams();
    params.set("post_login_redirect_url", "/auth/callback");

    if (options?.loginHint) {
      params.set("login_hint", options.loginHint);
    }
    if (options?.connectionId) {
      params.set("connection_id", options.connectionId);
    }

    window.location.href = `/api/auth/login?${params.toString()}`;
  };

  const handleGoogleAuth = () => {
    setError("");
    setLoading(true);
    startKindeAuth({
      connectionId: googleConnectionId || undefined,
    });
  };

  const handleEmailOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const trimmedOtpEmail = otpEmail.trim();
    if (!trimmedOtpEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedOtpEmail)) {
      setError("Please enter a valid email address for your one-time code.");
      return;
    }

    setLoading(true);
    startKindeAuth({
      loginHint: trimmedOtpEmail,
      connectionId: emailConnectionId || undefined,
    });
  };

  const handlePasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    const trimmedEmail = form.email.trim();
    const trimmedPassword = form.password.trim();

    if (!trimmedEmail || !trimmedPassword) {
      setError("Please fill in all required fields.");
      return;
    }

    if (trimmedPassword.length < 5) {
      setError("Password must be at least 5 characters.");
      return;
    }

    setLoading(true);

    try {
      const result = await login(trimmedEmail, trimmedPassword, role);
      if (result.success) {
        router.push(isDoctor ? "/doctor/dashboard" : "/patient/doctors");
        return;
      }
      setError(result.message);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[#E2E6DF] bg-white px-4 py-3.5 text-sm text-[#172D35] outline-none transition-all placeholder:text-[#A0AAA3] focus:border-[#315F55] focus:ring-2 focus:ring-[#315F55]/15";

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F7F6F2] px-5 pb-12 pt-28">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-[430px]"
      >
        {/* HEADING */}
        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E8EFEB] text-[#315F55]">
            {isDoctor ? (
              <Stethoscope size={27} strokeWidth={1.7} />
            ) : (
              <UserRound size={27} strokeWidth={1.7} />
            )}
          </div>

          <h1 className="font-display text-3xl font-semibold tracking-tight text-[#172D35]">
            {mode === "login"
              ? "Sign in to MedCare"
              : "Continue to MedCare"}
          </h1>
          <p className="mt-2 text-sm text-[#667773]">
            New users are registered automatically when signing in.
          </p>
        </div>

        {/* ROLE SELECTOR (for legacy email/password portal selection) */}
        <div className="mb-6 grid grid-cols-2 gap-3">
          <Link
            href="/auth/login?role=patient"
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

        {isDoctor && (
          <p className="mb-5 rounded-xl border border-[#DCE5DF] bg-[#EEF3EF] px-4 py-2.5 text-xs text-[#3D5B52]">
            Doctor dashboard access requires a verified doctor account in MedCare.
          </p>
        )}

        {/* KINDE GOOGLE BUTTON */}
        <button
          type="button"
          onClick={handleGoogleAuth}
          disabled={loading}
          className="flex w-full items-center justify-center gap-3 rounded-xl border border-[#DCE2DC] bg-white py-3.5 text-sm font-semibold text-[#172D35] shadow-sm transition-all hover:border-[#A9C2B7] hover:bg-[#FAFBF8] disabled:cursor-not-allowed disabled:opacity-60"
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

        {/* KINDE PASSWORDLESS EMAIL OTP */}
        <form onSubmit={handleEmailOtpSubmit} className="mt-4 space-y-3">
          <div className="relative">
            <Mail
              size={17}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#829087]"
            />
            <input
              id="otp-email"
              type="email"
              placeholder="Enter email for one-time code"
              value={otpEmail}
              onChange={(e) => setOtpEmail(e.target.value)}
              required
              className={`${inputClass} pl-11`}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#1E4545] py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-[#163737] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Redirecting..." : "Continue with Email OTP"}
          </button>
        </form>

        {/* OR DIVIDER */}
        <div className="my-6 flex items-center gap-3">
          <div className="h-px flex-1 bg-[#DCE2DC]" />
          <span className="text-xs font-semibold uppercase tracking-wider text-[#829087]">
            OR
          </span>
          <div className="h-px flex-1 bg-[#DCE2DC]" />
        </div>

        {/* EXISTING EMAIL & PASSWORD LOGIN FORM */}
        <form onSubmit={handlePasswordSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#5A6D65]"
            >
              Email &amp; Password Sign In
            </label>

            <input
              id="email"
              type="email"
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) =>
                setForm({ ...form, email: e.target.value })
              }
              required
              className={inputClass}
            />
          </div>

          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              value={form.password}
              onChange={(e) =>
                setForm({
                  ...form,
                  password: e.target.value.slice(0, 10),
                })
              }
              maxLength={10}
              required
              className={`${inputClass} pr-12`}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#829087] hover:text-[#315F55]"
            >
              {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
            </button>
          </div>

          {error && (
            <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl border border-[#315F55] bg-[#315F55] py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#315F55]/15 transition-all duration-300 hover:bg-[#264C43] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Please wait..." : "Sign In with Password"}
          </button>
        </form>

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
