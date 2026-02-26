'use client';

import { Bell, Search } from 'lucide-react';
import Image from 'next/image';
import ProfileAvatar from '@/assets/image/dashboard/Profile-Avatar.svg';
import noti_Icon from '@/assets/image/component/navbar/notification-icon/not-icon.svg';
import Link from 'next/link';

interface NavbarProps {
  isApproved: boolean;
}

export default function Navbar({ isApproved }: NavbarProps) {
  return (
    <header
      className="fixed top-0 left-0 right-0 z-30 flex items-center justify-between bg-card border-b border-border px-6 py-3 h-[72px]
                 lg:right-48 transition-all duration-300"
    >
      {/* الجهة اليمنى: الترحيب + الصورة الشخصية */}
      <Link
        href={isApproved ? '/dashboard/profile' : '#'}
        onClick={(e) => !isApproved && e.preventDefault()} // منع الضغط إذا لم يكن معتمداً
        className={`flex items-center gap-4 sm:mr-48 transition-opacity ${
          isApproved ? 'cursor-pointer' : 'cursor-not-allowed opacity-70'
        }`}
      >
        {/* الصورة الشخصية */}
        <div className="h-12 w-12 rounded-full overflow-hidden border-2 border-muted bg-muted shrink-0">
          <div className="flex items-center justify-center h-full w-full bg-muted">
            <Image src={ProfileAvatar} alt="" />
          </div>
        </div>

        {/* نص الترحيب */}
        <div className="flex flex-col items-start leading-tight">
          <div className="flex items-center gap-1">
            <span className="text-foreground font-semibold text-sm">مرحبا بك</span>
            <span className="text-lg">👋</span>
          </div>
          <span className="text-foreground font-bold text-base whitespace-nowrap">
            د. مجدي جرجس
          </span>
        </div>
      </Link>

      {/* المنتصف: شريط البحث */}
      <div className="hidden md:flex flex-1 max-w-xl mx-8">
        <div className="relative w-full">
          <input
            disabled={!isApproved}
            type="text"
            placeholder="ابحث عن مرضاك"
            className="w-full rounded-lg border border-border bg-card px-4 py-2.5 pr-10 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            dir="rtl"
          />
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-primary" />
        </div>
      </div>

      {/* الجهة اليسرى: جرس الإشعارات */}
      <button
        className="relative flex items-center justify-center h-10 w-10 ml-8 rounded-full bg-muted hover:bg-accent transition-colors shrink-0"
        aria-label="الإشعارات"
        disabled={!isApproved}
      >
        <Image src={noti_Icon} alt="الاشعارات" className="shadow-md rounded-full h-full w-full" />
      </button>
    </header>
  );
}
