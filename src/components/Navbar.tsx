"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShieldCheck, UserCircle2, X } from "lucide-react";
import { useLanguage } from "./LanguageProvider";
import { useAuth } from "./AuthProvider";

export function Navbar() {
  const pathname = usePathname();
  const { t } = useLanguage();
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/services", label: t.nav.services },
    { href: "/seminars", label: t.nav.seminars },
    { href: "/directory", label: t.nav.directory },
    { href: "/trade-hub", label: t.nav.tradeHub },
    { href: "/trade-board", label: t.nav.tradeBoard },
    { href: "/news", label: t.nav.news },
    { href: "/membership", label: t.nav.membership },
    { href: "/contact", label: t.nav.contact },
  ];

  return (
    <header className="no-print sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        {/* Logo + Title */}
        <Link href="/" className="flex items-center gap-3 shrink-0 group">
          <img
            src="/images/brand/qtcci-logo.png"
            alt="QTCCI Crest"
            className="h-12 w-12 rounded-full object-contain border border-slate-200 bg-white p-0.5 group-hover:scale-105 transition"
          />
          <div className="leading-tight">
            <div className="font-serif-display font-bold text-xl tracking-tight text-[#0B1F3A]">
              QTCCI
            </div>
            <div className="hidden xl:block text-[11px] font-medium text-slate-500 max-w-[230px] leading-snug">
              Queensland Turkish Chamber of Commerce &amp; Industry
            </div>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-1">
          {links.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-2 py-2 rounded-lg text-[13px] xl:text-sm font-medium whitespace-nowrap transition ${
                  active
                    ? "text-[#C8102E] bg-[#C8102E]/5"
                    : "text-slate-700 hover:text-[#0B1F3A] hover:bg-slate-100"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Auth Actions */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          {user ? (
            <>
              {user.role === "ADMIN" && (
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold bg-[#F3E8CE] text-[#0B1F3A] border border-[#C89B3C]/40 hover:bg-[#ebd9ad] transition"
                >
                  <ShieldCheck className="w-4 h-4 text-[#C89B3C]" />
                  {t.nav.admin}
                </Link>
              )}
              <Link
                href="/portal"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-semibold bg-[#0B1F3A] text-white hover:bg-[#132B4C] transition"
              >
                <UserCircle2 className="w-4 h-4 text-[#C89B3C]" />
                {t.nav.portal}
              </Link>
              <button
                type="button"
                onClick={logout}
                className="px-3 py-2 rounded-lg text-xs font-medium text-slate-500 hover:text-slate-800 hover:bg-slate-100 transition cursor-pointer"
              >
                {t.nav.signOut}
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="px-3.5 py-2 rounded-lg text-sm font-semibold text-[#0B1F3A] hover:bg-slate-100 transition"
              >
                {t.nav.signIn}
              </Link>
              <Link
                href="/membership#apply"
                className="px-4 py-2 rounded-lg text-sm font-semibold bg-[#C8102E] text-white hover:bg-[#9E0B23] shadow-xs transition"
              >
                {t.nav.joinUs}
              </Link>
            </>
          )}
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((o) => !o)}
          className="lg:hidden p-2 rounded-lg text-slate-700 hover:bg-slate-100"
          aria-label="Toggle Menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1">
          {links.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${
                  active
                    ? "bg-[#C8102E]/10 text-[#C8102E]"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <div className="pt-3 border-t border-slate-200 flex flex-col gap-2">
            {user ? (
              <>
                <Link
                  href="/portal"
                  onClick={() => setMobileOpen(false)}
                  className="w-full text-center px-4 py-2.5 rounded-lg text-sm font-semibold bg-[#0B1F3A] text-white"
                >
                  {t.nav.portal}
                </Link>
                {user.role === "ADMIN" && (
                  <Link
                    href="/admin"
                    onClick={() => setMobileOpen(false)}
                    className="w-full text-center px-4 py-2.5 rounded-lg text-sm font-semibold bg-[#F3E8CE] text-[#0B1F3A]"
                  >
                    {t.nav.admin}
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setMobileOpen(false);
                  }}
                  className="w-full text-center px-4 py-2 rounded-lg text-sm text-slate-600 border border-slate-200"
                >
                  {t.nav.signOut}
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  onClick={() => setMobileOpen(false)}
                  className="w-full text-center px-4 py-2.5 rounded-lg text-sm font-semibold border border-[#0B1F3A] text-[#0B1F3A]"
                >
                  {t.nav.signIn}
                </Link>
                <Link
                  href="/membership#apply"
                  onClick={() => setMobileOpen(false)}
                  className="w-full text-center px-4 py-2.5 rounded-lg text-sm font-semibold bg-[#C8102E] text-white"
                >
                  {t.nav.joinUs}
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
