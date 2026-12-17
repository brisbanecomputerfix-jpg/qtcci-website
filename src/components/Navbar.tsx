"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Award,
  Briefcase,
  Building2,
  Calendar,
  Compass,
  Handshake,
  Home,
  Info,
  Lock,
  LogOut,
  Mail,
  Menu,
  Newspaper,
  ShieldCheck,
  Sparkles,
  UserCircle2,
  X,
} from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { useAuth } from "./AuthProvider";

interface NavGroup {
  headingEn: string;
  headingTr: string;
  items: Array<{
    href: string;
    sectionKey?: string;
    labelKey:
      | "home"
      | "about"
      | "services"
      | "seminars"
      | "news"
      | "contact"
      | "tradeHub"
      | "directory"
      | "tradeBoard"
      | "membership";
    icon: React.ComponentType<{ className?: string }>;
    badge?: string;
  }>;
}

const NAV_GROUPS: NavGroup[] = [
  {
    headingEn: "Chamber",
    headingTr: "Oda",
    items: [
      { href: "/", labelKey: "home", icon: Home },
      { href: "/about", labelKey: "about", icon: Info },
      { href: "/services", labelKey: "services", icon: Briefcase },
      { href: "/seminars", sectionKey: "seminars", labelKey: "seminars", icon: Calendar },
      { href: "/news", sectionKey: "news", labelKey: "news", icon: Newspaper },
      { href: "/contact", labelKey: "contact", icon: Mail },
    ],
  },
  {
    headingEn: "Trade & Network",
    headingTr: "Ticaret ve Ağ",
    items: [
      { href: "/trade-hub", sectionKey: "trade-hub", labelKey: "tradeHub", icon: Compass, badge: "2032" },
      { href: "/directory", sectionKey: "directory", labelKey: "directory", icon: Building2 },
      { href: "/trade-board", sectionKey: "trade-board", labelKey: "tradeBoard", icon: Handshake },
      { href: "/membership", labelKey: "membership", icon: Award },
    ],
  },
];

function SidebarContent({
  onNavigate,
  lockedSections,
}: {
  onNavigate?: () => void;
  lockedSections: Record<string, boolean>;
}) {
  const pathname = usePathname();
  const { lang, t } = useLanguage();
  const { user, logout } = useAuth();

  return (
    <div className="flex flex-col h-full bg-[#0B1F3A] text-slate-200">
      {/* Prominent Brand Crest */}
      <Link
        href="/"
        onClick={onNavigate}
        className="px-4 pt-4 pb-3.5 border-b border-white/10 flex flex-col items-center text-center group"
      >
        <div className="h-36 w-36 xl:h-40 xl:w-40 rounded-full bg-white p-0 overflow-hidden shadow-[0_8px_28px_rgba(200,155,60,0.35)] ring-[3px] ring-[#C89B3C] group-hover:scale-105 transition">
          <img
            src="/images/brand/qtcci-logo.png"
            alt="Queensland Turkish Chamber of Commerce & Industry Logo"
            className="h-full w-full rounded-full object-contain scale-[1.12]"
          />
        </div>
        <div className="mt-2.5 font-serif-display font-bold text-xl xl:text-2xl tracking-tight text-white">
          QTCCI
        </div>
        <p className="mt-0.5 text-[11px] leading-snug text-slate-300 max-w-[200px]">
          Queensland Turkish Chamber of Commerce &amp; Industry
        </p>
      </Link>

      {/* Grouped Vertical Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-2.5 space-y-3">
        {NAV_GROUPS.map((group) => (
          <div key={group.headingEn}>
            <div className="px-3 mb-1 text-[10px] font-bold uppercase tracking-widest text-[#C89B3C]">
              {lang === "tr" ? group.headingTr : group.headingEn}
            </div>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                const isLocked = Boolean(
                  item.sectionKey && lockedSections[item.sectionKey]
                );
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onNavigate}
                    className={`flex items-center justify-between gap-2.5 px-3 py-1.5 rounded-xl text-sm font-medium transition ${
                      active
                        ? "bg-[#C8102E] text-white shadow-sm"
                        : "text-slate-200 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          active ? "text-white" : "text-[#C89B3C]"
                        }`}
                      />
                      <span className="truncate">{t.nav[item.labelKey]}</span>
                    </span>
                    <span className="flex items-center gap-1.5 shrink-0">
                      {isLocked && (
                        <Lock
                          className={`w-3 h-3 ${
                            active ? "text-white/90" : "text-[#C89B3C]"
                          }`}
                          aria-label="Members-Only"
                        />
                      )}
                      {item.badge && (
                        <span
                          className={`text-[10px] font-mono-data font-bold px-1.5 py-0.5 rounded ${
                            active
                              ? "bg-white/20 text-white"
                              : "bg-[#F3E8CE]/15 text-[#F3E8CE]"
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Account Footer */}
      <div className="p-3 border-t border-white/10 bg-[#08172C] space-y-1.5">
        {user ? (
          <>
            <Link
              href="/portal"
              onClick={onNavigate}
              className="flex items-center justify-center gap-2 w-full px-3.5 py-2.5 rounded-xl text-sm font-semibold bg-[#132B4C] border border-[#C89B3C]/40 text-white hover:bg-[#1a3a66] transition"
            >
              <UserCircle2 className="w-4 h-4 text-[#C89B3C]" />
              {t.nav.portal}
            </Link>
            <Link
              href="/portal?tab=vault"
              onClick={onNavigate}
              className="flex items-center justify-center gap-2 w-full px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#C89B3C]/20 border border-[#C89B3C]/50 text-[#F3E8CE] hover:bg-[#C89B3C]/30 transition"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#C89B3C]" />
              {lang === "tr" ? "Üyelere Özel Kasa" : "Members Vault"}
            </Link>
            {user.role === "ADMIN" && (
              <Link
                href="/admin"
                onClick={onNavigate}
                className="flex items-center justify-center gap-2 w-full px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#F3E8CE] text-[#0B1F3A] hover:bg-[#ebd9ad] transition"
              >
                <ShieldCheck className="w-4 h-4 text-[#C8102E]" />
                {t.nav.admin}
              </Link>
            )}
            <button
              type="button"
              onClick={() => {
                logout();
                onNavigate?.();
              }}
              className="flex items-center justify-center gap-1.5 w-full px-3 py-2 rounded-xl text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 transition cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              {t.nav.signOut}
            </button>
          </>
        ) : (
          <>
            <Link
              href="/membership#apply"
              onClick={onNavigate}
              className="block w-full text-center px-4 py-2.5 rounded-xl text-sm font-semibold bg-[#C8102E] text-white hover:bg-[#9E0B23] shadow-xs transition"
            >
              {t.nav.joinUs}
            </Link>
            <Link
              href="/login"
              onClick={onNavigate}
              className="block w-full text-center px-4 py-2 rounded-xl text-xs font-semibold border border-white/25 text-slate-200 hover:bg-white/10 hover:text-white transition"
            >
              {t.nav.signIn}
            </Link>
          </>
        )}
      </div>
    </div>
  );
}

