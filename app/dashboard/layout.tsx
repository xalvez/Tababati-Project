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
    <div className="min-h-screen bg-slate-50" dir="rtl">
      {/* 1. الـ Sidebar ثابت ويأخذ كامل الطول من اليمين */}
      <Sidebar isApproved={true} />

      {/* 2. الحاوية الرئيسية للمحتوى والـ Navbar */}
      <div className="flex flex-col min-h-screen transition-all duration-300 lg:mr-48">
        {/* 3. الـ Navbar - سيبدأ الآن من بعد الـ Sidebar بسبب lg:mr-48 في الأب */}
        <Navbar isApproved={true} />

        {/* 4. المحتوى الرئيسي */}
<main className="flex-1 p-4 md:p-8 pt-24">
  <div className="max-w-full mx-auto">
    {children}
  </div>
</main>
      </div>
    </div>
  );
}
