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
    fixed top-0 right-0 z-50 h-screen w-48 
    bg-[var(--sidebar)] border-l border-[var(--sidebar-border)] 
    flex flex-col transition-transform duration-300 ease-in-out
    lg:translate-x-0
    ${isOpen ? 'translate-x-0' : 'translate-x-full lg:translate-x-0'}
  `}
      >
        {/*Logo*/}
        <div className="h-[72px] flex items-center px-6 border-slate-100 mb-2">
          <div className="flex items-center gap-2">
            <Image src={Logo} alt="logo" />
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 pr-3 pt-3 overflow-y-auto">
          {navSections.map((section, sectionIndex) => (
            <div key={sectionIndex} className={sectionIndex > 0 ? 'mt-4' : ''}>
              {section.title && (
                <p className="px-3 py-2 text-xs font-medium text-muted-foreground tracking-wide">
                  {section.title}
                </p>
              )}
              <ul className="flex flex-col gap-1">
                {section.items.map((item) => {
                  const isActive = pathname === item.href;
                  const Icon = item.icon;

                  return (
                    <li key={item.label}>
                      <Link
                        href={isApproved ? item.href : '#'} // توجيه لـ # إذا كان معطل
                        onClick={(e) => {
                          if (!isApproved) {
                            e.preventDefault(); // منع الانتقال برمجياً
                            return;
                          }
                          setIsOpen(false);
                        }}
                        aria-disabled={!isApproved}
                        tabIndex={!isApproved ? -1 : undefined}
                        className={`
                          relative flex items-center gap-3 w-full rounded-lg px-3 py-2.5 text-sm font-medium transition-all
                          ${
                            !isApproved
                              ? 'opacity-50 cursor-not-allowed pointer-events-none grayscale' // تنسيق التعطيل
                              : isActive
                                ? 'text-primary'
                                : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-primary'
                          }
                        `}
                      >
                        {isActive && isApproved && (
                          <span className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-6 rounded-r-full bg-primary" />
                        )}

                        <Icon className="h-5 w-5 shrink-0" />
                        <span>{item.label}</span>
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
          <button
            className={`flex items-center gap-3 w-full rounded-lg px-3 py-2.5 text-sm font-medium text-sidebar-foreground ${isApproved ? 'hover:bg-sidebar-accent hover:text-destructive transition-colors' : ''}`}
            disabled={!isApproved}
          >
            <LogOut className="h-5 w-5 shrink-0" />
            <span>تسجيل خروج</span>
          </button>
        </div>
      </aside>
    </>
  );
}
