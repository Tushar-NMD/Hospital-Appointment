"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SweepLinkProps {
  href: string;
  children: React.ReactNode;
  className?: string;
  hoverFillClass?: string;
  clickFillClass?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  ariaLabel?: string;
  navigateDelayMs?: number;
}

/**
 * Landing-page Link CTA with a smooth left-to-right background sweep on hover
 * and a dedicated left-to-right click fill wave before navigating.
 */
export function SweepLink({
  href,
  children,
  className,
  hoverFillClass = "bg-[#2C6258]",
  clickFillClass = "bg-[#133230]",
  onClick,
  ariaLabel,
  navigateDelayMs = 240,
}: SweepLinkProps) {
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const [clicked, setClicked] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;

    // Preserve browser native behavior for new-tab/modified clicks
    if (
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0 ||
      reduceMotion
    ) {
      return;
    }

    // Hash links on the same page don't need delayed push
    if (href.startsWith("/#") || href.startsWith("#")) {
      setClicked(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setClicked(false), 380);
      return;
    }

    e.preventDefault();
    setClicked(true);

    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      router.push(href);
    }, navigateDelayMs);
  };

  return (
    <Link
      href={href}
      onClick={handleClick}
      aria-label={ariaLabel}
      className={cn(
        "group relative isolate overflow-hidden active:scale-[0.985]",
        className
      )}
    >
      {/* Hover background sweep from left */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 -z-10 origin-left scale-x-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100",
          hoverFillClass
        )}
      />

      {/* Click background sweep wave from left */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 -z-10 origin-left transition-transform duration-[240ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
          clicked ? "scale-x-100" : "scale-x-0",
          clickFillClass
        )}
      />

      <span className="relative z-10 inline-flex items-center justify-center gap-[inherit]">
        {children}
      </span>
    </Link>
  );
}

interface SweepButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  hoverFillClass?: string;
  clickFillClass?: string;
  contentClassName?: string;
}

/**
 * Landing-page Button with a left-to-right background sweep on hover and click.
 */
export function SweepButton({
  children,
  className,
  hoverFillClass = "bg-[#315F55]",
  clickFillClass = "bg-[#1E4545]",
  contentClassName,
  onClick,
  ...props
}: SweepButtonProps) {
  const [clicked, setClicked] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    setClicked(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setClicked(false), 320);
    onClick?.(e);
  };

  return (
    <button
      onClick={handleClick}
      className={cn(
        "group relative isolate overflow-hidden active:scale-[0.97]",
        className
      )}
      {...props}
    >
      {/* Hover background sweep from left */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 -z-10 origin-left scale-x-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100",
          hoverFillClass
        )}
      />

      {/* Click background sweep wave from left */}
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0 -z-10 origin-left transition-transform duration-[220ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
          clicked ? "scale-x-100" : "scale-x-0",
          clickFillClass
        )}
      />

      <span
        className={cn(
          "relative z-10 inline-flex items-center justify-center gap-[inherit]",
          contentClassName
        )}
      >
        {children}
      </span>
    </button>
  );
}
