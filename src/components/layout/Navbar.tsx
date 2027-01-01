
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import {
  HeartPulse,
  Menu,
  X,
  LogOut,
  ChevronDown,
  ArrowUpRight,
} from "lucide-react";

import Avatar from "@/components/ui/Avatar";
import { SweepLink } from "@/components/home/SweepAction";
import { useApp } from "@/context/AppContext";
import { cn } from "@/lib/utils";
import BookAppointmentButton from "@/components/home/BookAppointmentButton";

const sectionLinks = [
  { href: "/#home", label: "Home" },
  { href: "/#features", label: "Our services" },
  { href: "/#testimonials", label: "Testimonials" },
  { href: "/#faq", label: "FAQs" },
];

const roleLinks = {
  patient: [
    { href: "/patient/doctors", label: "Find doctors" },
    { href: "/patient/appointments", label: "My appointments" },
    { href: "/patient/profile", label: "My profile" },
  ],
  doctor: [
    { href: "/doctor/dashboard", label: "Dashboard" },
    { href: "/doctor/profile", label: "My profile" },
  ],
};

const focusRing =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D8276] focus-visible:ring-offset-4";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const { user, logout } = useApp();
  const pathname = usePathname();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setProfileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        setProfileOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  const appLinks = user
    ? user.role === "doctor"
      ? roleLinks.doctor
      : roleLinks.patient
    : [];

  const pageLinks = pathname === "/" ? sectionLinks : [];

  const profileHref =
    user?.role === "doctor"
      ? "/doctor/profile"
      : "/patient/profile";

  const closeMenus = () => {
    setIsOpen(false);
    setProfileOpen(false);
  };

  const handleLogout = () => {
    closeMenus();
    logout();
  };

  const activeLink = (href: string) => {
    if (href.startsWith("/#")) {
      return false;
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const navLinkClass = (active: boolean) =>
    cn(
      "relative rounded-full px-4 py-2.5 text-[13px] font-medium transition-colors duration-200",
      "hover:bg-[#EAEDE5] hover:text-[#1E4545]",
      active ? "text-[#1E4545]" : "text-[#697872]",
      focusRing
    );

  const renderLinks = (links: typeof sectionLinks) =>
    links.map((link) => {
      const active = activeLink(link.href);

      return (
        <Link
          key={link.href}
          href={link.href}
          onClick={closeMenus}
          aria-current={active ? "page" : undefined}
          className={navLinkClass(active)}
        >
          {link.label}

          {active && (
            <motion.span
              layoutId="navbar-active-indicator"
              className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#4D8276]"
              transition={{
                duration: reduceMotion ? 0 : 0.2,
              }}
            />
          )}
        </Link>
      );
    });

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-[55] transition-all duration-300",
        scrolled
          ? "border-b border-[#E3E6DE] bg-[#F7F6F2]/95 shadow-[0_5px_25px_rgba(25,49,40,0.05)] backdrop-blur-xl"
          : "border-b border-[#E9E9E2] bg-[#F7F6F2]"
      )}
    >
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-[76px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-14"
      >
        {/* BRAND */}
        <Link
          href="/"
          onClick={closeMenus}
          className={cn(
            "group flex shrink-0 items-center gap-3 rounded-lg",
            focusRing
          )}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1E4545] text-white transition-transform duration-300 group-hover:rotate-[-8deg]">
            <HeartPulse size={21} strokeWidth={1.8} />
          </span>

          <span className="flex flex-col">
            <span className="font-display text-[22px] font-bold leading-none tracking-[-0.055em] text-[#172D35]">
              MedCare<span className="text-[#4D8276]">.</span>
            </span>

            <span className="mt-1 text-[9px] font-semibold uppercase tracking-[0.19em] text-[#89958C]">
              Healthcare simplified
            </span>
          </span>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden items-center rounded-full border border-[#E5E7DF] bg-white/70 p-1 lg:flex">
          {renderLinks(pageLinks.length ? pageLinks : appLinks)}
        </div>

        {/* DESKTOP ACTIONS */}
        <div className="hidden items-center gap-3 lg:flex">
          {user ? (
            <>
              {pageLinks.length > 0 && (
                <SweepLink
                  href={appLinks[0].href}
                  hoverFillClass="bg-[#2D675B]"
                  clickFillClass="bg-[#122F2D]"
                  className="inline-flex items-center gap-2 rounded-full bg-[#1E4545] px-5 py-3 text-[13px] font-semibold text-white transition-[transform,box-shadow] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D8276] focus-visible:ring-offset-4"
                >
                  {user.role === "doctor"
                    ? "Open dashboard"
                    : "Find a doctor"}
                  <ArrowUpRight size={16} />
                </SweepLink>
              )}

              {/* PROFILE DROPDOWN */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setProfileOpen((open) => !open)}
                  aria-expanded={profileOpen}
                  aria-haspopup="menu"
                  className={cn(
                    "flex items-center gap-2 rounded-full border border-[#E2E6DE] bg-white py-1.5 pl-1.5 pr-3 transition hover:border-[#BACBC1] hover:bg-[#FAFBF8]",
                    focusRing
                  )}
                >
                  <Avatar
                    src={user.photo}
                    name={user.name}
                    size="sm"
                    className="rounded-full"
                  />

                  <span className="max-w-[105px] truncate text-[13px] font-semibold text-[#29433E]">
                    {user.name}
                  </span>

                  <ChevronDown
                    size={15}
                    className={cn(
                      "text-[#819087] transition-transform",
                      profileOpen && "rotate-180"
                    )}
                  />
                </button>

                <AnimatePresence>
                  {profileOpen && (
                    <motion.div
                      initial={{
                        opacity: 0,
                        y: 8,
                        scale: 0.97,
                      }}
                      animate={{
                        opacity: 1,
                        y: 0,
                        scale: 1,
                      }}
                      exit={{
                        opacity: 0,
                        y: 8,
                        scale: 0.97,
                      }}
                      transition={{
                        duration: reduceMotion ? 0 : 0.16,
                      }}
                      role="menu"
                      className="absolute right-0 top-[calc(100%+12px)] w-60 overflow-hidden rounded-2xl border border-[#E4E7DF] bg-[#FDFDFB] p-2 shadow-[0_18px_50px_rgba(23,45,53,0.12)]"
                    >
                      <div className="border-b border-[#ECEEE8] px-3 py-3">
                        <p className="truncate text-sm font-semibold text-[#243E36]">
                          {user.name}
                        </p>
                        <p className="mt-1 text-xs capitalize text-[#849088]">
                          {user.role} account
                        </p>
                      </div>

                      <Link
                        href={profileHref}
                        onClick={closeMenus}
                        role="menuitem"
                        className="mt-1 flex items-center rounded-xl px-3 py-3 text-sm font-medium text-[#52665D] transition hover:bg-[#EEF2EC] hover:text-[#1E4545]"
                      >
                        My profile
                      </Link>

                      <button
                        type="button"
                        onClick={handleLogout}
                        role="menuitem"
                        className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium text-[#A34E48] transition hover:bg-[#FBEEEE]"
                      >
                        <LogOut size={16} />
                        Sign out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </>
          ) : pathname === "/" ? (
            <>
              <SweepLink
                href="/auth/login?role=doctor"
                hoverFillClass="bg-[#E8EFEB]"
                clickFillClass="bg-[#D5E4DC]"
                className={cn(
                  "rounded-full px-4 py-3 text-[13px] font-medium text-[#697872] transition-colors duration-300 hover:text-[#1E4545]",
                  focusRing
                )}
              >
                For doctors
              </SweepLink>

              <SweepLink
                href="/auth/login?role=patient"
                hoverFillClass="bg-[#1E4545]"
                clickFillClass="bg-[#122F2D]"
                className={cn(
                  "rounded-full border border-[#DCE2D9] bg-white px-5 py-3 text-[13px] font-semibold text-[#29433E] transition-[color,border-color,transform] duration-300 hover:border-[#1E4545] hover:text-white active:text-white",
                  focusRing
                )}
              >
                Log in
              </SweepLink>

              <BookAppointmentButton variant="outline" />
            </>
          ) : (
            <>
              <Link
                href="/auth/login?role=doctor"
                className={cn(
                  "rounded-full px-4 py-3 text-[13px] font-medium text-[#697872] transition hover:text-[#1E4545]",
                  focusRing
                )}
              >
                For doctors
              </Link>

              <Link
                href="/auth/login?role=patient"
                className={cn(
                  "rounded-full border border-[#DCE2D9] bg-white px-5 py-3 text-[13px] font-semibold text-[#29433E] transition hover:border-[#9EB7A8]",
                  focusRing
                )}
              >
                Log in
              </Link>

              <BookAppointmentButton 
                variant="outline"
                className="group inline-flex items-center gap-2 rounded-full bg-[#1E4545] px-5 py-3 text-[13px] font-semibold text-white transition hover:bg-[#163737] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4D8276] focus-visible:ring-offset-4"
              />
            </>
          )}
        </div>

        {/* MOBILE MENU BUTTON */}
        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
          className={cn(
            "flex h-11 w-11 items-center justify-center rounded-full border border-[#E1E5DD] bg-white text-[#29433E] transition hover:bg-[#EAEDE5] lg:hidden",
            focusRing
          )}
        >
          {isOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>

      {/* MOBILE MENU */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-[60] bg-black/50 backdrop-blur-sm lg:hidden"
            />

            {/* Slide-in Menu from Right */}
            <motion.div
              id="mobile-menu"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                duration: reduceMotion ? 0 : 0.3,
                ease: "easeInOut",
              }}
              className="fixed right-0 top-0 z-[70] flex h-screen w-[85%] max-w-[320px] flex-col overflow-y-auto border-l border-[#E5E7DF] bg-[#F7F6F2] shadow-2xl lg:hidden"
            >
            <div className="flex max-h-screen flex-col px-5 py-5 sm:px-6">
              {/* Close Button */}
              <div className="mb-6 flex items-center justify-between">
                <Link href="/" onClick={closeMenus} className="flex items-center gap-2">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#1E4545] text-white">
                    <HeartPulse size={19} strokeWidth={1.8} />
                  </span>
                  <span className="font-display text-lg font-bold text-[#172D35]">
                    MedCare<span className="text-[#4D8276]">.</span>
                  </span>
                </Link>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close menu"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E1E5DD] bg-white text-[#29433E] transition hover:bg-[#EAEDE5]"
                >
                  <X size={20} />
                </button>
              </div>

              <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#94A098]">
                Navigation
              </p>

              <div className="flex flex-col gap-1">
                {renderLinks(pageLinks.length ? pageLinks : appLinks)}
              </div>

              <div className="my-5 border-t border-[#E1E5DD]" />

              {user ? (
                <>
                  <div className="flex items-center gap-3 rounded-2xl bg-white p-4">
                    <Avatar
                      src={user.photo}
                      name={user.name}
                      size="md"
                      className="rounded-full"
                    />

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-[#29433E]">
                        {user.name}
                      </p>
                      <p className="mt-1 text-xs capitalize text-[#89958C]">
                        {user.role} account
                      </p>
                    </div>
                  </div>

                  <Link
                    href={profileHref}
                    onClick={closeMenus}
                    className="mt-3 rounded-xl px-4 py-3 text-sm font-medium text-[#52665D] hover:bg-white"
                  >
                    My profile
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="mt-2 flex items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium text-[#A34E48] hover:bg-[#FBEEEE]"
                  >
                    <LogOut size={17} />
                    Sign out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/auth/login?role=doctor"
                    onClick={closeMenus}
                    className="rounded-xl px-4 py-3 text-sm font-medium text-[#52665D] hover:bg-white"
                  >
                    For doctors
                  </Link>

                  <Link
                    href="/auth/login?role=patient"
                    onClick={closeMenus}
                    className="rounded-xl px-4 py-3 text-sm font-medium text-[#52665D] hover:bg-white"
                  >
                    Log in
                  </Link>

                  {pathname === "/" ? (
                    <BookAppointmentButton 
                      variant="outline"
                      className="mt-3 flex items-center justify-center gap-2 rounded-full bg-[#1E4545] px-5 py-4 text-sm font-semibold text-white"
                    />
                  ) : (
                    <BookAppointmentButton 
                      variant="outline"
                      className="mt-3 flex items-center justify-center gap-2 rounded-full bg-[#1E4545] px-5 py-4 text-sm font-semibold text-white transition hover:bg-[#163737]"
                    />
                  )}
                </>
              )}
            </div>
          </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
