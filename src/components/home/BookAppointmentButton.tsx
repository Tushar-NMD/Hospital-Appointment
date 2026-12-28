"use client";

import { useRouter } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { SweepLink } from "@/components/home/SweepAction";
import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";
import { useState, ReactNode } from "react";

interface BookAppointmentButtonProps {
  variant?: "primary" | "secondary" | "outline";
  className?: string;
  hoverFillClass?: string;
  clickFillClass?: string;
  showIcon?: boolean;
  children?: ReactNode;
}

export default function BookAppointmentButton({
  variant = "primary",
  className,
  hoverFillClass,
  clickFillClass,
  showIcon = true,
  children,
}: BookAppointmentButtonProps) {
  const { user, isLoading } = useApp();
  const router = useRouter();
  const [showDoctorMessage, setShowDoctorMessage] = useState(false);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // If still loading auth state, prevent navigation
    if (isLoading) {
      e.preventDefault();
      return;
    }

    // If user is logged in
    if (user) {
      e.preventDefault();
      
      if (user.role === "patient") {
        // Redirect patient to find doctors page
        router.push("/patient/doctors");
      } else if (user.role === "doctor") {
        // Show message for doctors
        setShowDoctorMessage(true);
        setTimeout(() => setShowDoctorMessage(false), 3000);
      }
    }
    // If not logged in, let the default SweepLink behavior handle navigation to register
  };

  // Determine the href based on user state
  const getHref = () => {
    if (!user) {
      return "/auth/register?role=patient";
    }
    if (user.role === "patient") {
      return "/patient/doctors";
    }
    // For doctors, return a dummy href (won't navigate anyway)
    return "#";
  };

  // Default styles based on variant
  const getDefaultClasses = () => {
    switch (variant) {
      case "primary":
        return cn(
          "inline-flex min-h-14 items-center justify-center gap-5 rounded-full bg-[#1E4545] px-7 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(30,69,69,0.2)] transition-[box-shadow,transform] duration-300 hover:shadow-[0_14px_34px_rgba(30,69,69,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4545] focus-visible:ring-offset-4",
          className
        );
      case "secondary":
        return cn(
          "inline-flex items-center gap-3 rounded-full border border-[#C9D4CC] bg-white/60 px-6 py-3.5 text-sm font-semibold text-[#1E4545] transition-[color,border-color,transform] duration-300 hover:border-[#1E4545] hover:text-white active:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E4545] focus-visible:ring-offset-4",
          className
        );
      case "outline":
        return cn(
          "group inline-flex items-center gap-2 rounded-full bg-[#1E4545] px-5 py-3 text-[13px] font-semibold text-white transition-[transform,box-shadow] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D8276] focus-visible:ring-offset-4",
          className
        );
      default:
        return className;
    }
  };

  const getDefaultHoverFill = () => {
    if (hoverFillClass) return hoverFillClass;
    
    switch (variant) {
      case "primary":
        return "bg-[#2D675B]";
      case "secondary":
        return "bg-[#1E4545]";
      case "outline":
        return "bg-[#2D675B]";
      default:
        return "bg-[#2D675B]";
    }
  };

  const getDefaultClickFill = () => {
    if (clickFillClass) return clickFillClass;
    
    switch (variant) {
      case "primary":
        return "bg-[#122F2D]";
      case "secondary":
        return "bg-[#122F2D]";
      case "outline":
        return "bg-[#122F2D]";
      default:
        return "bg-[#122F2D]";
    }
  };

  const getButtonText = () => {
    if (children) return children;
    
    if (user?.role === "doctor") {
      return "Patients book appointments";
    } else if (user?.role === "patient") {
      return "Find a doctor";
    }
    return "Book an appointment";
  };

  const buttonContent = getButtonText();

  return (
    <>
      <SweepLink
        href={getHref()}
        onClick={handleClick}
        hoverFillClass={getDefaultHoverFill()}
        clickFillClass={getDefaultClickFill()}
        className={getDefaultClasses()}
      >
        {buttonContent}
        {showIcon && (
          <ArrowUpRight
            size={variant === "outline" ? 16 : 19}
            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        )}
      </SweepLink>

      {/* Toast notification for doctors */}
      {showDoctorMessage && (
        <div className="fixed bottom-8 left-1/2 z-[100] -translate-x-1/2 animate-in fade-in slide-in-from-bottom-4 duration-300">
          <div className="rounded-xl border border-[#E8F2EB] bg-white px-6 py-4 shadow-[0_10px_40px_rgba(30,69,69,0.15)]">
            <p className="text-sm font-medium text-[#172D35]">
              Patients can book appointments with you from your profile
            </p>
          </div>
        </div>
      )}
    </>
  );
}
