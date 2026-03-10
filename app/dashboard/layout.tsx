"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import Navbar from "@/components/Navbar";

export default function OnboardingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("refreshToken");
    if (!token) {
      router.replace("/auth/login");
    } else {
      setAuthorized(true);
    }
  }, [router]);

  if (!authorized) return null;

return (
  <div className="min-h-screen bg-[var(--background)]" dir="rtl">
    {/* 1. Sidebar */}
    <Sidebar isApproved={true} />

    {/* 2. Main Container - Updated mr to [100px] to match Sidebar */}
    <div className="flex flex-col min-h-screen transition-all duration-300 lg:mr-[100px]">
      
      {/* 3. Navbar */}
      <Navbar isApproved={true} />

      {/* 4. Main Content - Will now naturally fill the remaining width */}
      <main className="flex-1 p-4 md:p-8 pt-24">
        <div className="max-w-full mx-auto">
          {children}
        </div>
      </main>
    </div>
  </div>
);
}
