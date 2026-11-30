import React, { useState } from 'react';
import {
  Award,
  BookOpen,
  Building2,
  CheckSquare,
  ClipboardCheck,
  Compass,
  FileCheck2,
  GraduationCap,
  Home,
  LayoutDashboard,
  Menu,
  Settings,
  UserCircle,
  X,
} from 'lucide-react';
import { NavPage } from '../types';

interface SidebarLayoutProps {
  activePage: NavPage;
  onNavigate: (page: NavPage) => void;
  studentName: string;
  profilePercent: number;
  children: React.ReactNode;
}

interface NavGroup {
  label: string;
  items: { id: NavPage; label: string; icon: React.ReactNode; badge?: string }[];
}

export const SidebarLayout: React.FC<SidebarLayoutProps> = ({
  activePage,
  onNavigate,
  studentName,
  profilePercent,
  children,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navGroups: NavGroup[] = [
    {
      label: 'Overview',
      items: [
        { id: 'home', label: 'Home', icon: <Home className="h-4 w-4" /> },
        {
          id: 'dashboard',
          label: 'Student Dashboard',
          icon: <LayoutDashboard className="h-4 w-4" />,
        },
      ],
    },
    {
      label: 'Entrance Exams',
      items: [
        { id: 'kcet', label: 'KCET (KEA)', icon: <GraduationCap className="h-4 w-4" /> },
        { id: 'comedk', label: 'COMEDK UGET', icon: <Compass className="h-4 w-4" /> },
        {
          id: 'other-routes',
          label: 'DCET, PGCET & KEA',
          icon: <BookOpen className="h-4 w-4" />,
        },
      ],
    },
    {
      label: 'Discovery & Eligibility',
      items: [
        {
          id: 'scholarships',
          label: 'Scholarship Explorer',
          icon: <Award className="h-4 w-4" />,
        },
        {
          id: 'eligibility',
          label: 'Eligibility Checker',
          icon: <ClipboardCheck className="h-4 w-4" />,
        },
        {
          id: 'colleges',
          label: 'College Explorer',
          icon: <Building2 className="h-4 w-4" />,
        },
      ],
    },
    {
      label: 'Student Tools',
      items: [
        {
          id: 'profile',
          label: 'Student Profile',
          icon: <UserCircle className="h-4 w-4" />,
          badge: `${profilePercent}%`,
        },
        {
          id: 'documents',
          label: 'Document Checklist',
          icon: <FileCheck2 className="h-4 w-4" />,
        },
        {
          id: 'admin',
          label: 'Admin Demo Portal',
          icon: <Settings className="h-4 w-4" />,
        },
      ],
    },
  ];

  const handleNavClick = (page: NavPage) => {
    onNavigate(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderSidebarContent = () => (
    <div className="flex h-full flex-col bg-navy-950 text-white">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2.5 text-left"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-600 text-white shadow-sm">
            <CheckSquare className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-bold tracking-tight text-white">Karnataka Student</p>
            <p className="text-xs font-semibold text-emerald-400">Connect</p>
          </div>
        </button>
        <button
          type="button"
          onClick={() => setMobileOpen(false)}
          className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 lg:hidden"
          aria-label="Close navigation menu"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="flex-1 space-y-5 overflow-y-auto px-3 py-4">
        {navGroups.map((group) => (
          <div key={group.label}>
            <p className="mb-1.5 px-3 text-[11px] font-semibold tracking-wider text-slate-400 uppercase">
              {group.label}
            </p>
            <div className="space-y-1">
              {group.items.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-emerald-600/20 text-emerald-300 ring-1 ring-inset ring-emerald-500/40'
                        : 'text-slate-300 hover:bg-white/8 hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span className={isActive ? 'text-emerald-400' : 'text-slate-400'}>
                        {item.icon}
                      </span>
                      {item.label}
                    </span>
                    {item.badge && (
                      <span className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] font-semibold text-emerald-300">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-white/10 p-4">
        <button
          type="button"
          onClick={() => handleNavClick('profile')}
          className="w-full rounded-xl bg-white/5 p-3 text-left transition hover:bg-white/10"
        >
          <div className="flex items-center justify-between">
            <span className="truncate text-xs font-semibold text-white">
              {studentName || 'Guest Student'}
            </span>
            <span className="text-xs font-semibold text-emerald-400">{profilePercent}%</span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-emerald-500 transition-all duration-300"
              style={{ width: `${profilePercent}%` }}
            />
          </div>
          <p className="mt-1.5 text-[11px] text-slate-400">
            Local profile (Firebase-ready)
          </p>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Desktop Sidebar */}
      <aside className="hidden w-64 shrink-0 lg:sticky lg:top-0 lg:block lg:h-screen">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 w-72 max-w-[85vw]">{renderSidebarContent()}</div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <span className="text-sm font-bold text-navy-900 lg:hidden">
                Karnataka Student Connect
              </span>
              <p className="hidden text-xs font-medium text-slate-500 lg:block">
                Karnataka Student Admission, Entrance Exam & Scholarship Platform
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => handleNavClick('eligibility')}
              className="rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:bg-emerald-800 sm:px-3.5 sm:py-2"
            >
              Check Eligibility
            </button>
            <button
              type="button"
              onClick={() => handleNavClick('dashboard')}
              className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 transition hover:bg-slate-50 sm:px-3.5 sm:py-2"
            >
              Dashboard
            </button>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
};
