
"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { CredentialResponse, GoogleLogin } from "@react-oauth/google";
import {
  Stethoscope,
  UserRound,
  Eye,
  EyeOff,
  ArrowLeft,
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import { UserRole } from "@/types";

interface AuthFormProps {
  mode: "login" | "register";
}

export default function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const role = (searchParams.get("role") as UserRole) || "patient";
  const { login, googleLogin, register } = useApp();

  const isDoctor = role === "doctor";
  const googleClientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Trim values
    const trimmedEmail = form.email.trim();
    const trimmedName = form.name.trim();
    const trimmedPassword = form.password.trim();

    if (!trimmedEmail || !trimmedPassword) {
      setError("Please fill in all required fields.");
      return;
    }

    if (trimmedPassword.length < 5) {
      setError("Password must be at least 5 characters.");
      return;
    }

    if (mode === "register") {
      if (!trimmedName) {
        setError("Please enter your full name.");
        return;
      }

      if (trimmedName.length < 3) {
        setError("Name must be at least 3 characters.");
        return;
      }
    }

    setLoading(true);

    try {
      if (mode === "login") {
        const result = await login(trimmedEmail, trimmedPassword, role);

        if (result.success) {
          router.push(
            isDoctor ? "/doctor/dashboard" : "/patient/doctors"
          );
          return;
        }

        setError(result.message);
      } else {
        const defaultPhoto = `https://ui-avatars.com/api/?name=${encodeURIComponent(
          trimmedName
        )}&size=200&background=315F55&color=fff&bold=true`;

        const result = await register({
          name: trimmedName,
          email: trimmedEmail,
          password: trimmedPassword,
          phone: "",
          photo: defaultPhoto,
          role,
        });

        if (result.success) {
          setSuccess(true);
          setForm({ name: "", email: "", password: "" });

          setTimeout(() => {
            router.push(`/auth/login?role=${role}`);
          }, 2000);

          return;
        }

        setError(result.message);
      }
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl bg-[#F7F6F2] px-4 py-3.5 text-sm text-[#172D35] outline-none transition-all placeholder:text-[#A0AAA3] focus:bg-white focus:ring-2 focus:ring-[#315F55]/20";

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F7F6F2] px-5 py-12">

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-[420px]"
      >

        {/* BRAND */}
        <div className="mb-10 text-center">
          <Link href="/" className="inline-flex items-center gap-2">


          </Link>
        </div>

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
            {mode === "login"
              ? "Sign in to your account"
              : "Create your account"}
          </h1>
        </div>

        {/* ROLE SELECTOR */}
        <div className="mb-7 grid grid-cols-2 gap-3">
          <Link
            href={`/auth/${mode}?role=patient`}
            className={`flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold transition-all ${!isDoctor
                ? "bg-[#315F55] text-white"
                : "bg-[#E8EFEB] text-[#64776F] hover:text-[#315F55]"
              }`}
          >
            <UserRound size={17} />
            Patient
          </Link>

          <Link
            href={`/auth/${mode}?role=doctor`}
            className={`flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold transition-all ${isDoctor
                ? "bg-[#315F55] text-white"
                : "bg-[#E8EFEB] text-[#64776F] hover:text-[#315F55]"
              }`}
          >
            <Stethoscope size={17} />
            Doctor
          </Link>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {mode === "register" && (
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-semibold text-[#263F38]"
              >
                Full Name
              </label>

              <input
                id="name"
                type="text"
                placeholder={isDoctor ? "Dr. John Smith" : "John Smith"}
                value={form.name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    name: e.target.value.slice(0, 20),
                  })
                }
                maxLength={20}
                required
                className={inputClass}
              />
            </div>
          )}

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-semibold text-[#263F38]"
            >
              Email Address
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

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-semibold text-[#263F38]"
            >
              Password
            </label>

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
                {showPassword ? (
                  <EyeOff size={18} />
                ) : (
                  <Eye size={18} />
                )}
              </button>
            </div>
          </div>

          {/* ERROR */}
          {error && (
            <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </p>
          )}

          {/* SUCCESS */}
          {success && (
            <p className="rounded-xl bg-[#E8EFEB] px-4 py-3 text-sm text-[#315F55]">
              Account created successfully! Redirecting...
            </p>
          )}

          {/* SUBMIT BUTTON */}
          <button
            type="submit"
            disabled={loading || success}
            className="w-full rounded-xl bg-[#315F55] py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#315F55]/15 transition-all duration-300 hover:bg-[#264C43] hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading
              ? "Please wait..."
              : mode === "login"
                ? "Sign In"
                : "Create Account"}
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

        {/* GOOGLE OAUTH BUTTON */}
        <div
          ref={googleContainerRef}
          className={`flex justify-center transition-opacity ${
            loading || success ? "pointer-events-none opacity-60" : ""
          }`}
        >
          {googleClientId ? (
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
              className="flex w-full items-center justify-center gap-3 rounded-xl border border-[#DCE2DC] bg-white py-3 text-sm font-semibold text-[#172D35] shadow-sm transition-all hover:border-[#A9C2B7] hover:bg-[#FAFBF8]"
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

        {/* SWITCH */}
        <p className="mt-8 text-center text-sm text-[#75827B]">
          {mode === "login" ? (
            <>
              Don&apos;t have an account?{" "}
              <Link
                href={`/auth/register?role=${role}`}
                className="font-semibold text-[#315F55] hover:underline"
              >
                Sign Up
              </Link>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <Link
                href={`/auth/login?role=${role}`}
                className="font-semibold text-[#315F55] hover:underline"
              >
                Sign In
              </Link>
            </>
          )}
        </p>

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
