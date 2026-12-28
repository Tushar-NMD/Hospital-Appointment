"use client";

import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { SweepLink } from "@/components/home/SweepAction";
import { useApp } from "@/context/AppContext";

export default function DoctorPortalButton() {
  const { user } = useApp();
  const router = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // If user is already logged in, redirect based on role
    if (user) {
      e.preventDefault();
      
      if (user.role === "doctor") {
        router.push("/doctor/dashboard");
      } else if (user.role === "patient") {
        router.push("/patient/doctors");
      }
    }
    // If not logged in, let default behavior go to login
  };

  // Show different text based on user state
  const getButtonText = () => {
    if (user?.role === "doctor") {
      return "My Dashboard";
    } else if (user?.role === "patient") {
      return "Find Doctors";
    }
    return "Doctor portal";
  };

  const getHref = () => {
    if (user?.role === "doctor") {
      return "/doctor/dashboard";
    } else if (user?.role === "patient") {
      return "/patient/doctors";
    }
    return "/auth/login?role=doctor";
  };

  return (
    <SweepLink
      href={getHref()}
      onClick={handleClick}
      hoverFillClass="bg-[#2D6A6A]"
      clickFillClass="bg-[#163B3B]"
      className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border-2 border-white/20 bg-white/95 px-7 text-sm font-semibold text-[#1E4545] backdrop-blur-sm transition-all duration-300 hover:bg-white hover:border-white/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-4 focus-visible:ring-offset-transparent"
    >
      {getButtonText()}
      <ArrowRight
        size={16}
        className="transition-transform duration-300 group-hover:translate-x-1"
      />
    </SweepLink>
  );
}