function useLockedSections(): Record<string, boolean> {
  const [lockedSections, setLockedSections] = useState<Record<string, boolean>>({});

  useEffect(() => {
    let active = true;
    fetch("/api/access-policies", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (!active || !d?.policies) return;
        const next: Record<string, boolean> = {};
        for (const p of d.policies) {
          if (p.accessMode === "MEMBERS_ONLY") {
            next[p.key] = true;
          }
        }
        setLockedSections(next);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return lockedSections;
}

export function DesktopSidebar() {
  const lockedSections = useLockedSections();
  return (
    <aside className="no-print hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:left-0 z-40 border-r border-[#C89B3C]/25 shadow-xl">
      <SidebarContent lockedSections={lockedSections} />
    </aside>
  );
}

export function Navbar() {
  const { t } = useLanguage();
  const { user } = useAuth();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const lockedSections = useLockedSections();

  return (
    <>
      <header className="no-print lg:hidden bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 h-20 flex items-center justify-between gap-2.5 sm:gap-3">
        <Link href="/" className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <div className="h-14 w-14 sm:h-16 sm:w-16 rounded-full bg-white p-0 overflow-hidden ring-2 ring-[#C89B3C]/85 shadow-sm shrink-0">
            <img
              src="/images/brand/qtcci-logo.png"
              alt="QTCCI Crest"
              className="h-full w-full rounded-full object-contain scale-[1.12]"
            />
          </div>
          <div className="min-w-0 leading-tight">
            <div className="font-serif-display font-bold text-xl text-[#0B1F3A]">
              QTCCI
            </div>
            <div className="text-[11px] text-slate-500 truncate">
              QLD Turkish Chamber of Commerce
            </div>
          </div>
        </Link>

        <div className="flex items-center gap-2 shrink-0">
          {user ? (
            <Link
              href="/portal"
              className="px-3 py-1.5 rounded-lg bg-[#0B1F3A] text-white text-xs font-semibold whitespace-nowrap"
            >
              {t.nav.portal}
            </Link>
          ) : (
            <Link
              href="/membership#apply"
              className="px-3 py-1.5 rounded-lg bg-[#C8102E] text-white text-xs font-semibold whitespace-nowrap"
            >
              {t.nav.joinUs}
            </Link>
          )}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="p-2 rounded-lg text-[#0B1F3A] hover:bg-slate-100 border border-slate-200 cursor-pointer"
            aria-label="Open Navigation Menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Mobile Slide-Over Drawer */}
      {drawerOpen && (
        <div className="no-print lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <div className="relative w-72 max-w-[85vw] h-full shadow-2xl z-10">
            <button
              type="button"
              onClick={() => setDrawerOpen(false)}
              aria-label="Close Menu"
              className="absolute top-3 right-3 p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 z-20 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <SidebarContent
              onNavigate={() => setDrawerOpen(false)}
              lockedSections={lockedSections}
            />
          </div>
        </div>
      )}
    </>
  );
}
