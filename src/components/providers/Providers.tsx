"use client";

import { ReactNode } from "react";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { AppProvider } from "@/context/AppContext";
import Navbar from "@/components/layout/Navbar";
import PatientNav from "@/components/layout/PatientNav";

const googleClientId = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID || "";

export default function Providers({ children }: { children: ReactNode }) {
  const content = (
    <AppProvider>
      <Navbar />
      <main className="pb-16 md:pb-0">{children}</main>
      <PatientNav />
    </AppProvider>
  );

  if (!googleClientId) {
    return content;
  }

  return (
    <GoogleOAuthProvider clientId={googleClientId}>
      {content}
    </GoogleOAuthProvider>
  );
}
