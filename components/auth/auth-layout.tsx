///////////////////////////////////////////

// This Code for deployment

/////////////////////////////////

//import React from "react"
//import Image from "next/image";
//import { Logo } from "./logo";
//import medicalTeam from "../public/medical-team.svg";
//import medicalTeamBackground from "../public/medical-team-bg.svg";
//
//export function AuthLayout({ children }: { children: React.ReactNode }) {
//  return (
//    <div className="w-full flex min-h-screen bg-white">
//
//      {/* 1. القسم الأيمن (الفورم) - يتمدد ليملأ الفراغ */}
//      <div className="flex flex-1 flex-col items-center justify-center px-6 py-10 lg:px-16">
//        <div className="w-full max-w-xl 2xl:max-w-2xl">
//          {/* كبرنا الماكس في الشاشات الضخمة 2xl ليبقى التوازن البصري */}
//          {children}
//        </div>
//      </div>
//
//      {/* 2. القسم الأيسر (الصور) */}
//      <div className="relative hidden lg:flex h-screen w-[40vw] 2xl:w-[45vw] items-end justify-start overflow-hidden bg-background">
//
//
//
//        {/* الصورة الأساسية - Driver */}
//        <div className="relative z-20 w-full h-full flex items-end justify-start">
//          <Image
//            src={medicalTeam}
//            alt="فريق طبي متخصص"
//            // أزلنا الأبعاد الثابتة واستخدمنا fill للتجاوب المطلق مع الحاوية
//            fill
//            className="object-contain object-left-bottom"
//            priority
//          />
//        </div>
//      </div>
//
//    </div>
//  );
//}

///////////////////////////////////////////

// This Code for development

/////////////////////////////////

'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import medicalTeam from '@/assets/image/auth/medical-team.svg';

export function AuthLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('refreshToken');

    if (token) {
      router.replace('/dashboard');
    } else {
      setChecked(true);
    }
  }, [router]);

  // منع الوميض قبل التحقق
  if (!checked) return null;

  return (
    <div className="w-full flex min-h-screen bg-white">
      {/* القسم الأيمن (الفورم) */}
      <div className="flex flex-1 flex-col items-center justify-center px-6 py-10 lg:px-16">
        <div className="w-full max-w-xl 2xl:max-w-2xl">{children}</div>
      </div>

      {/* القسم الأيسر (الصور) */}
      <div className="hidden lg:flex relative w-[40vw] 2xl:w-[45vw] bg-background">
        <div className="sticky top-0 h-screen w-full flex items-end justify-start overflow-hidden">
          {/* الصورة الأساسية */}
          <div className="relative z-20 w-full h-full flex items-end justify-start">
            <Image
              src={medicalTeam}
              alt="فريق طبي متخصص"
              fill
              className="object-contain object-left-bottom"
              priority
            />
          </div>
        </div>
      </div>
    </div>
  );
}
