'use client';

import { useState } from 'react';

import {
  LayoutGrid,
  CalendarDays,
  MessageSquare,
  User,
  Settings,
  Clock,
  HelpCircle,
  Info,
  LogOut,
  X,
  Menu,
} from 'lucide-react';

import Logo from '@/assets/image/logo/tababati-logo.svg';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface NavItem {
  icon: React.ElementType;

  label: string;

  href: string;
}

interface NavSection {
  title?: string;

  items: NavItem[];
}

const navSections: NavSection[] = [
  {
    items: [
      { icon: LayoutGrid, label: 'الرئيسية', href: '/dashboard' },

      { icon: CalendarDays, label: 'مواعيد', href: '/dashboard/Appointments' },

      { icon: CalendarDays, label: 'اوقات العمل', href: '/dashboard/schedule' },

      { icon: MessageSquare, label: 'منتدى', href: '/dashboard/community' },

      { icon: User, label: 'الملف الشخصي', href: '/dashboard/profile' },
    ],
  },

  {
    title: 'اعدادات',

    items: [
      { icon: Settings, label: 'إعدادات', href: '#' },

      { icon: Clock, label: 'إدارة الوقت', href: '#' },
    ],
  },

  {
    title: 'إداري',

    items: [
      { icon: HelpCircle, label: 'مساعدة', href: '#' },

      { icon: Info, label: 'من نحن', href: '#' },
    ],
  },
];

interface SidebarProps {
  isApproved: boolean;
}

export default function Sidebar({ isApproved }: SidebarProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile toggle button */}
      <div className="fixed pr-4 pt-4 z-[60] lg:hidden">
        <button
          onClick={() => setIsOpen(true)}
          className="top-4 right-4 z-40 flex items-center justify-center h-10 w-10 rounded-lg shadow-lg lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>

      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-foreground/20 z-40 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
<aside
  className={`
    fixed top-0 right-0 z-50 h-screen w-[100px]  {/* Changed from w-48 to w-[100px] */}
    bg-[var(--sidebar)] border-l border-[var(--sidebar-border)] 
    flex flex-col transition-transform duration-300 ease-in-out
    lg:translate-x-0
    ${isOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}
  `}
>
  {/* Logo Section - Centered for the new width */}
  <div className="h-[72px] flex items-center justify-center border-slate-100 mb-2">
    <Image src={Logo} alt="logo" className="w-12" />
  </div>

  {/* Navigation - Centered items */}
  <nav className="flex-1 overflow-y-auto px-2 pt-3">
    {navSections.map((section, sectionIndex) => (
      <div key={sectionIndex} className={sectionIndex > 0 ? 'mt-4' : ''}>
        {/* Optional: Hide section titles or center them if width is too narrow */}
        {section.title && (
          <p className="text-[10px] text-center font-bold text-muted-foreground uppercase mb-2">
            {section.title}
          </p>
        )}
        <ul className="flex flex-col gap-2">
          {section.items.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <li key={item.label}>
                <Link
                  href={isApproved ? item.href : '#'}
                  className={`
                    relative flex flex-col items-center justify-center gap-1.5 w-full rounded-lg py-3 text-[11px] font-medium transition-all
                    ${!isApproved ? 'opacity-50 cursor-not-allowed pointer-events-none grayscale' : ''}
                    ${isActive && isApproved ? 'text-primary' : 'text-sidebar-foreground'}
                  `}
                >
                  {/* Active indicator moved to top or bottom for centered layout */}
                  {isActive && isApproved && (
                    <span className="absolute top-0 right-0 w-1 h-full bg-primary" />
                  )}

                  <Icon className="h-6 w-6 shrink-0" />
                  <span className="text-center leading-tight truncate w-full px-1">{item.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    ))}
  </nav>

  {/* Logout button */}
  <div className="px-3 pb-6 pt-2 border-t border-slate-100">
    <button className="flex flex-col items-center gap-1 w-full text-[11px] text-sidebar-foreground">
      <LogOut className="h-6 w-6" />
      <span>خروج</span>
    </button>
  </div>
</aside>
    </>
  );
}
